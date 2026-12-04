import type { Metadata } from "next";
import { getAllProjects } from "@/lib/projects";
import { ProjectsFilter } from "@/components/projects-filter";
import { PageFrame } from "@/components/page-frame";
import { SiteRail } from "@/components/site-rail";
import { createPageMetadata } from "@/lib/site";

export const metadata: Metadata = createPageMetadata({
  title: "Projects",
  description:
    "Selected work across AI/RAG agents, admission systems, e-commerce platforms, digital signage, and cloud infrastructure.",
  path: "/en/projects",
});

export default function ProjectsPage() {
  const projects = getAllProjects();

  const projectsData = projects.map((project) => ({
    slug: project.slug,
    title: project.metadata.title,
    tags: project.metadata.tags ?? [],
  }));

  return (
    <PageFrame rail={<SiteRail />}>
      <ProjectsFilter projects={projectsData} />
    </PageFrame>
  );
}
