"use client";

import { useLayoutEffect } from "react";
import { usePathname } from "next/navigation";

export function HtmlLang() {
  const pathname = usePathname();

  useLayoutEffect(() => {
    document.documentElement.lang =
      pathname === "/hk" || pathname.startsWith("/hk/") ? "zh-HK" : "en";
  }, [pathname]);

  return null;
}
