import { useState, type FormEvent } from "react";
import { Mail, MapPin, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { profile } from "@/data/portfolio";
import { buildMailto, contactSchema } from "@/lib/mailto";
import { GithubIcon, LinkedinIcon } from "./icons";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

const cards = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}`, icon: Mail },
  {
    label: "LinkedIn",
    value: "manasa-kannemoni",
    href: profile.linkedin,
    icon: LinkedinIcon,
  },
  { label: "GitHub", value: "manasa1134", href: profile.github, icon: GithubIcon },
  { label: "Location", value: profile.shortLocation, href: undefined, icon: MapPin },
] as const;

const fieldClass = "border-input bg-foreground/5 focus-visible:ring-2";

export function Contact() {
  const [error, setError] = useState("");

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const parsed = contactSchema.safeParse({
      name: data.get("name"),
      email: data.get("email"),
      message: data.get("message"),
    });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Please check the form");
      return;
    }
    setError("");
    window.location.href = buildMailto(profile.email, parsed.data);
  };

  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title={
        <>
          Let's build something <span className="text-gradient">together.</span>
        </>
      }
    >
      <div className="grid gap-8 lg:grid-cols-2">
        <ul className="grid content-start gap-4 sm:grid-cols-2">
          {cards.map((card, i) => {
            const body = (
              <div className="glass-card grid h-full grid-cols-[auto_minmax(0,1fr)] items-center gap-4 rounded-2xl p-5 transition-colors group-hover:border-accent/50">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-violet/20 text-accent">
                  <card.icon className="size-5" />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs tracking-widest text-muted-foreground uppercase">
                    {card.label}
                  </span>
                  <span className="block text-sm font-medium break-words">{card.value}</span>
                </span>
              </div>
            );
            return (
              <li key={card.label}>
                <Reveal delay={i * 0.06} className="h-full">
                  {card.href ? (
                    <a
                      href={card.href}
                      {...(card.href.startsWith("http")
                        ? { target: "_blank", rel: "noopener noreferrer" }
                        : {})}
                      className="group block h-full rounded-2xl focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden"
                    >
                      {body}
                    </a>
                  ) : (
                    body
                  )}
                </Reveal>
              </li>
            );
          })}
        </ul>

        <Reveal delay={0.1}>
          <form
            onSubmit={onSubmit}
            noValidate
            className="glass-card space-y-5 rounded-2xl p-6 sm:p-8"
          >
            <div className="space-y-2">
              <Label htmlFor="contact-name">Name</Label>
              <Input
                id="contact-name"
                name="name"
                autoComplete="name"
                maxLength={100}
                required
                className={fieldClass}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="contact-email">Email</Label>
              <Input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                maxLength={255}
                required
                className={fieldClass}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="contact-message">Message</Label>
              <Textarea
                id="contact-message"
                name="message"
                rows={5}
                maxLength={2000}
                required
                className={fieldClass}
              />
            </div>
            {error && (
              <p role="alert" className="text-sm text-destructive">
                {error}
              </p>
            )}
            <Button type="submit" variant="hero" size="xl" className="w-full">
              <Send />
              Send Message
            </Button>
            <p className="text-center text-xs text-muted-foreground">
              This opens your email app with the message ready to send.
            </p>
          </form>
        </Reveal>
      </div>
    </Section>
  );
}