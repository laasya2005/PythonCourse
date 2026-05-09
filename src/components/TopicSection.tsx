import type { Topic, ComplexityRow } from "@/types/course";
import { CodeBlock } from "./CodeBlock";
import { DifficultyBadge } from "./DifficultyBadge";
import { TopicCheckbox } from "./TopicCheckbox";

export function TopicSection({
  moduleSlug,
  topic,
  index,
}: {
  moduleSlug: string;
  topic: Topic;
  index: number;
}) {
  return (
    <article id={topic.slug} className="scroll-mt-24 mb-20">
      {/* Topic heading */}
      <header className="mb-7">
        <div className="flex items-baseline justify-between gap-3 mb-3">
          <span className="ratio text-ink-mute">
            §{(index + 1).toString().padStart(2, "0")}
          </span>
          <span className="flex-1 h-px bg-ink-rule" />
          <DifficultyBadge level={topic.difficulty} size="xs" />
        </div>
        <h2 className="font-display text-[28px] sm:text-[34px] font-semibold leading-[1.08] tracking-tightest text-ink">
          {topic.title}
        </h2>
        <p className="mt-3 text-ink-soft text-[16.5px] leading-[1.55] max-w-prose">
          {topic.summary}
        </p>
      </header>

      {/* Friendly analogy — short "think of it like…" line */}
      {topic.analogy && (
        <div className="mb-7 max-w-prose">
          <div className="border-l-2 border-terracotta pl-5 py-1">
            <div className="text-[10px] uppercase tracking-[0.16em] font-semibold text-terracotta mb-1">
              Think of it like
            </div>
            <p className="text-ink text-[16px] leading-relaxed italic">
              {topic.analogy}
            </p>
          </div>
        </div>
      )}

      {/* Explanation */}
      <Block label="The idea">
        <div className="prose-py max-w-prose">
          {topic.explanation.split(/\n\n+/).map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
      </Block>

      {topic.syntax && (
        <Block label="Syntax">
          <CodeBlock code={topic.syntax} />
        </Block>
      )}

      <Block label="Example">
        <CodeBlock code={topic.example} />
      </Block>

      {topic.complexity && topic.complexity.length > 0 && (
        <ComplexityTable rows={topic.complexity} />
      )}

      {topic.commonMistakes.length > 0 && (
        <Annotation label="Watch out for" tone="terracotta" items={topic.commonMistakes} />
      )}

      {topic.interviewQuestions.length > 0 && (
        <Annotation label="Interview questions" tone="ink" items={topic.interviewQuestions} />
      )}

      {topic.revisionNotes.length > 0 && (
        <Annotation label="Quick recap" tone="forest" items={topic.revisionNotes} />
      )}

      {topic.exercise && (
        <Block label="Try it yourself">
          <p className="text-ink-soft text-[16px] leading-relaxed max-w-prose mb-3">
            {topic.exercise.prompt}
          </p>
          {topic.exercise.starter && (
            <CodeBlock code={topic.exercise.starter} title="starter" />
          )}
          {topic.exercise.expectedOutput && (
            <div className="mt-3 inline-flex items-baseline gap-2 text-[12.5px]">
              <span className="ratio text-ink-mute uppercase">Expected</span>
              <code className="font-mono text-ink bg-cream-deep px-2 py-1 border border-ink-rule">
                {topic.exercise.expectedOutput}
              </code>
            </div>
          )}
          {topic.exercise.hint && (
            <details className="mt-4 group">
              <summary className="cursor-pointer text-sm font-medium text-ink-soft hover:text-forest list-none inline-flex items-center gap-1.5">
                <span className="text-forest transition-transform group-open:rotate-90 inline-block">▸</span>
                Show hint
              </summary>
              <p className="mt-2 ml-4 pl-4 border-l border-terracotta text-ink-soft text-[15px] leading-relaxed">
                {topic.exercise.hint}
              </p>
            </details>
          )}
          {topic.exercise.solution && (
            <details className="mt-2 group">
              <summary className="cursor-pointer text-sm font-medium text-ink-soft hover:text-forest list-none inline-flex items-center gap-1.5">
                <span className="text-forest transition-transform group-open:rotate-90 inline-block">▸</span>
                Show solution
              </summary>
              <div className="mt-2 ml-4">
                <CodeBlock code={topic.exercise.solution} title="solution" />
              </div>
            </details>
          )}
        </Block>
      )}

      <footer className="mt-8 pt-5 border-t border-ink-rule flex flex-wrap items-center justify-between gap-3">
        <TopicCheckbox moduleSlug={moduleSlug} topicSlug={topic.slug} />
        {topic.docsUrl && (
          <a
            href={topic.docsUrl}
            target="_blank"
            rel="noreferrer"
            className="text-sm link"
          >
            Reference on python.org
          </a>
        )}
      </footer>
    </article>
  );
}

function Block({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-7">
      <div className="section-label mb-3">{label}</div>
      {children}
    </section>
  );
}

function ComplexityTable({ rows }: { rows: ComplexityRow[] }) {
  return (
    <section className="mt-9 grid lg:grid-cols-[10rem_1fr] gap-3 lg:gap-8">
      <div>
        <div className="text-[11px] uppercase tracking-[0.14em] font-semibold text-forest">
          Time complexity
        </div>
        <p className="text-xs text-ink-mute mt-1.5 leading-snug">
          Average case unless noted.
        </p>
      </div>
      <div className="max-w-prose">
        <table className="w-full text-[14.5px]">
          <tbody className="divide-y divide-ink-rule border-t border-ink-rule">
            {rows.map((r, i) => (
              <tr key={i}>
                <td className="py-2.5 pr-4 align-top">
                  <code className="font-mono text-[13px] text-ink">
                    {r.operation}
                  </code>
                </td>
                <td className="py-2.5 pr-4 align-top whitespace-nowrap">
                  <span className="font-mono text-[13.5px] font-semibold text-forest">
                    {r.bigO}
                  </span>
                </td>
                {r.note && (
                  <td className="py-2.5 align-top text-ink-mute text-[13px] italic">
                    {r.note}
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

function Annotation({
  label,
  items,
  tone,
}: {
  label: string;
  items: string[];
  tone: "terracotta" | "ink" | "forest";
}) {
  const accent = {
    terracotta: { line: "border-terracotta", text: "text-terracotta" },
    ink: { line: "border-ink", text: "text-ink" },
    forest: { line: "border-forest", text: "text-forest" },
  }[tone];

  return (
    <section className="mt-9 grid lg:grid-cols-[10rem_1fr] gap-3 lg:gap-8">
      <div>
        <div className={`text-[11px] uppercase tracking-[0.14em] font-semibold ${accent.text}`}>
          {label}
        </div>
      </div>
      <ol className={`border-l ${accent.line} pl-6 space-y-3 max-w-prose`}>
        {items.map((m, i) => (
          <li key={i} className="relative text-ink-soft text-[15.5px] leading-[1.6]">
            <span className={`ratio absolute -left-[2.5rem] top-0 ${accent.text}`}>
              {(i + 1).toString().padStart(2, "0")}
            </span>
            {m}
          </li>
        ))}
      </ol>
    </section>
  );
}
