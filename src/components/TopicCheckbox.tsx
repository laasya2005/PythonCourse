"use client";

import { useEffect, useState } from "react";
import { isTopicDone, setTopicDone, PROGRESS_EVENT } from "@/lib/progress";

export function TopicCheckbox({
  moduleSlug,
  topicSlug,
}: {
  moduleSlug: string;
  topicSlug: string;
}) {
  const [done, setDone] = useState(false);

  useEffect(() => {
    setDone(isTopicDone(moduleSlug, topicSlug));
    const handler = () => setDone(isTopicDone(moduleSlug, topicSlug));
    window.addEventListener(PROGRESS_EVENT, handler);
    return () => window.removeEventListener(PROGRESS_EVENT, handler);
  }, [moduleSlug, topicSlug]);

  return (
    <label className="inline-flex items-center gap-2.5 cursor-pointer text-sm group">
      <span
        className={`grid place-items-center h-4 w-4 border transition-colors ${
          done
            ? "bg-forest border-forest text-cream"
            : "border-ink-rule group-hover:border-ink"
        }`}
      >
        {done && (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="h-3 w-3"><path d="M5 13l4 4L19 7" /></svg>
        )}
      </span>
      <input
        type="checkbox"
        checked={done}
        onChange={(e) => setTopicDone(moduleSlug, topicSlug, e.target.checked)}
        className="sr-only"
      />
      <span
        className={`font-medium ${
          done ? "text-forest" : "text-ink-soft group-hover:text-ink"
        }`}
      >
        {done ? "Marked as read" : "Mark as read"}
      </span>
    </label>
  );
}
