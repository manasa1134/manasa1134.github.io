import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import { useMemo, useRef, type PointerEvent as ReactPointerEvent } from "react";
import * as THREE from "three";

const RADIUS = 2.7;
const AUTO_SPIN = 0.0028;

interface DragState {
  active: boolean;
  lastX: number;
  lastY: number;
  vx: number;
  vy: number;
}

/** Evenly spreads n points over a sphere. */
function fibonacciSphere(n: number, radius: number): THREE.Vector3[] {
  const golden = Math.PI * (3 - Math.sqrt(5));
  return Array.from({ length: n }, (_, i) => {
    const y = 1 - (i / Math.max(n - 1, 1)) * 2;
    const ring = Math.sqrt(1 - y * y);
    const theta = golden * i;
    return new THREE.Vector3(Math.cos(theta) * ring, y, Math.sin(theta) * ring).multiplyScalar(
      radius,
    );
  });
}

const X_AXIS = new THREE.Vector3(1, 0, 0);
const Y_AXIS = new THREE.Vector3(0, 1, 0);

function Words({
  words,
  drag,
  still,
}: {
  words: readonly string[];
  drag: React.RefObject<DragState>;
  still: boolean;
}) {
  const group = useRef<THREE.Group>(null);
  const labels = useRef<(HTMLSpanElement | null)[]>([]);
  const points = useMemo(() => fibonacciSphere(words.length, RADIUS), [words.length]);
  const { viewport } = useThree();
  const fit = Math.min(1, viewport.width / 7.4);
  const spin = useMemo(() => new THREE.Quaternion(), []);
  const world = useMemo(() => new THREE.Vector3(), []);

  useFrame(() => {
    const g = group.current;
    if (!g) return;
    const d = drag.current;
    if (!d.active) {
      // Ease back to a slow idle spin after a drag.
      d.vx += ((still ? 0 : AUTO_SPIN) - d.vx) * 0.04;
      d.vy += (0 - d.vy) * 0.04;
    }
    g.quaternion.premultiply(spin.setFromAxisAngle(Y_AXIS, d.vx));
    g.quaternion.premultiply(spin.setFromAxisAngle(X_AXIS, d.vy));
    if (d.active) {
      d.vx *= 0.6;
      d.vy *= 0.6;
    }

    points.forEach((point, i) => {
      const label = labels.current[i];
      if (!label) return;
      world.copy(point).applyQuaternion(g.quaternion);
      const depth = (world.z / RADIUS + 1) / 2; // 0 = back, 1 = front
      label.style.opacity = String(0.18 + depth * 0.82);
      label.style.transform = `scale(${0.72 + depth * 0.4})`;
    });
  });

  return (
    <group ref={group} scale={fit}>
      <mesh>
        <icosahedronGeometry args={[RADIUS * 0.82, 2]} />
        <meshBasicMaterial color="#8b5cf6" wireframe transparent opacity={0.13} />
      </mesh>
      {words.map((word, i) => (
        <Html
          key={word}
          position={points[i] ?? [0, 0, 0]}
          center
          zIndexRange={[5, 0]}
          style={{ pointerEvents: "none" }}
        >
          <span
            ref={(node) => {
              labels.current[i] = node;
            }}
            className="block font-display text-sm font-semibold whitespace-nowrap text-foreground select-none sm:text-base"
            style={{ textShadow: "0 0 14px var(--violet)" }}
          >
            {word}
          </span>
        </Html>
      ))}
    </group>
  );
}

export default function SkillsSphere({
  words,
  active,
  reducedMotion,
}: {
  words: readonly string[];
  active: boolean;
  reducedMotion: boolean;
}) {
  const drag = useRef<DragState>({ active: false, lastX: 0, lastY: 0, vx: AUTO_SPIN, vy: 0 });

  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    drag.current.active = true;
    drag.current.lastX = event.clientX;
    drag.current.lastY = event.clientY;
    event.currentTarget.setPointerCapture(event.pointerId);
  };
  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d.active) return;
    d.vx = (event.clientX - d.lastX) * 0.006;
    d.vy = (event.clientY - d.lastY) * 0.006;
    d.lastX = event.clientX;
    d.lastY = event.clientY;
  };
  const onPointerEnd = () => {
    drag.current.active = false;
  };

  return (
    <div
      aria-hidden="true"
      data-testid="skills-sphere"
      className="relative h-[340px] w-full cursor-grab touch-pan-y select-none active:cursor-grabbing sm:h-[460px]"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerEnd}
      onPointerCancel={onPointerEnd}
    >
      <Canvas
        camera={{ position: [0, 0, 8], fov: 45 }}
        dpr={[1, 1.5]}
        frameloop={active ? "always" : "never"}
        gl={{ antialias: true, alpha: true }}
      >
        <Words words={words} drag={drag} still={reducedMotion} />
      </Canvas>
    </div>
  );
}