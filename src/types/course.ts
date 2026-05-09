export type Difficulty = "must-know" | "nice-to-know" | "advanced";

export interface QuizQuestion {
  question: string;
  options: string[];
  answerIndex: number;
  explanation?: string;
}

export interface Exercise {
  prompt: string;
  starter?: string;
  expectedOutput?: string;
  hint?: string;
  solution?: string;
}

export interface Topic {
  slug: string;
  title: string;
  difficulty: Difficulty;
  summary: string;
  explanation: string;
  syntax?: string;
  example: string;
  commonMistakes: string[];
  interviewQuestions: string[];
  revisionNotes: string[];
  exercise?: Exercise;
  docsUrl?: string;
  /** Time complexity table — one row per line: "operation TAB Big-O" */
  complexity?: ComplexityRow[];
  /** A friendly one-line analogy for kids/beginners. Shows above the explanation. */
  analogy?: string;
}

export interface ComplexityRow {
  operation: string;
  bigO: string;
  note?: string;
}

export interface Module {
  slug: string;
  number: number;
  title: string;
  tagline: string;
  difficulty: Difficulty;
  estMinutes: number;
  topics: Topic[];
  quiz: QuizQuestion[];
  docsUrl?: string;
}

export interface CheatSheetSection {
  title: string;
  description: string;
  items: { label: string; code: string; note?: string }[];
}

export interface InterviewQA {
  question: string;
  answer: string;
  tags: string[];
  difficulty: Difficulty;
}

export interface ReferenceEntry {
  name: string;
  category: string;
  signature: string;
  description: string;
  example: string;
}
