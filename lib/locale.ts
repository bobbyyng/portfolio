export type SiteLocale = "en" | "hk";

/** Persisted only after an explicit language-switcher click (`?lang=`). */
export const LOCALE_COOKIE = "site_locale";

export function isSiteLocale(value: string | undefined | null): value is SiteLocale {
  return value === "en" || value === "hk";
}

export function localeFromPath(pathname: string): SiteLocale {
  return pathname === "/hk" || pathname.startsWith("/hk/") ? "hk" : "en";
}

export function localizedPath(locale: SiteLocale, path: string): string {
  const prefix = locale === "hk" ? "/hk" : "/en";
  return path === "/" ? prefix : `${prefix}${path}`;
}

/** Language switcher URL — middleware persists the choice via `?lang=`. */
export function localeSwitchPath(locale: SiteLocale, path: string): string {
  const base = localizedPath(locale, path);
  const join = base.includes("?") ? "&" : "?";
  return `${base}${join}lang=${locale}`;
}

export function stripLocale(pathname: string): string {
  if (pathname === "/hk" || pathname === "/en") return "/";
  if (pathname.startsWith("/hk/")) return pathname.slice(3);
  if (pathname.startsWith("/en/")) return pathname.slice(3);
  return pathname;
}

function parseAcceptLanguage(header: string): Array<{ tag: string; q: number }> {
  return header
    .split(",")
    .map((part) => {
      const [rawTag, ...params] = part.trim().split(";");
      const tag = rawTag?.trim().toLowerCase();
      if (!tag) return null;
      let q = 1;
      for (const param of params) {
        const match = param.trim().match(/^q=([0-9.]+)$/i);
        if (match) q = Number(match[1]);
      }
      return Number.isFinite(q) ? { tag, q } : { tag, q: 0 };
    })
    .filter((entry): entry is { tag: string; q: number } => entry != null)
    .sort((a, b) => b.q - a.q);
}

function localeFromLanguageTag(tag: string): SiteLocale | null {
  // Cantonese + any Chinese → Traditional Chinese (HK) site locale.
  if (tag === "yue" || tag.startsWith("yue-") || tag === "zh" || tag.startsWith("zh-")) {
    return "hk";
  }
  if (tag === "en" || tag.startsWith("en-")) return "en";
  return null;
}

/** Best locale from Accept-Language, or null when nothing matches. */
export function detectLocaleFromAcceptLanguage(header: string | null | undefined): SiteLocale | null {
  if (!header) return null;

  let sawEnglish = false;
  for (const { tag } of parseAcceptLanguage(header)) {
    const locale = localeFromLanguageTag(tag);
    if (locale === "hk") return "hk";
    if (locale === "en") sawEnglish = true;
  }
  return sawEnglish ? "en" : null;
}

/** Geo fallback from Vercel’s `x-vercel-ip-country` header. */
export function detectLocaleFromCountry(country: string | null | undefined): SiteLocale | null {
  if (!country) return null;
  const code = country.trim().toUpperCase();
  if (code === "HK" || code === "MO" || code === "TW") return "hk";
  return null;
}

/**
 * Auto-detect locale for `/` when no explicit cookie is set.
 * Priority: Chinese/Cantonese Accept-Language → HK/MO/TW IP → English → `en`.
 */
export function detectLocale(input: {
  acceptLanguage?: string | null;
  country?: string | null;
}): SiteLocale {
  const fromLang = detectLocaleFromAcceptLanguage(input.acceptLanguage ?? null);
  if (fromLang === "hk") return "hk";

  const fromCountry = detectLocaleFromCountry(input.country ?? null);
  if (fromCountry) return fromCountry;

  if (fromLang === "en") return "en";
  return "en";
}
