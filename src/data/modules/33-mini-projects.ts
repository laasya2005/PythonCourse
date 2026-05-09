import type { Module } from "@/types/course";

export const miniProjectsModule: Module = {
  slug: "mini-projects",
  number: 33,
  title: "Mini projects",
  tagline:
    "Small, finishable Python projects that exercise everything you've learned.",
  difficulty: "nice-to-know",
  estMinutes: 30,
  topics: [
    {
      slug: "todo-cli",
      title: "Project: To-do CLI",
      difficulty: "nice-to-know",
      summary:
        "JSON-backed to-do list runnable from the command line. Practices files, JSON, argparse, dataclasses.",
      explanation:
        "Build a CLI that supports `add`, `list`, `done`, and `remove`. Persist to `~/.todo.json`. Use `argparse` for the CLI, `dataclasses` for the model, `json` for storage.\n\nGoals: learn module organization, CLI ergonomics, and graceful error handling.",
      example:
        '# todo.py — minimal sketch\nimport argparse, json\nfrom dataclasses import dataclass, asdict\nfrom pathlib import Path\n\nDB = Path.home() / ".todo.json"\n\n@dataclass\nclass Task:\n    id: int\n    text: str\n    done: bool = False\n\ndef load():\n    if not DB.exists():\n        return []\n    return [Task(**t) for t in json.loads(DB.read_text())]\n\ndef save(tasks):\n    DB.write_text(json.dumps([asdict(t) for t in tasks], indent=2))\n\ndef add(text):\n    tasks = load()\n    new = Task(id=max([t.id for t in tasks], default=0) + 1, text=text)\n    tasks.append(new)\n    save(tasks)\n\ndef ls():\n    for t in load():\n        check = "x" if t.done else " "\n        print(f"[{check}] {t.id} {t.text}")\n\ndef main():\n    ap = argparse.ArgumentParser()\n    sub = ap.add_subparsers(dest="cmd", required=True)\n    a = sub.add_parser("add"); a.add_argument("text", nargs="+")\n    sub.add_parser("list")\n    args = ap.parse_args()\n    if args.cmd == "add": add(" ".join(args.text))\n    elif args.cmd == "list": ls()\n\nif __name__ == "__main__":\n    main()',
      commonMistakes: [
        "Forgetting `if __name__ == \"__main__\":` and running on import.",
        "Not handling missing or empty JSON file.",
      ],
      interviewQuestions: [
        "How would you persist state for a CLI tool?",
        "How does `argparse` handle subcommands?",
      ],
      revisionNotes: [
        "Pin the storage path in one place — `DB = Path.home() / '.todo.json'`.",
        "Use `Path.write_text` / `read_text` for short whole-file IO.",
      ],
      docsUrl: "https://docs.python.org/3/library/argparse.html",
    },
    {
      slug: "ideas",
      title: "More project ideas",
      difficulty: "nice-to-know",
      summary:
        "Finishable projects that reinforce different concepts. Pick one and ship it.",
      explanation:
        "- **URL shortener** — Flask/FastAPI + sqlite + hashing. Practices web basics, request handling.\n\n- **Markdown to HTML** — read a `.md` file, parse, output HTML. Practices regex, file IO, classes.\n\n- **Word frequency CLI** — count tokens across files, top-k via `Counter`. Practices stdlib mastery.\n\n- **Personal RSS reader** — fetch feeds, parse XML, persist to SQLite. Practices networking, parsing.\n\n- **Quiz app** — load questions from JSON, score the user. Practices control flow + IO.\n\n- **Async link checker** — given a URL, crawl links and report broken ones with `httpx` + `asyncio`. Practices async.",
      example:
        '# Word frequency CLI sketch\nfrom collections import Counter\nimport sys\nfrom pathlib import Path\n\ndef top_words(path, n=5):\n    text = Path(path).read_text(encoding="utf-8").lower()\n    words = [w.strip(".,!?\\"\'") for w in text.split() if w]\n    return Counter(words).most_common(n)\n\nif __name__ == "__main__":\n    for word, count in top_words(sys.argv[1]):\n        print(f"{count:>5}  {word}")',
      commonMistakes: [
        "Choosing a project too big to finish — pick something you can complete in a weekend.",
      ],
      interviewQuestions: [
        "Talk about a project you built — design, problems, and what you'd change.",
      ],
      revisionNotes: [
        "Interviewers love specifics: 'I used Counter because it gave most_common in O(n log k).'",
      ],
    },
  ],
  quiz: [
    {
      question: "Which stdlib parses CLI arguments?",
      options: ["click", "argparse", "getopt", "sysargs"],
      answerIndex: 1,
    },
    {
      question:
        "Which is best for storing a small key/value list locally?",
      options: [
        "JSON file",
        "PostgreSQL",
        "Redis",
        "S3",
      ],
      answerIndex: 0,
    },
    {
      question: "Which is best to discuss in an interview?",
      options: [
        "Theoretical, never built",
        "Big project you didn't finish",
        "Small project you can describe in detail",
        "Someone else's code",
      ],
      answerIndex: 2,
    },
  ],
};
