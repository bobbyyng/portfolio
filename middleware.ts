import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const LOCALE_COOKIE = "locale";

function detectLocaleFromAcceptLanguage(header: string | null): "en" | "hk" {
  if (!header) return "en";
  // Prefer any tag that looks like Chinese (zh, zh-HK, zh-TW, zh-Hant, ...).
  const preferences = header
    .split(",")
    .map((part) => part.trim().split(";")[0]?.toLowerCase())
    .filter(Boolean);

  for (const tag of preferences) {
    if (tag.startsWith("zh")) return "hk";
    if (tag.startsWith("en")) return "en";
  }
  return "en";
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-pathname", pathname);

  // Only on the root path: pick a locale and send the user there.
  if (pathname === "/") {
    const cookieLocale = request.cookies.get(LOCALE_COOKIE)?.value;
    const locale =
      cookieLocale === "hk" || cookieLocale === "en"
        ? cookieLocale
        : detectLocaleFromAcceptLanguage(request.headers.get("accept-language"));

    const url = request.nextUrl.clone();
    url.pathname = `/${locale}`;
    const response = NextResponse.redirect(url);
    response.cookies.set(LOCALE_COOKIE, locale, {
      maxAge: 60 * 60 * 24 * 365,
      path: "/",
    });
    return response;
  }

  const response = NextResponse.next({
    request: { headers: requestHeaders },
  });

  // Remember the user's explicit locale choice once they are on a
  // localized route, so future visits to "/" skip auto-detection.
  if (pathname === "/en" || pathname.startsWith("/en/")) {
    response.cookies.set(LOCALE_COOKIE, "en", { maxAge: 60 * 60 * 24 * 365, path: "/" });
  } else if (pathname === "/hk" || pathname.startsWith("/hk/")) {
    response.cookies.set(LOCALE_COOKIE, "hk", { maxAge: 60 * 60 * 24 * 365, path: "/" });
  }

  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|.*\\..*).*)"],
};
