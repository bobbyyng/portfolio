export type SiteLocale = "en" | "hk";

export function localeFromPath(pathname: string): SiteLocale {
  return pathname === "/hk" || pathname.startsWith("/hk/") ? "hk" : "en";
}

export function localizedPath(locale: SiteLocale, path: string): string {
  const prefix = locale === "hk" ? "/hk" : "/en";
  return path === "/" ? prefix : `${prefix}${path}`;
}

export function stripLocale(pathname: string): string {
  if (pathname === "/hk" || pathname === "/en") return "/";
  if (pathname.startsWith("/hk/")) return pathname.slice(3);
  if (pathname.startsWith("/en/")) return pathname.slice(3);
  return pathname;
}
