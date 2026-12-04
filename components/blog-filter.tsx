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
  const title = pickBilingualTitle(post.title, lang);

  return (
    <li>
      <Link
        href={localizedPath(localeFromPath(pathname), `/blog/${post.slug}`)}
        className="block rounded-md px-1.5 py-0.5 font-semibold text-ink hover:bg-alpha"
      >
        {title}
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

  return (
    <div className="flex flex-col gap-6">
      {Array.from(groups.entries()).map(([tag, items]) => (
        <section key={tag} className="space-y-1">
          <h2 className="flex items-center gap-2 font-semibold text-ink">
            <span className="inline-block size-2.5 rounded-[2px] bg-[#86ced1]" />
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
