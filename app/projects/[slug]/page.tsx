import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  getProjectBySlug,
  getAllProjectSlugs,
  getProjectDescription,
} from "@/lib/projects";
import { extractHeadings } from "@/lib/blog";
import { pickBilingual } from "@/lib/blog-lang";
import { localizedPath, type SiteLocale } from "@/lib/locale";
import { createPageMetadata } from "@/lib/site";
import { MDXRemote } from "next-mdx-remote/rsc";
import { createMDXComponents } from "@/components/mdx-components";
import remarkGfm from "remark-gfm";
import { ProjectCarousel } from "@/components/project-carousel";
import { CopyButton } from "@/components/copy-button";
import { PageFrame } from "@/components/page-frame";
import { SiteRail } from "@/components/site-rail";
import { ArticleAside } from "@/components/article-aside";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = getAllProjectSlugs();
  return slugs.map((slug) => ({
    slug,
  }));
}

export async function generateProjectMetadata(
  slug: string,
  locale: SiteLocale
): Promise<Metadata> {
  const project = getProjectBySlug(slug);
  if (!project) return {};

  const lang = locale === "hk" ? "zh" : "en";
  const { title, tags, images } = project.metadata;
  const localizedTitle = pickBilingual(String(title), lang) ?? String(title);
  const description =
    pickBilingual(getProjectDescription(project) ?? String(title), lang) ?? localizedTitle;
  const image = Array.isArray(images)
    ? images[0]
    : typeof images === "string"
      ? images
      : undefined;

  return createPageMetadata({
    title: localizedTitle,
    description,
    path: localizedPath(locale, `/projects/${slug}`),
    image,
    imageAlt: localizedTitle,
    tags,
  });
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  return generateProjectMetadata(slug, "en");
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
    <PageFrame
      rail={
        <SiteRail
          secondary={
            <div className="space-y-3">
              <ArticleAside
                title={title}
                category={tags?.[0]}
                summary={description ?? undefined}
                headings={headings}
              />
              <CopyButton markdown={fullMarkdown} title={title} />
            </div>
          }
        />
      }
    >
      <article className="space-y-6">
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

