import type { MetadataRoute } from "next";
import { getAllBlogPosts } from "@/lib/blog";
import { localizedPath, type SiteLocale } from "@/lib/locale";
import { getAllProjects } from "@/lib/projects";
import { languageAlternates, siteConfig } from "@/lib/site";

type ChangeFrequency = NonNullable<MetadataRoute.Sitemap[number]["changeFrequency"]>;

function localizedEntries(
  path: string,
  options: {
    lastModified?: Date;
    changeFrequency: ChangeFrequency;
    priority: number;
  }
): MetadataRoute.Sitemap {
  const languages = languageAlternates(path);
  const absoluteLanguages = Object.fromEntries(
    Object.entries(languages).map(([code, href]) => [
      code,
      new URL(href, siteConfig.url).toString(),
    ])
  );

  return (["en", "hk"] as SiteLocale[]).map((locale) => ({
    url: new URL(localizedPath(locale, path), siteConfig.url).toString(),
    lastModified: options.lastModified,
    changeFrequency: options.changeFrequency,
    priority: options.priority,
    alternates: { languages: absoluteLanguages },
  }));
}

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    ...localizedEntries("/", { changeFrequency: "monthly", priority: 1 }),
    ...localizedEntries("/resume", { changeFrequency: "monthly", priority: 0.8 }),
    ...localizedEntries("/projects", { changeFrequency: "monthly", priority: 0.8 }),
    ...localizedEntries("/blog", { changeFrequency: "weekly", priority: 0.8 }),
  ];

  const projectRoutes = getAllProjects().flatMap((project) =>
    localizedEntries(`/projects/${project.slug}`, {
      changeFrequency: "monthly",
      priority: 0.7,
    })
  );

  const blogRoutes = getAllBlogPosts().flatMap((post) =>
    localizedEntries(`/blog/${post.slug}`, {
      lastModified: post.metadata.date ? new Date(post.metadata.date) : undefined,
      changeFrequency: "monthly",
      priority: 0.6,
    })
  );

  return [...staticRoutes, ...projectRoutes, ...blogRoutes];
}
