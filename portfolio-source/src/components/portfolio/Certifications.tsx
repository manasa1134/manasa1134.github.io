import { Award } from "lucide-react";
import { certifications } from "@/data/portfolio";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

export function Certifications() {
  return (
    <Section id="certifications" eyebrow="Certifications" title="Certified foundations.">
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {certifications.map((name, i) => (
          <li key={name}>
            <Reveal delay={i * 0.08} className="h-full">
              <div className="group glass-card relative flex h-full flex-col items-center overflow-hidden rounded-2xl p-6 text-center transition-all hover:-translate-y-1 hover:border-accent/50 hover:shadow-[0_0_40px_-12px_var(--cyan)]">
                <span className="pulse-glow absolute -top-10 size-28 rounded-full bg-violet/40 blur-2xl" />
                <span className="relative mb-4 flex size-14 items-center justify-center rounded-full bg-(image:--gradient-brand) text-primary-foreground shadow-(--shadow-glow)">
                  <Award className="size-7" />
                </span>
                <h3 className="relative text-base font-semibold text-balance">{name}</h3>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}