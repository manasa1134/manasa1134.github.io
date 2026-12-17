import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { navSections } from "@/data/portfolio";
import { cn } from "@/lib/utils";
import { LogoMark } from "./icons";

function useActiveSection(): string {
  const [active, setActive] = useState("");
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    for (const id of ["home", ...navSections.map((s) => s.id)]) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);
  return active;
}

export function Navbar() {
  const active = useActiveSection();
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6">
      <nav
        aria-label="Main"
        className="glass-nav mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-4 py-2.5"
      >
        <a
          href="#home"
          className="flex items-center gap-2.5 rounded-lg focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden"
          aria-label="Manasa Kannemoni, back to top"
        >
          <LogoMark className="size-9" />
          <span className="hidden font-display text-sm font-semibold sm:inline">
            Manasa Kannemoni
          </span>
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {navSections.map((section) => (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                aria-current={active === section.id ? "true" : undefined}
                className={cn(
                  "relative rounded-full px-3.5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden",
                  active === section.id &&
                    "bg-foreground/10 text-foreground shadow-[0_0_20px_-6px_var(--cyan)]",
                )}
              >
                {section.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className="rounded-lg p-2 text-foreground hover:bg-foreground/10 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-hidden lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </nav>

      {open && (
        <ul
          id="mobile-menu"
          className="glass-nav mx-auto mt-2 grid max-w-6xl grid-cols-2 gap-1 rounded-2xl p-3 lg:hidden"
        >
          {navSections.map((section) => (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                onClick={() => setOpen(false)}
                aria-current={active === section.id ? "true" : undefined}
                className={cn(
                  "block rounded-xl px-4 py-3 text-sm font-medium text-muted-foreground",
                  active === section.id && "bg-foreground/10 text-foreground",
                )}
              >
                {section.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}