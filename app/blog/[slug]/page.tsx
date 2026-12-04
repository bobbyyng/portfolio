import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getBlogPostBySlug, getAllBlogSlugs, extractHeadings } from "@/lib/blog";
import { createPageMetadata } from "@/lib/site";
import { TableOfContents } from "@/components/table-of-contents";
import { MDXRemote } from "next-mdx-remote/rsc";
import { createMDXComponents } from "@/components/mdx-components";
import { BlogLangToggle } from "@/components/blog-lang";
import { BlogPostTitle } from "@/components/blog-post-title";
import { PageFrame } from "@/components/page-frame";
import { SiteRail } from "@/components/site-rail";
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

function formatDate(dateStr: string | undefined): string | null {
  if (!dateStr) return null;
  try {
    const date = new Date(dateStr);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  } catch {
    return dateStr;
  }
}

function estimateReadingTime(content: string): number {
  const words = content.trim().split(/\s+/).length;
  return Math.max(1, Math.ceil(words / 200));
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const readTime = estimateReadingTime(post.content);
  const headings = extractHeadings(post.content);

  return (
    <PageFrame rail={<SiteRail />}>
      <article className="space-y-6">
        <header className="space-y-3">
          <div className="flex items-start justify-between gap-3">
            <BlogPostTitle title={post.metadata.title} />
            <BlogLangToggle />
          </div>
          <p className="text-sm text-subdued">
            {[formatDate(post.metadata.date), `${readTime} min`].filter(Boolean).join(" · ")}
          </p>
          {post.metadata.summary ? <p>{post.metadata.summary}</p> : null}
        </header>
        {headings.length > 0 ? <TableOfContents headings={headings} /> : null}
        {post.metadata.tags && post.metadata.tags.length > 0 ? (
          <div className="mb-6 flex flex-wrap gap-1.5">
            {post.metadata.tags.map((tag) => (
              <span
                key={tag}
                className="bg-alpha px-1.5 py-px text-[12px] font-semibold text-body/80"
              >
                {tag}
              </span>
            ))}
          </div>
        ) : null}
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
