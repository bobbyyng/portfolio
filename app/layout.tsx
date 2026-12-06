import type { Viewport } from "next";
import { Geist_Mono, Manrope } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { HtmlLang } from "@/components/html-lang";
import { CommandPalette } from "@/components/command-palette";
import { rootMetadata, siteConfig } from "@/lib/site";
import profile from "@/content/profile.json";
import { getAllBlogPosts } from "@/lib/blog";
import { getAllProjects } from "@/lib/projects";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = rootMetadata;

export const viewport: Viewport = {
  themeColor: "#121212",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const commandPaletteData = {
    notes: getAllBlogPosts().map((post) => ({ slug: post.slug, title: post.metadata.title })),
    projects: getAllProjects().map((project) => ({
      slug: project.slug,
      title: String(project.metadata.title),
    })),
  };

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        name: "Bobby Yeung",
        url: siteConfig.url.origin,
        jobTitle: "Software Developer",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Hong Kong",
        },
        email: profile.contact.email,
        sameAs: [profile.contact.github, profile.contact.linkedin],
      },
      {
        "@type": "WebSite",
        name: "Bobby Yeung",
        url: siteConfig.url.origin,
        inLanguage: ["en", "zh-HK"],
      },
    ],
  };

  return (
    <html lang="en" className={`dark ${manrope.variable} ${geistMono.variable}`} suppressHydrationWarning>
      <body suppressHydrationWarning className="antialiased">
        <HtmlLang />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        <CommandPalette data={commandPaletteData} />
        <Analytics />
      </body>
    </html>
  );
}
