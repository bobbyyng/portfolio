"use client";

import { useBlogLang } from "@/components/blog-lang";
import { pickBilingualTitle } from "@/lib/blog-lang";

export function BlogPostTitle({ title }: { title: string }) {
  const { lang } = useBlogLang();
  return (
    <h1 className="text-lg font-semibold leading-tight tracking-tight text-ink">
      {pickBilingualTitle(title, lang)}
    </h1>
  );
}
