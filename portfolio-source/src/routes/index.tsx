import { lazy, Suspense } from "react";
import { ClientOnly, createFileRoute } from "@tanstack/react-router";
import { MotionConfig, useReducedMotion } from "framer-motion";
import { About } from "@/components/portfolio/About";
import { Certifications } from "@/components/portfolio/Certifications";
import { Contact } from "@/components/portfolio/Contact";
import { CursorGlow } from "@/components/portfolio/CursorGlow";
import { Education } from "@/components/portfolio/Education";
import { Experience } from "@/components/portfolio/Experience";
import { Footer } from "@/components/portfolio/Footer";
import { Hero } from "@/components/portfolio/Hero";
import { LoadingScreen } from "@/components/portfolio/LoadingScreen";
import { Navbar } from "@/components/portfolio/Navbar";
import { Projects } from "@/components/portfolio/Projects";
import { Skills } from "@/components/portfolio/Skills";
import { SceneBoundary } from "@/components/three/SceneBoundary";
import { projectFilters, type ProjectFilter } from "@/data/portfolio";
import { useIsSmallScreen } from "@/hooks/use-device";

const BackgroundScene = lazy(() => import("@/components/three/BackgroundScene"));

const TITLE = "Manasa Kannemoni | Portfolio";
const DESCRIPTION =
  "Manasa Kannemoni is a B.Tech CSE (AI & ML) graduate from Hyderabad building with code, data and AI. Explore projects, skills, internships and certifications.";

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): { projects?: string } => {
    const value = search["projects"];
    return typeof value === "string" ? { projects: value } : {};
  },
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const reduced = useReducedMotion() ?? false;
  const small = useIsSmallScreen();

  const filter: ProjectFilter =
    projectFilters.find((option) => option === search.projects) ?? "All";
  const setFilter = (next: ProjectFilter) => {
    void navigate({
      to: ".",
      search: next === "All" ? {} : { projects: next },
      replace: true,
      resetScroll: false,
    });
  };

  return (
    <MotionConfig reducedMotion="user">
      <LoadingScreen />
      <ClientOnly fallback={null}>
        <SceneBoundary>
          <Suspense fallback={null}>
            <BackgroundScene small={small} reducedMotion={reduced} />
          </Suspense>
        </SceneBoundary>
      </ClientOnly>
      <CursorGlow />
      <Navbar />
      <main className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects filter={filter} onFilterChange={setFilter} />
        <Education />
        <Certifications />
        <Contact />
      </main>
      <div className="relative z-10">
        <Footer />
      </div>
    </MotionConfig>
  );
}