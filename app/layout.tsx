import type { Viewport } from "next";
import { headers } from "next/headers";
import { Geist_Mono, Manrope } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";
import { localeFromPath } from "@/lib/locale";
import { rootMetadata, siteConfig } from "@/lib/site";
import profile from "@/content/profile.json";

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

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const pathname = (await headers()).get("x-pathname") ?? "/en";
  const lang = localeFromPath(pathname) === "hk" ? "zh-HK" : "en";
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
    <html lang={lang} className={`dark ${manrope.variable} ${geistMono.variable}`} suppressHydrationWarning>
      <body suppressHydrationWarning className="antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
