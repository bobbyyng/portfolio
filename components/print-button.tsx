"use client";

import { Printer } from "lucide-react";

export function PrintButton({ label }: { label: string }) {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="print:hidden label-mono inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-stroke px-3 py-1 text-xs font-semibold text-subdued transition-colors hover:border-ink hover:text-ink"
    >
      <Printer className="size-3.5" />
      {label}
    </button>
  );
}
