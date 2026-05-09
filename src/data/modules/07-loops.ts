import type { Module } from "@/types/course";

export const loopsModule: Module = {
  slug: "loops",
  number: 7,
  title: "Loops",
  tagline: "for, while, range, enumerate, zip, break, continue, else.",
  difficulty: "must-know",
  estMinutes: 15,
  docsUrl: "https://docs.python.org/3/tutorial/controlflow.html#for-statements",
  topics: [
    {
      slug: "for-loops",
      title: "for loops over iterables",
      difficulty: "must-know",
      summary:
        "`for x in iterable:` walks through anything you can step through one item at a time.",
      analogy:
        "A for-loop is like reading items off a shopping list. You don't need to know the index — you just go down the list, picking up each item until there are none left.",
      complexity: [
        { operation: "for x in lst (n items)", bigO: "O(n)" },
        { operation: "nested for: x in a, y in b", bigO: "O(n × m)" },
        { operation: "enumerate, zip, range", bigO: "O(1) per step", note: "lazy iterators" },
      ],
      explanation:
        "`for` loops in Python iterate over any iterable, not just numbers. Use `enumerate` for index+value, `zip` for parallel iteration, and `range(n)` for repeating n times.",
      syntax:
        "for item in iterable:\n    ...\nfor i, v in enumerate(seq):\n    ...\nfor a, b in zip(xs, ys):\n    ...",
      example:
        "for letter in 'abc':\n    print(letter)\n\nfor i, name in enumerate(['Ada', 'Linus'], start=1):\n    print(i, name)\n\nfor x, y in zip([1, 2, 3], [10, 20, 30]):\n    print(x + y)\n\nfor n in range(3):\n    print(n)        # 0 1 2",
      commonMistakes: [
        "Modifying a list while iterating it.",
        "Using `range(len(lst))` instead of `enumerate(lst)`.",
        "Calling `zip(a, b)` and forgetting it stops at the shortest.",
      ],
      interviewQuestions: [
        "How is `enumerate` better than `range(len(...))`?",
        "What does `zip(a, b)` do when lengths differ?",
      ],
      revisionNotes: [
        "`enumerate(seq, start=1)` for 1-based indexing.",
        "`zip` stops at the shortest; use `itertools.zip_longest` to pad.",
        "Loops have an `else` clause that runs if no `break` occurred.",
      ],
      exercise: {
        prompt: "Sum even numbers from 1 to 10.",
        solution:
          "total = sum(n for n in range(1, 11) if n % 2 == 0)\nprint(total)",
        expectedOutput: "30",
      },
      docsUrl:
        "https://docs.python.org/3/tutorial/controlflow.html#for-statements",
    },
    {
      slug: "while-break-continue",
      title: "while, break, continue, and the loop else",
      difficulty: "must-know",
      summary:
        "`while` repeats while a condition is truthy. `else` after a loop runs if no `break`.",
      explanation:
        "Use `while` when you don't know in advance how many iterations.\n\nThe rarely-known fact: `for` and `while` both can have an `else` clause that runs only if the loop completed without hitting `break`. This is handy for search loops.",
      example:
        "# Search with for/else\nfor n in [1, 3, 5]:\n    if n == 4:\n        print('found')\n        break\nelse:\n    print('not found')\n\n# Skip with continue\nfor n in range(5):\n    if n % 2 == 0:\n        continue\n    print(n)         # 1 3",
      commonMistakes: [
        "Infinite `while` loops without break or condition update.",
        "Putting cleanup logic after `break` instead of in `finally`.",
      ],
      interviewQuestions: [
        "What does the `else` clause on a loop do?",
        "Difference between `break` and `continue`?",
      ],
      revisionNotes: [
        "`break` exits the innermost loop; `continue` skips to next iteration.",
        "Loop-`else` runs iff no `break` triggered.",
      ],
      docsUrl:
        "https://docs.python.org/3/reference/compound_stmts.html#the-while-statement",
    },
  ],
  quiz: [
    {
      question:
        "What does `for x in zip([1,2,3], [10,20])` iterate over?",
      options: ["3 pairs", "2 pairs", "5 pairs", "Error"],
      answerIndex: 1,
    },
    {
      question: "What does the loop `else` block do?",
      options: [
        "Always runs",
        "Runs only if a break occurred",
        "Runs only if no break occurred",
        "Runs on exception",
      ],
      answerIndex: 2,
    },
    {
      question: "Most idiomatic way to iterate index and value?",
      options: [
        "for i in range(len(lst)): v = lst[i]",
        "for i, v in enumerate(lst):",
        "for v, i in lst.items():",
        "for v in lst.indexed():",
      ],
      answerIndex: 1,
    },
  ],
};
