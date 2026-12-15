"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import profile from "@/content/profile.json";
import profileHk from "@/content/profile.hk.json";
import { localeFromPath, localeSwitchPath, localizedPath, stripLocale } from "@/lib/locale";
import { OPEN_COMMAND_PALETTE_EVENT } from "@/components/command-palette";
import { CommandPaletteHint } from "@/components/command-palette-hint";
import { CopyEmailButton } from "@/components/copy-email-button";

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
  hideSecondaryOnMobile = false,
  backHref,
  backLabel,
}: {
  noteCount?: number;
  projectCount?: number;
  secondary?: ReactNode;
  hideSecondaryOnMobile?: boolean;
  /** Where the back link in the secondary rail goes. Defaults to the home page. */
  backHref?: string;
  backLabel?: string;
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
        <div className="space-y-2">
          <div className="space-y-1">
            <Link href={localizedPath(locale, "/")} className="block font-semibold text-ink">
              {copy.name}
            </Link>
            <p className="font-medium text-subdued">{copy.title}</p>
          </div>
          <CommandPaletteHint label={locale === "hk" ? "搜尋全站" : "to search"} />
        </div>
        <div className="hidden items-center gap-3 text-sm font-semibold lg:flex">
          <Link
            href={localeSwitchPath("en", plainPath)}
            className={locale === "en" ? "text-ink" : "text-subdued hover:text-ink"}
          >
            EN
          </Link>
          <Link
            href={localeSwitchPath("hk", plainPath)}
            className={locale === "hk" ? "text-ink" : "text-subdued hover:text-ink"}
          >
            繁體中文
          </Link>
        </div>
      </div>
      <div
        className={`${secondary && !hideSecondaryOnMobile ? "flex" : "hidden lg:flex"} mt-8 min-w-0 flex-col gap-4 [overflow-anchor:none] lg:sticky lg:top-0 lg:mt-0 lg:h-dvh lg:overflow-y-auto lg:overscroll-contain lg:p-5`}
      >
        {secondary ? (
          <>
            <Link
              href={backHref ?? localizedPath(locale, "/")}
              className="text-sm text-subdued transition-colors hover:text-ink"
            >
              {backLabel ?? (locale === "hk" ? "返回" : "Back")}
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
                      className={`link-accent inline-block pb-0.5 font-semibold transition-colors hover:text-ink ${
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
              <li>
                <CopyEmailButton
                  email={profile.contact.email}
                  copiedLabel={locale === "hk" ? "已複製" : "Copied"}
                  className="inline-flex items-center gap-1.5 text-subdued transition-colors hover:text-ink"
                />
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

export function SiteDock({
  noteCount,
  projectCount,
}: {
  noteCount?: number;
  projectCount?: number;
}) {
  const pathname = usePathname();
  const rootRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const locale = localeFromPath(pathname);
  const plainPath = stripLocale(pathname);
  const labels =
    locale === "hk"
      ? { language: "語言", social: "社交連結" }
      : { language: "Language", social: "Social" };

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;

    function onPointerDown(event: PointerEvent) {
      const root = rootRef.current;
      if (!root || !(event.target instanceof Node) || root.contains(event.target)) return;
      setOpen(false);
    }

    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [open]);

  const active = (path: string) => {
    if (path === "/") return plainPath === "/";
    return plainPath === path || plainPath.startsWith(`${path}/`);
  };

  return (
    <div ref={rootRef} className="fixed bottom-4 left-4 z-40 flex flex-col items-start gap-2">
      {open ? (
        <div className="w-72 rounded-2xl bg-[#2a2a2a] p-6 text-white shadow-md lg:hidden">
          <ul className="flex flex-col gap-2 text-2xl font-semibold leading-snug">
            {NAV.map((link) => (
              <li key={link.path}>
                <Link
                  href={localizedPath(locale, link.path)}
                  className={active(link.path) ? "text-white" : "text-white/45"}
                >
                  {locale === "hk" ? link.hk : link.en}
                  {link.path === "/blog" && noteCount != null ? (
                    <sup className="ml-1 text-sm font-normal text-white/45">{noteCount}</sup>
                  ) : null}
                  {link.path === "/projects" && projectCount != null ? (
                    <sup className="ml-1 text-sm font-normal text-white/45">{projectCount}</sup>
                  ) : null}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-white/45">{labels.language}</p>
          <div className="mt-2 flex items-center gap-4 text-lg font-semibold">
            <Link
              href={localeSwitchPath("en", plainPath)}
              className={locale === "en" ? "text-white" : "text-white/45"}
            >
              English
            </Link>
            <Link
              href={localeSwitchPath("hk", plainPath)}
              className={locale === "hk" ? "text-white" : "text-white/45"}
            >
              繁體中文
            </Link>
          </div>
          <p className="mt-6 text-sm text-white/45">{labels.social}</p>
          <p className="mt-2 text-lg font-semibold text-white/80">
            <a href={profile.contact.github} target="_blank" rel="noopener noreferrer" className="hover:text-white">
              GitHub
            </a>
            <span className="text-white/35"> / </span>
            <a href={profile.contact.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-white">
              LinkedIn
            </a>
          </p>
          <CopyEmailButton
            email={profile.contact.email}
            copiedLabel={locale === "hk" ? "已複製" : "Copied"}
            className="mt-2 inline-flex items-center gap-1.5 text-lg font-semibold text-white/80 hover:text-white"
          />
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              window.dispatchEvent(new Event(OPEN_COMMAND_PALETTE_EVENT));
            }}
            className="mt-6 inline-flex cursor-pointer items-center gap-2 text-sm font-semibold text-white/80 hover:text-white"
          >
            <span aria-hidden="true">⌘K</span>
            {locale === "hk" ? "快速搜尋" : "Quick search"}
          </button>
        </div>
      ) : null}
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
        className="inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-[#2a2a2a] py-1.5 pl-1.5 pr-4 text-base font-semibold text-white shadow-md lg:pointer-events-none lg:cursor-default lg:gap-2 lg:py-1 lg:pl-1 lg:pr-3 lg:text-sm"
      >
        <img src="/icon.png?v=circle" alt="" className="size-9 rounded-full object-cover lg:size-7" />
        <span>bobby / {dockLabel(pathname)}</span>
      </button>
    </div>
  );
}
