"use client";

import type { ReactNode } from "react";
import { useBlogLang } from "@/components/blog-lang";
import { pickBilingual } from "@/lib/blog-lang";

interface ProsConsProps {
  pros?: string[];
  cons?: string[];
  children?: ReactNode;
  [key: string]: unknown;
}

/** Two-column pros / cons list. Items support `English · 中文` labels. */
export function ProsCons({ pros = [], cons = [] }: ProsConsProps) {
  const { lang } = useBlogLang();
  const label = (item: string) => pickBilingual(item, lang) ?? item;
  const heading = lang === "zh" ? { pros: "優點", cons: "缺點" } : { pros: "Pros", cons: "Cons" };

  return (
    <div className="my-6 grid gap-4 md:grid-cols-2">
      <div className="rounded-xl border border-stroke bg-alpha/40 p-4">
        <p className="mb-3 text-sm font-semibold text-ink">{heading.pros}</p>
        <ul className="space-y-2 text-sm leading-6 text-body">
          {pros.map((item) => (
            <li key={item} className="flex gap-2">
              <span aria-hidden className="text-[#86ced1]">+</span>
              <span>{label(item)}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="rounded-xl border border-stroke bg-alpha/40 p-4">
        <p className="mb-3 text-sm font-semibold text-ink">{heading.cons}</p>
        <ul className="space-y-2 text-sm leading-6 text-body">
          {cons.map((item) => (
            <li key={item} className="flex gap-2">
              <span aria-hidden className="text-[#86ced1]">−</span>
              <span>{label(item)}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
