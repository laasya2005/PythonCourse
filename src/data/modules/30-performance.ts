import type { Module } from "@/types/course";

export const performanceModule: Module = {
  slug: "performance-basics",
  number: 30,
  title: "Performance basics",
  tagline:
    "Big-O for built-ins, profiling tools, and the patterns that actually matter.",
  difficulty: "nice-to-know",
  estMinutes: 12,
  docsUrl: "https://wiki.python.org/moin/TimeComplexity",
  topics: [
    {
      slug: "big-o-cheats",
      title: "Big-O for the built-ins",
      difficulty: "must-know",
      summary:
        "The cheat-sheet of how fast Python's everyday operations are. Memorising this is half the interview battle.",
      analogy:
        "Big-O is like a fuel sticker on a car. It doesn't tell you the exact speed, but it tells you how the cost grows as you scale up. O(1) is constant; O(n) grows with input size; O(n²) gets very expensive very fast.",
      complexity: [
        { operation: "list: append, pop()", bigO: "O(1)" },
        { operation: "list: insert(0), pop(0), in", bigO: "O(n)" },
        { operation: "list: sort", bigO: "O(n log n)" },
        { operation: "dict / set: in, get, set", bigO: "O(1)", note: "average" },
        { operation: "deque: appendleft, popleft", bigO: "O(1)" },
        { operation: "string: concat with += in loop", bigO: "O(n²)", note: "use ''.join instead" },
        { operation: "''.join(parts)", bigO: "O(total length)" },
      ],
      explanation:
        "Common operations on built-in containers and their average time complexity:\n\n- list `append`, `pop()` — O(1) amortized\n- list `insert(0)`, `pop(0)`, `in` — O(n)\n- dict/set `in`, `add`/`set`, `del` — O(1) average\n- sorted/sort — O(n log n)\n- deque `appendleft`/`popleft` — O(1)",
      example:
        '# Membership: list O(n) vs set O(1)\nbig = list(range(100_000))\n# x in big              # slow\nbig_set = set(big)\n# x in big_set          # fast\n\n# Use deque for queues\nfrom collections import deque\nq = deque([1, 2, 3])\nq.popleft()           # O(1)',
      commonMistakes: [
        "Using `pop(0)` on lists in tight loops — O(n) each call.",
        "Doing `if x in big_list` when `big_set = set(big_list)` would help.",
      ],
      interviewQuestions: [
        "What is the average complexity of `x in dict`?",
        "Why is `list.insert(0, x)` slow?",
      ],
      revisionNotes: [
        "Python's sort is Timsort: stable, O(n log n).",
        "Hash collisions can degrade dict/set to O(n) worst case.",
      ],
      docsUrl: "https://wiki.python.org/moin/TimeComplexity",
    },
    {
      slug: "profiling",
      title: "Profiling: timeit, cProfile",
      difficulty: "nice-to-know",
      summary:
        "Measure before optimizing. `timeit` for snippets, `cProfile` for whole programs.",
      explanation:
        "Don't guess at perf — measure.\n\n`python -m timeit -s 'setup' 'stmt'` for microbenchmarks. `python -m cProfile -s cumtime script.py` for whole-program function-level timing.\n\nFor visual flame graphs, use `py-spy` or `scalene`.",
      example:
        "$ python -m timeit -s \"a = list(range(10000))\" \"sum(a)\"\n100000 loops, best of 5: 12.3 usec per loop\n\n$ python -m cProfile -s cumtime script.py",
      commonMistakes: [
        "Optimizing without measuring.",
        "Optimizing the wrong line — read the profile.",
      ],
      interviewQuestions: [
        "How would you find a slow function in a Python program?",
      ],
      revisionNotes: [
        "Premature optimization is the root of many bugs — profile first.",
      ],
      docsUrl: "https://docs.python.org/3/library/profile.html",
    },
  ],
  quiz: [
    {
      question: "Average complexity of `x in dict`?",
      options: ["O(1)", "O(log n)", "O(n)", "O(n log n)"],
      answerIndex: 0,
    },
    {
      question: "Best for FIFO queue?",
      options: [
        "list with pop(0)",
        "tuple",
        "deque",
        "set",
      ],
      answerIndex: 2,
    },
    {
      question: "Which tool gives function-level cumulative time for a script?",
      options: ["timeit", "cProfile", "tracemalloc", "doctest"],
      answerIndex: 1,
    },
  ],
};
