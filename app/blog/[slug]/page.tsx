import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getBlogPostBySlug, getAllBlogSlugs, extractHeadings } from "@/lib/blog";
import { createPageMetadata } from "@/lib/site";
import { MDXRemote } from "next-mdx-remote/rsc";
import { createMDXComponents } from "@/components/mdx-components";
import { PageFrame } from "@/components/page-frame";
import { SiteRail } from "@/components/site-rail";
import { ArticleAside } from "@/components/article-aside";
import remarkGfm from "remark-gfm";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = getAllBlogSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    return {};
  }

  const { title, summary, date, tags, coverImage } = post.metadata;

  return createPageMetadata({
    title,
    description: summary ?? title,
    path: `/en/blog/${slug}`,
    image: coverImage ?? undefined,
    imageAlt: title,
    type: "article",
    publishedTime: date,
    tags,
  });
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const headings = extractHeadings(post.content);

  return (
    <PageFrame
      rail={
        <SiteRail
          secondary={
            <ArticleAside
              title={post.metadata.title}
              category={post.metadata.tags?.[0]}
              summary={post.metadata.summary}
              headings={headings}
            />
          }
        />
      }
    >
      <article>
        <MDXRemote
          source={post.content}
          components={createMDXComponents()}
          options={{
            blockJS: false,
            mdxOptions: {
              remarkPlugins: [remarkGfm],
            },
          }}
        />
      </article>
    </PageFrame>
  );
}
