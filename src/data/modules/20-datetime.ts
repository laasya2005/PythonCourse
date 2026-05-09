import type { Module } from "@/types/course";

export const datetimeModule: Module = {
  slug: "date-and-time",
  number: 20,
  title: "Date and time",
  tagline:
    "datetime, timedelta, timezones, and parsing/formatting strings.",
  difficulty: "nice-to-know",
  estMinutes: 12,
  docsUrl: "https://docs.python.org/3/library/datetime.html",
  topics: [
    {
      slug: "datetime-basics",
      title: "datetime, date, time, timedelta",
      difficulty: "nice-to-know",
      summary:
        "`datetime.now()`, formatting with `strftime`, math with `timedelta`.",
      explanation:
        "Use `datetime.datetime` for moments in time and `datetime.timedelta` for durations. For timezone-aware datetimes, use `datetime.timezone.utc` or `zoneinfo.ZoneInfo`.",
      syntax:
        "from datetime import datetime, timedelta, timezone\nfrom zoneinfo import ZoneInfo\nnow = datetime.now()\nutc = datetime.now(timezone.utc)\nlocal = datetime.now(ZoneInfo('America/New_York'))",
      example:
        "from datetime import datetime, timedelta\nnow = datetime.now()\nprint(now.strftime('%Y-%m-%d %H:%M'))\n\nlater = now + timedelta(days=7, hours=3)\nprint(later)\n\n# Parse a string\nd = datetime.strptime('2026-05-09', '%Y-%m-%d')\nprint(d.year, d.month, d.day)",
      commonMistakes: [
        "Mixing naive (no tz) and aware (with tz) datetimes.",
        "Using `datetime.utcnow()` (deprecated) — use `datetime.now(timezone.utc)`.",
      ],
      interviewQuestions: [
        "Difference between naive and aware datetimes?",
        "How do you parse '2026-05-09'?",
      ],
      revisionNotes: [
        "Format codes: `%Y` year, `%m` month, `%d` day, `%H:%M:%S` time.",
        "`zoneinfo` (Python 3.9+) replaces pytz.",
      ],
      docsUrl:
        "https://docs.python.org/3/library/datetime.html#strftime-and-strptime-behavior",
    },
  ],
  quiz: [
    {
      question: "What does `strptime` do?",
      options: [
        "Format a datetime to string",
        "Parse a string into datetime",
        "Sleep",
        "Time a block",
      ],
      answerIndex: 1,
    },
    {
      question: "Which library replaces pytz in modern Python?",
      options: ["arrow", "dateutil", "zoneinfo", "tzdata"],
      answerIndex: 2,
    },
    {
      question: "Add 7 days to a datetime — which type?",
      options: ["timedelta", "duration", "interval", "relativedelta"],
      answerIndex: 0,
    },
  ],
};
