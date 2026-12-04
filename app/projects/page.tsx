import type { Metadata } from "next";
import { Suspense } from "react";
import {
  getAllProjects,
  getProjectTagsByFrequency,
  getProjectDescription,
  type Project,
} from "@/lib/projects";
import { ProjectsFilter } from "@/components/projects-filter";
import { PageFrame } from "@/components/page-frame";
import { SectionRail } from "@/components/site-chrome";
import { createPageMetadata } from "@/lib/site";

export const metadata: Metadata = createPageMetadata({
  title: "Projects",
  description:
    "Selected work across AI/RAG agents, admission systems, e-commerce platforms, digital signage, and cloud infrastructure.",
  path: "/projects",
});

function formatDateRange(project: Project): string | null {
  if (project.metadata.startDate) {
    const endDate = project.metadata.endDate || "Present";
    return `${project.metadata.startDate} - ${endDate}`;
  }

  if (typeof project.metadata.date === "string") {
    return project.metadata.date;
  }

  if (typeof project.metadata.period === "string") {
    return project.metadata.period;
  }

  return null;
}

export default function ProjectsPage() {
  const projects = getAllProjects();
  const tagOptions = getProjectTagsByFrequency();

  const projectsData = projects.map((project) => ({
    slug: project.slug,
    title: project.metadata.title,
    description: getProjectDescription(project),
    tags: project.metadata.tags ?? [],
    dateRange: formatDateRange(project),
    startDate: project.metadata.startDate ?? null,
    sorting: project.metadata.sorting ?? 0,
    cover: typeof project.metadata.cover === "string" ? project.metadata.cover : null,
  }));

  return (
    <PageFrame
      rail={
        <SectionRail
          backHref="/"
          title="Projects"
          description="Selected work across agents, platforms, and infrastructure."
        />
      }
    >
      {projects.length === 0 ? (
        <p className="text-subdued">No projects yet.</p>
      ) : (
        <Suspense>
          <ProjectsFilter projects={projectsData} tagOptions={tagOptions} />
        </Suspense>
      )}
    </PageFrame>
  );
}
