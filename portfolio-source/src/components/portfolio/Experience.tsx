import { CalendarDays, MapPin } from "lucide-react";
import { experience } from "@/data/portfolio";
import { Section } from "./Section";
import { TiltCard } from "./TiltCard";
import { Timeline, TimelineItem } from "./Timeline";

export function Experience() {
  return (
    <Section id="experience" eyebrow="Experience" title="Internships and simulations.">
      <Timeline>
        {experience.map((job, i) => (
          <TimelineItem key={job.role} index={i}>
            <TiltCard strength={4} className="p-6 sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-3">
                <div className="min-w-0">
                  <h3 className="text-xl font-semibold text-balance sm:text-2xl">{job.role}</h3>
                  <p className="mt-1 font-medium text-accent">{job.org}</p>
                </div>
                <div className="flex flex-wrap gap-2 text-xs text-muted-foreground">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1">
                    <CalendarDays className="size-3.5" />
                    {job.period}
                  </span>
                  {job.place && (
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-border px-3 py-1">
                      <MapPin className="size-3.5" />
                      {job.place}
                    </span>
                  )}
                </div>
              </div>
              <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {job.points.map((point) => (
                  <li key={point} className="flex gap-3">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-pink" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </TiltCard>
          </TimelineItem>
        ))}
      </Timeline>
    </Section>
  );
}