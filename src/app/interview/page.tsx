"use client";

import { useMemo, useState } from "react";
import { interviewQAs } from "@/data/interview";
import { DifficultyBadge } from "@/components/DifficultyBadge";

export default function InterviewPage() {
  const [q, setQ] = useState("");
  const [tag, setTag] = useState<string | null>(null);

  const tags = useMemo(() => {
    const s = new Set<string>();
    interviewQAs.forEach((qa) => qa.tags.forEach((t) => s.add(t)));
    return Array.from(s).sort();
  }, []);

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    return interviewQAs.filter((qa) => {
      if (tag && !qa.tags.includes(tag)) return false;
      if (!term) return true;
      return (
        qa.question.toLowerCase().includes(term) ||
        qa.answer.toLowerCase().includes(term) ||
        qa.tags.some((t) => t.toLowerCase().includes(term))
      );
    });
  }, [q, tag]);

  return (
    <div className="reveal">
      <header className="mb-10 pb-10 border-b border-ink grid lg:grid-cols-[1fr_auto] gap-8 items-end">
        <div>
          <div className="ratio text-terracotta mb-3">Companion · B</div>
          <h1 className="font-display text-[clamp(2.5rem,5.5vw,4rem)] font-light leading-[0.95] tracking-tightest text-ink">
            Interview
            <br />
            <span className="font-bold text-forest">questions.</span>
          </h1>
          <p className="text-ink-soft mt-5 max-w-prose text-[16.5px] leading-[1.55]">
            {interviewQAs.length} commonly asked Python questions, each with a
            short, confident answer — the way an interviewer wants to hear it.
            Search by word; filter by topic.
          </p>
        </div>
        <div className="hidden lg:block">
          <div className="font-display text-[8rem] font-light leading-[0.85] text-forest tracking-tightest">
            B
          </div>
          <div className="ratio text-ink-fade text-right mt-1">Companion</div>
        </div>
      </header>

      <div className="mb-5 flex items-baseline gap-4">
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search questions and answers…"
          className="flex-1 min-w-[220px] bg-transparent border-b border-ink-rule px-1 py-2 text-[16px] text-ink placeholder:text-ink-fade focus:border-ink focus:outline-none transition-colors"
        />
        {tag && (
          <button
            onClick={() => setTag(null)}
            className="text-[10px] uppercase tracking-[0.14em] font-semibold border border-ink px-2 py-1 hover:bg-ink hover:text-cream transition-colors"
          >
            Clear ✕
          </button>
        )}
      </div>

      <div className="mb-2">
        <div className="section-label mb-3">Filter</div>
        <div className="flex flex-wrap gap-1.5">
          {tags.map((t) => (
            <button
              key={t}
              onClick={() => setTag(t === tag ? null : t)}
              className={`text-[11px] font-mono uppercase tracking-wider px-2 py-1 transition-colors border ${
                tag === t
                  ? "bg-ink text-cream border-ink"
                  : "border-ink-rule text-ink-soft hover:border-forest hover:text-forest"
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="ratio text-ink-mute mt-8 mb-3">
        {filtered.length.toString().padStart(2, "0")} question{filtered.length === 1 ? "" : "s"}
      </div>

      <ol className="border-t border-ink-rule">
        {filtered.map((qa, i) => (
          <li
            key={i}
            className="grid lg:grid-cols-[3.5rem_1fr] gap-3 lg:gap-8 py-7 border-b border-ink-rule"
          >
            <div className="font-display text-[28px] font-light text-ink-fade tabular-nums leading-none lg:text-right">
              {(i + 1).toString().padStart(2, "0")}
            </div>
            <div>
              <header className="flex items-start justify-between gap-3 mb-3">
                <h2 className="font-display text-[19px] sm:text-[21px] font-semibold leading-snug tracking-tight text-ink">
                  {qa.question}
                </h2>
                <DifficultyBadge level={qa.difficulty} size="xs" />
              </header>
              <p className="text-ink-soft text-[16px] leading-[1.65] max-w-prose">
                {qa.answer}
              </p>
              <div className="mt-3 flex flex-wrap gap-3">
                {qa.tags.map((t) => (
                  <span key={t} className="ratio text-ink-fade">
                    #{t}
                  </span>
                ))}
              </div>
            </div>
          </li>
        ))}
        {filtered.length === 0 && (
          <li className="py-10 text-center text-ink-mute">
            No questions match. Try clearing the filter or a shorter search word.
          </li>
        )}
      </ol>
    </div>
  );
}
