import Link from "next/link";
import { modules } from "@/data/modules";
import { ModuleCard } from "@/components/ModuleCard";

export default function HomePage() {
  const totalTopics = modules.reduce((acc, m) => acc + m.topics.length, 0);
  const must = modules.filter((m) => m.difficulty === "must-know");
  const advanced = modules.filter((m) => m.difficulty === "advanced");
  const firstModule = modules[0];

  return (
    <div className="space-y-24">
      {/* ───────── Hero ───────── */}
      <section className="reveal grid lg:grid-cols-[1fr_auto] gap-10 lg:gap-16 lg:items-end pt-4">
        <div>
          <div className="ratio text-terracotta mb-7 reveal reveal-d1">
            01 / Edition · {modules.length} modules · {totalTopics} topics
          </div>

          <h1 className="font-display tracking-tightest text-ink leading-[0.92] reveal reveal-d2">
            <span className="block text-[clamp(2.5rem,7vw,5.5rem)] font-light">
              Learn Python
            </span>
            <span className="block text-[clamp(2.5rem,7vw,5.5rem)] font-light text-ink-mute">
              the friendly,
            </span>
            <span className="block text-[clamp(2.5rem,7vw,5.5rem)] font-bold text-forest">
              focused way.
            </span>
          </h1>

          <p className="mt-8 text-ink-soft text-lg leading-[1.55] max-w-[44ch] reveal reveal-d3">
            Plain-language explanations, friendly analogies, real examples, and
            the questions interviewers actually ask — with time complexity
            (Big-O) where it matters. Short modules. No fluff. Free.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3 reveal reveal-d4">
            <Link href={`/modules/${firstModule.slug}`} className="btn btn-primary">
              Begin with module 01
              <span aria-hidden>→</span>
            </Link>
            <Link href="/modules" className="btn btn-secondary">
              Course outline
            </Link>
            <Link
              href="/cheatsheet"
              className="link text-sm py-2 ml-1"
            >
              Skip to cheat sheet
            </Link>
          </div>
        </div>

        {/* Right-side metadata block — book frontispiece feel */}
        <aside className="hidden lg:block self-stretch">
          <div className="border-l border-ink-rule pl-8 h-full flex flex-col justify-end">
            <div className="ratio text-ink-fade mb-3">Frontispiece</div>
            <div className="font-display text-[7rem] font-light leading-[0.9] text-forest tracking-tightest">
              I.
            </div>
            <div className="mt-3 text-ink-mute text-sm max-w-[18ch] leading-snug">
              Sourced from the official Python docs at python.org/doc, summarised
              for the engineer in a hurry.
            </div>
          </div>
        </aside>
      </section>

      {/* ───────── Wide hairline rule ───────── */}
      <div className="rule-with-tick" />

      {/* ───────── What's inside ───────── */}
      <section className="grid lg:grid-cols-[14rem_1fr] gap-8 lg:gap-16">
        <div>
          <div className="section-label mb-3">What&rsquo;s inside</div>
          <h2 className="font-display text-[26px] sm:text-[32px] font-semibold leading-[1.1] tracking-tightest">
            Built to be
            <br />
            <span className="font-light text-ink-mute">read and revised.</span>
          </h2>
        </div>
        <div className="space-y-6 max-w-[60ch] text-[16px] leading-[1.7] text-ink-soft">
          <p>
            Each topic uses the same simple shape: a friendly{" "}
            <em className="text-ink not-italic font-medium">analogy</em> to
            picture it, a short{" "}
            <em className="text-ink not-italic font-medium">explanation</em>, a
            real <em className="text-ink not-italic font-medium">example</em>,
            the{" "}
            <em className="text-ink not-italic font-medium">time complexity</em>{" "}
            (Big-O) when it matters, the mistakes that trip people up, and the
            questions interviewers actually ask.
          </p>
          <p>
            End each module with the quiz, mark topics as you finish, and your
            progress is saved in your browser — no account, no signup. Read
            cover-to-cover, or jump to the cheat sheet the night before an
            interview. Both work.
          </p>
        </div>
      </section>

      {/* ───────── Must-know modules ───────── */}
      <section>
        <header className="mb-7 grid lg:grid-cols-[14rem_1fr] gap-8 lg:gap-16 items-end">
          <div>
            <div className="section-label mb-3">Part one</div>
            <h2 className="font-display text-[26px] sm:text-[32px] font-semibold leading-[1.05] tracking-tightest text-ink">
              The essentials
            </h2>
          </div>
          <div className="flex items-end justify-between gap-4 pb-1">
            <p className="text-ink-soft text-[15.5px] max-w-prose leading-relaxed">
              Every Python developer should know these cold. Read these first.
            </p>
            <Link
              href="/modules"
              className="link text-sm shrink-0 hidden sm:inline"
            >
              All {modules.length} modules →
            </Link>
          </div>
        </header>
        <div className="grid sm:grid-cols-2 gap-4">
          {must.slice(0, 8).map((m) => (
            <ModuleCard key={m.slug} module={m} />
          ))}
        </div>
      </section>

      {/* ───────── Advanced modules ───────── */}
      <section>
        <header className="mb-7 grid lg:grid-cols-[14rem_1fr] gap-8 lg:gap-16 items-end">
          <div>
            <div className="section-label mb-3">Part two</div>
            <h2 className="font-display text-[26px] sm:text-[32px] font-semibold leading-[1.05] tracking-tightest text-ink">
              Senior topics
            </h2>
          </div>
          <p className="text-ink-soft text-[15.5px] max-w-prose leading-relaxed pb-1">
            Decorators, generators, async, memory model — the questions that
            separate junior from senior interviews.
          </p>
        </header>
        <div className="grid sm:grid-cols-2 gap-4">
          {advanced.map((m) => (
            <ModuleCard key={m.slug} module={m} />
          ))}
        </div>
      </section>

      {/* ───────── Closing — three companions ───────── */}
      <section className="grid lg:grid-cols-3 gap-px bg-ink-rule border border-ink-rule">
        {[
          {
            tag: "Companion · A",
            title: "Cheat sheet",
            href: "/cheatsheet",
            body: "Every section in plain English, every snippet copy-ready. Drill the night before.",
          },
          {
            tag: "Companion · B",
            title: "Interview Q&A",
            href: "/interview",
            body: "The questions you'll actually be asked, with answers as an interviewer wants to hear them.",
          },
          {
            tag: "Companion · C",
            title: "Quick reference",
            href: "/reference",
            body: "Look up any built-in, method, or stdlib name. Names, signatures, examples.",
          },
        ].map((c) => (
          <Link key={c.href} href={c.href} className="bg-cream-warm p-7 group hover:bg-cream-deep/60 transition-colors">
            <div className="ratio text-terracotta mb-4">{c.tag}</div>
            <h3 className="font-display text-[24px] font-semibold leading-tight tracking-tightest text-ink group-hover:text-forest transition-colors">
              {c.title}
            </h3>
            <p className="mt-2 text-ink-soft text-[14.5px] leading-snug">
              {c.body}
            </p>
            <div className="mt-5 text-ink group-hover:text-forest text-base transition-transform group-hover:translate-x-0.5">
              →
            </div>
          </Link>
        ))}
      </section>
    </div>
  );
}
