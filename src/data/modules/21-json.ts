import type { Module } from "@/types/course";

export const jsonModule: Module = {
  slug: "json",
  number: 21,
  title: "JSON",
  tagline: "Encode and decode JSON with the standard library.",
  difficulty: "must-know",
  estMinutes: 8,
  docsUrl: "https://docs.python.org/3/library/json.html",
  topics: [
    {
      slug: "json-loads-dumps",
      title: "json.loads / dumps and load / dump",
      difficulty: "must-know",
      summary:
        "`loads`/`dumps` work with strings; `load`/`dump` work with file objects.",
      explanation:
        "JSON only supports a small set of types: object (dict), array (list), string, number, bool, null. Tuples become arrays. Sets and bytes don't serialize without a custom encoder.",
      syntax:
        "import json\njson.dumps(obj)\njson.dumps(obj, indent=2, sort_keys=True)\njson.loads(s)\njson.dump(obj, file)\njson.load(file)",
      example:
        'import json\ndata = {"name": "Ada", "skills": ["Python", "Math"], "active": True}\ns = json.dumps(data, indent=2)\nprint(s)\n\nback = json.loads(s)\nprint(back["skills"][0])   # Python\n\n# Files\n# with open(\'out.json\', \'w\') as f:\n#     json.dump(data, f)',
      commonMistakes: [
        "Confusing `loads` (string) with `load` (file).",
        "Trying to serialize sets, datetimes, or custom objects without a custom encoder.",
        "Forgetting that JSON keys are always strings.",
      ],
      interviewQuestions: [
        "Difference between `loads` and `load`?",
        "How do you pretty-print JSON?",
        "How do you serialize a datetime to JSON?",
      ],
      revisionNotes: [
        "`indent=2` for pretty output.",
        "`default=` arg gives a fallback for unsupported types.",
        "JSON keys always become strings — `json.dumps({1:'a'})` -> `{\"1\": \"a\"}`.",
      ],
      docsUrl: "https://docs.python.org/3/library/json.html",
    },
  ],
  quiz: [
    {
      question: "Which function reads JSON from a string?",
      options: ["json.read", "json.parse", "json.loads", "json.load"],
      answerIndex: 2,
    },
    {
      question: "What happens to a Python tuple in JSON?",
      options: ["Stays a tuple", "Becomes an array", "Becomes a dict", "Errors"],
      answerIndex: 1,
    },
    {
      question: "How do you pretty-print with json.dumps?",
      options: [
        "pretty=True",
        "indent=2",
        "format='pretty'",
        "human=True",
      ],
      answerIndex: 1,
    },
  ],
};
