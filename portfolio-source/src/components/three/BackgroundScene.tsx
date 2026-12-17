import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, MeshDistortMaterial } from "@react-three/drei";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { colorAt, CYAN, PINK, VIOLET } from "./palette";

/** How far the camera travels down the scene from the top of the page to the bottom. */
const TRAVEL = 9;

interface SceneInput {
  scroll: number;
  mx: number;
  my: number;
}

function useSceneInput(reducedMotion: boolean) {
  const input = useRef<SceneInput>({ scroll: 0, mx: 0, my: 0 });
  useEffect(() => {
    const state = input.current;
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      state.scroll = max > 0 ? Math.min(Math.max(window.scrollY / max, 0), 1) : 0;
    };
    const onPointer = (event: PointerEvent) => {
      if (reducedMotion || event.pointerType !== "mouse") return;
      state.mx = (event.clientX / window.innerWidth) * 2 - 1;
      state.my = -((event.clientY / window.innerHeight) * 2 - 1);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.addEventListener("pointermove", onPointer, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.removeEventListener("pointermove", onPointer);
    };
  }, [reducedMotion]);
  return input;
}

function Stars({ count }: { count: number }) {
  const geometry = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const palette = [VIOLET, CYAN, PINK, new THREE.Color("#ffffff")];
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 34;
      positions[i * 3 + 1] = 8 - Math.random() * (TRAVEL + 16);
      positions[i * 3 + 2] = -14 + Math.random() * 15;
      const color = palette[i % palette.length] ?? VIOLET;
      colors[i * 3] = color.r;
      colors[i * 3 + 1] = color.g;
      colors[i * 3 + 2] = color.b;
    }
    const built = new THREE.BufferGeometry();
    built.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    built.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    return built;
  }, [count]);

  useEffect(() => () => geometry.dispose(), [geometry]);

  return (
    <points geometry={geometry}>
      <pointsMaterial
        size={0.055}
        sizeAttenuation
        vertexColors
        transparent
        opacity={0.85}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

const SHAPE_KINDS = ["cube", "torus", "octa"] as const;

function FloatingShapes({ count, still }: { count: number; still: boolean }) {
  const shapes = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => {
        const side = i % 2 === 0 ? 1 : -1;
        return {
          kind: SHAPE_KINDS[i % SHAPE_KINDS.length] ?? "cube",
          position: [
            side * (2.6 + Math.random() * 4.2),
            2.4 - (i / Math.max(count - 1, 1)) * (TRAVEL + 4.5),
            -4.5 + Math.random() * 4,
          ] as [number, number, number],
          scale: 0.22 + Math.random() * 0.3,
          color: [VIOLET, CYAN, PINK][i % 3] ?? VIOLET,
          wire: i % 4 !== 0,
        };
      }),
    [count],
  );

  return (
    <>
      {shapes.map((shape, i) => (
        <Float
          key={i}
          speed={still ? 0 : 1.2 + (i % 3) * 0.4}
          rotationIntensity={1.6}
          floatIntensity={1.4}
          position={shape.position}
        >
          <mesh scale={shape.scale}>
            {shape.kind === "cube" && <boxGeometry args={[1, 1, 1]} />}
            {shape.kind === "torus" && <torusGeometry args={[0.7, 0.24, 12, 32]} />}
            {shape.kind === "octa" && <octahedronGeometry args={[0.9, 0]} />}
            <meshStandardMaterial
              color={shape.color}
              emissive={shape.color}
              emissiveIntensity={shape.wire ? 0.9 : 0.35}
              wireframe={shape.wire}
              roughness={0.35}
              metalness={0.4}
              transparent
              opacity={shape.wire ? 0.75 : 0.9}
            />
          </mesh>
        </Float>
      ))}
    </>
  );
}

