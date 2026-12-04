import type { ReactNode } from "react";
import { HomeRail } from "@/components/site-chrome";
import { getAllBlogPosts } from "@/lib/blog";
import { getAllProjects } from "@/lib/projects";

export function SiteRail({
  secondary,
  hideSecondaryOnMobile = false,
}: {
  secondary?: ReactNode;
  hideSecondaryOnMobile?: boolean;
}) {
  return (
    <HomeRail
      noteCount={getAllBlogPosts().length}
      projectCount={getAllProjects().length}
      secondary={secondary}
      hideSecondaryOnMobile={hideSecondaryOnMobile}
    />
  );
}
