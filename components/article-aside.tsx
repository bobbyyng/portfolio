"use client";

import { BlogPostTitle } from "@/components/blog-post-title";
import { TableOfContents } from "@/components/table-of-contents";
import { useBlogLang } from "@/components/blog-lang";
import { pickBilingual } from "@/lib/blog-lang";
import type { Heading } from "@/lib/blog";

export function ArticleAside({
  title,
  category,
  tags,
  summary,
  headings,
}: {
  title: string;
  category?: string;
  tags?: string[];
  summary?: string;
  headings: Heading[];
}) {
  const { lang } = useBlogLang();
  const summaryText = summary ? pickBilingual(summary, lang) ?? summary : null;

  return (
    <div className="space-y-3">
      <BlogPostTitle title={title} />
      {tags && tags.length > 0 ? (
        <div className="flex flex-wrap gap-1.5">
          {tags.map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center rounded-md bg-alpha px-1.5 py-px text-[12px] font-semibold text-body"
            >
              {tag}
            </span>
          ))}
        </div>
      ) : category ? (
        <span className="inline-flex items-center rounded-md bg-alpha px-1.5 py-px text-[12px] font-semibold text-body">
          {category}
        </span>
      ) : null}
      {summaryText ? (
        <div className="space-y-1">
          <p className="text-sm font-semibold text-ink">{lang === "zh" ? "前言" : "Preface"}</p>
          <p className="text-sm leading-snug text-subdued">{summaryText}</p>
        </div>
      ) : null}
      <TableOfContents headings={headings} />
    </div>
  );
}
