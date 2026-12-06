"use client";

import type { ReactNode } from "react";
import { OPEN_COMMAND_PALETTE_EVENT } from "@/components/command-palette";

function Keycap({ children }: { children: ReactNode }) {
  return (
    <kbd className="inline-flex size-6 items-center justify-center rounded-md bg-alpha text-sm font-semibold text-ink">
      {children}
    </kbd>
  );
}

export function CommandPaletteHint({ label }: { label: string }) {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(OPEN_COMMAND_PALETTE_EVENT))}
      aria-label={label}
      title={label}
      className="group inline-flex cursor-pointer items-center gap-2 text-subdued transition-colors hover:text-ink"
    >
      <Keycap>⌘</Keycap>
      <span className="font-semibold text-subdued">+</span>
      <Keycap>K</Keycap>
      <span className="label-mono text-subdued transition-colors group-hover:text-ink">
        {label}
      </span>
    </button>
  );
}
