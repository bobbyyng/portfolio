import Link from "next/link";
import { PageFrame } from "@/components/page-frame";
import { SiteRail } from "@/components/site-rail";

const links = [
  { href: "/en", label: "Home" },
  { href: "/en/resume", label: "Resume" },
  { href: "/en/blog", label: "Notes" },
  { href: "/en/projects", label: "Projects" },
];

export function NotFoundContent() {
  return (
    <PageFrame rail={<SiteRail />}>
      <h1 className="text-lg font-semibold tracking-tight text-ink">Not found</h1>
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
