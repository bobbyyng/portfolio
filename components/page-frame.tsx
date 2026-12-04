import type { ReactNode } from "react";
import { SiteDock, ThemeControls } from "@/components/site-chrome";

export function PageFrame({
  rail,
  children,
}: {
  rail: ReactNode;
  children: ReactNode;
}) {
  return (
    <>
      <div className="md:grid md:grid-cols-2 md:items-start">
        <aside className="flex flex-col gap-6 p-5 md:sticky md:top-0 md:h-dvh md:overflow-y-auto">
          <ThemeControls />
          {rail}
        </aside>
        <div className="min-w-0 px-5 pb-28 md:pt-5">
          <div className="grid w-full min-w-0 max-w-prose gap-8 text-body">
            {children}
          </div>
        </div>
      </div>
      <SiteDock />
    </>
  );
}
