import type { ReactNode } from "react";
import { SiteDock } from "@/components/site-chrome";
import { getAllBlogPosts } from "@/lib/blog";
import { getAllProjects } from "@/lib/projects";

export function PageFrame({
  rail,
  children,
}: {
  rail: ReactNode;
  children: ReactNode;
}) {
  return (
    <>
      <div className="md:grid md:grid-cols-2 md:items-start lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,2fr)]">
        <aside className="print:hidden min-w-0 p-5 md:sticky md:top-0 md:h-dvh md:overflow-y-auto lg:contents">
          {rail}
        </aside>
        <div className="min-w-0 px-5 pb-28 md:pt-5 print:pb-0">
          <div className="grid w-full min-w-0 max-w-prose grid-cols-1 gap-8 text-body">
            {children}
          </div>
        </div>
      </div>
      <div className="print:hidden">
        <SiteDock
          noteCount={getAllBlogPosts().length}
          projectCount={getAllProjects().length}
        />
      </div>
    </>
  );
}
