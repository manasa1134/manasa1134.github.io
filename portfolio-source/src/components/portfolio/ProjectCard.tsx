import { ArrowUpRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Project } from "@/data/portfolio";
import { Chip } from "./Chip";
import { GithubIcon } from "./icons";
import { TiltCard } from "./TiltCard";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <TiltCard className="flex flex-col p-6">
      <article className="flex h-full flex-col">
        <p className="mb-3 text-xs font-semibold tracking-[0.2em] text-accent uppercase">
          {project.category}
        </p>
        <h3 className="text-xl leading-snug font-semibold text-balance">{project.title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{project.description}</p>

        <p className="mt-4 inline-flex items-start gap-2 self-start rounded-xl border border-violet/40 bg-violet/15 px-3 py-2 text-xs font-semibold text-foreground">
          <Sparkles className="mt-0.5 size-3.5 shrink-0 text-pink" />
          {project.metric}
        </p>

        <ul className="mt-4 mb-6 flex flex-wrap gap-1.5">
          {project.tech.map((tech) => (
            <li key={tech}>
              <Chip className="px-2.5 py-0.5 text-[11px]">{tech}</Chip>
            </li>
          ))}
        </ul>

        <Button asChild variant="glass" className="mt-auto self-start">
          <a
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.title} on GitHub`}
          >
            <GithubIcon />
            GitHub
            <ArrowUpRight />
          </a>
        </Button>
      </article>
    </TiltCard>
  );
}