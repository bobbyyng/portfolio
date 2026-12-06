import {
  CJK_RE,
  hasCjk,
  pickBilingual,
  pickBilingualTitle,
} from "@/lib/blog-lang";
import type { BlogPost } from "@/lib/blog";

/**
 * Remove quoted / code segments so intentional bilingual examples
 * (e.g. a search for “牛奶”) do not fail the English-surface lint.
 */
export function stripQuotedSegments(text: string): string {
  return text
    .replace(/`[^`]*`/g, " ")
    .replace(/"([^"\\]|\\.)*"/g, " ")
    .replace(/'([^'\\]|\\.)*'/g, " ")
    .replace(/[“”][^“”]*[“”]/g, " ")
    .replace(/[‘’][^‘’]*[‘’]/g, " ");
}

/** True when CJK remains after stripping quoted/code examples. */
export function hasUnexpectedCjk(text: string): boolean {
  return hasCjk(stripQuotedSegments(text));
}

/** Pull explicit English MDX props (`en=`, `en:`, `enLabel:`). */
export function extractExplicitEnStrings(content: string): string[] {
  const out: string[] = [];

  for (const match of content.matchAll(/\ben=(["'])([\s\S]*?)\1/g)) {
    out.push(match[2]);
  }
  for (const match of content.matchAll(/\ben:\s*(["'`])([\s\S]*?)\1/g)) {
    out.push(match[2]);
  }
  for (const match of content.matchAll(/\benLabel:\s*(["'`])([\s\S]*?)\1/g)) {
    out.push(match[2]);
  }

  return out.map((text) => text.trim()).filter(Boolean);
}

export type EnglishSurface = {
  where: string;
  text: string;
};

/**
 * English-facing strings from the bilingual content model.
 * Covers frontmatter + explicit `en` / `enLabel` MDX props (what EN mode shows
 * for migrated posts). Legacy interleaved markdown bodies are out of scope.
 */
export function collectEnglishBlogSurfaces(post: BlogPost): EnglishSurface[] {
  const surfaces: EnglishSurface[] = [];

  const titleEn = pickBilingualTitle(post.metadata.title, "en");
  surfaces.push({ where: "frontmatter.title", text: titleEn });

  if (post.metadata.summary) {
    const summaryEn = pickBilingual(post.metadata.summary, "en");
    if (summaryEn) {
      surfaces.push({ where: "frontmatter.summary", text: summaryEn });
    }
  }

  for (const tag of post.metadata.tags ?? []) {
    // Mirror EN locale tag filtering: hide any tag that still contains CJK.
    if (hasCjk(tag)) continue;
    surfaces.push({ where: `frontmatter.tags:${tag}`, text: tag });
  }

  extractExplicitEnStrings(post.content).forEach((text, index) => {
    surfaces.push({ where: `mdx.en[${index}]`, text });
  });

  return surfaces;
}

export function findUnexpectedCjkInEnglishBlog(
  post: BlogPost
): Array<EnglishSurface & { snippet: string }> {
  return collectEnglishBlogSurfaces(post)
    .filter((surface) => hasUnexpectedCjk(surface.text))
    .map((surface) => {
      const cleaned = stripQuotedSegments(surface.text);
      const index = cleaned.search(CJK_RE);
      const snippet =
        index < 0
          ? surface.text.slice(0, 80)
          : cleaned.slice(Math.max(0, index - 24), index + 24).trim();
      return { ...surface, snippet };
    });
}
