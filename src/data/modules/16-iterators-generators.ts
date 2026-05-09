import type { Module } from "@/types/course";

export const iteratorsGeneratorsModule: Module = {
  slug: "iterators-generators",
  number: 16,
  title: "Iterators and generators",
  tagline: "Lazy iteration, yield, and the iterator protocol.",
  difficulty: "advanced",
  estMinutes: 18,
  docsUrl: "https://docs.python.org/3/tutorial/classes.html#generators",
  topics: [
    {
      slug: "iterator-protocol",
      title: "The iterator protocol",
      difficulty: "advanced",
      summary:
        "Anything with `__iter__` returning an iterator (which has `__next__`) works in `for`.",
      explanation:
        "`for x in obj` is sugar for `it = iter(obj); while True: x = next(it)`. Lists, strings, dicts, files all implement `__iter__`.\n\nIterators are single-pass: once exhausted, they're done. That's why `list(zip(a, b))` after iterating zip gives `[]`.",
      syntax:
        "class Counter:\n    def __init__(self, n):\n        self.n = n\n        self.i = 0\n\n    def __iter__(self):\n        return self\n\n    def __next__(self):\n        if self.i >= self.n:\n            raise StopIteration\n        self.i += 1\n        return self.i",
      example:
        "it = iter([1, 2, 3])\nprint(next(it))    # 1\nprint(next(it))    # 2\nprint(next(it))    # 3\n# print(next(it))  # raises StopIteration\n\n# Iterables are reusable; iterators are not\nnums = [1, 2, 3]\nprint(list(nums))  # [1, 2, 3]\nprint(list(nums))  # [1, 2, 3] — iterable can be looped many times",
      commonMistakes: [
        "Trying to iterate a generator twice.",
        "Calling `next()` without handling `StopIteration`.",
      ],
      interviewQuestions: [
        "Difference between iterable and iterator?",
        "What raises `StopIteration`?",
      ],
      revisionNotes: [
        "An iterable returns a fresh iterator from `__iter__()`.",
        "An iterator returns itself from `__iter__()`.",
      ],
      docsUrl: "https://docs.python.org/3/glossary.html#term-iterator",
    },
    {
      slug: "generators-yield",
      title: "Generators with `yield`",
      difficulty: "must-know",
      summary:
        "A function with `yield` produces values one at a time, only when you ask. No giant list in memory.",
      analogy:
        "A generator is like a Pez dispenser — each click pops out one candy, made just then. Compare that to baking a whole tray of cookies at once and storing them in a tin (a list).",
      complexity: [
        { operation: "next(gen) — produce one value", bigO: "O(1)", note: "amortized per yield" },
        { operation: "list(gen)", bigO: "O(n)", note: "consumes everything" },
        { operation: "memory used", bigO: "O(1)", note: "vs. O(n) for a list" },
      ],
      explanation:
        "Generators let you write iterators without classes. State is preserved between yields. They're memory efficient because values are computed on demand.\n\n`yield from iterable` delegates iteration to a sub-iterator.",
      syntax:
        "def gen():\n    yield 1\n    yield 2\n\ndef forward(items):\n    yield from items",
      example:
        "def fib():\n    a, b = 0, 1\n    while True:\n        yield a\n        a, b = b, a + b\n\nimport itertools\nprint(list(itertools.islice(fib(), 10)))\n# [0, 1, 1, 2, 3, 5, 8, 13, 21, 34]\n\n# Generator expression\nsq = (n*n for n in range(5))\nprint(sum(sq))    # 30",
      commonMistakes: [
        "Returning a list when a generator would suffice — wastes memory.",
        "Forgetting that calling a generator function doesn't run code; iteration does.",
      ],
      interviewQuestions: [
        "Difference between `return` and `yield`?",
        "Why are generators memory efficient?",
        "What does `yield from` do?",
      ],
      revisionNotes: [
        "Calling a generator function returns a generator — code starts on first `next`.",
        "`yield from sub` delegates and forwards `send`/`throw`.",
      ],
      exercise: {
        prompt: "Write a generator that yields squares lazily up to N.",
        solution:
          "def squares(n):\n    for i in range(n):\n        yield i*i\n\nprint(list(squares(5)))",
        expectedOutput: "[0, 1, 4, 9, 16]",
      },
      docsUrl: "https://docs.python.org/3/howto/functional.html#generators",
    },
  ],
  quiz: [
    {
      question: "What does calling a generator function do?",
      options: [
        "Runs the body and returns the result",
        "Returns a generator object without running the body",
        "Raises an error",
        "Sets up async",
      ],
      answerIndex: 1,
    },
    {
      question: "What does `yield from xs` do?",
      options: [
        "Returns xs",
        "Yields each item of xs",
        "Yields the iterator object",
        "Imports xs",
      ],
      answerIndex: 1,
    },
    {
      question: "An iterator is exhausted after iterating once. True or false?",
      options: ["True", "False", "Only for files", "Only for tuples"],
      answerIndex: 0,
    },
  ],
};
