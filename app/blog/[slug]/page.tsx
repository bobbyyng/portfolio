import type { Metadata } from "next";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { getBlogPostBySlug, getAllBlogSlugs, extractHeadings } from "@/lib/blog";
import { pickBilingual } from "@/lib/blog-lang";
import { localeFromPath, localizedPath, type SiteLocale } from "@/lib/locale";
import { createPageMetadata, siteConfig } from "@/lib/site";
import { MDXRemote } from "next-mdx-remote/rsc";
import { createMDXComponents } from "@/components/mdx-components";
import { PageFrame } from "@/components/page-frame";
import { SiteRail } from "@/components/site-rail";
import { ArticleAside } from "@/components/article-aside";
import remarkGfm from "remark-gfm";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = getAllBlogSlugs();
  return slugs.map((slug) => ({ slug }));
}

function tagsForLocale(tags: string[] | undefined, locale: SiteLocale): string[] | undefined {
  if (!tags?.length) return undefined;
  const lang = locale === "hk" ? "zh" : "en";
  const picked = tags
    .map((tag) => pickBilingual(tag, lang) ?? tag)
    .filter((tag) => locale === "hk" || !/^[\u3400-\u9fff]/.test(tag));
  return picked.length ? picked : undefined;
}

export async function generateBlogMetadata(
  slug: string,
  locale: SiteLocale
): Promise<Metadata> {
  const post = getBlogPostBySlug(slug);
  if (!post) return {};

  const lang = locale === "hk" ? "zh" : "en";
  const { title, summary, date, tags, coverImage } = post.metadata;
  const localizedTitle = pickBilingual(title, lang) ?? title;
  const localizedSummary = pickBilingual(summary ?? title, lang) ?? localizedTitle;

  return createPageMetadata({
    title: localizedTitle,
    description: localizedSummary,
    path: localizedPath(locale, `/blog/${slug}`),
    image: coverImage ?? undefined,
    imageAlt: localizedTitle,
    type: "article",
    publishedTime: date,
    tags: tagsForLocale(tags, locale),
  });
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  return generateBlogMetadata(slug, "en");
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const headings = extractHeadings(post.content);
  const pathname = (await headers()).get("x-pathname") ?? `/en/blog/${slug}`;
  const locale = localeFromPath(pathname);
  const lang = locale === "hk" ? "zh" : "en";
  const articleTitle = pickBilingual(post.metadata.title, lang) ?? post.metadata.title;
  const articleDescription =
    pickBilingual(post.metadata.summary ?? post.metadata.title, lang) ?? articleTitle;
  const articleUrl = new URL(localizedPath(locale, `/blog/${slug}`), siteConfig.url).toString();
  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: articleTitle,
    description: articleDescription,
    inLanguage: locale === "hk" ? "zh-HK" : "en",
    datePublished: post.metadata.date,
    mainEntityOfPage: articleUrl,
    author: { "@type": "Person", name: "Bobby Yeung", url: siteConfig.url.origin },
  };

  return (
    <PageFrame
      rail={
        <SiteRail
          secondary={
            <ArticleAside
              title={post.metadata.title}
              category={post.metadata.tags?.[0]}
              tags={tagsForLocale(post.metadata.tags, locale)}
              summary={post.metadata.summary}
              headings={headings}
            />
          }
        />
      }
    >
      <article>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
        />
        <MDXRemote
          source={post.content}
          components={createMDXComponents()}
          options={{
            blockJS: false,
            mdxOptions: {
              remarkPlugins: [remarkGfm],
            },
          }}
        />
      </article>
    </PageFrame>
  );
}
