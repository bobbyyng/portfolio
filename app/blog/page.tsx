import type { Metadata } from "next";
import { getAllBlogPosts } from "@/lib/blog";
import { BlogFilter } from "@/components/blog-filter";
import { PageFrame } from "@/components/page-frame";
import { SiteRail } from "@/components/site-rail";
import { createPageMetadata } from "@/lib/site";

export const metadata: Metadata = createPageMetadata({
  title: "Blog",
  description:
    "Study notes, learning journal, and technical insights on Java, AI/RAG, databases, and software engineering.",
  path: "/en/blog",
});

export default function BlogPage() {
  const posts = getAllBlogPosts();

  const postsData = posts.map((post) => ({
    slug: post.slug,
    title: post.metadata.title,
    tags: post.metadata.tags ?? [],
    date: post.metadata.date,
  }));

  return (
    <PageFrame rail={<SiteRail />}>
      <BlogFilter posts={postsData} />
    </PageFrame>
  );
}
