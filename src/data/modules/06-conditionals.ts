import type { Module } from "@/types/course";

export const conditionalsModule: Module = {
  slug: "conditionals",
  number: 6,
  title: "Conditional statements",
  tagline: "if / elif / else, ternary, match-case for clean control flow.",
  difficulty: "must-know",
  estMinutes: 10,
  docsUrl: "https://docs.python.org/3/tutorial/controlflow.html#if-statements",
  topics: [
    {
      slug: "if-elif-else",
      title: "if / elif / else",
      difficulty: "must-know",
      summary:
        "Indentation defines the block. No parentheses needed around conditions.",
      explanation:
        "Python uses indentation (4 spaces by convention) to delimit blocks. There's no `switch` — use `elif` chains or `match`.\n\nPython evaluates conditions for truthiness — empty containers, `0`, `''`, `None`, and `False` are falsy.",
      syntax:
        "if condition:\n    ...\nelif other:\n    ...\nelse:\n    ...",
      example:
        "score = 85\nif score >= 90:\n    grade = 'A'\nelif score >= 80:\n    grade = 'B'\nelse:\n    grade = 'C'\nprint(grade)         # B\n\n# Ternary expression\nstatus = 'pass' if score >= 50 else 'fail'\nprint(status)        # pass",
      commonMistakes: [
        "Using `=` (assign) instead of `==` (equal) in a condition.",
        "Mixing tabs and spaces for indentation.",
      ],
      interviewQuestions: [
        "What is truthy and falsy in Python?",
        "How do you write a ternary expression?",
      ],
      revisionNotes: [
        "Python uses indentation, not braces.",
        "No `switch` — use `elif` or `match` (3.10+).",
      ],
      docsUrl:
        "https://docs.python.org/3/tutorial/controlflow.html#if-statements",
    },
    {
      slug: "match-case",
      title: "Structural pattern matching (match/case)",
      difficulty: "nice-to-know",
      summary:
        "Python 3.10+ pattern matching for clearer branching on shape.",
      explanation:
        "`match` matches a value against patterns. Patterns can deconstruct sequences, dicts, and class instances. Use `_` as the catch-all.",
      syntax: "match value:\n    case pattern:\n        ...\n    case _:\n        ...",
      example:
        "def describe(point):\n    match point:\n        case (0, 0):\n            return 'origin'\n        case (x, 0):\n            return f'x-axis at {x}'\n        case (0, y):\n            return f'y-axis at {y}'\n        case (x, y):\n            return f'point {x},{y}'\n        case _:\n            return 'not a point'\n\nprint(describe((3, 0)))   # x-axis at 3",
      commonMistakes: [
        "Trying to match on values that look like names — they bind, not compare. Use `case Color.RED` or `case 'red'`.",
      ],
      interviewQuestions: [
        "What version introduced match/case?",
        "How do you destructure a list with match?",
      ],
      revisionNotes: [
        "Available in Python 3.10+.",
        "Capture variables: `case (x, y):` binds x and y.",
      ],
      docsUrl: "https://docs.python.org/3/tutorial/controlflow.html#match-statements",
    },
  ],
  quiz: [
    {
      question: "Which is falsy in Python?",
      options: ["'False'", "[0]", "0", "{'a': 1}"],
      answerIndex: 2,
    },
    {
      question: "Which Python version added `match` statements?",
      options: ["3.6", "3.8", "3.10", "3.12"],
      answerIndex: 2,
    },
    {
      question: "What does `'pass' if 5 > 0 else 'fail'` evaluate to?",
      options: ["'pass'", "'fail'", "True", "Error"],
      answerIndex: 0,
    },
  ],
};
