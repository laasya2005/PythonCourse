# Python Interview Course

A clean, responsive Next.js + TypeScript + Tailwind CSS web app for revising Python from beginner to interview-ready. Content is sourced from the official Python documentation at <https://www.python.org/doc/>, summarized and explained in plain language.

## What's inside

- **33 modules** ordered from foundations to advanced
- Topic anatomy: friendly analogy, explanation, syntax, example, **time complexity (Big-O)** where relevant, common mistakes, interview questions, quick recap, mini exercise
- **5 fully detailed modules** (Setup, Variables/types, Strings, Collections, Functions); seeded content for the rest, ready to expand
- **Cheat sheet** with copyable snippets across 13 sections
- **Interview prep** Q&A bank (20+ entries) with tag filtering
- **Searchable syntax reference** — built-ins, methods, and stdlib essentials
- **Module quizzes** with score persistence in localStorage
- **Progress tracker** — mark topics as reviewed; per-module progress bars
- **Global ⌘K search** — across modules, topics, and reference

## Design

- Cream paper background, near-black ink, forest-green primary, terracotta accent
- **Geist** sans-serif (display + body) and **Geist Mono** for code, via `next/font/google`
- Sharp corners, hairline rules, oversized numerals — premium course feel, not template

## Tech stack

- Next.js 15 (App Router) + React 19
- TypeScript
- Tailwind CSS 3
- Course content as TypeScript modules (`src/data/modules/*.ts`) — typed and statically importable
- No backend; progress in `localStorage`

## Setup

```bash
# 1. Install dependencies
npm install

# 2. Run the dev server
npm run dev
# open http://localhost:3000

# 3. Build for production
npm run build
npm start
```

## Project layout

```
.
├── README.md
├── next.config.mjs
├── package.json
├── postcss.config.mjs
├── tailwind.config.ts
├── tsconfig.json
└── src
    ├── app/                    # Routes (App Router)
    │   ├── layout.tsx
    │   ├── page.tsx            # Home
    │   ├── modules/
    │   │   ├── page.tsx        # All modules
    │   │   └── [slug]/page.tsx # Module detail (topics + quiz)
    │   ├── cheatsheet/page.tsx
    │   ├── interview/page.tsx
    │   └── reference/page.tsx
    ├── components/             # Reusable UI
    │   ├── CodeBlock.tsx       # Syntax-highlighted code with copy
    │   ├── Header.tsx          # Top bar with search
    │   ├── Sidebar.tsx         # Module nav with progress
    │   ├── SearchBar.tsx       # Global ⌘K search
    │   ├── TopicSection.tsx    # Topic article (full)
    │   ├── TopicCard.tsx       # Topic preview card
    │   ├── ModuleCard.tsx      # Module preview card
    │   ├── DifficultyBadge.tsx
    │   ├── TopicCheckbox.tsx   # Mark topic reviewed
    │   └── Quiz.tsx            # Module quiz with scoring
    ├── data/                   # Course content
    │   ├── modules.ts          # Index of all modules
    │   ├── modules/01-…→33-…   # One file per module
    │   ├── cheatsheet.ts
    │   ├── interview.ts
    │   └── reference.ts
    ├── lib/
    │   ├── highlight.ts        # Lightweight Python tokenizer
    │   └── progress.ts         # localStorage-backed progress API
    └── types/course.ts         # Shared types
```

## Adding a new topic to an existing module

Each module file in `src/data/modules/` exports a `Module` object with a `topics: Topic[]` array. To add a new topic, append to that array:

```ts
{
  slug: "my-new-topic",                  // unique within the module
  title: "My new topic",
  difficulty: "must-know",               // "must-know" | "nice-to-know" | "advanced"
  summary: "One-sentence what-and-why.",
  analogy: "Think of it like…",          // optional — friendly mental model
  explanation: "Two or three short paragraphs. Use \\n\\n for paragraph breaks.",
  syntax: "syntax_or_signature_here",    // optional
  example: "# Practical, runnable example\nprint('hi')",
  complexity: [                          // optional — Big-O table
    { operation: "x in lst", bigO: "O(n)", note: "scans linearly" },
    { operation: "lst.append(x)", bigO: "O(1)", note: "amortized" },
  ],
  commonMistakes: [
    "Mistake 1",
    "Mistake 2",
  ],
  interviewQuestions: [
    "Question phrased like an interviewer would ask.",
  ],
  revisionNotes: [
    "One-line memorable fact.",
  ],
  exercise: {                            // optional
    prompt: "Do this thing.",
    starter: "# code",
    expectedOutput: "result",
    hint: "optional hint",
    solution: "optional solution",
  },
  docsUrl: "https://docs.python.org/3/...",
}
```

Add a quiz question to the same module by pushing into its `quiz: QuizQuestion[]` array:

```ts
{
  question: "What does X do?",
  options: ["A", "B", "C", "D"],
  answerIndex: 1,                         // index of the correct option
  explanation: "Why B is right.",         // optional, shown after submit
}
```

## Adding a new module

1. Create `src/data/modules/NN-my-module.ts` (use the next number).
2. Export a `Module` typed object (see existing files for examples).
3. Register it in `src/data/modules.ts` — import and add to the `modules: Module[]` array.

The sidebar, modules index, search index, and routing pick it up automatically.

## Adding to the cheat sheet, interview prep, or reference

Edit `src/data/cheatsheet.ts`, `src/data/interview.ts`, or `src/data/reference.ts`. Types in `src/types/course.ts` describe the shape — add entries and they appear in the UI.

## Content rules

- Don't copy long passages from the Python docs. Summarize and explain.
- Keep examples short (under ~12 lines) and practical.
- Lead with what an interviewer would ask, not academic exhaustiveness.
- Always include at least one common mistake and one revision note per topic — that's where this course earns its keep.
- Link back to <https://docs.python.org/3/> with `docsUrl` for deeper reading.

## License

Educational use. Python documentation links point to <https://www.python.org/doc/>.
