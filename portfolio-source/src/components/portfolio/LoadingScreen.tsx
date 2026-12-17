import { LogoMark } from "./icons";

/** Light-weight intro overlay. It fades itself out with CSS, so it never blocks the page. */
export function LoadingScreen() {
  return (
    <div
      aria-hidden="true"
      className="loader-screen pointer-events-none fixed inset-0 z-[100] flex flex-col items-center justify-center gap-6 bg-background"
    >
      <LogoMark className="pulse-glow size-16" />
      <div className="h-0.5 w-40 overflow-hidden rounded-full bg-foreground/10">
        <div className="loader-bar h-full w-full bg-(image:--gradient-brand)" />
      </div>
    </div>
  );
}