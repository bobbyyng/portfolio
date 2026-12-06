import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import {
  LOCALE_COOKIE,
  detectLocale,
  isSiteLocale,
  type SiteLocale,
} from "@/lib/locale";

const COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

function setLocaleCookie(response: NextResponse, locale: SiteLocale) {
  response.cookies.set(LOCALE_COOKIE, locale, {
    maxAge: COOKIE_MAX_AGE,
    path: "/",
    sameSite: "lax",
  });
}

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-pathname", pathname);

  // Explicit language switcher: `?lang=en|hk` → remember choice, strip param.
  const langParam = request.nextUrl.searchParams.get("lang");
  if (isSiteLocale(langParam)) {
    const url = request.nextUrl.clone();
    url.searchParams.delete("lang");
    const response = NextResponse.redirect(url, 307);
    setLocaleCookie(response, langParam);
    return response;
  }

  // Only the bare homepage auto-detects locale.
  if (pathname === "/") {
    const saved = request.cookies.get(LOCALE_COOKIE)?.value;
    const locale = isSiteLocale(saved)
      ? saved
      : detectLocale({
          acceptLanguage: request.headers.get("accept-language"),
          country: request.headers.get("x-vercel-ip-country"),
        });

    const url = request.nextUrl.clone();
    url.pathname = `/${locale}`;
    // Do not set a cookie here — only an explicit switcher click should stick.
    // That way a wrong first guess (or an old English phone UI) can recover
    // after Accept-Language / geo rules improve.
    return NextResponse.redirect(url, 307);
  }

  return NextResponse.next({
    request: { headers: requestHeaders },
  });
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|.*\\..*).*)"],
};