function Rig({
  input,
  still,
  small,
  onReady,
}: {
  input: React.RefObject<SceneInput>;
  still: boolean;
  small: boolean;
  onReady: () => void;
}) {
  const { camera, viewport } = useThree();
  const orb = useRef<THREE.Group>(null);
  const wire = useRef<THREE.Mesh>(null);
  const core = useRef<THREE.Mesh>(null);
  const knot = useRef<THREE.Mesh>(null);
  const keyLight = useRef<THREE.PointLight>(null);
  const smooth = useRef({ scroll: 0, mx: 0, my: 0 });
  const tint = useMemo(() => new THREE.Color(), []);
  const ready = useRef(false);

  // The orb fills most of a wide screen but must not overflow a phone.
  const fit = Math.min(1, viewport.width / 5);
  const sway = small ? 0.9 : 3;

  useFrame((_, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    const target = input.current;
    const s = smooth.current;
    const ease = 1 - Math.exp(-4 * delta);
    s.scroll += (target.scroll - s.scroll) * ease;
    s.mx += (target.mx - s.mx) * ease;
    s.my += (target.my - s.my) * ease;

    const baseY = -s.scroll * TRAVEL;
    camera.position.set(s.mx * 0.7, baseY + s.my * 0.45, 6.5 + Math.sin(s.scroll * Math.PI) * 1.2);
    camera.lookAt(0, baseY, 0);

    colorAt(s.scroll, tint);
    if (keyLight.current) {
      keyLight.current.color.copy(tint);
      keyLight.current.position.set(4, baseY + 4, 6);
    }

    if (orb.current) {
      const leave = Math.min(s.scroll * 4, 1);
      orb.current.position.set(
        Math.sin(s.scroll * Math.PI * 1.5) * sway,
        baseY * 0.92,
        -leave * 1.8,
      );
      orb.current.scale.setScalar(fit * (1 - leave * 0.25));
      if (!still) orb.current.rotation.y += delta * 0.18;
      orb.current.rotation.x += (s.my * -0.35 - orb.current.rotation.x) * ease;
      orb.current.rotation.z += (s.mx * -0.2 - orb.current.rotation.z) * ease;

      const wireMaterial = wire.current?.material as THREE.MeshStandardMaterial | undefined;
      if (wireMaterial) {
        wireMaterial.color.copy(tint);
        wireMaterial.emissive.copy(tint);
        // Dim once the visitor is reading text over it.
        wireMaterial.opacity = 0.6 - leave * 0.32;
      }
      const coreMaterial = core.current?.material as THREE.MeshBasicMaterial | undefined;
      if (coreMaterial) {
        coreMaterial.color.copy(tint);
        coreMaterial.opacity = 0.1 - leave * 0.05;
      }
    }

    if (knot.current) {
      if (!still) {
        knot.current.rotation.x += delta * 0.2;
        knot.current.rotation.y += delta * 0.28;
      }
      const knotMaterial = knot.current.material as THREE.MeshStandardMaterial;
      knotMaterial.color.copy(tint);
      knotMaterial.emissive.copy(tint);
    }

    if (!ready.current) {
      ready.current = true;
      onReady();
    }
  });

  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight ref={keyLight} intensity={2.4} decay={0} />
      <pointLight position={[-6, -TRAVEL / 2, 3]} intensity={1.1} decay={0} color={PINK} />

      <group ref={orb}>
        <mesh ref={wire}>
          <icosahedronGeometry args={[1.75, small ? 3 : 5]} />
          <MeshDistortMaterial
            wireframe
            transparent
            opacity={0.6}
            distort={0.42}
            speed={still ? 0 : 1.6}
            emissiveIntensity={1.4}
            roughness={0.2}
            metalness={0.6}
          />
        </mesh>
        <mesh ref={core} scale={1.35}>
          <sphereGeometry args={[1, 32, 32]} />
          <meshBasicMaterial transparent opacity={0.1} depthWrite={false} />
        </mesh>
      </group>

      {/* Floating element behind the contact section at the end of the page. */}
      <mesh
        ref={knot}
        position={[small ? 0.9 : 3.4, -TRAVEL - (small ? 1.6 : 0.2), -2.2]}
        scale={small ? 0.55 : 0.9}
      >
        <torusKnotGeometry args={[1, 0.3, small ? 96 : 160, 16]} />
        <meshStandardMaterial
          wireframe
          transparent
          opacity={0.45}
          emissiveIntensity={1.1}
          roughness={0.3}
          metalness={0.5}
        />
      </mesh>
    </>
  );
}

export default function BackgroundScene({
  small,
  reducedMotion,
}: {
  small: boolean;
  reducedMotion: boolean;
}) {
  const input = useSceneInput(reducedMotion);
  const [ready, setReady] = useState(false);

  return (
    <div
      aria-hidden="true"
      data-scene-ready={ready ? "" : undefined}
      className="pointer-events-none fixed inset-0 z-0"
    >
      <Canvas
        camera={{ position: [0, 0, 6.5], fov: 50, near: 0.1, far: 60 }}
        dpr={small ? [1, 1.25] : [1, 1.6]}
        gl={{ antialias: !small, alpha: true, powerPreference: "high-performance" }}
      >
        <fog attach="fog" args={["#0a0b1e", 9, 24]} />
        <Stars count={small ? 450 : 1800} />
        <FloatingShapes count={small ? 6 : 16} still={reducedMotion} />
        <Rig input={input} still={reducedMotion} small={small} onReady={() => setReady(true)} />
      </Canvas>
    </div>
  );
}