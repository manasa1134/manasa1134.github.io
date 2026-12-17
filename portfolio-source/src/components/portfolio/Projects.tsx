import { motion } from "framer-motion";
import { projectFilters, projects, type ProjectFilter } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { ProjectCard } from "./ProjectCard";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

export function Projects({
  filter,
  onFilterChange,
}: {
  filter: ProjectFilter;
  onFilterChange: (filter: ProjectFilter) => void;
}) {
  const visible = filter === "All" ? projects : projects.filter((p) => p.category === filter);

  return (
    <Section id="projects" eyebrow="Projects" title="Things I've built.">
      <Reveal className="mb-8">
        <div
          role="group"
          aria-label="Filter projects"
          className="glass-card inline-flex flex-wrap gap-1 rounded-full p-1.5"
        >
          {projectFilters.map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={filter === option}
              onClick={() => onFilterChange(option)}
              className={cn(
                "rounded-full px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden",
                filter === option &&
                  "bg-(image:--gradient-brand) text-primary-foreground shadow-(--shadow-glow) hover:text-primary-foreground",
              )}
            >
              {option}
            </button>
          ))}
        </div>
      </Reveal>

      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((project, i) => (
          <motion.li
            key={`${filter}-${project.title}`}
            initial={{ opacity: 0, y: 36 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -60px 0px" }}
            transition={{ duration: 0.55, delay: (i % 3) * 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <ProjectCard project={project} />
          </motion.li>
        ))}
      </ul>
    </Section>
  );
}