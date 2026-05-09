import type { Module } from "@/types/course";

export const debuggingModule: Module = {
  slug: "debugging",
  number: 28,
  title: "Debugging",
  tagline: "print, breakpoint(), pdb, and structured logging.",
  difficulty: "nice-to-know",
  estMinutes: 8,
  docsUrl: "https://docs.python.org/3/library/pdb.html",
  topics: [
    {
      slug: "breakpoint-pdb",
      title: "breakpoint() and pdb",
      difficulty: "nice-to-know",
      summary:
        "Drop into a debugger by writing `breakpoint()`. Step, inspect, continue.",
      explanation:
        "`breakpoint()` (Python 3.7+) drops into the interactive debugger. Common commands: `n` next line, `s` step into, `c` continue, `p var` print, `l` list, `q` quit.\n\nFor logs, prefer `logging` over `print` once your code grows past 'script'.",
      example:
        'def total(items):\n    breakpoint()       # interactive debugger here\n    return sum(items)\n\nprint(total([1, 2, 3]))\n\n# In the debugger:\n# (Pdb) p items\n# [1, 2, 3]\n# (Pdb) c\n# 6',
      commonMistakes: [
        "Leaving `breakpoint()` in committed code.",
        "Logging at the wrong level — debug vs info vs error.",
      ],
      interviewQuestions: [
        "How do you set a breakpoint in Python without an IDE?",
        "Difference between print debugging and logging?",
      ],
      revisionNotes: [
        "`PYTHONBREAKPOINT=0` disables breakpoints in production.",
        "Use the `logging` module with `logger.debug/info/warning/error`.",
      ],
      docsUrl: "https://docs.python.org/3/library/pdb.html",
    },
  ],
  quiz: [
    {
      question: "What does `breakpoint()` do?",
      options: [
        "Stops the program",
        "Drops into the debugger",
        "Logs a message",
        "Throws an error",
      ],
      answerIndex: 1,
    },
    {
      question: "Which env var disables `breakpoint()`?",
      options: [
        "PYTHON_NOBREAK",
        "PYTHONBREAKPOINT=0",
        "PYTHONDEBUG=0",
        "NO_BREAK=1",
      ],
      answerIndex: 1,
    },
    {
      question: "What's the right level for an unrecoverable error?",
      options: ["debug", "info", "warning", "error"],
      answerIndex: 3,
    },
  ],
};
