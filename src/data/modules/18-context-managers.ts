import type { Module } from "@/types/course";

export const contextManagersModule: Module = {
  slug: "context-managers",
  number: 18,
  title: "Context managers",
  tagline: "The `with` statement, __enter__/__exit__, and contextlib.",
  difficulty: "advanced",
  estMinutes: 12,
  docsUrl: "https://docs.python.org/3/reference/datamodel.html#context-managers",
  topics: [
    {
      slug: "with-statement",
      title: "The `with` statement",
      difficulty: "advanced",
      summary:
        "Guarantees the cleanup step always runs — even when something goes wrong. Used for files, locks, database connections.",
      analogy:
        "Using `with` is like a self-closing door. You walk in (setup), do your work, and even if you trip on the way out (an exception), the door still latches behind you (teardown).",
      explanation:
        "Any object implementing `__enter__` and `__exit__` works in a `with` block. `__enter__` returns the value bound by `as`. `__exit__(exc_type, exc, tb)` runs on the way out — return True to swallow the exception.\n\n`contextlib.contextmanager` lets you write context managers as generators, often shorter.",
      syntax:
        "from contextlib import contextmanager\n\n@contextmanager\ndef opened(path):\n    f = open(path)\n    try:\n        yield f\n    finally:\n        f.close()",
      example:
        'class Timer:\n    def __enter__(self):\n        import time\n        self.t0 = time.perf_counter()\n        return self\n    def __exit__(self, exc_type, exc, tb):\n        import time\n        print(f"took {(time.perf_counter()-self.t0)*1000:.1f}ms")\n        return False  # don\'t suppress exceptions\n\nwith Timer():\n    sum(range(10**6))',
      commonMistakes: [
        "Returning True from `__exit__` accidentally and silencing real errors.",
        "Doing cleanup in `__init__` instead of `__exit__`.",
      ],
      interviewQuestions: [
        "How do you implement a custom context manager?",
        "What does `contextlib.contextmanager` do?",
        "When would you use `contextlib.suppress`?",
      ],
      revisionNotes: [
        "`__exit__` returning True swallows the exception.",
        "`contextlib.suppress(KeyError)` is a clean way to ignore specific errors.",
        "`contextlib.ExitStack` lets you push variable-length context managers.",
      ],
      docsUrl:
        "https://docs.python.org/3/library/contextlib.html",
    },
  ],
  quiz: [
    {
      question: "Which two methods does the context manager protocol require?",
      options: [
        "__init__/__del__",
        "__enter__/__exit__",
        "__open__/__close__",
        "__start__/__stop__",
      ],
      answerIndex: 1,
    },
    {
      question: "What does `__exit__` returning True do?",
      options: [
        "Re-raises",
        "Suppresses the exception",
        "Logs it",
        "Restarts the block",
      ],
      answerIndex: 1,
    },
    {
      question: "Which decorator turns a generator into a context manager?",
      options: [
        "@contextmanager",
        "@contextlib.cm",
        "@with_statement",
        "@managed",
      ],
      answerIndex: 0,
    },
  ],
};
