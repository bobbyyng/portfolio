"use client";

import { pickBilingual } from "@/lib/blog-lang";
import { useBlogLang } from "@/components/blog-lang";

interface GithubRepoCardProps {
  /** Repository in `owner/name` form, e.g. `bobbyyng/hk-pricewatch-mcp`. */
  repo: string;
  /** Bilingual description, `English · 中文`. */
  description?: string;
  /** Optional primary language label, e.g. `TypeScript`. */
  language?: string;
}

/** Card linking to a GitHub repository, with the locale-aware description. */
export function GithubRepoCard({ repo, description, language }: GithubRepoCardProps) {
  const { lang } = useBlogLang();
  const url = `https://github.com/${repo}`;
  const text = description ? pickBilingual(description, lang) ?? description : undefined;

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="group my-6 flex items-start gap-4 rounded-xl border border-stroke bg-alpha/40 p-4 no-underline transition-colors hover:bg-alpha/70"
    >
      <svg
        aria-hidden
        viewBox="0 0 16 16"
        className="mt-0.5 h-6 w-6 shrink-0 fill-ink"
      >
        <path d="M8 0C3.58 0 0 3.58 0 8a8 8 0 0 0 5.47 7.59c.4.07.55-.17.55-.38v-1.33c-2.23.48-2.7-1.07-2.7-1.07-.36-.92-.89-1.17-.89-1.17-.73-.5.06-.49.06-.49.8.06 1.23.83 1.23.83.72 1.22 1.87.87 2.33.66.07-.52.28-.87.5-1.07-1.78-.2-3.65-.89-3.65-3.96 0-.88.31-1.6.83-2.16-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.6 7.6 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.52.56.83 1.27.83 2.16 0 3.08-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48v2.2c0 .21.15.46.55.38A8 8 0 0 0 16 8c0-4.42-3.58-8-8-8z" />
      </svg>
      <div className="min-w-0 flex-1 space-y-1">
        <div className="flex flex-wrap items-center gap-2">
          <span className="truncate font-mono text-sm font-semibold text-ink group-hover:underline">
            {repo}
          </span>
          {language ? (
            <span className="rounded-full border border-stroke px-2 py-0.5 text-xs text-subdued">
              {language}
            </span>
          ) : null}
        </div>
        {text ? <p className="text-sm leading-6 text-body">{text}</p> : null}
        <span className="text-xs text-subdued">github.com/{repo} →</span>
      </div>
    </a>
  );
}
