"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";

export function CopyEmailButton({
  email,
  copiedLabel,
  className,
}: {
  email: string;
  copiedLabel: string;
  className?: string;
}) {
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      // Clipboard API unavailable (unsupported browser/context); fail silently.
    }
  }

  return (
    <button type="button" onClick={handleCopy} className={`cursor-pointer ${className ?? ""}`}>
      {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
      {copied ? copiedLabel : email}
    </button>
  );
}
