"use client";

import { useState } from "react";
import { useBlogLang } from "@/components/blog-lang";

export interface McpEndpointItem {
  /** Bilingual label for this endpoint, e.g. "Weather" / "天氣". */
  enLabel: string;
  zhLabel: string;
  url: string;
}

interface McpEndpointCardProps {
  items?: McpEndpointItem[];
  /** Optional transport badge shown next to each URL, e.g. "Streamable HTTP". */
  transport?: string;
  /** Optional bilingual note shown under the list, e.g. how to run locally instead. */
  localEn?: string;
  localZh?: string;
}

function CopyButton({ value }: { value: string }) {
  const [copied, setCopied] = useState(false);
  const { lang } = useBlogLang();

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // Clipboard API can fail (e.g. no permission) — fail silently, URL is still selectable.
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="shrink-0 rounded-md border border-stroke px-2.5 py-1 text-xs font-medium text-subdued transition-colors hover:bg-alpha/70 hover:text-ink"
    >
      {copied ? (lang === "zh" ? "已複製" : "Copied") : lang === "zh" ? "複製" : "Copy"}
    </button>
  );
}

/** Card listing one or more MCP (Streamable HTTP) endpoint URLs, with copy-to-clipboard. */
export function McpEndpointCard({
  items = [],
  transport = "Streamable HTTP",
  localEn,
  localZh,
}: McpEndpointCardProps) {
  const { lang } = useBlogLang();
  const localNote = lang === "zh" ? localZh : localEn;

  return (
    <div className="my-6 rounded-xl border border-stroke bg-alpha/40 p-4">
      <ul className="space-y-3">
        {items.map((item, i) => {
          const label = lang === "zh" ? item.zhLabel : item.enLabel;
          return (
            <li key={i} className="flex flex-col gap-1.5 sm:flex-row sm:items-center sm:gap-3">
              <div className="flex shrink-0 items-center gap-2 sm:w-28">
                <svg
                  aria-hidden
                  viewBox="0 0 24 24"
                  fill="none"
                  className="h-4 w-4 shrink-0 text-subdued"
                >
                  <path
                    d="M9 12a3 3 0 0 0 4.24.24l2.5-2.5a3 3 0 0 0-4.24-4.24l-1.4 1.4M15 12a3 3 0 0 0-4.24-.24l-2.5 2.5a3 3 0 0 0 4.24 4.24l1.4-1.4"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                </svg>
                <span className="text-sm font-semibold text-ink">{label}</span>
              </div>
              <div className="flex min-w-0 flex-1 items-center gap-2 rounded-md border border-stroke bg-canvas/60 px-2.5 py-1.5">
                <code className="min-w-0 flex-1 truncate font-mono text-xs text-body">
                  {item.url}
                </code>
                <CopyButton value={item.url} />
              </div>
              {transport ? (
                <span className="shrink-0 rounded-full border border-stroke px-2 py-0.5 text-xs text-subdued">
                  {transport}
                </span>
              ) : null}
            </li>
          );
        })}
      </ul>
      {localNote ? (
        <p className="mt-3 border-t border-stroke pt-3 text-sm leading-6 text-subdued">
          {localNote}
        </p>
      ) : null}
    </div>
  );
}
