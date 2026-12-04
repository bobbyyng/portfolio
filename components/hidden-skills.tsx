"use client";

import { useState } from "react";

export function HiddenSkills({ items }: { items: string[] }) {
  const [open, setOpen] = useState(false);

  return (
    <span
      tabIndex={0}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
      className="relative inline-block cursor-pointer outline-none"
    >
      <span className="text-subdued">...</span>
      <span
        className={`absolute top-0 left-0 z-10 whitespace-nowrap bg-canvas text-body transition-opacity duration-200 ease-out motion-reduce:transition-none ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        {items.join(", ")}
      </span>
    </span>
  );
}
