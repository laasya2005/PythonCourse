"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { Topic } from "@/types/course";
import { DifficultyBadge } from "./DifficultyBadge";
import { isTopicDone, PROGRESS_EVENT } from "@/lib/progress";

export function TopicCard({
  moduleSlug,
  topic,
  index,
}: {
  moduleSlug: string;
  topic: Topic;
  index: number;
}) {
  const [done, setDone] = useState(false);
  useEffect(() => {
    setDone(isTopicDone(moduleSlug, topic.slug));
    const h = () => setDone(isTopicDone(moduleSlug, topic.slug));
    window.addEventListener(PROGRESS_EVENT, h);
    return () => window.removeEventListener(PROGRESS_EVENT, h);
  }, [moduleSlug, topic.slug]);

  return (
    <Link
      href={`/modules/${moduleSlug}#${topic.slug}`}
      className="group grid grid-cols-[2.5rem_1fr_auto] items-baseline gap-3 py-3.5 border-b border-ink-rule hover:bg-cream-deep/40 transition-colors px-1"
    >
      <span className="ratio text-ink-fade text-right">
        {(index + 1).toString().padStart(2, "0")}
      </span>
      <div className="min-w-0">
        <div className="flex items-baseline gap-2">
          <h3 className="font-display text-[16px] font-semibold tracking-tight text-ink leading-tight group-hover:text-forest transition-colors">
            {topic.title}
          </h3>
        </div>
        <p className="text-[13.5px] text-ink-mute leading-snug line-clamp-1 mt-0.5">
          {topic.summary}
        </p>
      </div>
      <div className="flex items-center gap-2 shrink-0">
        {done && (
          <span
            aria-label="reviewed"
            title="Reviewed"
            className="text-forest text-xs font-bold"
          >
            ✓
          </span>
        )}
        <DifficultyBadge level={topic.difficulty} size="xs" />
      </div>
    </Link>
  );
}
