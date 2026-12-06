"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

/**
 * Stack of project cover photos. Idle state shows a tidy rotated pile;
 * on hover (desktop) or tap (mobile) the covers fan out so visitors can
 * preview more than the top photo before clicking through.
 */
export function ProjectStack({
  covers,
  href,
  label,
}: {
  covers: string[];
  href: string;
  label: string;
}) {
  const [spread, setSpread] = useState(false);
  const mid = (covers.length - 1) / 2;

  return (
    <Link
      href={href}
      aria-label={label}
      className="relative mt-6 block h-36 w-full max-w-[220px]"
      onMouseEnter={() => setSpread(true)}
      onMouseLeave={() => setSpread(false)}
      onFocus={() => setSpread(true)}
      onBlur={() => setSpread(false)}
      onClick={(event) => {
        if (!spread) {
          event.preventDefault();
          setSpread(true);
        }
      }}
    >
      {covers.map((src, index) => {
        const offset = index - mid;
        const idleTransform = `rotate(${offset * 4}deg) translateY(${index * 2}px)`;
        const spreadTransform = `translateX(${offset * 38}px) rotate(${offset * 2}deg) translateY(-6px)`;
        return (
          <span
            key={src}
            className="album-card absolute inset-3 overflow-hidden bg-card transition-transform duration-300 ease-out"
            style={{ transform: spread ? spreadTransform : idleTransform }}
          >
            <Image src={src} alt="" fill sizes="144px" className="object-cover" />
          </span>
        );
      })}
    </Link>
  );
}
