"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  type ReactNode,
} from "react";
import { type BlogLang } from "@/lib/blog-lang";
import { localeFromPath } from "@/lib/locale";
import { cn } from "@/lib/utils";
import { usePathname } from "next/navigation";

type BlogLangContextValue = {
  lang: BlogLang;
  setLang: (lang: BlogLang) => void;
};

const BlogLangContext = createContext<BlogLangContextValue | null>(null);

function langFromPath(pathname: string): BlogLang {
  return localeFromPath(pathname) === "hk" ? "zh" : "en";
}

export function BlogLangProvider({
  children,
  forceLang,
}: {
  children: ReactNode;
  forceLang?: BlogLang;
}) {
  const pathname = usePathname();
  const lang = forceLang ?? langFromPath(pathname);
  const setLang = useCallback(() => {}, []);
  const value = useMemo(() => ({ lang, setLang }), [lang, setLang]);

  return (
    <BlogLangContext.Provider value={value}>{children}</BlogLangContext.Provider>
  );
}

export function useBlogLang(): BlogLangContextValue {
  const pathname = usePathname();
  const ctx = useContext(BlogLangContext);
  if (!ctx) {
    return {
      lang: langFromPath(pathname),
      setLang: () => {},
    };
  }
  return ctx;
}

export function BlogLangToggle({ className }: { className?: string }) {
  const { lang, setLang } = useBlogLang();

  return (
    <div
      role="group"
      aria-label="Blog language"
      className={cn(
        "inline-flex items-center rounded-full border border-border bg-background/60 p-0.5 label-mono text-xs",
        className
      )}
    >
      {(
        [
          { id: "en", label: "EN" },
          { id: "zh", label: "中文" },
        ] as const
      ).map((opt) => {
        const active = lang === opt.id;
        return (
          <button
            key={opt.id}
            type="button"
            onClick={() => setLang(opt.id)}
            aria-pressed={active}
            className={cn(
              "cursor-pointer rounded-full px-2.5 py-1 transition-colors",
              active
                ? "bg-foreground text-background"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
