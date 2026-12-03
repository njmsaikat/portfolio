"use client";

import { useState } from "react";

export function CopyButton({ text, label = "Copy" }: { text: string; label?: string }) {
  const [copied, setCopied] = useState(0);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied((n) => n + 1);
      window.setTimeout(() => setCopied(0), 1500);
    } catch {
      // Clipboard blocked (e.g. insecure context): leave the text selectable instead.
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="tool-seg inline-flex items-center gap-1.5 text-xs hover:border-[var(--color-accent)] hover:text-[var(--color-accent)]"
    >
      {copied ? (
        <span key={copied} className="tool-tick inline-flex items-center gap-1 text-[var(--color-accent)]">
          <svg aria-hidden viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 8.5l3 3 7-7" />
          </svg>
          Copied
        </span>
      ) : (
        label
      )}
    </button>
  );
}
