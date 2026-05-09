import type { Module } from "@/types/course";

export const comprehensionsModule: Module = {
  slug: "comprehensions",
  number: 10,
  title: "Comprehensions",
  tagline: "List, dict, set, and generator comprehensions — the Pythonic way.",
  difficulty: "must-know",
  estMinutes: 15,
  docsUrl: "https://docs.python.org/3/tutorial/datastructures.html#list-comprehensions",
  topics: [
    {
      slug: "list-comprehensions",
      title: "List comprehensions",
      difficulty: "must-know",
      summary: "`[expr for x in iter if cond]` — a one-line shortcut for building a list with a loop.",
      analogy:
        "A list comprehension is like saying out loud: 'give me each x doubled, for every x in this list, but only the even ones.' Python builds the whole list from that one sentence.",
      complexity: [
        { operation: "[f(x) for x in lst]", bigO: "O(n)" },
        { operation: "[f(x) for x in lst if cond(x)]", bigO: "O(n)" },
        { operation: "nested: for x in a for y in b", bigO: "O(n × m)" },
      ],
      explanation:
        "List comprehensions build a list in one expression. They're typically faster than the equivalent loop because the iteration happens in C.\n\nNest filters with multiple `if`s; nest loops with multiple `for`s (read left-to-right outer-to-inner).",
      syntax:
        "[expr for x in iter]\n[expr for x in iter if cond]\n[expr for x in xs for y in ys]   # nested loops",
      example:
        "squares = [n*n for n in range(5)]\nprint(squares)              # [0, 1, 4, 9, 16]\n\nevens = [n for n in range(10) if n % 2 == 0]\nprint(evens)                # [0, 2, 4, 6, 8]\n\npairs = [(x, y) for x in 'ab' for y in [1, 2]]\nprint(pairs)                # [('a',1),('a',2),('b',1),('b',2)]\n\nflat = [n for row in [[1,2],[3,4]] for n in row]\nprint(flat)                 # [1, 2, 3, 4]",
      commonMistakes: [
        "Comprehensions doing too much — extract to a function.",
        "Building a list when a generator would save memory.",
      ],
      interviewQuestions: [
        "Convert `for x in xs: out.append(x*2)` to a comprehension.",
        "Difference between a list comp and a generator expression?",
      ],
      revisionNotes: [
        "List comp: `[...]`. Set comp: `{...}`. Dict comp: `{k: v for ...}`. Generator: `(...)`.",
      ],
      exercise: {
        prompt: "Build a list of squares of odd numbers from 1..10.",
        solution: "print([n*n for n in range(1, 11) if n % 2 == 1])",
        expectedOutput: "[1, 9, 25, 49, 81]",
      },
      docsUrl:
        "https://docs.python.org/3/tutorial/datastructures.html#list-comprehensions",
    },
    {
      slug: "dict-set-gen",
      title: "Dict, set, and generator comprehensions",
      difficulty: "must-know",
      summary:
        "Same syntax — different brackets. Generators are lazy, memory-efficient.",
      explanation:
        "All four kinds share the `for ... if ...` body. Use the right brackets:\n\n- `[]` list\n- `{}` set\n- `{k: v for ...}` dict\n- `(...)` generator (lazy)",
      example:
        "# Dict comp\nsquares = {n: n*n for n in range(4)}\nprint(squares)            # {0: 0, 1: 1, 2: 4, 3: 9}\n\n# Set comp (dedupe and transform)\nletters = {c.lower() for c in 'AbCa'}\nprint(letters)            # {'a', 'b', 'c'}\n\n# Generator (lazy — no list built)\ngen = (n*n for n in range(10**6))\nprint(sum(gen))           # streams, low memory",
      commonMistakes: [
        "Using a list comp when you only need to consume once — wastes memory.",
        "Iterating a generator twice — they're exhausted after one pass.",
      ],
      interviewQuestions: [
        "When would you use a generator expression?",
        "Difference between `sum([x for x in big])` and `sum(x for x in big)`?",
      ],
      revisionNotes: [
        "Generators evaluate lazily; lists eagerly.",
        "A generator can be passed directly to `sum`, `any`, `all`, `max` without surrounding `()`.",
      ],
      docsUrl:
        "https://docs.python.org/3/tutorial/datastructures.html#dictionaries",
    },
  ],
  quiz: [
    {
      question: "Which builds a generator?",
      options: ["[x for x in xs]", "{x for x in xs}", "(x for x in xs)", "{x: 1 for x in xs}"],
      answerIndex: 2,
    },
    {
      question: "Which builds a set?",
      options: ["[...]", "(...)", "{x for x in xs}", "<x for x in xs>"],
      answerIndex: 2,
    },
    {
      question: "Why prefer a generator for huge data?",
      options: [
        "It's faster always",
        "Lazy: doesn't materialize all values in memory",
        "It's parallel",
        "Compiles to C",
      ],
      answerIndex: 1,
    },
  ],
};
