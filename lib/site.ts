import type { Metadata } from "next";
import { localizedPath, stripLocale, type SiteLocale } from "@/lib/locale";

const siteName = "Bobby Yeung";

const siteDescription =
  "Software developer building AI/RAG agents, scalable RESTful services and internal platforms.";

function getSiteUrl(): URL {
  const url =
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_URL
      ? `https://${process.env.VERCEL_URL}`
      : "http://localhost:3000");

  return new URL(url);
}

export const siteConfig = {
  name: siteName,
  description: siteDescription,
  url: getSiteUrl(),
};

type CreatePageMetadataOptions = {
  title: string;
  description?: string;
  path?: string;
  image?: string;
  imageAlt?: string;
  type?: "website" | "article";
  publishedTime?: string;
  tags?: string[];
  /** Pair this URL with its other locale. Off for pages that are not translated. */
  languages?: boolean;
  noIndex?: boolean;
};

function localeOf(path: string): SiteLocale {
  return path === "/hk" || path.startsWith("/hk/") ? "hk" : "en";
}

export function languageAlternates(path: string): Record<string, string> {
  const bare = stripLocale(path || "/");
  const en = localizedPath("en", bare);
  const hk = localizedPath("hk", bare);
  return {
    en,
    "zh-HK": hk,
    "x-default": en,
  };
}

export function createPageMetadata({
  title,
  description = siteDescription,
  path = "",
  image,
  imageAlt = title,
  type = "website",
  publishedTime,
  tags,
  languages = true,
  noIndex = false,
}: CreatePageMetadataOptions): Metadata {
  const canonical = path || "/";
  const url = new URL(canonical, siteConfig.url).toString();
  const locale = localeOf(canonical);

  return {
    title,
    description,
    alternates: {
      canonical,
      ...(languages ? { languages: languageAlternates(canonical) } : {}),
    },
    openGraph: {
      title,
      description,
      url,
      siteName,
      locale: locale === "hk" ? "zh_HK" : "en_US",
      alternateLocale: locale === "hk" ? ["en_US"] : ["zh_HK"],
      type,
      ...(publishedTime ? { publishedTime } : {}),
      ...(tags?.length ? { tags } : {}),
      ...(image
        ? {
            images: [
              {
                url: image,
                alt: imageAlt,
              },
            ],
          }
        : {}),
    },
    twitter: {
      card: image ? "summary_large_image" : "summary",
      title,
      description,
      ...(image ? { images: [image] } : {}),
    },
    ...(noIndex
      ? { robots: { index: false, follow: false } }
      : {}),
  };
}

export const rootMetadata: Metadata = {
  metadataBase: siteConfig.url,
  title: {
    default: siteName,
    template: `%s | ${siteName}`,
  },
  description: siteDescription,
  alternates: {
    languages: languageAlternates("/en"),
  },
  openGraph: {
    type: "website",
    siteName,
    locale: "en_US",
    alternateLocale: ["zh_HK"],
    title: siteName,
    description: siteDescription,
    url: "/en",
  },
  twitter: {
    card: "summary",
    title: siteName,
    description: siteDescription,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: siteName,
  },
};
