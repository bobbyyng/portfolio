"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Moon, Plus, Sun } from "lucide-react";
import profile from "@/content/profile.json";

const NAV = [
  { href: "/", label: "Home" },
  { href: "/resume", label: "Resume" },
  { href: "/blog", label: "Notes" },
  { href: "/projects", label: "Projects" },
  { href: "/chat", label: "Chat" },
];

function applyTheme(theme: "dark" | "light") {
  document.documentElement.classList.toggle("dark", theme === "dark");
  localStorage.setItem("theme", theme);
}

export function ThemeControls() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    setTheme(document.documentElement.classList.contains("dark") ? "dark" : "light");
  }, []);

  return (
    <div className="flex items-center gap-1 text-subdued">
      <button
        type="button"
        aria-label="Light theme"
        onClick={() => {
          applyTheme("light");
          setTheme("light");
        }}
        className={`rounded-full p-2 transition-colors hover:text-ink ${theme === "light" ? "text-ink" : ""}`}
      >
        <Sun className="size-3.5" />
      </button>
      <button
        type="button"
        aria-label="Dark theme"
        onClick={() => {
          applyTheme("dark");
          setTheme("dark");
        }}
        className={`rounded-full p-2 transition-colors hover:text-ink ${theme === "dark" ? "text-ink" : ""}`}
      >
        <Moon className="size-3.5" />
      </button>
    </div>
  );
}

export function HomeRail() {
  const pathname = usePathname();

  const active = (href: string) =>
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <div className="lg:contents">
      <div className="min-w-0 space-y-5 lg:sticky lg:top-0 lg:h-dvh lg:p-5">
        <div className="space-y-1">
          <Link href="/" className="block font-semibold text-ink">
            {profile.name}
          </Link>
          <p className="font-medium text-subdued">{profile.title}</p>
        </div>
        <ThemeControls />
      </div>
      <div className="mt-8 flex min-w-0 flex-col gap-8 lg:sticky lg:top-0 lg:mt-0 lg:h-dvh lg:p-5">
        <nav>
          <ul className="flex flex-col gap-px">
            {NAV.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                className={`font-semibold transition-colors hover:text-ink ${
                  active(link.href) ? "text-ink" : "text-subdued"
                }`}
                >
                  {link.label}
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
      </div>
    </div>
  );
}

export function SectionRail({
  backHref,
  title,
  description,
  children,
}: {
  backHref: string;
  title?: string;
  description?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="space-y-3">
      <ThemeControls />
      <Link
        href={backHref}
        className="text-sm text-subdued transition-colors hover:text-ink"
      >
        Back
      </Link>
      {title ? (
        <h1 className="text-lg font-semibold leading-tight tracking-tight text-ink">
          {title}
        </h1>
      ) : null}
      {description ? (
        <p className="text-sm leading-snug text-subdued">{description}</p>
      ) : null}
      {children}
    </div>
  );
}

function dockLabel(pathname: string) {
  if (pathname === "/") return "home";
  if (pathname.startsWith("/resume")) return "resume";
  if (pathname.startsWith("/blog")) return "notes";
  if (pathname.startsWith("/projects")) return "projects";
  if (pathname.startsWith("/chat")) return "chat";
  return "site";
}

export function SiteDock() {
  const pathname = usePathname();

  return (
    <Link
      href="/chat"
      className="fixed bottom-4 left-4 z-40 inline-flex items-center gap-2 rounded-full bg-[#2a2a2a] py-1.5 pl-3 pr-1.5 text-sm font-semibold text-white shadow-md"
    >
      <span>bobby / {dockLabel(pathname)}</span>
      <span className="inline-flex size-7 items-center justify-center rounded-full bg-white/10">
        <Plus className="size-4" />
      </span>
    </Link>
  );
}
