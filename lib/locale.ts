export type SiteLocale = "en" | "hk";

export function localeFromPath(pathname: string): SiteLocale {
  return pathname === "/hk" || pathname.startsWith("/hk/") ? "hk" : "en";
}

export function localizedPath(locale: SiteLocale, path: string): string {
  if (locale === "en") return path;
  return path === "/" ? "/hk" : `/hk${path}`;
}

export function stripLocale(pathname: string): string {
  if (pathname === "/hk") return "/";
  if (pathname.startsWith("/hk/")) return pathname.slice(3);
  return pathname;
}
