"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Plus } from "lucide-react";
import profile from "@/content/profile.json";
import profileHk from "@/content/profile.hk.json";
import { localeFromPath, localizedPath, stripLocale } from "@/lib/locale";

const NAV = [
  { path: "/", en: "Home", hk: "首頁" },
  { path: "/resume", en: "Resume", hk: "履歷" },
  { path: "/blog", en: "Notes", hk: "筆記" },
  { path: "/projects", en: "Projects", hk: "項目" },
] as const;

export function HomeRail({
  noteCount,
  projectCount,
  secondary,
}: {
  noteCount?: number;
  projectCount?: number;
  secondary?: ReactNode;
}) {
  const pathname = usePathname();
  const locale = localeFromPath(pathname);
  const copy = locale === "hk" ? profileHk : profile;
  const plainPath = stripLocale(pathname);

  const active = (path: string) => {
    if (path === "/") return plainPath === "/";
    return plainPath === path || plainPath.startsWith(`${path}/`);
  };

  return (
    <div className="lg:contents">
      <div className="min-w-0 space-y-5 [overflow-anchor:none] lg:sticky lg:top-0 lg:h-dvh lg:p-5">
        <div className="space-y-1">
          <Link href={localizedPath(locale, "/")} className="block font-semibold text-ink">
            {copy.name}
          </Link>
          <p className="font-medium text-subdued">{copy.title}</p>
        </div>
        <div className="flex items-center gap-3 text-sm font-semibold">
          <Link
            href={localizedPath("en", plainPath)}
            className={locale === "en" ? "text-ink" : "text-subdued hover:text-ink"}
          >
            EN
          </Link>
          <Link
            href={localizedPath("hk", plainPath)}
            className={locale === "hk" ? "text-ink" : "text-subdued hover:text-ink"}
          >
            香港
          </Link>
        </div>
      </div>
      <div className="mt-8 flex min-w-0 flex-col gap-4 [overflow-anchor:none] lg:sticky lg:top-0 lg:mt-0 lg:h-dvh lg:overflow-y-auto lg:overscroll-contain lg:p-5">
        {secondary ? (
          <>
            <Link
              href={localizedPath(locale, "/")}
              className="text-sm text-subdued transition-colors hover:text-ink"
            >
              {locale === "hk" ? "返回" : "Back"}
            </Link>
            {secondary}
          </>
        ) : (
          <>
            <nav>
              <ul className="flex flex-col gap-px">
                {NAV.map((link) => (
                  <li key={link.path}>
                    <Link
                      href={localizedPath(locale, link.path)}
                      className={`font-semibold transition-colors hover:text-ink ${
                        active(link.path) ? "text-ink" : "text-subdued"
                      }`}
                    >
                      {locale === "hk" ? link.hk : link.en}
                      {link.path === "/blog" && noteCount != null ? (
                        <sup className="ml-1 text-subdued">{noteCount}</sup>
                      ) : null}
                      {link.path === "/projects" && projectCount != null ? (
                        <sup className="ml-1 text-subdued">{projectCount}</sup>
                      ) : null}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <ul className="flex flex-col gap-px">
              <li>
                <a
                  href={profile.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-subdued transition-colors hover:text-ink"
                >
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href={profile.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-subdued transition-colors hover:text-ink"
                >
                  LinkedIn
                </a>
              </li>
            </ul>
          </>
        )}
      </div>
    </div>
  );
}

function dockLabel(pathname: string) {
  const locale = localeFromPath(pathname);
  const plain = stripLocale(pathname);
  const labels =
    locale === "hk"
      ? { home: "首頁", resume: "履歷", notes: "筆記", projects: "項目", site: "網站" }
      : { home: "home", resume: "resume", notes: "notes", projects: "projects", site: "site" };
  if (plain === "/") return labels.home;
  if (plain.startsWith("/resume")) return labels.resume;
  if (plain.startsWith("/blog")) return labels.notes;
  if (plain.startsWith("/projects")) return labels.projects;
  return labels.site;
}

export function SiteDock() {
  const pathname = usePathname();

  return (
    <div className="fixed bottom-4 left-4 z-40 inline-flex items-center gap-2 rounded-full bg-[#2a2a2a] py-1 pl-1 pr-1.5 text-sm font-semibold text-white shadow-md">
      <img
        src="/icon.png"
        alt=""
        className="size-7 rounded-full object-cover"
      />
      <span>bobby / {dockLabel(pathname)}</span>
      <button
        type="button"
        aria-label={localeFromPath(pathname) === "hk" ? "回到頂部" : "Back to top"}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="inline-flex size-7 cursor-pointer items-center justify-center rounded-full bg-white/10"
      >
        <Plus className="size-4" />
      </button>
    </div>
  );
}
