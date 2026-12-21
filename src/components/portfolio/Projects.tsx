import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowUpRight, Images, Sparkles } from "lucide-react";
import { useState } from "react";

import { Reveal, SectionHeading } from "./Reveal";
import { PROJECTS, hasProjectPage, type Project } from "./data";

const FULL_STACK = PROJECTS.filter((project) => project.category === "fullstack");
const MACHINE_LEARNING = PROJECTS.filter((project) => project.category === "ml");
const FEATURED_SLUG = "abjad-erp";

export function Projects() {
  return (
    <section id="projects" className="section-shell scroll-mt-24 py-24">
      <SectionHeading
        eyebrow="Featured Projects"
        title="Selected work"
        subtitle="From enterprise applications and business websites to AI research, computer vision, and wireless sensing."
      />

      <ProjectGroup
        id="full-stack-projects"
        title="Full-stack projects"
        description="Business applications and websites, built end to end and running in production. Open a project to see each screen and what it does."
        projects={FULL_STACK}
      />

      <ProjectGroup
        id="ml-projects"
        title="Machine learning & research"
        description="Deep learning, computer vision and wireless sensing, from data collection to model evaluation."
        projects={MACHINE_LEARNING}
        className="mt-20"
      />
    </section>
  );
}

function ProjectGroup({
  id,
  title,
  description,
  projects,
  className = "",
}: {
  id: string;
  title: string;
  description: string;
  projects: Project[];
  className?: string;
}) {
  return (
    <div id={id} className={`scroll-mt-24 ${className}`}>
      <Reveal className="mb-8 flex flex-col gap-2 border-b border-border pb-5 md:flex-row md:items-end md:justify-between md:gap-8">
        <div>
          <h3 className="text-2xl font-semibold tracking-tight md:text-3xl">{title}</h3>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
            {description}
          </p>
        </div>
        <span className="shrink-0 text-sm text-muted-foreground">
          {projects.length} project{projects.length === 1 ? "" : "s"}
        </span>
      </Reveal>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {projects.map((project, i) => (
          <ProjectCard key={project.slug} project={project} index={i} />
        ))}
      </div>
    </div>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const [isTechExpanded, setIsTechExpanded] = useState(false);
  const isFeatured = project.slug === FEATURED_SLUG;
  const hasPage = hasProjectPage(project);
  const cover = project.sections?.[0];

  const visibleTech = isTechExpanded ? project.tech : project.tech.slice(0, 6);
  const remainingTech = project.tech.length - 6;

  return (
    <Reveal
      delay={index * 0.08}
      as="article"
      className={`h-full ${isFeatured ? "md:col-span-2" : ""}`}
    >
      <motion.div
        whileHover={{ y: -6 }}
        transition={{ type: "spring", stiffness: 280, damping: 22 }}
        className={`group relative flex h-full flex-col overflow-hidden rounded-3xl glass-card transition-shadow duration-300 hover:shadow-[0_0_60px_-18px_var(--glow-primary)] ${
          isFeatured ? "p-7 md:p-9" : "p-6 md:p-7"
        }`}
      >
        {/* Decorative hover glow */}
        <div className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-[image:var(--gradient-brand)] opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-30" />

        {isFeatured && (
          <div className="mb-5 flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            <Sparkles size={14} />
            Featured Project
          </div>
        )}

        {hasPage && cover && (
          <ProjectCover
            slug={project.slug}
            title={project.title}
            image={cover.image}
            alt={`${project.title}: ${cover.title}`}
            count={project.sections?.length ?? 0}
            featured={isFeatured}
          />
        )}

        <div
          className={`relative flex flex-1 flex-col ${
            isFeatured ? "md:grid md:grid-cols-[1.4fr_1fr] md:gap-10" : ""
          }`}
        >
          {/* Main project information */}
          <div className="flex flex-col">
            <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-border bg-muted px-3 py-1 text-xs font-semibold text-secondary-foreground">
              <Sparkles size={12} />
              {project.tag}
            </span>

            <h3
              className={`mt-4 font-semibold leading-snug tracking-tight ${
                isFeatured ? "text-2xl md:text-3xl" : "text-xl"
              }`}
            >
              {project.title}
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              {project.description}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {project.features.map((feature) => (
                <span
                  key={feature}
                  className="rounded-md border border-border/60 bg-muted px-2.5 py-1 text-xs text-foreground"
                >
                  {feature}
                </span>
              ))}
            </div>
          </div>

          {/* Technology stack */}
          <div
            className={`mt-auto flex min-w-0 flex-col pt-7 ${isFeatured ? "md:mt-0 md:pt-0" : ""}`}
          >
            {isFeatured && (
              <div className="mb-4 hidden md:block">
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                  Built With
                </p>
              </div>
            )}

            <div className="flex min-w-0 flex-wrap items-start gap-2">
              {visibleTech.map((technology) => (
                <span
                  key={technology}
                  className="max-w-full rounded-lg border border-border bg-muted px-2.5 py-1.5 text-xs font-medium text-secondary-foreground [overflow-wrap:anywhere]"
                >
                  {technology}
                </span>
              ))}

              {remainingTech > 0 && (
                <button
                  type="button"
                  onClick={() => setIsTechExpanded((expanded) => !expanded)}
                  aria-expanded={isTechExpanded}
                  aria-label={`${isTechExpanded ? "Show fewer" : "Show"} technologies for ${project.title}`}
                  className="shrink-0 rounded-lg border border-border px-2.5 py-1.5 text-xs text-muted-foreground transition-colors hover:border-secondary/40 hover:bg-secondary/[0.08] hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                >
                  {isTechExpanded ? "Show less" : `+${remainingTech} more`}
                </button>
              )}
            </div>

            <div className="mt-6 flex items-center justify-between gap-4 border-t border-border pt-4">
              <p className="text-xs leading-relaxed text-muted-foreground">
                {isFeatured
                  ? "Enterprise workflows · Database architecture · Integrations · Deployment"
                  : "Technologies & tools"}
              </p>

              {hasPage && (
                <Link
                  to="/projects/$slug"
                  params={{ slug: project.slug }}
                  className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-foreground underline-offset-4 hover:underline"
                >
                  View project
                  <ArrowUpRight size={16} />
                </Link>
              )}
            </div>
          </div>
        </div>
      </motion.div>
    </Reveal>
  );
}

/** Card cover: the project's first screenshot, linking to its page. */
function ProjectCover({
  slug,
  title,
  image,
  alt,
  count,
  featured,
}: {
  slug: string;
  title: string;
  image: string;
  alt: string;
  count: number;
  featured: boolean;
}) {
  return (
    <Link
      to="/projects/$slug"
      params={{ slug }}
      aria-label={`Open the ${title} project page`}
      className="group/cover relative mb-6 block overflow-hidden rounded-2xl border border-border bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
    >
      {/* Browser chrome */}
      <div className="flex items-center gap-1.5 border-b border-border bg-background/60 px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-muted-foreground/30" />
        <span className="h-2 w-2 rounded-full bg-muted-foreground/30" />
        <span className="h-2 w-2 rounded-full bg-muted-foreground/30" />
      </div>

      <div
        className={`overflow-hidden ${featured ? "aspect-[16/10] md:aspect-[16/7]" : "aspect-[16/10]"}`}
      >
        <img
          src={image}
          alt={alt}
          loading="lazy"
          decoding="async"
          width={1440}
          height={900}
          className="h-full w-full object-cover object-top transition-transform duration-500 group-hover/cover:scale-[1.03]"
        />
      </div>

      <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full border border-border bg-background/85 px-2.5 py-1 text-xs font-medium text-foreground backdrop-blur transition-colors group-hover/cover:bg-background">
        <Images size={13} />
        {count} screens
      </span>
    </Link>
  );
}
