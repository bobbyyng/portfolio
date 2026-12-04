"use client";

import { useCallback, useMemo, useState, useTransition } from "react";
import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { BlogLangToggle, useBlogLang } from "@/components/blog-lang";
import { pickBilingualTitle } from "@/lib/blog-lang";
import { localeFromPath, localizedPath } from "@/lib/locale";
import {
  SearchInput,
  TagPills,
  type TagOption,
} from "@/components/list-filter-controls";

interface BlogPostData {
  slug: string;
  title: string;
  date?: string;
  tags: string[];
  summary?: string;
  coverImage?: string;
  readTime: number;
}

export type BlogTagOption = TagOption;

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

export function BlogFilter({
  posts,
  tagOptions,
}: {
  posts: BlogPostData[];
  tagOptions: TagOption[];
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [, startTransition] = useTransition();
  const { lang } = useBlogLang();

  const initialQuery = searchParams.get("q") ?? "";
  const initialTags = searchParams.getAll("tag");

  const [query, setQuery] = useState(initialQuery);
  const [selectedTags, setSelectedTags] = useState<string[]>(initialTags);

  const pushUrl = useCallback(
    (q: string, tags: string[]) => {
      const params = new URLSearchParams();
      if (q.trim()) params.set("q", q.trim());
      tags.forEach((t) => params.append("tag", t));
      const qs = params.toString();
      startTransition(() => {
        router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
      });
    },
    [router, pathname, startTransition]
  );

  const handleQueryChange = (v: string) => {
    setQuery(v);
    pushUrl(v, selectedTags);
  };

  const handleToggleTag = (tag: string) => {
    const next = selectedTags.includes(tag)
      ? selectedTags.filter((t) => t !== tag)
      : [...selectedTags, tag];
    setSelectedTags(next);
    pushUrl(query, next);
  };

  const handleClearTags = () => {
    setSelectedTags([]);
    pushUrl(query, []);
  };

  const filtered = useMemo(() => {
    let result = posts;

    if (selectedTags.length > 0) {
      result = result.filter((post) =>
        selectedTags.some((tag) =>
          post.tags.some((t) => t.toLowerCase() === tag.toLowerCase())
        )
      );
    }

    const q = query.trim().toLowerCase();
    if (q) {
      result = result.filter((post) => {
        const localizedTitle = pickBilingualTitle(post.title, lang).toLowerCase();
        return (
          localizedTitle.includes(q) ||
          post.title.toLowerCase().includes(q) ||
          post.summary?.toLowerCase().includes(q) ||
          post.tags.some((tag) => tag.toLowerCase().includes(q))
        );
      });
    }

    return result;
  }, [posts, query, selectedTags, lang]);

  if (posts.length === 0) {
    return (
      <div className="border border-border rounded-lg p-12 text-center">
        <p className="text-muted-foreground">No posts yet.</p>
      </div>
    );
  }

  const filterKey = `${query}-${selectedTags.join(",")}`;
  const hasActiveFilters = query.trim().length > 0 || selectedTags.length > 0;

  const hk = localeFromPath(pathname) === "hk";
  const groups = new Map<string, BlogPostData[]>();
  for (const post of filtered) {
    const key = post.tags[0] ?? (hk ? "筆記" : "Notes");
    const list = groups.get(key) ?? [];
    list.push(post);
    groups.set(key, list);
  }

  return (
    <div className="space-y-8">
      <div className="space-y-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <SearchInput
            value={query}
            onChange={handleQueryChange}
            placeholder={hk ? "搜尋筆記" : "Search notes"}
          />
          {hk ? null : <BlogLangToggle className="self-start sm:self-auto" />}
        </div>
        <TagPills
          tags={tagOptions}
          selectedTags={selectedTags}
          onToggle={handleToggleTag}
          onClear={handleClearTags}
        />
        <p className="text-sm text-subdued">
          {hk ? `${filtered.length}／${posts.length}` : `${filtered.length} of ${posts.length}`}
        </p>
      </div>

      {filtered.length === 0 ? (
        <p className="text-subdued">
          {hasActiveFilters
            ? hk
              ? "沒有符合的筆記。"
              : "No notes match."
            : hk
              ? "還沒有筆記。"
              : "No notes yet."}
        </p>
      ) : (
        <div key={filterKey} className="flex flex-col gap-6">
          {Array.from(groups.entries()).map(([tag, items]) => (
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
      )}
    </div>
  );
}
