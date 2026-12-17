import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

/** Vertical glowing line with a dot per item. */
export function Timeline({ children }: { children: ReactNode }) {
  return (
    <ol className="relative space-y-8 pl-8 sm:pl-12">
      <span
        aria-hidden="true"
        className="absolute top-2 bottom-2 left-[7px] w-px bg-linear-to-b from-violet via-cyan to-pink sm:left-[15px]"
      />
      {children}
    </ol>
  );
}

export function TimelineItem({ children, index }: { children: ReactNode; index: number }) {
  return (
    <li className="relative">
      <span
        aria-hidden="true"
        className="absolute top-7 -left-8 size-[15px] rounded-full border-2 border-accent bg-background shadow-[0_0_16px_2px_var(--cyan)] sm:-left-12 sm:ml-2"
      />
      <Reveal delay={index * 0.06}>{children}</Reveal>
    </li>
  );
}