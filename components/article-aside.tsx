"use client";

import { BlogPostTitle } from "@/components/blog-post-title";
import { TableOfContents } from "@/components/table-of-contents";
import { useBlogLang } from "@/components/blog-lang";
import { pickBilingual } from "@/lib/blog-lang";
import type { Heading } from "@/lib/blog";

export function ArticleAside({
  title,
  category,
  summary,
  headings,
}: {
  title: string;
  category?: string;
  summary?: string;
  headings: Heading[];
}) {
  const { lang } = useBlogLang();
  const summaryText = summary ? pickBilingual(summary, lang) ?? summary : null;

  return (
    <div className="space-y-3">
      <BlogPostTitle title={title} />
      {category ? <p className="text-sm text-subdued">{category}</p> : null}
      {summaryText ? (
        <p className="text-sm leading-snug text-subdued">{summaryText}</p>
      ) : null}
      <TableOfContents headings={headings} />
    </div>
  );
}
