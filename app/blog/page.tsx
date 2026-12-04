import type { Metadata } from "next";
import { Suspense } from "react";
import { getAllBlogPosts, getBlogTagsByFrequency } from "@/lib/blog";
import { BlogFilter } from "@/components/blog-filter";
import { PageFrame } from "@/components/page-frame";
import { SectionRail } from "@/components/site-chrome";
import { createPageMetadata } from "@/lib/site";

export const metadata: Metadata = createPageMetadata({
  title: "Blog",
  description:
    "Study notes, learning journal, and technical insights on Java, AI/RAG, databases, and software engineering.",
  path: "/blog",
});

function estimateReadingTime(content: string): number {
  const words = content.trim().split(/\s+/).length;
  return Math.max(1, Math.ceil(words / 200));
}

export default function BlogPage() {
  const posts = getAllBlogPosts();
  const tagOptions = getBlogTagsByFrequency();

  const postsData = posts.map((post) => ({
    slug: post.slug,
    title: post.metadata.title,
    date: post.metadata.date,
    tags: post.metadata.tags ?? [],
    summary: post.metadata.summary,
    coverImage: post.metadata.coverImage,
    readTime: estimateReadingTime(post.content),
  }));

  return (
    <PageFrame
      rail={
        <SectionRail
          backHref="/"
          title="Notes"
          description="Study notes and technical write-ups."
        />
      }
    >
      <Suspense>
        <BlogFilter posts={postsData} tagOptions={tagOptions} />
      </Suspense>
    </PageFrame>
  );
}
