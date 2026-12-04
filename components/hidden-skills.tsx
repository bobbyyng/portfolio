"use client";

import { useState } from "react";

export function HiddenSkills({ items }: { items: string[] }) {
  const [open, setOpen] = useState(false);

  return (
    <span
      tabIndex={0}
      data-open={open}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
      className="inline-block max-w-8 cursor-default overflow-hidden whitespace-nowrap align-baseline text-subdued outline-none transition-[max-width] duration-300 ease-out data-[open=true]:max-w-96 motion-reduce:transition-none"
    >
      {open ? items.join(", ") : "..."}
    </span>
  );
}
