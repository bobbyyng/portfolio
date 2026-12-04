"use client";

import Link from "next/link";
import { PageFrame } from "@/components/page-frame";
import { SectionRail } from "@/components/site-chrome";

const links = [
  { href: "/", label: "Home" },
  { href: "/resume", label: "Resume" },
  { href: "/blog", label: "Notes" },
  { href: "/projects", label: "Projects" },
];

export function NotFoundContent() {
  return (
    <PageFrame
      rail={
        <SectionRail
          backHref="/"
          title="Not found"
          description="This page is not on the site."
        />
      }
    >
      <ul className="ml-4 list-disc">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="font-semibold text-ink underline decoration-ink/25 underline-offset-4 hover:decoration-ink/50"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </PageFrame>
  );
}
