import { describe, expect, it } from "vitest";
import {
  pickBilingual,
  pickBilingualTitle,
  splitBilingualLabel,
} from "@/lib/blog-lang";

describe("splitBilingualLabel", () => {
  it("splits pipe and middle-dot titles", () => {
    expect(splitBilingualLabel("Hello | 你好")).toEqual({
      en: "Hello",
      zh: "你好",
    });
    expect(splitBilingualLabel("Hello · 你好")).toEqual({
      en: "Hello",
      zh: "你好",
    });
  });
});

describe("pickBilingualTitle", () => {
  it("returns the English side for lang=en", () => {
    expect(
      pickBilingualTitle("Two Servers | 兩個伺服器", "en")
    ).toBe("Two Servers");
  });

  it("returns the Chinese side for lang=zh", () => {
    expect(
      pickBilingualTitle("Two Servers | 兩個伺服器", "zh")
    ).toBe("兩個伺服器");
  });
});

describe("pickBilingual objects", () => {
  it("picks en/zh from bilingual objects", () => {
    const value = { en: "Term", zh: "術語" };
    expect(pickBilingual(value, "en")).toBe("Term");
    expect(pickBilingual(value, "zh")).toBe("術語");
  });
});
