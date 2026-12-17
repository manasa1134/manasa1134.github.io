import { GraduationCap } from "lucide-react";
import { education } from "@/data/portfolio";
import { Section } from "./Section";
import { TiltCard } from "./TiltCard";
import { Timeline, TimelineItem } from "./Timeline";

export function Education() {
  return (
    <Section id="education" eyebrow="Education" title="Where I studied.">
      <Timeline>
        {education.map((entry, i) => (
          <TimelineItem key={entry.school} index={i}>
            <TiltCard strength={4} className="p-6 sm:p-7">
              <div className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-4 sm:gap-5">
                <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-violet/20 text-accent">
                  <GraduationCap className="size-6" />
                </span>
                <div className="min-w-0">
                  <h3 className="text-lg font-semibold text-balance sm:text-xl">{entry.school}</h3>
                  <p className="mt-1 text-sm text-muted-foreground sm:text-base">{entry.course}</p>
                  <div className="mt-4 flex flex-wrap gap-2 text-xs font-semibold">
                    <span className="rounded-full border border-border px-3 py-1 text-muted-foreground">
                      {entry.year}
                    </span>
                    <span className="rounded-full border border-accent/40 bg-accent/10 px-3 py-1 text-accent">
                      {entry.score}
                    </span>
                  </div>
                </div>
              </div>
            </TiltCard>
          </TimelineItem>
        ))}
      </Timeline>
    </Section>
  );
}