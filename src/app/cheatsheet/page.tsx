import Link from "next/link";
import { cheatsheet } from "@/data/cheatsheet";
import { CodeBlock } from "@/components/CodeBlock";

export default function CheatSheetPage() {
  return (
    <div className="reveal">
      <header className="mb-12 pb-10 border-b border-ink grid lg:grid-cols-[1fr_auto] gap-8 items-end">
        <div>
          <div className="ratio text-terracotta mb-3">Companion · A</div>
          <h1 className="font-display text-[clamp(2.5rem,5.5vw,4rem)] font-light leading-[0.95] tracking-tightest text-ink">
            The cheat
            <br />
            <span className="font-bold text-forest">sheet.</span>
          </h1>
          <p className="text-ink-soft mt-5 max-w-prose text-[16.5px] leading-[1.55]">
            The night-before-the-interview reference. Each section starts with
            a one-line explanation of the topic, then shows the syntax you&rsquo;ll
            actually use — with a short note on what each piece does.
          </p>
          <p className="text-ink-mute mt-3 text-sm">
            For deeper coverage, open the{" "}
            <Link href="/modules" className="link">modules</Link>.
          </p>
        </div>
        <div className="hidden lg:block">
          <div className="font-display text-[8rem] font-light leading-[0.85] text-forest tracking-tightest">
            A
          </div>
          <div className="ratio text-ink-fade text-right mt-1">Companion</div>
        </div>
      </header>

      {/* Jump-to nav */}
      <nav className="mb-12">
        <div className="section-label mb-3">Sections</div>
        <ul className="flex flex-wrap gap-x-5 gap-y-1.5">
          {cheatsheet.map((s, i) => (
            <li key={s.title}>
              <a
                href={`#${slugify(s.title)}`}
                className="font-display text-[15px] font-medium text-ink-soft hover:text-forest transition-colors inline-flex items-baseline gap-2"
              >
                <span className="ratio text-ink-fade">
                  {(i + 1).toString().padStart(2, "0")}
                </span>
                {s.title}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="space-y-16">
        {cheatsheet.map((section, idx) => (
          <section
            key={section.title}
            id={slugify(section.title)}
            className="scroll-mt-28"
          >
            {/* Section header */}
            <header className="mb-7 pb-4 border-b border-ink-rule">
              <div className="flex items-baseline gap-3 mb-2">
                <span className="font-display text-[44px] sm:text-[56px] font-light leading-none text-forest tracking-tightest tabular-nums">
                  {(idx + 1).toString().padStart(2, "0")}
                </span>
                <h2 className="font-display text-[26px] sm:text-[32px] font-semibold tracking-tightest text-ink leading-tight">
                  {section.title}
                </h2>
              </div>
              <p className="text-ink-soft text-[16px] leading-[1.55] max-w-[60ch] mt-2">
                {section.description}
              </p>
            </header>

            {/* Items grid */}
            <ul className="grid lg:grid-cols-2 gap-x-10 gap-y-7">
              {section.items.map((item) => (
                <li key={item.label}>
                  <div className="font-display text-[16px] font-semibold tracking-tight text-ink mb-1">
                    {item.label}
                  </div>
                  {item.note && (
                    <p className="text-[13.5px] text-ink-mute leading-snug mb-2">
                      {item.note}
                    </p>
                  )}
                  <CodeBlock code={item.code} />
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}

function slugify(s: string): string {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "-");
}
