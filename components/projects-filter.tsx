"use client";

import { useMemo, useState, useCallback, useTransition } from "react";
import Link from "next/link";
import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { ArrowUpDown } from "lucide-react";
import {
  SearchInput,
  TagPills,
  type TagOption,
} from "@/components/list-filter-controls";
import { cn } from "@/lib/utils";
import { localeFromPath, localizedPath } from "@/lib/locale";

export interface ProjectListItem {
  slug: string;
  title: string;
  description?: string;
  tags: string[];
  dateRange: string | null;
  startDate?: string | null;
  sorting?: number;
  cover?: string | null;
}

type SortOrder = "default" | "newest" | "oldest" | "az";

export type ProjectTagOption = TagOption;

function ProjectRow({ project }: { project: ProjectListItem }) {
  const pathname = usePathname();
  const tag = project.tags[0];
  return (
    <li>
      <Link
        href={localizedPath(localeFromPath(pathname), `/projects/${project.slug}`)}
        className="block rounded-md px-1.5 py-0.5 font-semibold text-ink hover:bg-alpha"
      >
        <span>{project.title}</span>
        {tag ? (
          <span className="ml-2 inline-block bg-alpha px-1.5 py-px text-[12px] font-semibold text-body/80">
            {tag}
          </span>
        ) : null}
      </Link>
    </li>
  );
}

const SORT_OPTIONS: { value: SortOrder; label: string }[] = [
  { value: "default", label: "Default" },
  { value: "newest", label: "Newest first" },
  { value: "oldest", label: "Oldest first" },
  { value: "az", label: "A – Z" },
];

function SortControl({
  value,
  onChange,
}: {
  value: SortOrder;
  onChange: (v: SortOrder) => void;
}) {
  const hk = localeFromPath(usePathname()) === "hk";
  const labels: Record<SortOrder, string> = hk
    ? { default: "預設", newest: "最新", oldest: "最舊", az: "A–Z" }
    : { default: "Default", newest: "Newest first", oldest: "Oldest first", az: "A – Z" };
  return (
    <div className="flex items-center gap-2">
      <ArrowUpDown className="w-3.5 h-3.5 text-muted-foreground shrink-0" />
      <div className="flex items-center gap-1">
        {SORT_OPTIONS.map((opt) => (
          <button
            key={opt.value}
            type="button"
            onClick={() => onChange(opt.value)}
            className={cn(
              "label-mono rounded-full border px-3 py-1 text-xs transition-colors cursor-pointer",
              value === opt.value
                ? "border-foreground bg-foreground text-background"
                : "border-border bg-background/60 text-muted-foreground hover:border-foreground/40 hover:text-foreground"
            )}
          >
            {labels[opt.value]}
          </button>
        ))}
      </div>
    </div>
  );
}

export function ProjectsFilter({
  projects,
  tagOptions,
}: {
  projects: ProjectListItem[];
  tagOptions: ProjectTagOption[];
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [, startTransition] = useTransition();

  const initialQuery = searchParams.get("q") ?? "";
  const initialTags = searchParams.getAll("tag");
  const initialSort = (searchParams.get("sort") as SortOrder) ?? "default";

  const [query, setQuery] = useState(initialQuery);
  const [selectedTags, setSelectedTags] = useState<string[]>(initialTags);
  const [sortOrder, setSortOrder] = useState<SortOrder>(initialSort);

  const pushUrl = useCallback(
    (q: string, tags: string[], sort: SortOrder) => {
      const params = new URLSearchParams();
      if (q.trim()) params.set("q", q.trim());
      tags.forEach((t) => params.append("tag", t));
      if (sort !== "default") params.set("sort", sort);
      const qs = params.toString();
      startTransition(() => {
        router.replace(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
      });
    },
    [router, pathname]
  );

  const handleQueryChange = (v: string) => {
    setQuery(v);
    pushUrl(v, selectedTags, sortOrder);
  };

  const handleToggleTag = (tag: string) => {
    const next = selectedTags.includes(tag)
      ? selectedTags.filter((t) => t !== tag)
      : [...selectedTags, tag];
    setSelectedTags(next);
    pushUrl(query, next, sortOrder);
  };

  const handleClearTags = () => {
    setSelectedTags([]);
    pushUrl(query, [], sortOrder);
  };

  const handleSortChange = (v: SortOrder) => {
    setSortOrder(v);
    pushUrl(query, selectedTags, v);
  };

  const filtered = useMemo(() => {
    let result = projects;

    if (selectedTags.length > 0) {
      result = result.filter((project) =>
        selectedTags.some((tag) =>
          project.tags.some((t) => t.toLowerCase() === tag.toLowerCase())
        )
      );
    }

    const q = query.trim().toLowerCase();
    if (q) {
      result = result.filter(
        (project) =>
          project.title.toLowerCase().includes(q) ||
          project.description?.toLowerCase().includes(q) ||
          project.tags.some((tag) => tag.toLowerCase().includes(q))
      );
    }

    if (sortOrder === "newest") {
      result = [...result].sort((a, b) => {
        const aYear = parseInt(a.startDate ?? "0", 10);
        const bYear = parseInt(b.startDate ?? "0", 10);
        return bYear - aYear;
      });
    } else if (sortOrder === "oldest") {
      result = [...result].sort((a, b) => {
        const aYear = parseInt(a.startDate ?? "0", 10);
        const bYear = parseInt(b.startDate ?? "0", 10);
        return aYear - bYear;
      });
    } else if (sortOrder === "az") {
      result = [...result].sort((a, b) =>
        a.title.localeCompare(b.title)
      );
    }

    return result;
  }, [projects, query, selectedTags, sortOrder]);

  const filterKey = `${query}-${selectedTags.join(",")}-${sortOrder}`;
  const hasActiveFilters = query.trim().length > 0 || selectedTags.length > 0;

  return (
    <div className="space-y-8">
      <div className="space-y-5">
        <SearchInput
          value={query}
          onChange={handleQueryChange}
          placeholder={
            localeFromPath(pathname) === "hk" ? "搜尋項目" : "Search projects by title or tag…"
          }
        />
        <TagPills
          tags={tagOptions}
          selectedTags={selectedTags}
          onToggle={handleToggleTag}
          onClear={handleClearTags}
        />
        <SortControl value={sortOrder} onChange={handleSortChange} />
      </div>

      <p className="text-sm text-subdued">
        {localeFromPath(pathname) === "hk"
          ? `${filtered.length}／${projects.length}`
          : `${filtered.length} of ${projects.length}`}
      </p>

      {filtered.length === 0 ? (
        <p className="text-subdued">
          {hasActiveFilters ? "No projects match." : "No projects yet."}
        </p>
      ) : (
        <ul key={filterKey} className="ml-4 list-disc">
          {filtered.map((project) => (
            <ProjectRow key={project.slug} project={project} />
          ))}
        </ul>
      )}
    </div>
  );
}
