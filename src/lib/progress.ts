"use client";

const KEY = "py-course-progress-v1";

type ProgressShape = {
  topics: Record<string, true>; // "<moduleSlug>/<topicSlug>"
  quizzes: Record<string, number>; // moduleSlug -> last score percent
};

function read(): ProgressShape {
  if (typeof window === "undefined") return { topics: {}, quizzes: {} };
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return { topics: {}, quizzes: {} };
    const parsed = JSON.parse(raw);
    return {
      topics: parsed.topics ?? {},
      quizzes: parsed.quizzes ?? {},
    };
  } catch {
    return { topics: {}, quizzes: {} };
  }
}

function write(p: ProgressShape) {
  if (typeof window === "undefined") return;
  localStorage.setItem(KEY, JSON.stringify(p));
  window.dispatchEvent(new Event("py-progress-change"));
}

export function isTopicDone(moduleSlug: string, topicSlug: string): boolean {
  return !!read().topics[`${moduleSlug}/${topicSlug}`];
}

export function setTopicDone(moduleSlug: string, topicSlug: string, done: boolean) {
  const p = read();
  const k = `${moduleSlug}/${topicSlug}`;
  if (done) p.topics[k] = true;
  else delete p.topics[k];
  write(p);
}

export function getQuizScore(moduleSlug: string): number | undefined {
  return read().quizzes[moduleSlug];
}

export function setQuizScore(moduleSlug: string, percent: number) {
  const p = read();
  p.quizzes[moduleSlug] = percent;
  write(p);
}

export function moduleProgress(
  moduleSlug: string,
  topicSlugs: string[]
): { done: number; total: number; percent: number } {
  const p = read();
  const done = topicSlugs.filter((s) => p.topics[`${moduleSlug}/${s}`]).length;
  const total = topicSlugs.length;
  return { done, total, percent: total === 0 ? 0 : Math.round((done / total) * 100) };
}

export function totalDoneTopics(): number {
  return Object.keys(read().topics).length;
}

export function resetProgress() {
  write({ topics: {}, quizzes: {} });
}

export const PROGRESS_EVENT = "py-progress-change";
