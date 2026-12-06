"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import { Search, FileText, FolderGit2, Home } from "lucide-react";
import { localeFromPath, localizedPath, type SiteLocale } from "@/lib/locale";
import { pickBilingualTitle } from "@/lib/blog-lang";

export const OPEN_COMMAND_PALETTE_EVENT = "command-palette:open";

type PaletteItem = {
  id: string;
  title: string;
  subtitle?: string;
  href: string;
  kind: "page" | "note" | "project";
};

export type CommandPaletteData = {
  notes: { slug: string; title: string }[];
  projects: { slug: string; title: string }[];
};

const KIND_ICON = {
  page: Home,
  note: FileText,
  project: FolderGit2,
} as const;

function buildItems(locale: SiteLocale, data: CommandPaletteData): PaletteItem[] {
  const hk = locale === "hk";
  const pages: PaletteItem[] = [
    { id: "home", title: hk ? "首頁" : "Home", href: localizedPath(locale, "/"), kind: "page" },
    { id: "resume", title: hk ? "履歷" : "Resume", href: localizedPath(locale, "/resume"), kind: "page" },
    { id: "notes", title: hk ? "筆記" : "Notes", href: localizedPath(locale, "/blog"), kind: "page" },
    { id: "projects", title: hk ? "項目" : "Projects", href: localizedPath(locale, "/projects"), kind: "page" },
  ];

  const notes: PaletteItem[] = data.notes.map((note) => ({
    id: `note-${note.slug}`,
    title: pickBilingualTitle(note.title, hk ? "zh" : "en"),
    subtitle: hk ? "筆記" : "Note",
    href: localizedPath(locale, `/blog/${note.slug}`),
    kind: "note",
  }));

  const projects: PaletteItem[] = data.projects.map((project) => ({
    id: `project-${project.slug}`,
    title: pickBilingualTitle(project.title, hk ? "zh" : "en"),
    subtitle: hk ? "項目" : "Project",
    href: localizedPath(locale, `/projects/${project.slug}`),
    kind: "project",
  }));

  return [...pages, ...notes, ...projects];
}

export function CommandPalette({ data }: { data: CommandPaletteData }) {
  const router = useRouter();
  const pathname = usePathname();
  const locale = localeFromPath(pathname ?? "/en");
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const allItems = useMemo(() => buildItems(locale, data), [locale, data]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allItems.slice(0, 8);
    return allItems
      .filter((item) => item.title.toLowerCase().includes(q))
      .slice(0, 8);
  }, [allItems, query]);

  function openPalette() {
    setQuery("");
    setActiveIndex(0);
    setOpen(true);
    requestAnimationFrame(() => inputRef.current?.focus());
  }

  function closePalette() {
    setOpen(false);
  }

  function handleQueryChange(value: string) {
    setQuery(value);
    setActiveIndex(0);
  }

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      const isMeta = event.metaKey || event.ctrlKey;
      if (isMeta && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((value) => {
          if (value) return false;
          setQuery("");
          setActiveIndex(0);
          requestAnimationFrame(() => inputRef.current?.focus());
          return true;
        });
        return;
      }
      if (event.key === "Escape") {
        setOpen(false);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    function handleOpenEvent() {
      openPalette();
    }
    window.addEventListener(OPEN_COMMAND_PALETTE_EVENT, handleOpenEvent);
    return () => window.removeEventListener(OPEN_COMMAND_PALETTE_EVENT, handleOpenEvent);
  }, []);

  function go(item: PaletteItem) {
    closePalette();
    router.push(item.href);
  }

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-start justify-center bg-black/50 p-4 pt-[12vh] backdrop-blur-sm"
      onClick={closePalette}
    >
      <div
        role="dialog"
        aria-modal="true"
        className="w-full max-w-md overflow-hidden rounded-2xl border border-stroke bg-card shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center gap-2 border-b border-stroke px-4 py-3">
          <Search className="size-4 shrink-0 text-subdued" />
          <input
            ref={inputRef}
            value={query}
            onChange={(event) => handleQueryChange(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "ArrowDown") {
                event.preventDefault();
                setActiveIndex((index) => Math.min(index + 1, results.length - 1));
              } else if (event.key === "ArrowUp") {
                event.preventDefault();
                setActiveIndex((index) => Math.max(index - 1, 0));
              } else if (event.key === "Enter" && results[activeIndex]) {
                event.preventDefault();
                go(results[activeIndex]);
              }
            }}
            placeholder={locale === "hk" ? "搜尋頁面、筆記、項目…" : "Search pages, notes, projects…"}
            className="w-full bg-transparent text-sm font-semibold text-ink outline-none placeholder:text-subdued placeholder:font-normal"
          />
          <kbd className="label-mono shrink-0 rounded-md border border-stroke px-1.5 py-0.5 text-[10px] text-subdued">
            esc
          </kbd>
        </div>
        <ul className="max-h-80 overflow-y-auto p-2">
          {results.length === 0 ? (
            <li className="px-3 py-6 text-center text-sm text-subdued">
              {locale === "hk" ? "搵唔到結果。" : "No results."}
            </li>
          ) : (
            results.map((item, index) => {
              const Icon = KIND_ICON[item.kind];
              const active = index === activeIndex;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onMouseEnter={() => setActiveIndex(index)}
                    onClick={() => go(item)}
                    className={`flex w-full cursor-pointer items-center gap-3 rounded-lg px-3 py-2 text-left text-sm font-semibold text-ink transition-colors ${
                      active ? "bg-accent/20" : "hover:bg-alpha"
                    }`}
                  >
                    <Icon className="size-4 shrink-0 text-subdued" />
                    <span className="min-w-0 flex-1 truncate">{item.title}</span>
                    {item.subtitle ? (
                      <span className="shrink-0 text-xs font-medium text-subdued">
                        {item.subtitle}
                      </span>
                    ) : null}
                  </button>
                </li>
              );
            })
          )}
        </ul>
      </div>
    </div>
  );
}

export function CommandPaletteTrigger({ label }: { label: string }) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(OPEN_COMMAND_PALETTE_EVENT))}
      className="label-mono inline-flex cursor-pointer items-center gap-2 text-subdued transition-colors hover:text-ink"
    >
      <Search className="size-3.5" />
      {label}
      <kbd className="hidden rounded-md border border-current/30 px-1.5 py-0.5 text-[10px] lg:inline">
        ⌘K
      </kbd>
    </button>
  );
}