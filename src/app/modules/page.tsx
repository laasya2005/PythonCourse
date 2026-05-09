import { modules } from "@/data/modules";
import { ModuleCard } from "@/components/ModuleCard";

export default function ModulesIndexPage() {
  const must = modules.filter((m) => m.difficulty === "must-know");
  const nice = modules.filter((m) => m.difficulty === "nice-to-know");
  const adv = modules.filter((m) => m.difficulty === "advanced");

  return (
    <div className="space-y-16 reveal">
      <header className="grid lg:grid-cols-[1fr_auto] gap-6 items-end pb-8 border-b border-ink-rule">
        <div>
          <div className="ratio text-terracotta mb-3">
            Outline · {modules.length} modules
          </div>
          <h1 className="font-display text-[clamp(2.5rem,6vw,4.5rem)] font-light leading-[0.95] tracking-tightest text-ink">
            The complete
            <br />
            <span className="font-bold text-forest">course outline.</span>
          </h1>
          <p className="text-ink-soft mt-5 max-w-prose text-[16.5px] leading-[1.55]">
            Modules in order from setup to mini projects. Each module covers a
            handful of topics with examples, common mistakes, the questions
            interviewers ask, and a short quiz at the end.
          </p>
        </div>
      </header>

      <Section title="Part I · Essentials" tagline="The basics every Python developer should know cold." mods={must} />
      <Section title="Part II · Quality of life" tagline="Helpful, not strictly required for entry-level interviews." mods={nice} />
      <Section title="Part III · Senior topics" tagline="The harder questions for senior interviews." mods={adv} />
    </div>
  );
}

function Section({
  title,
  tagline,
  mods,
}: {
  title: string;
  tagline: string;
  mods: ReturnType<typeof Array.prototype.slice>;
}) {
  if (mods.length === 0) return null;
  return (
    <section>
      <header className="mb-6 grid lg:grid-cols-[14rem_1fr] gap-6 lg:gap-12 items-end">
        <div>
          <h2 className="font-display text-[24px] sm:text-[28px] font-semibold leading-[1.1] tracking-tightest text-ink">
            {title}
          </h2>
        </div>
        <div className="flex items-end justify-between gap-4 pb-1">
          <p className="text-ink-soft text-[15px] leading-relaxed max-w-prose">
            {tagline}
          </p>
          <span className="ratio text-ink-mute shrink-0">
            {mods.length.toString().padStart(2, "0")} modules
          </span>
        </div>
      </header>
      <div className="grid sm:grid-cols-2 gap-4">
        {mods.map((m) => (
          <ModuleCard key={m.slug} module={m} />
        ))}
      </div>
    </section>
  );
}
