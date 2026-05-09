"use client";

import { useState } from "react";
import type { QuizQuestion } from "@/types/course";
import { setQuizScore } from "@/lib/progress";

export function Quiz({
  moduleSlug,
  questions,
}: {
  moduleSlug: string;
  questions: QuizQuestion[];
}) {
  const [picks, setPicks] = useState<(number | null)[]>(
    questions.map(() => null)
  );
  const [submitted, setSubmitted] = useState(false);

  const correctCount = picks.reduce<number>((acc, p, i) => {
    return acc + (p === questions[i].answerIndex ? 1 : 0);
  }, 0);
  const percent = Math.round((correctCount / questions.length) * 100);
  const answered = picks.filter((p) => p !== null).length;

  function submit() {
    setSubmitted(true);
    setQuizScore(moduleSlug, percent);
  }

  function reset() {
    setPicks(questions.map(() => null));
    setSubmitted(false);
  }

  const feedback =
    percent >= 80
      ? "Great work — you've got this!"
      : percent >= 60
      ? "Solid. Take a look at the ones you missed."
      : "Worth another quick read of this module.";

  return (
    <section className="mt-16 pt-10 border-t-2 border-ink">
      <div className="flex items-end justify-between gap-6 mb-8">
        <div>
          <div className="section-label mb-3">Self-check</div>
          <h2 className="font-display text-[30px] sm:text-[36px] font-semibold leading-[1.05] tracking-tightest text-ink">
            Quiz
            <span className="text-ink-mute"> · {questions.length} questions</span>
          </h2>
          {!submitted && (
            <p className="mt-2 text-ink-soft text-[15.5px] max-w-prose">
              Pick the best answer for each. Submit to see how you did.
            </p>
          )}
        </div>
        {submitted && (
          <div className="text-right shrink-0">
            <div className="font-display text-[42px] font-semibold leading-none text-forest tracking-tight">
              {correctCount}
              <span className="text-ink-fade">/{questions.length}</span>
            </div>
            <div className="text-[13px] text-ink-soft mt-1.5 max-w-[20ch]">
              {feedback}
            </div>
          </div>
        )}
      </div>

      <ol className="space-y-10">
        {questions.map((q, qi) => {
          const picked = picks[qi];
          return (
            <li key={qi} className="grid grid-cols-[3rem_1fr] gap-5 items-baseline">
              <span className="font-display text-[28px] font-light text-ink-fade tabular-nums leading-none">
                {(qi + 1).toString().padStart(2, "0")}
              </span>
              <div>
                <div className="font-display text-[18px] font-semibold leading-snug tracking-tight text-ink">
                  {q.question}
                </div>
                <div className="mt-4 grid gap-1.5">
                  {q.options.map((opt, oi) => {
                    const isPicked = picked === oi;
                    const isCorrect = q.answerIndex === oi;

                    let cls =
                      "border-ink-rule hover:border-ink hover:bg-cream-deep/40";
                    let letterCls = "text-ink-fade";
                    let suffix: React.ReactNode = null;

                    if (submitted) {
                      if (isCorrect) {
                        cls = "border-forest bg-forest-soft text-ink";
                        letterCls = "text-forest";
                        suffix = (
                          <span className="ml-auto text-[10px] uppercase tracking-[0.14em] font-semibold text-forest">
                            Correct
                          </span>
                        );
                      } else if (isPicked && !isCorrect) {
                        cls = "border-terracotta bg-terracotta-soft text-ink";
                        letterCls = "text-terracotta";
                        suffix = (
                          <span className="ml-auto text-[10px] uppercase tracking-[0.14em] font-semibold text-terracotta">
                            Your pick
                          </span>
                        );
                      } else {
                        cls = "border-ink-rule opacity-60";
                      }
                    } else if (isPicked) {
                      cls = "border-ink bg-cream-deep";
                      letterCls = "text-forest";
                    }

                    return (
                      <button
                        key={oi}
                        onClick={() => {
                          if (submitted) return;
                          const next = [...picks];
                          next[qi] = oi;
                          setPicks(next);
                        }}
                        className={`text-left grid grid-cols-[1.5rem_1fr_auto] gap-3 items-baseline px-4 py-2.5 transition-colors text-[15px] text-ink-soft border ${cls}`}
                      >
                        <span className={`font-mono font-semibold text-sm ${letterCls}`}>
                          {String.fromCharCode(97 + oi)}.
                        </span>
                        <span>{opt}</span>
                        {suffix}
                      </button>
                    );
                  })}
                </div>
                {submitted && q.explanation && (
                  <p className="mt-3 pl-4 border-l border-ink-rule text-[14px] text-ink-mute leading-relaxed">
                    <span className="font-semibold text-ink">Why · </span>
                    {q.explanation}
                  </p>
                )}
              </div>
            </li>
          );
        })}
      </ol>

      <div className="mt-10 flex items-center gap-4 flex-wrap">
        {!submitted ? (
          <>
            <button
              onClick={submit}
              disabled={picks.some((p) => p === null)}
              className="btn btn-primary disabled:opacity-40 disabled:cursor-not-allowed"
            >
              Submit answers
            </button>
            <span className="text-sm text-ink-mute">
              <span className="ratio text-ink-soft">{answered.toString().padStart(2, "0")}/{questions.length.toString().padStart(2, "0")}</span> answered
            </span>
          </>
        ) : (
          <>
            <button onClick={reset} className="btn btn-secondary">
              Try again
            </button>
            <span className="text-sm text-ink-mute">Score saved.</span>
          </>
        )}
      </div>
    </section>
  );
}
