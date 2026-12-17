import { lazy, Suspense, useRef } from "react";
import { ClientOnly } from "@tanstack/react-router";
import { useInView, useReducedMotion } from "framer-motion";
import { SceneBoundary } from "@/components/three/SceneBoundary";
import { skillGroups, sphereWords } from "@/data/portfolio";
import { useIsSmallScreen } from "@/hooks/use-device";
import { Chip } from "./Chip";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

const SkillsSphere = lazy(() => import("@/components/three/SkillsSphere"));

export function Skills() {
  const holder = useRef<HTMLDivElement>(null);
  const inView = useInView(holder, { margin: "200px 0px 200px 0px" });
  const reduced = useReducedMotion() ?? false;
  const small = useIsSmallScreen();
  const words = small ? sphereWords.slice(0, 22) : sphereWords;

  return (
    <Section id="skills" eyebrow="Skills" title="A toolkit across code, data and AI.">
      <div ref={holder} className="relative mb-10 min-h-[340px] sm:min-h-[460px]">
        <ClientOnly fallback={null}>
          <SceneBoundary>
            <Suspense fallback={null}>
              <SkillsSphere words={words} active={inView} reducedMotion={reduced} />
            </Suspense>
          </SceneBoundary>
        </ClientOnly>
        <p className="pointer-events-none absolute inset-x-0 bottom-0 text-center text-xs tracking-[0.25em] text-muted-foreground uppercase">
          Drag to rotate
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {skillGroups.map((group, i) => (
          <Reveal key={group.title} delay={(i % 2) * 0.08}>
            <div className="glass-card h-full rounded-2xl p-5 sm:p-6">
              <h3 className="mb-4 text-lg font-semibold">{group.title}</h3>
              <ul className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <li key={skill}>
                    <Chip>{skill}</Chip>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}