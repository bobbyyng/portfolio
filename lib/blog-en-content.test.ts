import { describe, expect, it } from "vitest";
import { getAllBlogPosts } from "@/lib/blog";
import {
  findUnexpectedCjkInEnglishBlog,
  hasUnexpectedCjk,
  stripQuotedSegments,
} from "@/lib/blog-en-lint";

describe("English blog surfaces have no unexpected Chinese", () => {
  it("allows CJK only inside quotes (intentional examples)", () => {
    expect(hasUnexpectedCjk('Search for “牛奶” and "milk"')).toBe(false);
    expect(hasUnexpectedCjk("Key Terms · 關鍵概念")).toBe(true);
    expect(stripQuotedSegments('a “牛奶” b')).not.toMatch(
      /[\u3400-\u9fff]/u
    );
  });

  it("finds no unexpected CJK in EN frontmatter + explicit en= props across all posts", () => {
    const posts = getAllBlogPosts();
    expect(posts.length).toBeGreaterThan(0);

    const failures = posts.flatMap((post) =>
      findUnexpectedCjkInEnglishBlog(post).map((hit) => ({
        slug: post.slug,
        where: hit.where,
        snippet: hit.snippet,
      }))
    );

    expect(failures, JSON.stringify(failures, null, 2)).toEqual([]);
  });
});
