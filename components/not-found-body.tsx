"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const copy = {
  en: {
    heading: "Oops!",
    message: "The page you are looking for does not exist or may have moved.",
    button: "Go to home page",
    home: "/en",
  },
  zh: {
    heading: "哎呀！",
    message: "你要找的頁面不存在，或者已經移走。",
    button: "返回首頁",
    home: "/hk",
  },
};

/** Client-only body so the language follows the current URL (/hk = Chinese). */
export function NotFoundBody() {
  const pathname = usePathname();
  const text = pathname?.startsWith("/hk") ? copy.zh : copy.en;

  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-center gap-6 bg-canvas px-6 text-center">
      <h1 className="text-[9rem] font-bold leading-none tracking-tight text-ink md:text-[14rem]">
        {text.heading}
      </h1>
      <p className="max-w-md text-base leading-7 text-body">{text.message}</p>
      <Link
        href={text.home}
        className="inline-flex items-center rounded-lg bg-ink px-6 py-3 text-sm font-semibold text-canvas transition-opacity hover:opacity-80"
      >
        {text.button}
      </Link>
    </div>
  );
}
