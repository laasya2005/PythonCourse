"use client";

import { useMemo, useState } from "react";
import { referenceEntries } from "@/data/reference";
import { CodeBlock } from "@/components/CodeBlock";

export default function ReferencePage() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState<string | null>(null);

  const categories = useMemo(() => {
    const s = new Set<string>();
    referenceEntries.forEach((e) => s.add(e.category));
    return Array.from(s).sort();
  }, []);

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    return referenceEntries.filter((e) => {
      if (cat && e.category !== cat) return false;
      if (!term) return true;
      return (
        e.name.toLowerCase().includes(term) ||
        e.description.toLowerCase().includes(term) ||
        e.signature.toLowerCase().includes(term)
      );
    });
  }, [q, cat]);

  return (
    <div className="reveal">
      <header className="mb-10 pb-10 border-b border-ink grid lg:grid-cols-[1fr_auto] gap-8 items-end">
        <div>
          <div className="ratio text-terracotta mb-3">Companion · C</div>
          <h1 className="font-display text-[clamp(2.5rem,5.5vw,4rem)] font-light leading-[0.95] tracking-tightest text-ink">
            Quick
            <br />
            <span className="font-bold text-forest">reference.</span>
          </h1>
          <p className="text-ink-soft mt-5 max-w-prose text-[16.5px] leading-[1.55]">
            {referenceEntries.length} entries — built-ins, common methods, and
            the most-used standard library names. Search by name or by what
            it does.
          </p>
        </div>
        <div className="hidden lg:block">
          <div className="font-display text-[8rem] font-light leading-[0.85] text-forest tracking-tightest">
            C
          </div>
          <div className="ratio text-ink-fade text-right mt-1">Companion</div>
        </div>
      </header>

      <div className="mb-5 flex items-baseline gap-4">
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search e.g. ‘split’, ‘lru_cache’, ‘gather’…"
          className="flex-1 min-w-[220px] bg-transparent border-b border-ink-rule px-1 py-2 text-[16px] text-ink placeholder:text-ink-fade focus:border-ink focus:outline-none transition-colors"
        />
        {cat && (
          <button
            onClick={() => setCat(null)}
            className="text-[10px] uppercase tracking-[0.14em] font-semibold border border-ink px-2 py-1 hover:bg-ink hover:text-cream transition-colors"
          >
            Clear ✕
          </button>
        )}
      </div>

      <div className="mb-2">
        <div className="section-label mb-3">Filter</div>
        <div className="flex flex-wrap gap-1.5">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c === cat ? null : c)}
              className={`text-[11px] font-mono uppercase tracking-wider px-2 py-1 transition-colors border ${
                cat === c
                  ? "bg-ink text-cream border-ink"
                  : "border-ink-rule text-ink-soft hover:border-forest hover:text-forest"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="ratio text-ink-mute mt-8 mb-3">
        {filtered.length.toString().padStart(3, "0")} entr{filtered.length === 1 ? "y" : "ies"}
      </div>

      <ul className="grid lg:grid-cols-2 gap-x-10 border-t border-ink-rule">
        {filtered.map((e) => (
          <li
            key={e.name + e.category}
            id={e.name}
            className="py-5 border-b border-ink-rule scroll-mt-28"
          >
            <header className="flex items-baseline justify-between gap-3 mb-1">
              <code className="font-mono text-[15px] text-forest font-semibold">
                {e.name}
              </code>
              <span className="ratio text-ink-fade uppercase">
                {e.category}
              </span>
            </header>
            <div className="font-mono text-[12px] text-ink-soft mb-2 break-words bg-cream-deep px-2 py-1 border border-cream-edge">
              {e.signature}
            </div>
            <p className="text-ink-soft text-[14.5px] leading-snug">
              {e.description}
            </p>
            <CodeBlock code={e.example} hideCopy />
          </li>
        ))}
        {filtered.length === 0 && (
          <li className="py-10 text-center text-ink-mute col-span-2">
            Nothing matches. Try a different word or clear the filter.
          </li>
        )}
      </ul>
    </div>
  );
}
