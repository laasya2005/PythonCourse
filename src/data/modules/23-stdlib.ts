import type { Module } from "@/types/course";

export const stdlibModule: Module = {
  slug: "standard-library-essentials",
  number: 23,
  title: "Standard library essentials",
  tagline:
    "collections, itertools, functools, os, sys, pathlib — the high-leverage stdlib.",
  difficulty: "must-know",
  estMinutes: 18,
  docsUrl: "https://docs.python.org/3/library/index.html",
  topics: [
    {
      slug: "collections-itertools",
      title: "collections and itertools",
      difficulty: "must-know",
      summary:
        "Counter, defaultdict, deque, namedtuple. islice, chain, groupby, combinations.",
      explanation:
        "These two modules are the most useful daily helpers.\n\n`collections.Counter` counts hashables and supports arithmetic. `defaultdict` auto-creates missing keys. `deque` is a fast double-ended queue.\n\n`itertools` has lazy combinators: `chain` flattens, `islice` slices iterators, `groupby` groups consecutive equals, `combinations`/`permutations`/`product` for combinatorics.",
      example:
        "from collections import Counter, defaultdict, deque\nprint(Counter('mississippi').most_common(2))\n# [('s', 4), ('i', 4)]   # i and s tie\n\nd = defaultdict(list)\nfor k, v in [('a', 1), ('b', 2), ('a', 3)]:\n    d[k].append(v)\nprint(dict(d))\n\nfrom itertools import islice, combinations\nprint(list(islice(range(10), 2, 6)))    # [2, 3, 4, 5]\nprint(list(combinations('abc', 2)))     # [('a','b'),('a','c'),('b','c')]",
      commonMistakes: [
        "Reaching for raw dicts when Counter/defaultdict are clearer.",
        "Building a list with append in a loop when itertools could chain lazily.",
      ],
      interviewQuestions: [
        "How do you count items in a list efficiently?",
        "Difference between defaultdict and dict.setdefault?",
        "What's the time complexity of deque popleft?",
      ],
      revisionNotes: [
        "`Counter(a) - Counter(b)` keeps only positive counts.",
        "`itertools.chain(*lists)` flattens one level.",
        "`functools.lru_cache` is essentially memoization.",
      ],
      docsUrl: "https://docs.python.org/3/library/collections.html",
    },
    {
      slug: "os-sys-pathlib",
      title: "os, sys, pathlib quick tour",
      difficulty: "nice-to-know",
      summary:
        "Environment, paths, command-line args, exits.",
      explanation:
        "`os` and `pathlib` for filesystem, `sys` for runtime info (argv, exit, path).",
      example:
        "import sys, os\nfrom pathlib import Path\n\nprint(sys.argv)            # command-line args\nprint(sys.version_info)\n\nprint(os.environ.get('HOME'))\nprint(Path.cwd())\nprint(list(Path('.').glob('*.py'))[:5])",
      commonMistakes: [
        "String-concatenating paths instead of using `Path` or `os.path.join`.",
      ],
      interviewQuestions: [
        "How do you read an environment variable?",
        "How do you exit with status code 1?",
      ],
      revisionNotes: [
        "`sys.exit(1)` exits non-zero.",
        "`os.environ.get('X', 'default')` is safer than `os.environ['X']`.",
      ],
      docsUrl: "https://docs.python.org/3/library/sys.html",
    },
  ],
  quiz: [
    {
      question: "Which gives you grouped consecutive equal items?",
      options: [
        "itertools.groupby",
        "collections.group",
        "itertools.cluster",
        "functools.group",
      ],
      answerIndex: 0,
    },
    {
      question: "Which is O(1) at both ends?",
      options: ["list", "tuple", "deque", "Counter"],
      answerIndex: 2,
    },
    {
      question: "Which built-in caches function results?",
      options: [
        "functools.cache_call",
        "functools.lru_cache",
        "itertools.cache",
        "collections.cached",
      ],
      answerIndex: 1,
    },
  ],
};
