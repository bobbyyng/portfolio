import type { Metadata } from "next";
import { getAllBlogPosts } from "@/lib/blog";
import { BlogFilter } from "@/components/blog-filter";
import { PageFrame } from "@/components/page-frame";
import { SiteRail } from "@/components/site-rail";
import { createPageMetadata } from "@/lib/site";
import { estimateReadingMinutes } from "@/lib/reading-time";

export const metadata: Metadata = createPageMetadata({
  title: "Notes",
  description: "Study notes on AI, RAG, agents, Java, and databases.",
  path: "/en/blog",
});

export default function BlogPage() {
  const posts = getAllBlogPosts();

  const postsData = posts.map((post) => ({
    slug: post.slug,
    title: post.metadata.title,
    tags: post.metadata.tags ?? [],
    date: post.metadata.date,
    minutes: estimateReadingMinutes(post.content),
  }));

  return (
    <PageFrame rail={<SiteRail />}>
      <BlogFilter posts={postsData} />
    </PageFrame>
  );
}
