import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

export function Section({
  id,
  eyebrow,
  title,
  children,
  className,
}: {
  id: string;
  eyebrow: string;
  title: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={cn("relative mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 sm:py-28", className)}
    >
      <Reveal className="mb-10 sm:mb-14">
        <p className="mb-3 flex items-center gap-3 text-xs font-semibold tracking-[0.3em] text-accent uppercase">
          <span className="h-px w-8 bg-accent" />
          {eyebrow}
        </p>
        <h2 id={`${id}-title`} className="text-3xl font-bold text-balance sm:text-5xl">
          {title}
        </h2>
      </Reveal>
      {children}
    </section>
  );
}