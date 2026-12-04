"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import type { Heading } from "@/lib/blog";
import { useBlogLang } from "@/components/blog-lang";
import { cn } from "@/lib/utils";

interface TableOfContentsProps {
  headings: Heading[];
}

export function TableOfContents({ headings }: TableOfContentsProps) {
  const { lang } = useBlogLang();
  const [activeId, setActiveId] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);

  // Scroll only the contents list. scrollIntoView also scrolls the page.
  useEffect(() => {
    const nav = navRef.current;
    if (!activeId || !nav) return;
    const link = nav.querySelector<HTMLElement>(`a[href="#${CSS.escape(activeId)}"]`);
    if (!link) return;
    const linkTop = link.offsetTop;
    const linkBottom = linkTop + link.offsetHeight;
    if (linkTop < nav.scrollTop) {
      nav.scrollTop = linkTop;
    } else if (linkBottom > nav.scrollTop + nav.clientHeight) {
      nav.scrollTop = linkBottom - nav.clientHeight;
    }
  }, [activeId]);

  useEffect(() => {
    if (headings.length === 0) return;

    const updateActiveId = () => {
      const offset = 100;
      const headingElements = headings
        .map((h) => document.getElementById(h.id))
        .filter((el): el is HTMLElement => el !== null);

      let active: string | null = null;
      for (const el of headingElements) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= offset) {
          active = el.id;
        }
      }
      setActiveId(active ?? headings[0]?.id ?? null);
    };

    updateActiveId();
    window.addEventListener("scroll", updateActiveId, { passive: true });
    return () => window.removeEventListener("scroll", updateActiveId);
  }, [headings]);

  if (headings.length === 0) return null;

  return (
    <nav
      ref={navRef}
      className="hidden text-sm lg:block"
      aria-label="Table of contents"
    >
      <p className="mb-2 text-sm text-subdued">Table of Contents</p>
      <ol className="space-y-1 text-sm">
        {headings.map((heading, index) => {
          const isActive = activeId === heading.id;
          const label =
            lang === "zh"
              ? heading.textZh || heading.textEn || heading.text
              : heading.textEn || heading.text;
          const number = headings.slice(0, index + 1).filter((item) => item.level === 2).length;
          return (
            <li
              key={heading.id}
              className={cn(
                "relative pl-0",
                heading.level === 3 && "pl-4"
              )}
            >
              <Link
                href={`#${heading.id}`}
                className={cn(
                  "block py-0.5 text-subdued transition-colors hover:text-ink",
                  isActive && "text-ink"
                )}
              >
                {heading.level === 2 ? `${number}. ` : null}
                {label}
              </Link>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
