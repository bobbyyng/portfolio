import type { Metadata } from "next";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import Link from "next/link";
import {
  getProjectBySlug,
  getAllProjectSlugs,
  getProjectDescription,
  getAllProjects,
} from "@/lib/projects";
import { extractHeadings } from "@/lib/blog";
import { pickBilingual, pickBilingualTitle } from "@/lib/blog-lang";
import { localeFromPath, localizedPath, type SiteLocale } from "@/lib/locale";
import { createPageMetadata } from "@/lib/site";
import { MDXRemote } from "next-mdx-remote/rsc";
import { createMDXComponents } from "@/components/mdx-components";
import remarkGfm from "remark-gfm";
import { ProjectCarousel } from "@/components/project-carousel";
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
  const { title, tags } = project.metadata;
  const pathname = (await headers()).get("x-pathname") ?? `/en/projects/${slug}`;
  const locale = localeFromPath(pathname);
  const lang = locale === "hk" ? "zh" : "en";

  const allProjects = getAllProjects();
  const currentIndex = allProjects.findIndex((item) => item.slug === slug);
  const prevProject = currentIndex > 0 ? allProjects[currentIndex - 1] : null;
  const nextProject =
    currentIndex >= 0 && currentIndex < allProjects.length - 1
      ? allProjects[currentIndex + 1]
      : null;

  return (
    <PageFrame
      rail={
        <SiteRail
          backHref={localizedPath(locale, "/projects")}
          secondary={
            <ArticleAside
              title={title}
              category={tags?.[0]}
              tags={tags}
              summary={description ?? undefined}
              headings={headings}
            />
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
      {prevProject || nextProject ? (
        <nav
          aria-label={locale === "hk" ? "項目導覽" : "Project navigation"}
          className="flex items-start justify-between gap-4 border-t border-stroke pt-6 text-sm"
        >
          {prevProject ? (
            <Link
              href={localizedPath(locale, `/projects/${prevProject.slug}`)}
              className="group flex min-w-0 flex-col gap-1"
            >
              <span className="text-subdued">{locale === "hk" ? "上一個" : "Previous"}</span>
              <span className="truncate font-semibold text-ink group-hover:underline">
                {pickBilingualTitle(String(prevProject.metadata.title), lang)}
              </span>
            </Link>
          ) : (
            <span />
          )}
          {nextProject ? (
            <Link
              href={localizedPath(locale, `/projects/${nextProject.slug}`)}
              className="group flex min-w-0 flex-col items-end gap-1 text-right"
            >
              <span className="text-subdued">{locale === "hk" ? "下一個" : "Next"}</span>
              <span className="truncate font-semibold text-ink group-hover:underline">
                {pickBilingualTitle(String(nextProject.metadata.title), lang)}
              </span>
            </Link>
          ) : (
            <span />
          )}
        </nav>
      ) : null}
    </PageFrame>
  );
}

