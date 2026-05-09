import type { Module } from "@/types/course";

export const memoryModule: Module = {
  slug: "memory-management",
  number: 29,
  title: "Memory management basics",
  tagline:
    "Reference counting, garbage collection, and the GIL — what to know for interviews.",
  difficulty: "advanced",
  estMinutes: 10,
  docsUrl: "https://docs.python.org/3/glossary.html#term-garbage-collection",
  topics: [
    {
      slug: "refcount-gc",
      title: "Reference counting + cycle GC",
      difficulty: "advanced",
      summary:
        "CPython uses refcounts for most cleanup; the cycle collector handles cycles.",
      explanation:
        "Every object tracks how many references point to it. When the count hits zero, the object is freed immediately. For reference cycles (object A references B, B references A), CPython runs a periodic generational garbage collector.\n\nThe GIL (Global Interpreter Lock) means only one thread executes Python bytecode at a time — fine for I/O-bound concurrency, limiting for CPU-bound. Use `multiprocessing` to bypass it.",
      example:
        "import sys, gc\nx = [1, 2, 3]\nprint(sys.getrefcount(x))   # 2 = x + the argument to getrefcount\n\n# Cycles\na = []\nb = [a]\na.append(b)\ndel a, b\ngc.collect()                # explicitly run the cycle collector",
      commonMistakes: [
        "Storing references to large objects in long-lived caches without bounds.",
        "Assuming threads give true parallelism for CPU work — they don't.",
      ],
      interviewQuestions: [
        "What is the GIL?",
        "How does CPython manage memory?",
        "When would you use `__slots__`?",
      ],
      revisionNotes: [
        "`__slots__` removes per-instance `__dict__` and saves memory for many instances.",
        "Modules and classes are usually never freed (long-lived).",
      ],
      docsUrl: "https://docs.python.org/3/library/gc.html",
    },
  ],
  quiz: [
    {
      question: "What is the GIL?",
      options: [
        "Gigabyte Interpreter Loader",
        "Global Interpreter Lock — one thread runs Python bytecode at a time",
        "Garbage Indexing List",
        "Generic Iterator Locator",
      ],
      answerIndex: 1,
    },
    {
      question: "How does CPython free most objects?",
      options: [
        "Mark and sweep",
        "Reference counting",
        "Manual `free()`",
        "Stop-the-world GC every 1s",
      ],
      answerIndex: 1,
    },
    {
      question: "What does `__slots__` do?",
      options: [
        "Adds slots to a list",
        "Limits attributes and saves memory",
        "Pre-allocates pools",
        "Locks the class",
      ],
      answerIndex: 1,
    },
  ],
};
