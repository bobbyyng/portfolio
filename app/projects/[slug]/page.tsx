import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getProjectBySlug,
  getAllProjectSlugs,
  getProjectDescription,
} from "@/lib/projects";
import { extractHeadings } from "@/lib/blog";
import { createPageMetadata } from "@/lib/site";
import { TableOfContents } from "@/components/table-of-contents";
import { MDXRemote } from "next-mdx-remote/rsc";
import { createMDXComponents } from "@/components/mdx-components";
import remarkGfm from "remark-gfm";
import { ProjectCarousel } from "@/components/project-carousel";
import { CopyButton } from "@/components/copy-button";
import { PageFrame } from "@/components/page-frame";
import { SiteRail } from "@/components/site-rail";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = getAllProjectSlugs();
  return slugs.map((slug) => ({
    slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {};
  }

  const { title, tags, images } = project.metadata;
  const description = getProjectDescription(project) ?? title;
  const image = Array.isArray(images)
    ? images[0]
    : typeof images === "string"
      ? images
      : undefined;

  return createPageMetadata({
    title,
    description,
    path: `/en/projects/${slug}`,
    image,
    imageAlt: title,
    tags,
  });
}

export default async function ProjectPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const images = Array.isArray(project.metadata.images)
    ? project.metadata.images
    : typeof project.metadata.images === "string"
    ? [project.metadata.images]
    : [];

  const headings = extractHeadings(project.content);
  const description = getProjectDescription(project);

  const { title, startDate, endDate, tags } = project.metadata;
  const dateRange = [startDate, endDate].filter(Boolean).join(" — ");
  const fullMarkdown = [
    dateRange && `*${dateRange}*`,
    `# ${title}`,
    description,
    tags && tags.length > 0 && tags.map((t: string) => `\`${t}\``).join(" "),
    "",
    project.content,
  ]
    .filter(Boolean)
    .join("\n\n");

  return (
    <PageFrame rail={<SiteRail />}>
      <article className="space-y-6">
        <header className="space-y-3">
          <div className="flex items-start justify-between gap-3">
            <h1 className="text-lg font-semibold leading-tight tracking-tight text-ink">
              {title}
            </h1>
            <CopyButton markdown={fullMarkdown} title={title} />
          </div>
          {dateRange ? <p className="text-sm text-subdued">{dateRange}</p> : null}
          {description ? <p>{description}</p> : null}
          {tags && tags.length > 0 ? (
            <div className="flex flex-wrap gap-1.5">
              {tags.map((tag) => (
                <span key={tag} className="bg-alpha px-1.5 py-px text-[12px] font-semibold text-body/80">
                  {tag}
                </span>
              ))}
            </div>
          ) : null}
        </header>
        {headings.length > 0 ? <TableOfContents headings={headings} /> : null}
        {images.length > 0 ? (
          <ProjectCarousel images={images} title={title} />
        ) : null}
        <MDXRemote
          source={project.content}
          components={createMDXComponents()}
          options={{
            blockJS: false,
            mdxOptions: { remarkPlugins: [remarkGfm] },
          }}
        />
      </article>
    </PageFrame>
  );
}

