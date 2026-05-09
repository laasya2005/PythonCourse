import type { Module } from "@/types/course";

export const fileHandlingModule: Module = {
  slug: "file-handling",
  number: 12,
  title: "File handling",
  tagline: "open, read, write, with-statements, and pathlib.",
  difficulty: "must-know",
  estMinutes: 12,
  docsUrl: "https://docs.python.org/3/tutorial/inputoutput.html#reading-and-writing-files",
  topics: [
    {
      slug: "open-with",
      title: "open() and the `with` statement",
      difficulty: "must-know",
      summary:
        "Always use `with open(path) as f:` — auto-closes even if there's an exception.",
      explanation:
        "Modes: `'r'` read, `'w'` write (truncate), `'a'` append, `'x'` exclusive create, `'b'` binary, `'t'` text (default).\n\nText mode handles encoding (default UTF-8 on most systems — pass `encoding='utf-8'` to be explicit). Binary mode gives you `bytes`.",
      syntax:
        "with open('file.txt', 'r', encoding='utf-8') as f:\n    text = f.read()\n\nwith open('out.txt', 'w', encoding='utf-8') as f:\n    f.write('hello\\n')",
      example:
        "# Read line by line — memory friendly for big files\nwith open('data.txt', 'r', encoding='utf-8') as f:\n    for line in f:\n        print(line.rstrip())\n\n# Write a list\nlines = ['a\\n', 'b\\n', 'c\\n']\nwith open('out.txt', 'w', encoding='utf-8') as f:\n    f.writelines(lines)",
      commonMistakes: [
        "Forgetting to close files — use `with`.",
        "Reading huge files with `.read()` and running out of memory.",
        "Writing with the wrong encoding and getting mojibake.",
      ],
      interviewQuestions: [
        "Why use `with open(...)`?",
        "Difference between `'w'` and `'a'` modes?",
        "How do you read a large file line by line?",
      ],
      revisionNotes: [
        "Text mode default is `'rt'` with platform-default encoding — pass `encoding='utf-8'` for portability.",
        "Iterating the file object yields lines lazily.",
        "`pathlib.Path('x').read_text()` is a shorter alternative for whole-file reads.",
      ],
      docsUrl:
        "https://docs.python.org/3/library/functions.html#open",
    },
    {
      slug: "pathlib",
      title: "pathlib for paths",
      difficulty: "nice-to-know",
      summary:
        "Object-oriented paths — `Path('a/b').exists()`, `.read_text()`, `.write_text()`.",
      explanation:
        "`pathlib.Path` replaces a lot of `os.path` boilerplate with a clean object API. Works on all OSes.",
      example:
        "from pathlib import Path\np = Path('notes') / 'todo.txt'\np.parent.mkdir(parents=True, exist_ok=True)\np.write_text('buy milk', encoding='utf-8')\nprint(p.read_text(encoding='utf-8'))\nprint(p.exists(), p.suffix, p.stem)",
      commonMistakes: [
        "Mixing `pathlib.Path` and `os.path` — pick one.",
        "Forgetting that `Path('a') / 'b'` returns a Path, not a string.",
      ],
      interviewQuestions: [
        "Why prefer `pathlib` over `os.path`?",
      ],
      revisionNotes: [
        "Use `/` to join paths.",
        "`Path.glob('**/*.py')` for recursive search.",
      ],
      docsUrl: "https://docs.python.org/3/library/pathlib.html",
    },
  ],
  quiz: [
    {
      question: "Which mode truncates an existing file?",
      options: ["'r'", "'a'", "'w'", "'x'"],
      answerIndex: 2,
    },
    {
      question: "Why use `with open(...)`?",
      options: [
        "It's faster",
        "It auto-closes the file",
        "It enables binary mode",
        "It enables encoding",
      ],
      answerIndex: 1,
    },
    {
      question: "What does iterating an open text file yield?",
      options: ["characters", "bytes", "lines", "words"],
      answerIndex: 2,
    },
  ],
};
