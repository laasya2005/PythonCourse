import type { Module } from "@/types/course";

export const regexModule: Module = {
  slug: "regular-expressions",
  number: 19,
  title: "Regular expressions",
  tagline: "Match, search, findall, sub — and the patterns you actually need.",
  difficulty: "nice-to-know",
  estMinutes: 15,
  docsUrl: "https://docs.python.org/3/library/re.html",
  topics: [
    {
      slug: "re-basics",
      title: "re module basics",
      difficulty: "nice-to-know",
      summary:
        "`re.match` (start), `re.search` (anywhere), `re.findall`, `re.sub`. Use raw strings.",
      explanation:
        "Always use raw strings (`r'...'`) for patterns to avoid Python-level backslash escaping.\n\nCompile reusable patterns with `re.compile()` for speed when used in a loop.",
      syntax:
        "import re\nre.search(r'pattern', text)\nre.findall(r'\\d+', text)\nre.sub(r'\\s+', ' ', text)\np = re.compile(r'(\\w+)@(\\w+)')",
      example:
        'import re\ntext = "Order 1234 placed on 2026-05-09"\nm = re.search(r"(\\d+)", text)\nif m:\n    print(m.group(1))            # 1234\n\n# Find all numbers\nprint(re.findall(r"\\d+", text))  # [\'1234\', \'2026\', \'05\', \'09\']\n\n# Replace whitespace runs with single space\nprint(re.sub(r"\\s+", " ", "  hi   there  "))',
      commonMistakes: [
        "Forgetting `r''` prefix and fighting double backslashes.",
        "Using `re.match` when you really want `re.search` — `match` only checks the start.",
        "Not escaping special characters when matching them literally.",
      ],
      interviewQuestions: [
        "Difference between `re.match` and `re.search`?",
        "What's the result of `re.findall(r'a.', 'abacad')`?",
        "When should you use `re.compile`?",
      ],
      revisionNotes: [
        "Common classes: `\\d` digit, `\\w` word, `\\s` whitespace, `.` any char.",
        "Quantifiers: `*` 0+, `+` 1+, `?` 0/1, `{n,m}`.",
        "`re.IGNORECASE`, `re.MULTILINE`, `re.DOTALL` are useful flags.",
      ],
      docsUrl: "https://docs.python.org/3/howto/regex.html",
    },
  ],
  quiz: [
    {
      question: "Which checks for a pattern anywhere in the string?",
      options: ["re.match", "re.search", "re.fullmatch", "re.startswith"],
      answerIndex: 1,
    },
    {
      question: "Why use raw strings for regex?",
      options: [
        "Faster",
        "Avoids double backslashes",
        "Required by Python",
        "Smaller memory",
      ],
      answerIndex: 1,
    },
    {
      question: "What does `\\w` match?",
      options: [
        "Whitespace",
        "Word character (letters, digits, _)",
        "Window character",
        "Wildcard",
      ],
      answerIndex: 1,
    },
  ],
};
