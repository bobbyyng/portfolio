"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useBlogLang } from "@/components/blog-lang";
import { pickBilingualTitle } from "@/lib/blog-lang";
import { localeFromPath, localizedPath } from "@/lib/locale";

interface BlogPostData {
  slug: string;
  title: string;
  tags: string[];
  date?: string;
  minutes?: number;
}

const AI_TAGS = new Set([
  "ai",
  "ai agent",
  "ai agents",
  "rag",
  "llm",
  "enterprise ai",
  "hybrid rag",
  "graph rag",
  "agentic rag",
  "mastra",
  "mcp",
  "檢索增強生成",
]);

function groupKey(tags: string[], fallback: string) {
  const first = tags[0]?.trim();
  if (first && AI_TAGS.has(first.toLowerCase())) return "AI";
  return first || fallback;
}

function PostRow({ post }: { post: BlogPostData }) {
  const { lang } = useBlogLang();
  const pathname = usePathname();
  const hk = localeFromPath(pathname) === "hk";
  const title = pickBilingualTitle(post.title, lang);

  return (
    <li>
      <Link
        href={localizedPath(localeFromPath(pathname), `/blog/${post.slug}`)}
        className="flex items-baseline gap-2 rounded-md px-1.5 py-0.5 font-semibold text-ink hover:bg-alpha"
      >
        <span>{title}</span>
        {post.minutes ? (
          <span className="shrink-0 text-xs font-medium text-subdued">
            {hk ? `${post.minutes} 分鐘閱讀` : `${post.minutes} min read`}
          </span>
        ) : null}
      </Link>
    </li>
  );
}

export function BlogFilter({ posts }: { posts: BlogPostData[] }) {
  const pathname = usePathname();
  const hk = localeFromPath(pathname) === "hk";

  if (posts.length === 0) {
    return <p className="text-subdued">{hk ? "還沒有筆記。" : "No notes yet."}</p>;
  }

  const groups = new Map<string, BlogPostData[]>();
  for (const post of posts) {
    const key = groupKey(post.tags, hk ? "筆記" : "Notes");
    const list = groups.get(key) ?? [];
    list.push(post);
    groups.set(key, list);
  }

  // Sort each group's own tag/title entries so the most recently dated
  // group is shown first. `posts` is already sorted newest-first, so the
  // first post pushed into each group is that group's most recent post.
  const sortedGroups = Array.from(groups.entries()).sort((a, b) => {
    const dateA = a[1][0]?.date ? new Date(a[1][0].date).getTime() : 0;
    const dateB = b[1][0]?.date ? new Date(b[1][0].date).getTime() : 0;
    return dateB - dateA;
  });

  return (
    <div className="flex flex-col gap-6">
      {sortedGroups.map(([tag, items]) => (
        <section key={tag} className="space-y-1">
          <h2 className="flex items-center gap-2 font-semibold text-ink">
            <span className="inline-block size-2.5 rounded-[2px] bg-accent" />
            {tag}
            <sup className="text-subdued">{items.length}</sup>
          </h2>
          <ul className="ml-4 list-disc">
            {items.map((post) => (
              <PostRow key={post.slug} post={post} />
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
