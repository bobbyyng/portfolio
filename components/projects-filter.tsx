"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useBlogLang } from "@/components/blog-lang";
import { pickBilingualTitle } from "@/lib/blog-lang";
import { localeFromPath, localizedPath } from "@/lib/locale";

export interface ProjectListItem {
  slug: string;
  title: string;
  tags: string[];
}

function ProjectRow({ project }: { project: ProjectListItem }) {
  const pathname = usePathname();
  const { lang } = useBlogLang();

  return (
    <li>
      <Link
        href={localizedPath(localeFromPath(pathname), `/projects/${project.slug}`)}
        className="block rounded-md px-1.5 py-0.5 font-semibold text-ink hover:bg-alpha"
      >
        {pickBilingualTitle(project.title, lang)}
      </Link>
    </li>
  );
}

export function ProjectsFilter({ projects }: { projects: ProjectListItem[] }) {
  const pathname = usePathname();
  const hk = localeFromPath(pathname) === "hk";

  if (projects.length === 0) {
    return <p className="text-subdued">{hk ? "還沒有項目。" : "No projects yet."}</p>;
  }

  const groups = new Map<string, ProjectListItem[]>();
  for (const project of projects) {
    const key = project.tags[0] ?? (hk ? "項目" : "Projects");
    const list = groups.get(key) ?? [];
    list.push(project);
    groups.set(key, list);
  }

  return (
    <div className="flex flex-col gap-6">
      {Array.from(groups.entries()).map(([tag, items]) => (
        <section key={tag} className="space-y-1">
          <h2 className="flex items-center gap-2 font-semibold text-ink">
            <span className="inline-block size-2.5 rounded-[2px] bg-[#86ced1]" />
            {tag}
            <sup className="text-subdued">{items.length}</sup>
          </h2>
          <ul className="ml-4 list-disc">
            {items.map((project) => (
              <ProjectRow key={project.slug} project={project} />
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
