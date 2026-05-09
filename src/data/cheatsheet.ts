import type { CheatSheetSection } from "@/types/course";

export const cheatsheet: CheatSheetSection[] = [
  {
    title: "Strings",
    description:
      "A string is text — anything inside quotes, like 'hello'. Strings can't be changed in place; every operation returns a new string.",
    items: [
      {
        label: "Format text with values",
        code: 'name = "Ada"\nage = 36\nf"{name} is {age}"     # "Ada is 36"',
        note: "Put an `f` before the quotes and use `{...}` to plug in variables.",
      },
      {
        label: "Show a number with 2 decimals",
        code: 'x = 3.14159\nf"{x:.2f}"            # "3.14"',
        note: "`.2f` means '2 digits after the decimal'.",
      },
      {
        label: "Reverse a string",
        code: 's = "hello"\ns[::-1]               # "olleh"',
        note: "`[::-1]` reads the string backwards.",
      },
      {
        label: "Split text into a list",
        code: '"a,b,c".split(",")    # ["a", "b", "c"]',
        note: "Cuts the string at each comma. With no argument, splits on whitespace.",
      },
      {
        label: "Join a list into one string",
        code: '"-".join(["a", "b"])  # "a-b"',
        note: "The string before `.join` is the glue between items.",
      },
      {
        label: "Remove spaces from both ends",
        code: '"  hi  ".strip()      # "hi"',
        note: "Useful for cleaning up user input.",
      },
      {
        label: "Replace text",
        code: '"cat".replace("c","b") # "bat"',
        note: "First arg = what to find. Second = what to replace it with.",
      },
      {
        label: "Find a substring",
        code: '"hello".find("ll")    # 2 (or -1 if missing)',
        note: "Returns the position. Use `index` if you want an error when missing.",
      },
      {
        label: "Check the start or end",
        code: '"img.png".endswith((".png", ".jpg"))  # True',
        note: "Pass a tuple to check several options at once.",
      },
      {
        label: "Change case",
        code: '"Hello".lower()    # "hello"\n"hi".upper()       # "HI"\n"hello".title()    # "Hello"',
        note: "Lower for comparing, title for headings, upper for emphasis.",
      },
    ],
  },
  {
    title: "Lists",
    description:
      "A list is an ordered collection you can change. Made with square brackets: `[1, 2, 3]`. Items can be any type, even mixed.",
    items: [
      {
        label: "Add one item to the end",
        code: 'lst = [1, 2]\nlst.append(3)         # [1, 2, 3]',
        note: "`append` adds a single item.",
      },
      {
        label: "Add several items",
        code: 'lst = [1, 2]\nlst.extend([3, 4])    # [1, 2, 3, 4]',
        note: "`extend` adds each item from another list.",
      },
      {
        label: "Insert at a position",
        code: 'lst = [1, 3]\nlst.insert(1, 2)      # [1, 2, 3]',
        note: "First arg is where to insert (0 = front).",
      },
      {
        label: "Remove the last item",
        code: 'lst = [1, 2, 3]\nlst.pop()             # returns 3, lst is now [1, 2]',
        note: "Pass an index to pop a different position.",
      },
      {
        label: "Take a slice",
        code: 'lst = [10, 20, 30, 40]\nlst[1:3]              # [20, 30]\nlst[::-1]             # [40, 30, 20, 10]',
        note: "`[start:stop]` — stop is excluded. `[::-1]` reverses.",
      },
      {
        label: "Sort",
        code: "lst.sort()                  # in place\nsorted(lst, reverse=True)   # new list, descending",
        note: "`sort` changes the list. `sorted` makes a new one.",
      },
      {
        label: "Check if an item is in the list",
        code: 'if "apple" in fruits:\n    ...',
        note: "Slow on big lists — use a set if you check often.",
      },
      {
        label: "Build a list with a comprehension",
        code: "squares = [x*x for x in range(5)]\n# [0, 1, 4, 9, 16]",
        note: "Read it as: 'x*x for each x in range(5)'.",
      },
      {
        label: "Flatten a list of lists",
        code: "rows = [[1, 2], [3, 4]]\n[n for row in rows for n in row]\n# [1, 2, 3, 4]",
        note: "Outer loop first, then inner.",
      },
    ],
  },
  {
    title: "Dictionaries",
    description:
      "A dictionary is a lookup table — pairs of keys and values. Made with `{key: value}`. Keys must be unique.",
    items: [
      {
        label: "Get a value safely",
        code: 'd = {"name": "Ada"}\nd.get("age", 0)       # 0 (default if missing)',
        note: "`d['age']` would crash. `get` lets you set a fallback.",
      },
      {
        label: "Add or update an entry",
        code: 'd["age"] = 36',
        note: "Same syntax adds or overwrites.",
      },
      {
        label: "Loop over keys and values",
        code: "for key, value in d.items():\n    print(key, value)",
        note: "`items()` gives both. Use `keys()` or `values()` for just one.",
      },
      {
        label: "Merge two dictionaries",
        code: 'a = {"x": 1}\nb = {"y": 2}\nmerged = {**a, **b}    # {"x": 1, "y": 2}\n# Or in Python 3.9+: a | b',
        note: "Right side wins on conflicts.",
      },
      {
        label: "Count things in a list",
        code: 'from collections import Counter\nCounter("mississippi").most_common(2)\n# [("i", 4), ("s", 4)]',
        note: "Counter is a dict optimized for counting.",
      },
      {
        label: "Group items into a dict of lists",
        code: 'from collections import defaultdict\ngroups = defaultdict(list)\ngroups["fruit"].append("apple")\n# Auto-creates the empty list',
        note: "Saves you writing `if key not in d: d[key] = []`.",
      },
      {
        label: "Build a dict from a comprehension",
        code: "{x: x*x for x in range(4)}\n# {0: 0, 1: 1, 2: 4, 3: 9}",
        note: "Same as a list comp, but with `key: value`.",
      },
    ],
  },
  {
    title: "Sets",
    description:
      "A set is a collection of unique items, with no order. Great for removing duplicates and fast 'is this in here?' checks.",
    items: [
      {
        label: "Create",
        code: 's = {1, 2, 3}\nempty = set()        # NOT {} — that\'s a dict',
        note: "Use `set()` for an empty set.",
      },
      {
        label: "Add and remove",
        code: "s.add(4)\ns.discard(2)         # no error if missing\ns.remove(3)          # errors if missing",
        note: "`discard` is the safe version of `remove`.",
      },
      {
        label: "Combine sets",
        code: "a = {1, 2, 3}\nb = {2, 3, 4}\na | b   # {1, 2, 3, 4}  (union — both)\na & b   # {2, 3}        (intersection — common)\na - b   # {1}           (difference — in a, not in b)\na ^ b   # {1, 4}        (only in one)",
        note: "Like math sets — union, intersection, difference.",
      },
      {
        label: "Remove duplicates from a list (keep order)",
        code: "list(dict.fromkeys(items))",
        note: "`set(items)` also dedupes but loses order.",
      },
    ],
  },
  {
    title: "Loops & control flow",
    description:
      "How to repeat work and make decisions. Python uses indentation (usually 4 spaces) to group code.",
    items: [
      {
        label: "Repeat n times",
        code: "for i in range(5):\n    print(i)\n# 0 1 2 3 4",
        note: "`range(5)` gives 0 through 4 — stop is excluded.",
      },
      {
        label: "Loop with both index and value",
        code: 'for i, name in enumerate(["Ada", "Linus"], start=1):\n    print(i, name)\n# 1 Ada\n# 2 Linus',
        note: "Better than `for i in range(len(lst))`.",
      },
      {
        label: "Loop two lists side by side",
        code: "for a, b in zip([1, 2], [10, 20]):\n    print(a + b)\n# 11\n# 22",
        note: "`zip` stops at the shorter list.",
      },
      {
        label: "One-line if/else",
        code: "y = 'pass' if score >= 50 else 'fail'",
        note: "Read as: 'pass' if condition else 'fail'.",
      },
      {
        label: "Match a value (Python 3.10+)",
        code: "match cmd:\n    case 'help':\n        show_help()\n    case 'quit':\n        exit()\n    case _:\n        print('unknown')",
        note: "`_` is the catch-all (like `else`).",
      },
    ],
  },
  {
    title: "Functions",
    description:
      "A function is reusable code. Define it with `def`, call it with parentheses. `return` sends a value back to the caller.",
    items: [
      {
        label: "All the kinds of arguments",
        code: "def f(a, b=2, *args, c, **kw):\n    ...",
        note: "`a, b=2`: regular and default. `*args`: extra positional. `**kw`: extra keyword.",
      },
      {
        label: "Avoid the mutable-default trap",
        code: "def f(items=None):\n    items = [] if items is None else items\n    items.append(1)",
        note: "`def f(items=[])` shares the same list across all calls — a real bug.",
      },
      {
        label: "Add type hints (optional, helpful)",
        code: "def add(a: int, b: int) -> int:\n    return a + b",
        note: "Documents what goes in and what comes out. Not enforced at runtime.",
      },
      {
        label: "One-line anonymous function",
        code: "double = lambda x: x * 2\ndouble(5)              # 10",
        note: "Useful for sort keys and quick callbacks.",
      },
      {
        label: "Apply / filter a list",
        code: "list(map(str, [1, 2, 3]))           # ['1', '2', '3']\nlist(filter(None, [0, 1, '', 'a']))  # [1, 'a']",
        note: "`map` transforms, `filter` keeps truthy items.",
      },
    ],
  },
  {
    title: "Files",
    description:
      "Reading and writing files. Always use `with open(...)` so the file closes automatically when you're done.",
    items: [
      {
        label: "Read a whole file",
        code: 'with open("notes.txt", encoding="utf-8") as f:\n    text = f.read()',
        note: "`with` auto-closes the file even if an error happens.",
      },
      {
        label: "Read line by line (memory friendly)",
        code: 'with open(path) as f:\n    for line in f:\n        print(line.rstrip())',
        note: "`rstrip` removes the trailing newline.",
      },
      {
        label: "Write text to a file",
        code: 'with open("out.txt", "w", encoding="utf-8") as f:\n    f.write("hi\\n")',
        note: "Mode `'w'` overwrites. `'a'` appends.",
      },
      {
        label: "Use pathlib (modern, cleaner)",
        code: 'from pathlib import Path\nPath("notes.txt").read_text(encoding="utf-8")',
        note: "Use `/` to join paths: `Path('a') / 'b.txt'`.",
      },
    ],
  },
  {
    title: "Errors & exceptions",
    description:
      "When something goes wrong, Python raises an exception. `try/except` lets you catch it and recover.",
    items: [
      {
        label: "Catch a specific error",
        code: "try:\n    x = int(user_input)\nexcept ValueError:\n    print('not a number')",
        note: "Always catch the specific error type, not bare `except`.",
      },
      {
        label: "Always run cleanup with finally",
        code: "try:\n    do_work()\nfinally:\n    cleanup()",
        note: "`finally` runs even if an error happens or you `return`.",
      },
      {
        label: "Raise an error yourself",
        code: 'if amount < 0:\n    raise ValueError("amount must be positive")',
        note: "Use built-in errors when they fit (`ValueError`, `KeyError`, `TypeError`).",
      },
      {
        label: "Make your own error type",
        code: "class InsufficientFundsError(Exception):\n    pass",
        note: "Subclass `Exception`. That's it.",
      },
    ],
  },
  {
    title: "Classes (OOP)",
    description:
      "A class is a blueprint for objects. Use `class` to define it, `__init__` to set up new instances, `self` to refer to the instance.",
    items: [
      {
        label: "A simple class",
        code: 'class Dog:\n    def __init__(self, name):\n        self.name = name\n\n    def bark(self):\n        return f"{self.name} says woof!"\n\nd = Dog("Rex")\nd.bark()             # "Rex says woof!"',
        note: "`__init__` runs when you call `Dog(...)`. `self` is the new instance.",
      },
      {
        label: "Inherit from another class",
        code: "class Pup(Dog):\n    def __init__(self, name, age):\n        super().__init__(name)\n        self.age = age",
        note: "`super()` calls the parent's method.",
      },
      {
        label: "Compute a value like a normal attribute",
        code: "class Circle:\n    def __init__(self, r):\n        self.r = r\n\n    @property\n    def area(self):\n        return 3.14159 * self.r ** 2\n\nCircle(2).area       # accessed without ()",
        note: "`@property` turns a method into a read-only attribute.",
      },
      {
        label: "Method that doesn't need `self`",
        code: "class Math:\n    @staticmethod\n    def square(x):\n        return x * x\n\nMath.square(3)       # 9",
        note: "Like a function, but namespaced under the class.",
      },
    ],
  },
  {
    title: "Iterators & generators",
    description:
      "Lazy ways to produce values one at a time without building a full list. Great for big or infinite sequences.",
    items: [
      {
        label: "Generator function with `yield`",
        code: "def countdown(n):\n    while n > 0:\n        yield n\n        n -= 1\n\nlist(countdown(3))    # [3, 2, 1]",
        note: "`yield` pauses and returns one value. Resumes when next item is requested.",
      },
      {
        label: "Generator expression (parens, not brackets)",
        code: "squares = (x*x for x in range(1000000))\nsum(squares)",
        note: "Same as a list comp but lazy — uses almost no memory.",
      },
      {
        label: "itertools — combinators for iterators",
        code: "from itertools import chain, islice, combinations\nlist(chain([1,2], [3,4]))            # [1,2,3,4]\nlist(islice(range(100), 5))           # [0,1,2,3,4]\nlist(combinations('abc', 2))          # [('a','b'),('a','c'),('b','c')]",
        note: "`chain` joins, `islice` slices, `combinations` picks pairs.",
      },
    ],
  },
  {
    title: "JSON & dates",
    description:
      "JSON is a text format for data. `datetime` handles dates and times.",
    items: [
      {
        label: "Convert a dict to a JSON string",
        code: 'import json\njson.dumps({"name": "Ada"}, indent=2)',
        note: "`indent=2` makes it pretty.",
      },
      {
        label: "Parse a JSON string",
        code: 'json.loads(\'{"name": "Ada"}\')\n# {"name": "Ada"}',
        note: "`loads` = load string. `load` reads from a file.",
      },
      {
        label: "Get the current time (with timezone)",
        code: "from datetime import datetime, timezone\ndatetime.now(timezone.utc)",
        note: "Always include a timezone for clarity.",
      },
      {
        label: "Format / parse a date",
        code: 'datetime.now().strftime("%Y-%m-%d")\n# "2026-05-09"\ndatetime.strptime("2026-05-09", "%Y-%m-%d")',
        note: "`strftime` = string from time. `strptime` = string parse to time.",
      },
      {
        label: "Add or subtract time",
        code: "from datetime import timedelta\nnow + timedelta(days=7, hours=3)",
        note: "Days, hours, minutes, seconds — combine as needed.",
      },
    ],
  },
  {
    title: "Async basics",
    description:
      "`async`/`await` lets one program do many slow things (like network calls) at the same time without using threads.",
    items: [
      {
        label: "Define and run an async function",
        code: 'import asyncio\n\nasync def main():\n    await asyncio.sleep(1)\n    print("hi")\n\nasyncio.run(main())',
        note: "Mark with `async def`. Use `await` for slow operations.",
      },
      {
        label: "Run several at the same time",
        code: "results = await asyncio.gather(\n    fetch(url1),\n    fetch(url2),\n    fetch(url3),\n)",
        note: "All three run concurrently — total time is the slowest, not the sum.",
      },
    ],
  },
  {
    title: "Testing with pytest",
    description:
      "Write small functions named `test_*` that use `assert`. Run them all with `pytest`.",
    items: [
      {
        label: "A simple test",
        code: "def add(a, b):\n    return a + b\n\ndef test_add():\n    assert add(2, 3) == 5",
        note: "Save in a file like `test_math.py`. Run `pytest`.",
      },
      {
        label: "Test the same logic with multiple inputs",
        code: 'import pytest\n\n@pytest.mark.parametrize("a,b,want", [\n    (1, 1, 2),\n    (2, 3, 5),\n])\ndef test_add(a, b, want):\n    assert add(a, b) == want',
        note: "Avoids copy-pasting similar tests.",
      },
      {
        label: "Check that an error is raised",
        code: "with pytest.raises(ValueError):\n    int('not a number')",
        note: "Test passes if `int(...)` raises ValueError. Fails otherwise.",
      },
    ],
  },
];
