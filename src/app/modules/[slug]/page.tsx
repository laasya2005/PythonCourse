import { notFound } from "next/navigation";
import Link from "next/link";
import { modules, moduleBySlug } from "@/data/modules";
import { TopicCard } from "@/components/TopicCard";
import { TopicSection } from "@/components/TopicSection";
import { Quiz } from "@/components/Quiz";
import { DifficultyBadge } from "@/components/DifficultyBadge";

export function generateStaticParams() {
  return modules.map((m) => ({ slug: m.slug }));
}

export default async function ModulePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const mod = moduleBySlug(slug);
  if (!mod) notFound();

  const idx = modules.findIndex((m) => m.slug === slug);
  const prev = idx > 0 ? modules[idx - 1] : null;
  const next = idx < modules.length - 1 ? modules[idx + 1] : null;

  return (
    <div>
      {/* Crumb */}
      <nav className="mb-8">
        <Link
          href="/modules"
          className="text-sm text-ink-mute hover:text-forest transition-colors inline-flex items-center gap-1.5"
        >
          <span aria-hidden>←</span>
          Back to outline
        </Link>
      </nav>

      {/* ── Module header — frontispiece-style ── */}
      <header className="reveal mb-12 pb-10 border-b border-ink grid lg:grid-cols-[1fr_auto] gap-8 lg:gap-16 items-end">
        <div>
          <div className="flex items-center gap-3 mb-5">
            <span className="ratio text-terracotta">
              {mod.number.toString().padStart(2, "0")} / {modules.length.toString().padStart(2, "0")}
            </span>
            <span className="h-px w-10 bg-ink-rule" />
            <DifficultyBadge level={mod.difficulty} size="sm" />
            <span className="h-px w-10 bg-ink-rule" />
            <span className="ratio text-ink-mute">~{mod.estMinutes} min</span>
          </div>
          <h1 className="font-display text-[clamp(2.5rem,5.5vw,4rem)] font-semibold leading-[1.0] tracking-tightest text-ink">
            {mod.title}
          </h1>
          <p className="mt-5 text-ink-soft text-[18px] leading-[1.5] max-w-[42ch]">
            {mod.tagline}
          </p>
        </div>
        <div className="hidden lg:block">
          <div className="font-display text-[10rem] font-light leading-[0.85] text-forest tracking-tightest">
            {mod.number.toString().padStart(2, "0")}
          </div>
          <div className="ratio text-ink-fade text-right mt-1">Module</div>
        </div>
      </header>

      {/* ── Topic outline ── */}
      <section className="mb-16 reveal reveal-d1 grid lg:grid-cols-[14rem_1fr] gap-6 lg:gap-16">
        <div>
          <div className="section-label mb-3">In this module</div>
          <p className="text-ink-mute text-sm leading-snug">
            {mod.topics.length} topic{mod.topics.length === 1 ? "" : "s"}. Click
            to jump, or read straight through.
          </p>
        </div>
        <ol className="border-t border-ink-rule">
          {mod.topics.map((t, i) => (
            <TopicCard
              key={t.slug}
              moduleSlug={mod.slug}
              topic={t}
              index={i}
            />
          ))}
        </ol>
      </section>

      <div className="rule-with-tick mb-16" />

      {/* ── Articles ── */}
      <section className="reveal reveal-d2">
        {mod.topics.map((t, i) => (
          <TopicSection
            key={t.slug}
            moduleSlug={mod.slug}
            topic={t}
            index={i}
          />
        ))}
      </section>

      {/* ── Quiz ── */}
      <Quiz moduleSlug={mod.slug} questions={mod.quiz} />

      {/* ── Prev/Next navigation ── */}
      <nav className="mt-16 grid sm:grid-cols-2 gap-px border-t border-ink-rule pt-8">
        {prev ? (
          <Link
            href={`/modules/${prev.slug}`}
            className="group block py-5 pr-6 sm:border-r border-ink-rule"
          >
            <div className="ratio text-ink-fade group-hover:text-forest transition-colors">
              ← Previous · {prev.number.toString().padStart(2, "0")}/{modules.length.toString().padStart(2, "0")}
            </div>
            <div className="font-display text-[20px] font-semibold mt-1.5 tracking-tight group-hover:text-forest transition-colors">
              {prev.title}
            </div>
            <p className="text-sm text-ink-mute mt-1 line-clamp-1">
              {prev.tagline}
            </p>
          </Link>
        ) : (
          <div />
        )}
        {next ? (
          <Link
            href={`/modules/${next.slug}`}
            className="group block py-5 pl-6 text-right"
          >
            <div className="ratio text-ink-fade group-hover:text-forest transition-colors">
              Next · {next.number.toString().padStart(2, "0")}/{modules.length.toString().padStart(2, "0")} →
            </div>
            <div className="font-display text-[20px] font-semibold mt-1.5 tracking-tight group-hover:text-forest transition-colors">
              {next.title}
            </div>
            <p className="text-sm text-ink-mute mt-1 line-clamp-1">
              {next.tagline}
            </p>
          </Link>
        ) : (
          <div />
        )}
      </nav>

      {mod.docsUrl && (
        <div className="mt-8 text-right">
          <a
            href={mod.docsUrl}
            target="_blank"
            rel="noreferrer"
            className="text-sm link"
          >
            Reference on python.org
          </a>
        </div>
      )}
    </div>
  );
}
