import { createFileRoute, notFound } from "@tanstack/react-router";

import { ProjectPage } from "@/components/portfolio/ProjectPage";
import { getProject } from "@/components/portfolio/data";

export const Route = createFileRoute("/projects/$slug")({
  loader: ({ params }) => {
    const project = getProject(params.slug);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData }) => {
    const project = loaderData?.project;
    if (!project) return {};
    const title = `${project.title} — Arsil`;
    return {
      meta: [
        { title },
        { name: "description", content: project.description },
        { property: "og:title", content: title },
        { property: "og:description", content: project.description },
        ...(project.sections?.[0]
          ? [{ property: "og:image", content: project.sections[0].image }]
          : []),
      ],
      links: [{ rel: "canonical", href: `/projects/${project.slug}` }],
    };
  },
  component: ProjectRoute,
});

function ProjectRoute() {
  const { project } = Route.useLoaderData();
  return <ProjectPage project={project} />;
}
