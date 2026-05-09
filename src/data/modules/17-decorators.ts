import type { Module } from "@/types/course";

export const decoratorsModule: Module = {
  slug: "decorators",
  number: 17,
  title: "Decorators",
  tagline: "Wrap functions to add behavior. The @ syntax explained.",
  difficulty: "advanced",
  estMinutes: 15,
  docsUrl:
    "https://docs.python.org/3/glossary.html#term-decorator",
  topics: [
    {
      slug: "what-is-a-decorator",
      title: "What is a decorator?",
      difficulty: "advanced",
      summary:
        "A wrapper that adds behavior around an existing function — without changing the function itself.",
      analogy:
        "A decorator is like a gift wrapper. The present inside (your function) doesn't change, but you've added a layer outside it — a bow that times how long the present takes to open, or a tag that logs who unwrapped it.",
      explanation:
        "`@deco` above `def f` is just sugar for `f = deco(f)`. Decorators are how Python adds cross-cutting concerns like logging, caching, retries, and authentication without touching the wrapped function.\n\nUse `functools.wraps` inside your wrapper so the original name and docstring are preserved.",
      syntax:
        "import functools\ndef deco(fn):\n    @functools.wraps(fn)\n    def wrapper(*args, **kw):\n        # before\n        result = fn(*args, **kw)\n        # after\n        return result\n    return wrapper\n\n@deco\ndef hello():\n    ...",
      example:
        'import functools, time\n\ndef timed(fn):\n    @functools.wraps(fn)\n    def wrapper(*a, **k):\n        t0 = time.perf_counter()\n        out = fn(*a, **k)\n        print(f"{fn.__name__} took {(time.perf_counter()-t0)*1000:.2f}ms")\n        return out\n    return wrapper\n\n@timed\ndef slow():\n    sum(range(10**6))\n\nslow()',
      commonMistakes: [
        "Forgetting `functools.wraps` — the wrapped function loses its name and docs.",
        "Calling `@deco` without parentheses when the decorator takes args.",
      ],
      interviewQuestions: [
        "What is `functools.wraps` for?",
        "How would you write a decorator that takes arguments?",
        "What is the difference between `@dec` and `@dec()`?",
      ],
      revisionNotes: [
        "`@dec` is `f = dec(f)`.",
        "`@dec(arg)` is `f = dec(arg)(f)` — the outer call returns the actual decorator.",
        "`functools.lru_cache` is a built-in caching decorator.",
      ],
      exercise: {
        prompt: "Write a decorator `@count_calls` that tracks how many times a function ran.",
        solution:
          "import functools\ndef count_calls(fn):\n    @functools.wraps(fn)\n    def wrapper(*a, **k):\n        wrapper.calls += 1\n        return fn(*a, **k)\n    wrapper.calls = 0\n    return wrapper\n\n@count_calls\ndef hi():\n    pass\n\nhi(); hi(); hi()\nprint(hi.calls)",
        expectedOutput: "3",
      },
      docsUrl:
        "https://docs.python.org/3/glossary.html#term-decorator",
    },
  ],
  quiz: [
    {
      question: "What is `@deco` above `def f` equivalent to?",
      options: [
        "deco.f",
        "f = deco(f)",
        "deco(f).run()",
        "f.deco()",
      ],
      answerIndex: 1,
    },
    {
      question: "Why use `functools.wraps`?",
      options: [
        "Speeds up the function",
        "Preserves the wrapped function's metadata (name, doc)",
        "Caches return values",
        "Threads it",
      ],
      answerIndex: 1,
    },
    {
      question: "What does `functools.lru_cache` do?",
      options: [
        "Logs calls",
        "Memoizes return values up to a max size",
        "Times the call",
        "Disables the function",
      ],
      answerIndex: 1,
    },
  ],
};
