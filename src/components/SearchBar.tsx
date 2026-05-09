"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { modules } from "@/data/modules";
import { referenceEntries } from "@/data/reference";

type Hit = {
  href: string;
  title: string;
  subtitle: string;
  kind: "module" | "topic" | "reference";
};

const KIND_LABEL: Record<Hit["kind"], string> = {
  module: "Module",
  topic: "Topic",
  reference: "Ref",
};

export function SearchBar() {
  const [q, setQ] = useState("");
  const [open, setOpen] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    function handler(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        inputRef.current?.focus();
      }
      if (e.key === "Escape") setOpen(false);
    }
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  const hits = useMemo<Hit[]>(() => {
    const term = q.trim().toLowerCase();
    if (!term) return [];
    const out: Hit[] = [];
    for (const m of modules) {
      if (
        m.title.toLowerCase().includes(term) ||
        m.tagline.toLowerCase().includes(term)
      ) {
        out.push({
          href: `/modules/${m.slug}`,
          title: m.title,
          subtitle: `Module ${m.number} · ${m.tagline}`,
          kind: "module",
        });
      }
      for (const t of m.topics) {
        const haystack =
          `${t.title} ${t.summary} ${t.explanation}`.toLowerCase();
        if (haystack.includes(term)) {
          out.push({
            href: `/modules/${m.slug}#${t.slug}`,
            title: t.title,
            subtitle: `${m.title} · ${t.summary}`,
            kind: "topic",
          });
        }
      }
    }
    for (const r of referenceEntries) {
      if (
        r.name.toLowerCase().includes(term) ||
        r.description.toLowerCase().includes(term) ||
        r.category.toLowerCase().includes(term)
      ) {
        out.push({
          href: `/reference#${encodeURIComponent(r.name)}`,
          title: r.name,
          subtitle: `${r.category} · ${r.description}`,
          kind: "reference",
        });
      }
    }
    return out.slice(0, 12);
  }, [q]);

  return (
    <div className="relative w-full">
      <div className="relative border-b border-ink-rule focus-within:border-ink transition-colors">
        <input
          ref={inputRef}
          type="search"
          placeholder="Search topics, syntax, questions…"
          value={q}
          onChange={(e) => {
            setQ(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onBlur={() => setTimeout(() => setOpen(false), 120)}
          className="w-full bg-transparent pr-14 py-2 text-[15px] text-ink placeholder:text-ink-fade focus:outline-none"
        />
        <kbd className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 px-1.5 py-0.5 text-[10px] text-ink-mute font-mono border border-ink-rule">
          ⌘K
        </kbd>
      </div>

      {open && hits.length > 0 && (
        <div className="absolute z-50 mt-3 w-full border border-ink bg-cream-warm shadow-lift">
          <div className="border-b border-ink-rule px-4 py-2 flex items-center justify-between text-[11px] uppercase tracking-[0.14em] font-semibold text-ink-mute">
            <span>{hits.length} result{hits.length === 1 ? "" : "s"}</span>
            <span className="ratio normal-case tracking-normal text-ink-fade">↵ open</span>
          </div>
          <ul className="max-h-96 overflow-auto divide-y divide-ink-rule/60">
            {hits.map((h, i) => (
              <li key={i}>
                <Link
                  href={h.href}
                  onClick={() => setOpen(false)}
                  className="block px-4 py-2.5 hover:bg-cream-deep group"
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="font-display text-[15px] font-semibold text-ink group-hover:text-forest tracking-tight">
                      {h.title}
                    </span>
                    <span className="ratio uppercase text-ink-fade shrink-0">
                      {KIND_LABEL[h.kind]}
                    </span>
                  </div>
                  <div className="text-xs text-ink-mute line-clamp-1 mt-0.5">
                    {h.subtitle}
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
      {open && q.trim().length > 0 && hits.length === 0 && (
        <div className="absolute z-50 mt-3 w-full border border-ink-rule bg-cream-warm px-4 py-3 text-sm text-ink-mute">
          Nothing found for &ldquo;{q}&rdquo;.
        </div>
      )}
    </div>
  );
}
