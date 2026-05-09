"use client";

import { useState } from "react";
import { highlightPython } from "@/lib/highlight";

export function CodeBlock({
  code,
  language = "python",
  title,
  hideCopy = false,
}: {
  code: string;
  language?: "python" | "bash" | "text";
  title?: string;
  hideCopy?: boolean;
}) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1400);
    } catch {
      // ignore
    }
  }

  const trimmed = code.replace(/\n$/, "");
  const html =
    language === "python" ? highlightPython(trimmed) : escapeHtml(trimmed);

  return (
    <figure className="code-figure my-4 shadow-soft">
      <figcaption className="flex items-baseline justify-between border-b border-carbon-line px-4 py-2">
        <div className="flex items-baseline gap-3">
          <span className="text-[10px] uppercase tracking-[0.16em] font-semibold text-ink-fade">
            {language}
          </span>
          {title && (
            <span className="text-[12px] text-ink-fade italic">— {title}</span>
          )}
        </div>
        {!hideCopy && (
          <button
            onClick={copy}
            className="text-[10px] uppercase tracking-[0.14em] font-semibold text-ink-fade hover:text-cream transition-colors"
            aria-label="Copy code"
          >
            {copied ? "Copied ✓" : "Copy"}
          </button>
        )}
      </figcaption>
      <pre className="text-[13.5px] leading-[1.7] px-5 py-4 text-cream overflow-x-auto">
        <code dangerouslySetInnerHTML={{ __html: html }} />
      </pre>
    </figure>
  );
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}
