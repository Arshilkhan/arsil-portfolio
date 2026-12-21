import { Link } from "@tanstack/react-router";
import { ArrowLeft, ArrowRight, Info, Maximize2 } from "lucide-react";

import { Background } from "./Background";
import { Footer } from "./Footer";
import { Reveal } from "./Reveal";
import { PROJECTS, hasProjectPage, type Project } from "./data";

const PAGES = PROJECTS.filter(hasProjectPage);

export function ProjectPage({ project }: { project: Project }) {
  const sections = project.sections ?? [];
  const index = PAGES.findIndex((page) => page.slug === project.slug);
  const next = PAGES[(index + 1) % PAGES.length];

  return (
    <div className="relative min-h-screen">
      <Background />

      <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur">
        <div className="section-shell flex h-16 items-center justify-between gap-4">
          <Link
            to="/"
            hash="full-stack-projects"
            className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft size={16} />
            All projects
          </Link>
          <span className="truncate text-sm font-semibold">{project.title}</span>
        </div>
      </header>

      <main className="section-shell py-14 md:py-20">
        {/* Introduction */}
        <Reveal className="max-w-3xl">
          <span className="inline-flex items-center rounded-full border border-border bg-muted px-3 py-1 text-xs font-semibold text-secondary-foreground">
            {project.tag}
          </span>
          <h1 className="mt-5 text-4xl font-bold tracking-tight md:text-5xl">
            <span className="gradient-text">{project.title}</span>
          </h1>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground md:text-lg">
            {project.overview ?? project.description}
          </p>
        </Reveal>

        <Reveal delay={1} className="mt-8 flex flex-wrap gap-2">
          {project.tech.map((technology) => (
            <span
              key={technology}
              className="rounded-lg border border-border bg-muted px-2.5 py-1.5 text-xs font-medium text-secondary-foreground"
            >
              {technology}
            </span>
          ))}
        </Reveal>

        {project.note && (
          <Reveal delay={2}>
            <p className="mt-6 inline-flex items-start gap-2 rounded-xl border border-border bg-muted/60 px-4 py-3 text-sm text-muted-foreground">
              <Info size={16} className="mt-0.5 shrink-0" />
              {project.note}
            </p>
          </Reveal>
        )}

        {/* Contents */}
        <nav aria-label="Sections" className="mt-12 border-y border-border py-5">
          <ol className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {sections.map((section, i) => (
              <li key={section.title}>
                <a
                  href={`#${sectionId(section.title)}`}
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  <span className="mr-1.5 tabular-nums text-muted-foreground/70">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {section.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        {/* One section per screenshot */}
        <div className="mt-14 space-y-20 md:space-y-28">
          {sections.map((section, i) => (
            <section
              key={section.title}
              id={sectionId(section.title)}
              className="grid scroll-mt-24 gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.2fr)] lg:gap-12"
            >
              <Reveal className="lg:sticky lg:top-28 lg:self-start">
                <p className="text-sm font-semibold tabular-nums text-primary">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight md:text-3xl">
                  {section.title}
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground md:text-base">
                  {section.body}
                </p>
              </Reveal>

              <Reveal delay={1}>
                <a
                  href={section.image}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={`Open the ${section.title} screenshot at full size`}
                  className="group/shot relative block overflow-hidden rounded-2xl border border-border bg-muted shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  <div className="flex items-center gap-1.5 border-b border-border bg-background/60 px-3 py-2">
                    <span className="h-2 w-2 rounded-full bg-muted-foreground/30" />
                    <span className="h-2 w-2 rounded-full bg-muted-foreground/30" />
                    <span className="h-2 w-2 rounded-full bg-muted-foreground/30" />
                  </div>
                  <img
                    src={section.image}
                    alt={`${project.title}: ${section.title}`}
                    loading={i === 0 ? "eager" : "lazy"}
                    decoding="async"
                    width={1440}
                    height={900}
                    className="block w-full"
                  />
                  <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-border bg-background/85 px-2.5 py-1 text-xs font-medium opacity-0 backdrop-blur transition-opacity group-hover/shot:opacity-100 group-focus-visible/shot:opacity-100">
                    <Maximize2 size={12} />
                    Full size
                  </span>
                </a>
              </Reveal>
            </section>
          ))}
        </div>

        {/* Next project */}
        {next && next.slug !== project.slug && (
          <div className="mt-24 flex flex-col gap-4 border-t border-border pt-8 sm:flex-row sm:items-center sm:justify-between">
            <Link
              to="/"
              hash="full-stack-projects"
              className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              <ArrowLeft size={16} />
              All projects
            </Link>
            <Link
              to="/projects/$slug"
              params={{ slug: next.slug }}
              className="group/next inline-flex items-center gap-3 text-right"
            >
              <span>
                <span className="block text-xs uppercase tracking-[0.18em] text-muted-foreground">
                  Next project
                </span>
                <span className="text-lg font-semibold">{next.title}</span>
              </span>
              <ArrowRight
                size={20}
                className="transition-transform group-hover/next:translate-x-1"
              />
            </Link>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

const sectionId = (title: string) =>
  title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
