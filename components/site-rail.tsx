import { HomeRail } from "@/components/site-chrome";
import { getAllBlogPosts } from "@/lib/blog";
import { getAllProjects } from "@/lib/projects";

export function SiteRail() {
  return (
    <HomeRail
      noteCount={getAllBlogPosts().length}
      projectCount={getAllProjects().length}
    />
  );
}
