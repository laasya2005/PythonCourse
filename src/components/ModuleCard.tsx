"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { Module } from "@/types/course";
import { DifficultyBadge } from "./DifficultyBadge";
import { moduleProgress, PROGRESS_EVENT } from "@/lib/progress";

export function ModuleCard({ module }: { module: Module }) {
  const [pct, setPct] = useState(0);

  useEffect(() => {
    const slugs = module.topics.map((t) => t.slug);
    setPct(moduleProgress(module.slug, slugs).percent);
    const h = () => setPct(moduleProgress(module.slug, slugs).percent);
    window.addEventListener(PROGRESS_EVENT, h);
    return () => window.removeEventListener(PROGRESS_EVENT, h);
  }, [module]);

  return (
    <Link
      href={`/modules/${module.slug}`}
      className="sheet sheet-hover group block p-5 sm:p-6"
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <span className="ratio text-ink-fade group-hover:text-forest transition-colors">
          {module.number.toString().padStart(2, "0")} / {module.topics.length} topics · {module.estMinutes}m
        </span>
        <DifficultyBadge level={module.difficulty} size="xs" />
      </div>

      <h3 className="font-display text-[22px] sm:text-[24px] font-semibold leading-[1.15] text-ink tracking-tight group-hover:text-forest transition-colors">
        {module.title}
      </h3>
      <p className="mt-2 text-[14.5px] text-ink-soft leading-snug line-clamp-2">
        {module.tagline}
      </p>

      <div className="mt-5 flex items-center gap-3 pt-3 border-t border-ink-rule">
        {pct > 0 ? (
          <>
            <div className="flex-1 h-px bg-cream-edge relative">
              <div
                className="absolute inset-y-[-1px] left-0 h-[3px] bg-forest"
                style={{ width: `${pct}%` }}
              />
            </div>
            <span className="ratio text-ink-soft">
              {pct === 100 ? "complete" : `${pct}%`}
            </span>
          </>
        ) : (
          <>
            <span className="text-xs text-ink-mute">Read module</span>
            <span className="ml-auto text-ink group-hover:text-forest text-base transition-transform group-hover:translate-x-0.5">
              →
            </span>
          </>
        )}
      </div>
    </Link>
  );
}
