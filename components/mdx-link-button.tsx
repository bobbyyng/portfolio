"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { pickBilingual } from "@/lib/blog-lang";
import { useBlogLang } from "@/components/blog-lang";

interface LinkButtonProps {
  /** Path under the site root, e.g. `/blog/school-admission-infrastructure-upgrade`. */
  path?: string;
  /** Bilingual label, `English · 中文`. */
  label?: string;
  children?: ReactNode;
  [key: string]: unknown;
}

/** Button linking to another page, keeping the current locale (`/hk` or root). */
export function LinkButton({ path = "#", label = "" }: LinkButtonProps) {
  const { lang } = useBlogLang();
  const pathname = usePathname();
  const isHk = pathname?.startsWith("/hk") ?? lang === "zh";
  const href = `${isHk ? "/hk" : ""}${path}`;

  return (
    <div className="my-6">
      <Link
        href={href}
        className="inline-flex items-center gap-2 rounded-lg border border-stroke bg-ink px-4 py-2 text-sm font-semibold text-canvas transition-opacity hover:opacity-80"
      >
        {pickBilingual(label, lang) ?? label}
        <span aria-hidden>→</span>
      </Link>
    </div>
  );
}
