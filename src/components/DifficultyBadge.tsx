import type { Difficulty } from "@/types/course";

const STYLES: Record<Difficulty, { cls: string; label: string }> = {
  "must-know": {
    cls: "text-forest border-forest",
    label: "Must know",
  },
  "nice-to-know": {
    cls: "text-terracotta border-terracotta",
    label: "Nice to know",
  },
  advanced: {
    cls: "text-ink border-ink",
    label: "Advanced",
  },
};

export function DifficultyBadge({
  level,
  size = "sm",
}: {
  level: Difficulty;
  size?: "sm" | "xs";
}) {
  const { cls, label } = STYLES[level];
  const sz = size === "xs" ? "text-[9.5px] px-1.5 py-0" : "text-[10px] px-2 py-0.5";
  return <span className={`pill ${cls} ${sz}`}>{label}</span>;
}
