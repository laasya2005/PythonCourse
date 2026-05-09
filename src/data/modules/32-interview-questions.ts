import type { Module } from "@/types/course";

export const interviewQuestionsModule: Module = {
  slug: "common-interview-questions",
  number: 32,
  title: "Common Python interview questions",
  tagline:
    "Trick questions, gotchas, and the answers interviewers actually want to hear.",
  difficulty: "must-know",
  estMinutes: 20,
  topics: [
    {
      slug: "language-trivia",
      title: "Top language trivia questions",
      difficulty: "must-know",
      summary:
        "Mutable defaults, late binding closures, integer caching, GIL, immutability.",
      explanation:
        "These come up constantly. Memorize the cleanest one-line answers.\n\n1. **Mutable default args** — `def f(x=[])` shares the same list across calls. Fix: use `None` and create inside.\n\n2. **Late binding in closures** — lambdas inside a loop capture the *variable*, not its value at the time. Fix: `lambda x=x: ...` to bind.\n\n3. **`is` vs `==`** — `is` checks identity. CPython caches small ints (-5 to 256), so `is` may accidentally work — but never rely on it.\n\n4. **GIL** — only one thread runs Python bytecode at a time. I/O concurrency works; CPU parallelism needs `multiprocessing`.\n\n5. **Tuples are immutable, not deeply frozen** — a tuple of lists can still mutate the lists inside.",
      example:
        "# 1. Mutable default trap\ndef bad(items=[]):\n    items.append(1)\n    return items\nprint(bad())   # [1]\nprint(bad())   # [1, 1]   <-- shared!\n\n# Fix:\ndef good(items=None):\n    items = [] if items is None else items\n    items.append(1)\n    return items\nprint(good())  # [1]\nprint(good())  # [1]\n\n# 2. Late binding\nfns = [lambda: i for i in range(3)]\nprint([f() for f in fns])     # [2, 2, 2]\n\nfns2 = [lambda i=i: i for i in range(3)]\nprint([f() for f in fns2])    # [0, 1, 2]",
      commonMistakes: [
        "Confidently saying tuples are 'fully immutable' when their contents may not be.",
        "Mixing up `is` and `==`.",
      ],
      interviewQuestions: [
        "What's wrong with `def f(x=[])`?",
        "Why do all these lambdas in a loop print the same value?",
        "Is Python pass-by-value or pass-by-reference?",
        "What is the GIL and when does it bite you?",
      ],
      revisionNotes: [
        "Python passes object references by value.",
        "Small ints and short strings are interned — don't rely on `is` for value equality.",
      ],
    },
    {
      slug: "tricky-output",
      title: "Predict the output (classics)",
      difficulty: "must-know",
      summary:
        "These problems show up in screens. Be ready to explain *why*.",
      explanation:
        "Run these mentally first; then verify.",
      example:
        "# 1.\nprint([] == False)               # False — different types\nprint(bool([]) == False)         # True\n\n# 2.\nprint('Hello' * 3)               # HelloHelloHello\nprint([1, 2] * 3)                # [1, 2, 1, 2, 1, 2]\n\n# 3.\nprint(1 + True)                  # 2\nprint(sum([True, True, False]))  # 2\n\n# 4.\nprint(0.1 + 0.2 == 0.3)          # False\n\n# 5.\nprint(list(zip(*[(1,2), (3,4), (5,6)])))   # transpose -> [(1,3,5), (2,4,6)]",
      commonMistakes: [
        "Forgetting that bools are ints.",
        "Comparing floats with `==`.",
      ],
      interviewQuestions: [
        "What does `list(zip(*matrix))` do?",
        "Why is `0.1 + 0.2 != 0.3`?",
      ],
      revisionNotes: [
        "Booleans are integers; True is 1, False is 0.",
        "`zip(*matrix)` transposes a list of equal-length sequences.",
      ],
    },
  ],
  quiz: [
    {
      question:
        "Why does this print `[1, 1]` on the second call?\n`def f(x=[]): x.append(1); return x; f(); f()`",
      options: [
        "Bug in Python",
        "Default `[]` is created once at definition time and shared",
        "Lists are global",
        "Garbage collector",
      ],
      answerIndex: 1,
    },
    {
      question: "Pass semantics of Python?",
      options: [
        "Pass by value of references",
        "Pure pass by value",
        "Pure pass by reference",
        "Pass by name",
      ],
      answerIndex: 0,
    },
    {
      question:
        "What does `list(zip(*[(1,2),(3,4)]))` produce?",
      options: [
        "[(1,2),(3,4)]",
        "[(1,3),(2,4)]",
        "[(1,2,3,4)]",
        "TypeError",
      ],
      answerIndex: 1,
    },
    {
      question: "Booleans are a subclass of which type?",
      options: ["int", "str", "object only", "None"],
      answerIndex: 0,
    },
  ],
};
