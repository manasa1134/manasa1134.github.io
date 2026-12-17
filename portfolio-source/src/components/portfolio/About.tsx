import { profile, stats } from "@/data/portfolio";
import { AnimatedCounter } from "./AnimatedCounter";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

export function About() {
  return (
    <Section id="about" eyebrow="About" title="Curious, hands-on and always learning.">
      <div className="grid gap-8 lg:grid-cols-[1.25fr_1fr] lg:gap-12">
        <Reveal>
          <p className="glass-card rounded-2xl p-6 text-base leading-relaxed text-muted-foreground sm:p-8 sm:text-lg">
            {profile.about}
          </p>
        </Reveal>
        <dl className="grid grid-cols-2 gap-4">
          {stats.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.08}>
              <div className="glass-card flex h-full flex-col justify-center rounded-2xl p-5 sm:p-6">
                <dd className="text-gradient font-display text-4xl font-bold sm:text-5xl">
                  <AnimatedCounter
                    value={stat.value}
                    decimals={stat.decimals}
                    suffix={stat.suffix}
                  />
                </dd>
                <dt className="mt-2 text-sm text-muted-foreground">{stat.label}</dt>
              </div>
            </Reveal>
          ))}
        </dl>
      </div>
    </Section>
  );
}