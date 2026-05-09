import type { Module } from "@/types/course";

export const collectionsModule: Module = {
  slug: "collections",
  number: 5,
  title: "Lists, tuples, sets, dictionaries",
  tagline:
    "The four built-in collections. Pick the right one and your code gets faster and clearer.",
  difficulty: "must-know",
  estMinutes: 30,
  docsUrl: "https://docs.python.org/3/tutorial/datastructures.html",
  topics: [
    {
      slug: "lists",
      title: "Lists — the all-purpose ordered container",
      difficulty: "must-know",
      summary:
        "Mutable, ordered, allows duplicates. Adding to the end is fast; inserting at the front is slow.",
      analogy:
        "A list is like a row of numbered lockers. Adding a new locker at the end is quick, but squeezing one in at the front means shifting every other locker over by one.",
      explanation:
        "Lists are Python's most common collection — dynamic arrays under the hood. They keep items in order, allow duplicates, and let you mix types (though usually you shouldn't).\n\nThe key performance fact: adding to the end is fast (amortized constant time), but inserting or removing near the front is slow because every other item has to shift. Checking if something is in a list (`x in lst`) is also slow — use a set when you do that often.",
      complexity: [
        { operation: "append(x), pop()", bigO: "O(1)", note: "amortized — fast end ops" },
        { operation: "insert(0, x), pop(0)", bigO: "O(n)", note: "shifts every other item" },
        { operation: "x in lst", bigO: "O(n)", note: "scans linearly" },
        { operation: "lst[i] (index)", bigO: "O(1)" },
        { operation: "lst.sort() / sorted(lst)", bigO: "O(n log n)", note: "Timsort, stable" },
        { operation: "len(lst)", bigO: "O(1)" },
      ],
      syntax:
        "lst = [1, 2, 3]\nlst.append(4)\nlst.extend([5, 6])\nlst.insert(0, 'a')\nlst.pop()           # remove last\nlst.pop(0)          # remove first\nlst.remove(value)   # remove first matching value\nlst.sort()\nsorted(lst)         # returns a new list",
      example:
        "nums = [3, 1, 4, 1, 5, 9, 2, 6]\nnums.sort()\nprint(nums)              # [1, 1, 2, 3, 4, 5, 6, 9]\n\nprint(nums[-3:])         # [5, 6, 9]\nprint([n * 2 for n in nums if n % 2 == 0])  # [4, 8, 12]\n\n# Stack: append + pop\nstack = []\nstack.append('a')\nstack.append('b')\nprint(stack.pop())       # 'b'\n\n# Queue: use collections.deque, NOT list (pop(0) is O(n))",
      commonMistakes: [
        "Mutating a list while iterating over it — skips items or raises.",
        "Using `lst.pop(0)` for queues — it's O(n). Use `collections.deque`.",
        "Calling `.sort()` and assigning the return value — it returns None.",
        "Confusing `.append([1,2])` with `.extend([1,2])`.",
      ],
      interviewQuestions: [
        "How is a Python list implemented?",
        "Difference between `append` and `extend`?",
        "How would you remove duplicates from a list while keeping order?",
        "Time complexity of `in`, `append`, `insert(0, x)`, `pop()`, `pop(0)`?",
      ],
      revisionNotes: [
        "Lists are dynamic arrays of pointers, not linked lists.",
        "Append/pop end: O(1) amortized. Front operations: O(n).",
        "Use `deque` from `collections` for O(1) operations on both ends.",
      ],
      exercise: {
        prompt: "Find the second-largest unique number in a list.",
        starter: "nums = [4, 1, 7, 7, 3]\n# produce 4",
        solution:
          "nums = [4, 1, 7, 7, 3]\nuniq = sorted(set(nums), reverse=True)\nprint(uniq[1])",
        expectedOutput: "4",
      },
      docsUrl: "https://docs.python.org/3/tutorial/datastructures.html#more-on-lists",
    },
    {
      slug: "tuples",
      title: "Tuples — immutable, often a 'record'",
      difficulty: "must-know",
      summary:
        "Like a list, but locked — once made, you can't change it. Great for fixed-size records.",
      analogy:
        "A tuple is like a sealed envelope with a few items inside. You can read what's in it, but you can't add, remove, or swap anything without making a brand-new envelope.",
      explanation:
        "Tuples are immutable lists. Because they don't change, Python can use them as dictionary keys or set elements (as long as everything inside is also unchangeable).\n\nReach for a tuple when you have a fixed-size collection where the position carries meaning — like an (x, y) coordinate or a (name, age) record. For named fields, prefer `collections.namedtuple` or a `dataclass`.",
      complexity: [
        { operation: "t[i] (index)", bigO: "O(1)" },
        { operation: "x in t", bigO: "O(n)" },
        { operation: "len(t)", bigO: "O(1)" },
        { operation: "hash(t)", bigO: "O(n)", note: "if all items are hashable" },
      ],
      syntax: "t = (1, 2, 3)\nempty = ()\nsingle = (1,)   # the comma makes it a tuple",
      example:
        "point = (3, 4)\nx, y = point         # tuple unpacking\nprint(x + y)         # 7\n\n# Tuples as dict keys\ndistances = {(0, 0): 0, (3, 4): 5}\nprint(distances[(3, 4)])  # 5\n\n# Single-element tuple needs the comma\nnot_tuple = (1)        # this is just int 1\nis_tuple = (1,)\nprint(type(not_tuple), type(is_tuple))",
      commonMistakes: [
        "Forgetting the trailing comma for single-element tuples.",
        "Trying to use a tuple containing a list as a dict key — fails because lists aren't hashable.",
        "Using a tuple when a list would be more idiomatic (resizable data).",
      ],
      interviewQuestions: [
        "Difference between a list and a tuple, beyond mutability?",
        "When would you use a namedtuple over a tuple?",
        "Are tuples always hashable?",
      ],
      revisionNotes: [
        "Tuples are hashable iff all their elements are hashable.",
        "`a, b = b, a` — the classic Pythonic swap uses tuple packing/unpacking.",
        "`*rest` works in unpacking: `first, *rest = [1, 2, 3, 4]` -> rest is [2, 3, 4].",
      ],
      exercise: {
        prompt: "Swap two variables without a temp.",
        starter: "a, b = 1, 2\n# swap so a == 2 and b == 1",
        solution: "a, b = 1, 2\na, b = b, a\nprint(a, b)",
        expectedOutput: "2 1",
      },
      docsUrl: "https://docs.python.org/3/tutorial/datastructures.html#tuples-and-sequences",
    },
    {
      slug: "sets",
      title: "Sets — fast lookup, no duplicates",
      difficulty: "must-know",
      summary:
        "Unordered bag of unique items. Built for two things: 'is X in here?' and removing duplicates.",
      analogy:
        "A set is like the guest list at a party — it doesn't matter what order names are written in, and the same person can't be on it twice. The bouncer can check 'is Alex on the list?' instantly.",
      explanation:
        "Sets store unique items in a hash table, which makes membership checks (`x in s`) and add/remove operations effectively instant.\n\nThey support all the math set operations you'd expect: union (`|`), intersection (`&`), difference (`-`), symmetric difference (`^`).\n\n`frozenset` is the immutable cousin — usable as a dictionary key or as an element of another set.",
      complexity: [
        { operation: "x in s", bigO: "O(1)", note: "average — hash table" },
        { operation: "s.add(x), s.remove(x)", bigO: "O(1)", note: "average" },
        { operation: "a | b, a & b", bigO: "O(len(a) + len(b))" },
        { operation: "a - b", bigO: "O(len(a))" },
        { operation: "len(s)", bigO: "O(1)" },
      ],
      syntax:
        "s = {1, 2, 3}\nempty = set()        # NOT {} — that's a dict\ns.add(4)\ns.discard(2)         # no error if missing\ns.remove(3)          # KeyError if missing\nfs = frozenset([1, 2])",
      example:
        "a = {1, 2, 3}\nb = {2, 3, 4}\nprint(a | b)         # {1, 2, 3, 4}\nprint(a & b)         # {2, 3}\nprint(a - b)         # {1}\nprint(a ^ b)         # {1, 4}\n\nseen = set()\nfor x in [1, 2, 1, 3, 2]:\n    if x not in seen:        # O(1) average\n        print(x)\n        seen.add(x)\n# 1 2 3",
      commonMistakes: [
        "Using `{}` for an empty set — that's an empty dict.",
        "Trying to put a list inside a set — lists aren't hashable.",
        "Relying on iteration order — sets are unordered.",
      ],
      interviewQuestions: [
        "How do you find common elements between two lists?",
        "What's the time complexity of `in` for a list vs a set?",
        "What's the difference between `set` and `frozenset`?",
      ],
      revisionNotes: [
        "Empty set: `set()`, not `{}`.",
        "Set elements must be hashable.",
        "`a.issubset(b)`, `a.isdisjoint(b)` for predicates.",
      ],
      exercise: {
        prompt: "Find elements in list a but not in list b.",
        starter:
          "a = [1, 2, 3, 4]\nb = [3, 4, 5]\n# produce {1, 2}",
        solution:
          "a = [1, 2, 3, 4]\nb = [3, 4, 5]\nprint(set(a) - set(b))",
        expectedOutput: "{1, 2}",
      },
      docsUrl: "https://docs.python.org/3/tutorial/datastructures.html#sets",
    },
    {
      slug: "dictionaries",
      title: "Dictionaries — fast lookup by name",
      difficulty: "must-know",
      summary:
        "Pairs a unique key with a value. Lookup is effectively instant. Keeps things in the order you added them.",
      analogy:
        "A dictionary is like a phone book. You don't read it cover to cover — you flip straight to the name and read off the number. Adding a new contact, looking one up, or removing one is just as quick.",
      explanation:
        "Dicts are Python's hash maps. Keys must be hashable (strings, numbers, or tuples of those — anything immutable).\n\nSince Python 3.7, dicts officially keep keys in the order you added them. Iteration follows that order.\n\nMethods you should know cold: `.get(k, default)`, `.setdefault(k, default)`, `.pop(k, default)`, `.items()`, `.keys()`, `.values()`, `.update(other)`. For grouping or counting, reach for `collections.Counter` and `collections.defaultdict` — they save you a lot of typing.",
      complexity: [
        { operation: "d[k], d.get(k)", bigO: "O(1)", note: "average" },
        { operation: "d[k] = v, del d[k]", bigO: "O(1)", note: "average" },
        { operation: "k in d", bigO: "O(1)", note: "average" },
        { operation: "len(d)", bigO: "O(1)" },
        { operation: "iterating d.items()", bigO: "O(n)" },
      ],
      syntax:
        'd = {"a": 1, "b": 2}\nd["c"] = 3\nd.get("missing", 0)\nd.setdefault("k", []).append(1)\nfor k, v in d.items(): ...\n{**d1, **d2}            # merge\nd1 | d2                 # merge (3.9+)',
      example:
        '# Counting with .get\nwords = ["apple", "banana", "apple", "cherry", "banana", "apple"]\ncounts = {}\nfor w in words:\n    counts[w] = counts.get(w, 0) + 1\nprint(counts)           # {\'apple\': 3, \'banana\': 2, \'cherry\': 1}\n\n# Or with Counter\nfrom collections import Counter\nprint(Counter(words).most_common(2))   # [(\'apple\', 3), (\'banana\', 2)]\n\n# Iteration\nfor k, v in counts.items():\n    print(k, v)',
      commonMistakes: [
        "Using `dict.keys()` membership when you mean `key in dict` (both work, but the second is idiomatic).",
        "Modifying a dict while iterating over it — RuntimeError. Iterate over `list(d.items())` if you must mutate.",
        "Using `d['missing']` when you should use `d.get('missing')`.",
        "Using a mutable object (list) as a key — TypeError.",
      ],
      interviewQuestions: [
        "Time complexity of dict get/set/delete?",
        "Difference between `d.get(k)` and `d[k]`?",
        "How would you merge two dictionaries?",
        "What can be a dict key?",
        "How do you count word frequencies in Python?",
      ],
      revisionNotes: [
        "Dicts preserve insertion order (Python 3.7+).",
        "`Counter`, `defaultdict`, `OrderedDict` live in `collections`.",
        "`dict.items()` returns a view — it reflects later changes to the dict.",
        "`d1 | d2` merges in 3.9+; `{**d1, **d2}` works everywhere modern.",
      ],
      exercise: {
        prompt: "Group words by their first letter.",
        starter:
          'words = ["apple", "ant", "bat", "bear", "cat"]\n# produce {\'a\': [\'apple\', \'ant\'], \'b\': [\'bat\', \'bear\'], \'c\': [\'cat\']}',
        solution:
          'words = ["apple", "ant", "bat", "bear", "cat"]\nfrom collections import defaultdict\ngroups = defaultdict(list)\nfor w in words:\n    groups[w[0]].append(w)\nprint(dict(groups))',
        expectedOutput: "{'a': ['apple', 'ant'], 'b': ['bat', 'bear'], 'c': ['cat']}",
      },
      docsUrl: "https://docs.python.org/3/tutorial/datastructures.html#dictionaries",
    },
    {
      slug: "choosing",
      title: "Choosing the right collection",
      difficulty: "must-know",
      summary:
        "Cheat sheet: list for ordered/changeable, tuple for fixed records, set for fast lookup/dedupe, dict for key→value.",
      explanation:
        "A quick decision guide for interview answers and real code:\n\n- **Need ordering and to mutate?** list\n- **Fixed-size record / hashable?** tuple\n- **Fast 'is this in here?' or dedupe?** set\n- **Map keys to values?** dict\n- **Need both ends fast?** `collections.deque`\n- **Counting?** `collections.Counter`\n- **Default missing values?** `collections.defaultdict`",
      example:
        "# Why a set: O(1) membership instead of O(n)\nbig = list(range(1_000_000))\nbig_set = set(big)\n\n# 'in' on the list scans linearly; on the set, it hashes.\n# Don't time this in your head — write a benchmark when in doubt.\n\nfrom collections import deque\nq = deque()\nq.append('a')\nq.append('b')\nprint(q.popleft())   # 'a' — O(1)",
      commonMistakes: [
        "Using a list for membership tests on large data — use a set.",
        "Reaching for a dict when a Counter would be cleaner.",
        "Using a list as a queue with `pop(0)` instead of `deque`.",
      ],
      interviewQuestions: [
        "When would you choose a set over a list?",
        "When does ordering matter, and which collections preserve it?",
      ],
      revisionNotes: [
        "list: ordered, mutable, slow membership.",
        "tuple: ordered, immutable, hashable if elements are.",
        "set: unordered, unique, fast membership/dedupe.",
        "dict: keyed lookup, ordered (3.7+).",
        "deque: O(1) both ends. Counter: counts. defaultdict: auto factory.",
      ],
      exercise: {
        prompt:
          "Given a list of (name, score) tuples, return a dict of name -> highest score.",
        starter:
          "data = [('a', 5), ('b', 3), ('a', 7), ('b', 2)]\n# produce {'a': 7, 'b': 3}",
        solution:
          "data = [('a', 5), ('b', 3), ('a', 7), ('b', 2)]\nbest = {}\nfor name, score in data:\n    if score > best.get(name, float('-inf')):\n        best[name] = score\nprint(best)",
        expectedOutput: "{'a': 7, 'b': 3}",
      },
      docsUrl: "https://docs.python.org/3/library/collections.html",
    },
  ],
  quiz: [
    {
      question: "Which collection has O(1) average membership testing?",
      options: ["list", "tuple", "set", "string"],
      answerIndex: 2,
      explanation:
        "Sets and dicts use hash tables. Lists and tuples scan linearly.",
    },
    {
      question: "What does `{}` create?",
      options: ["empty set", "empty dict", "empty tuple", "syntax error"],
      answerIndex: 1,
      explanation: "Empty set is `set()`. `{}` is an empty dict.",
    },
    {
      question:
        "Given `lst = [1,2,3]; lst.append([4,5])`, what is `lst`?",
      options: ["[1,2,3,4,5]", "[1,2,3,[4,5]]", "Error", "[4,5,1,2,3]"],
      answerIndex: 1,
      explanation:
        "`append` adds the argument as a single element. Use `extend` to flatten.",
    },
    {
      question: "Which of these can NOT be a dict key?",
      options: ["('a', 1)", "frozenset({1,2})", "[1,2]", "'hello'"],
      answerIndex: 2,
      explanation: "Lists are mutable and unhashable. Tuples and frozensets are fine.",
    },
    {
      question:
        "What does `{1, 2, 3} & {2, 3, 4}` return?",
      options: ["{1, 4}", "{1, 2, 3, 4}", "{2, 3}", "TypeError"],
      answerIndex: 2,
      explanation: "`&` is intersection.",
    },
    {
      question: "Which best implements a FIFO queue?",
      options: [
        "`list` with `pop(0)`",
        "`tuple`",
        "`collections.deque`",
        "`set`",
      ],
      answerIndex: 2,
      explanation: "`deque.popleft()` is O(1); `list.pop(0)` is O(n).",
    },
  ],
};
