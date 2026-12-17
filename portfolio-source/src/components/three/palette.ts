import * as THREE from "three";

// three.js cannot read CSS tokens, so the scene mirrors the violet / cyan / pink
// accents from src/styles.css here.
export const VIOLET = new THREE.Color("#8b5cf6");
export const CYAN = new THREE.Color("#22d3ee");
export const PINK = new THREE.Color("#f9a8d4");
export const STOPS = [VIOLET, CYAN, PINK, VIOLET] as const;

/** Blends through the accent colours as t goes 0 → 1. */
export function colorAt(t: number, out: THREE.Color): THREE.Color {
  const clamped = Math.min(Math.max(t, 0), 0.9999) * (STOPS.length - 1);
  const index = Math.floor(clamped);
  const from = STOPS[index] ?? VIOLET;
  const to = STOPS[index + 1] ?? VIOLET;
  return out.copy(from).lerp(to, clamped - index);
}