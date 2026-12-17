import { motion } from "framer-motion";
import { ArrowDown, Mail, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { profile } from "@/data/portfolio";
import { GithubIcon, LinkedinIcon } from "./icons";
import { Typewriter } from "./Typewriter";

const socials = [
  { label: "GitHub", href: profile.github, icon: GithubIcon, external: true },
  { label: "LinkedIn", href: profile.linkedin, icon: LinkedinIcon, external: true },
  { label: "Email", href: `mailto:${profile.email}`, icon: Mail, external: false },
] as const;

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const } },
};

export function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-title"
      className="relative flex min-h-svh flex-col items-center justify-center px-5 pt-24 pb-24 text-center"
    >
      {/* Soft dark pool so the text stays readable over the 3D orb. */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_45%_at_center,color-mix(in_oklab,var(--background)_78%,transparent),transparent_75%)]" />

      <motion.div
        className="relative flex max-w-4xl flex-col items-center"
        initial="hidden"
        animate="show"
        variants={{ show: { transition: { staggerChildren: 0.12, delayChildren: 1.1 } } }}
      >
        <motion.p
          variants={item}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-foreground/5 px-4 py-1.5 text-xs font-medium text-muted-foreground sm:text-sm"
        >
          <MapPin className="size-3.5 text-accent" />
          {profile.location}
        </motion.p>

        <motion.h1
          id="hero-title"
          variants={item}
          className="text-gradient text-[clamp(2.6rem,10vw,6.5rem)] leading-[0.95] font-bold tracking-tight uppercase"
        >
          Manasa
          <br />
          Kannemoni
        </motion.h1>

        <motion.p
          variants={item}
          className="mt-7 max-w-2xl font-display text-lg font-semibold text-balance sm:text-2xl"
        >
          {profile.headline}
        </motion.p>
        <motion.p
          variants={item}
          className="mt-3 max-w-xl text-base text-muted-foreground sm:text-lg"
        >
          {profile.tagline}
        </motion.p>

        <motion.div variants={item} className="mt-6">
          <Typewriter words={profile.rotating} />
        </motion.div>

        <motion.div
          variants={item}
          className="mt-8 flex flex-wrap items-center justify-center gap-3"
        >
          <Button asChild variant="hero" size="xl">
            <a href="#projects">View Projects</a>
          </Button>
          <Button asChild variant="glass" size="xl">
            <a href="#contact">Contact Me</a>
          </Button>
        </motion.div>

        <motion.ul variants={item} className="mt-8 flex items-center gap-3">
          {socials.map((social) => (
            <li key={social.label}>
              <a
                href={social.href}
                aria-label={social.label}
                {...(social.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="flex size-11 items-center justify-center rounded-full border border-border bg-foreground/5 text-muted-foreground transition-all hover:-translate-y-0.5 hover:border-accent/60 hover:text-foreground hover:shadow-[0_0_24px_-6px_var(--cyan)] focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden"
              >
                <social.icon className="size-5" />
              </a>
            </li>
          ))}
        </motion.ul>
      </motion.div>

      <a
        href="#about"
        className="absolute bottom-6 flex flex-col items-center gap-2 rounded-lg text-xs tracking-[0.25em] text-muted-foreground uppercase hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden"
      >
        <span className="flex h-9 w-5.5 justify-center rounded-full border border-foreground/40 pt-1.5">
          <span className="scroll-dot size-1.5 rounded-full bg-accent" />
        </span>
        <span className="flex items-center gap-1">
          Scroll down <ArrowDown className="size-3" />
        </span>
      </a>
    </section>
  );
}