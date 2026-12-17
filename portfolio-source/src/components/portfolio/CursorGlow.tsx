import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

/** Soft glowing dot that trails the mouse. Desktop pointers only. */
export function CursorGlow() {
  const dot = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = dot.current;
    if (!el || reduced || !window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let tx = x;
    let ty = y;
    let frame = 0;
    let running = false;

    const tick = () => {
      x += (tx - x) * 0.16;
      y += (ty - y) * 0.16;
      el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      if (Math.abs(tx - x) + Math.abs(ty - y) > 0.3) {
        frame = requestAnimationFrame(tick);
      } else {
        running = false;
      }
    };
    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      tx = event.clientX;
      ty = event.clientY;
      el.style.opacity = "1";
      if (!running) {
        running = true;
        frame = requestAnimationFrame(tick);
      }
    };
    const onLeave = () => {
      el.style.opacity = "0";
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [reduced]);

  return (
    <div
      ref={dot}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[90] hidden opacity-0 transition-opacity duration-300 md:block"
    >
      <div className="-mt-40 -ml-40 size-80 rounded-full bg-[radial-gradient(circle,color-mix(in_oklab,var(--violet)_22%,transparent),transparent_65%)]" />
      <div className="absolute top-0 left-0 -mt-1.5 -ml-1.5 size-3 rounded-full bg-accent shadow-[0_0_18px_4px_var(--cyan)]" />
    </div>
  );
}