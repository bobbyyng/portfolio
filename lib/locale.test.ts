import { describe, expect, it } from "vitest";
import {
  detectLocale,
  detectLocaleFromAcceptLanguage,
  detectLocaleFromCountry,
  localeSwitchPath,
  localizedPath,
} from "@/lib/locale";

describe("detectLocaleFromAcceptLanguage", () => {
  it("prefers Chinese even when English has a higher q", () => {
    expect(
      detectLocaleFromAcceptLanguage("en-US,en;q=0.9,zh-HK;q=0.8")
    ).toBe("hk");
  });

  it("maps Cantonese tags to hk", () => {
    expect(detectLocaleFromAcceptLanguage("yue-HK,yue;q=0.9,en;q=0.8")).toBe(
      "hk"
    );
  });

  it("returns en for English-only headers", () => {
    expect(detectLocaleFromAcceptLanguage("en-HK,en;q=0.9")).toBe("en");
  });

  it("returns null when nothing matches", () => {
    expect(detectLocaleFromAcceptLanguage("ja-JP,ja;q=0.9")).toBeNull();
  });
});

describe("detectLocaleFromCountry", () => {
  it("maps HK/MO/TW to hk", () => {
    expect(detectLocaleFromCountry("HK")).toBe("hk");
    expect(detectLocaleFromCountry("mo")).toBe("hk");
    expect(detectLocaleFromCountry("TW")).toBe("hk");
  });

  it("returns null for other countries", () => {
    expect(detectLocaleFromCountry("US")).toBeNull();
    expect(detectLocaleFromCountry("JP")).toBeNull();
  });
});

describe("detectLocale", () => {
  it("uses HK IP when the phone UI is English-only", () => {
    expect(
      detectLocale({
        acceptLanguage: "en-HK,en;q=0.9",
        country: "HK",
      })
    ).toBe("hk");
  });

  it("keeps English for English-only browsers outside Greater China", () => {
    expect(
      detectLocale({
        acceptLanguage: "en-US,en;q=0.9",
        country: "US",
      })
    ).toBe("en");
  });

  it("prefers Chinese Accept-Language over a non-HK IP", () => {
    expect(
      detectLocale({
        acceptLanguage: "zh-HK,zh;q=0.9,en;q=0.8",
        country: "US",
      })
    ).toBe("hk");
  });
});

describe("locale paths", () => {
  it("builds localized and switcher paths", () => {
    expect(localizedPath("en", "/blog")).toBe("/en/blog");
    expect(localizedPath("hk", "/")).toBe("/hk");
    expect(localeSwitchPath("hk", "/blog")).toBe("/hk/blog?lang=hk");
  });
});
