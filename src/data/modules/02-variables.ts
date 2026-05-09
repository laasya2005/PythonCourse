import type { Module } from "@/types/course";

export const variablesModule: Module = {
  slug: "variables-and-types",
  number: 2,
  title: "Variables and data types",
  tagline: "Names, references, and the built-in types you'll use every day.",
  difficulty: "must-know",
  estMinutes: 18,
  docsUrl: "https://docs.python.org/3/library/stdtypes.html",
  topics: [
    {
      slug: "variables-references",
      title: "Variables are names, not boxes",
      difficulty: "must-know",
      summary:
        "When you write `x = 10`, you're sticking a name tag on the number. The same number can have many name tags.",
      analogy:
        "Imagine a balloon floating in the room. `x = 10` is like tying a string labelled 'x' to it. `y = x` ties a second string to the same balloon. If you change the balloon (mutation), both strings show the change.",
      explanation:
        "In Python, `x = 10` doesn't put `10` into a box called `x`. It creates an integer object `10` and binds the name `x` to it. If you then write `y = x`, both names point to the same object.\n\nThis matters most for mutable objects like lists. If you assign one list to another name and mutate it, both names see the change because both refer to the same object.",
      syntax: "name = value\nname1, name2 = value1, value2  # tuple unpack",
      example:
        "a = [1, 2, 3]\nb = a              # b and a point to the same list\nb.append(4)\nprint(a)           # [1, 2, 3, 4]\nprint(a is b)      # True  (same object)\n\nc = a.copy()       # new list, same contents\nprint(a is c)      # False",
      commonMistakes: [
        "Confusing `=` (assignment) with `==` (equality).",
        "Mutating a shared list and being surprised the 'other' list changed too.",
        "Using a mutable default argument like `def f(x=[])` — the list is shared across calls.",
      ],
      interviewQuestions: [
        "What is the difference between `is` and `==`?",
        "What happens when you assign one list to another variable?",
        "Why is `def f(x=[]): x.append(1)` a bug?",
      ],
      revisionNotes: [
        "`is` checks identity (same object); `==` checks value equality.",
        "Use `.copy()` or `list(...)` to copy a list shallowly.",
        "`copy.deepcopy()` for nested structures.",
      ],
      exercise: {
        prompt:
          "Predict the output before running. Then verify with Python.",
        starter:
          "x = [1, 2]\ny = x\ny += [3]      # mutates the same list\nprint(x)",
        expectedOutput: "[1, 2, 3]",
      },
      docsUrl: "https://docs.python.org/3/reference/datamodel.html",
    },
    {
      slug: "primitive-types",
      title: "Primitive types: int, float, bool, str, None",
      difficulty: "must-know",
      summary:
        "Numbers, text, truthy/falsy, and the absence of value. All are objects.",
      explanation:
        "Python's basic types are all real objects with methods.\n\n- **int**: arbitrary precision integers. `2 ** 100` is fine.\n- **float**: 64-bit IEEE 754. Watch out for rounding: `0.1 + 0.2 != 0.3`.\n- **bool**: `True` / `False`. They're a subclass of int — `True + 1 == 2`.\n- **str**: immutable Unicode text.\n- **NoneType**: the singleton `None`, used for 'no value'.",
      syntax:
        "x: int = 42\npi: float = 3.14\ndone: bool = True\nname: str = 'Ada'\nresult: None = None",
      example:
        "n = 10\nprint(type(n))       # <class 'int'>\nprint(2 ** 100)      # huge int, no overflow\n\nprint(0.1 + 0.2)     # 0.30000000000000004\nprint(round(0.1 + 0.2, 2))  # 0.3\n\nprint(True + True)   # 2  (bool is a subclass of int)\nprint(bool(0), bool(''), bool([]))  # False False False",
      commonMistakes: [
        "Comparing floats with `==`. Use `math.isclose()` or compare with a tolerance.",
        "Using `is` instead of `==` for value comparison (works for small ints by accident).",
        "Forgetting that empty string, 0, [], {}, None, and False are all falsy.",
      ],
      interviewQuestions: [
        "Why does `0.1 + 0.2 != 0.3` in Python?",
        "What values are considered falsy in Python?",
        "Are integers in Python fixed size? Why not?",
      ],
      revisionNotes: [
        "All primitives are objects. `(42).bit_length()` works.",
        "Use `Decimal` for money, `Fraction` for exact rationals.",
        "`None` is unique — compare with `x is None`, never `x == None`.",
      ],
      exercise: {
        prompt: "What does this print, and why?",
        starter: 'print(bool("False"))',
        expectedOutput: "True",
        hint: "Non-empty strings are truthy regardless of content.",
      },
      docsUrl: "https://docs.python.org/3/library/stdtypes.html#numeric-types-int-float-complex",
    },
    {
      slug: "type-conversion",
      title: "Type conversion (casting)",
      difficulty: "must-know",
      summary:
        "Use `int()`, `str()`, `float()`, `list()`, `bool()` to explicitly convert types.",
      explanation:
        "Python won't silently coerce a string into a number — you must convert it. Each constructor (`int`, `float`, `str`, `list`, `tuple`, `set`, `dict`) doubles as a type-conversion function.\n\nConversion can fail: `int('abc')` raises `ValueError`. Wrap risky conversions in `try/except`.",
      syntax:
        "int('42')        # 42\nfloat('3.14')    # 3.14\nstr(42)          # '42'\nlist('abc')      # ['a', 'b', 'c']\nbool(0)          # False",
      example:
        "user_input = '25'\nage = int(user_input)\nprint(age + 1)      # 26\n\n# Truncation, not rounding\nprint(int(3.9))     # 3\nprint(round(3.9))   # 4\n\n# Convert a tuple to a set to dedupe\nprint(set((1, 1, 2, 3)))  # {1, 2, 3}",
      commonMistakes: [
        "Assuming `int()` rounds — it truncates toward zero.",
        "Calling `int('3.5')` — that raises ValueError. Use `int(float('3.5'))`.",
        "Forgetting that `bool('False')` is True (any non-empty string is truthy).",
      ],
      interviewQuestions: [
        "What's the difference between `int(3.9)` and `round(3.9)`?",
        "How do you safely convert a string to an integer?",
        "How would you remove duplicates from a list?",
      ],
      revisionNotes: [
        "`int(x)` truncates floats toward 0; `math.floor`, `math.ceil`, `round` give other behaviors.",
        "`list(set(items))` dedupes but doesn't preserve order in older Pythons; use `dict.fromkeys(items)` to preserve order.",
      ],
      exercise: {
        prompt: "Dedupe a list while preserving order.",
        starter:
          "items = ['a', 'b', 'a', 'c', 'b']\n# your code: produce ['a', 'b', 'c']",
        solution:
          "items = ['a', 'b', 'a', 'c', 'b']\nresult = list(dict.fromkeys(items))\nprint(result)  # ['a', 'b', 'c']",
        expectedOutput: "['a', 'b', 'c']",
      },
      docsUrl: "https://docs.python.org/3/library/functions.html",
    },
    {
      slug: "mutability",
      title: "Mutable vs immutable types",
      difficulty: "must-know",
      summary:
        "Lists, dicts, sets are mutable. Tuples, strings, numbers, frozensets are not.",
      explanation:
        "An object is **mutable** if you can change its contents in place. Lists, dicts, sets, and most user-defined classes are mutable. Strings, tuples, numbers, bytes, and frozensets are immutable — operations on them always return a *new* object.\n\nImmutability is why strings can be dictionary keys but lists cannot: only hashable (effectively immutable) objects can be hashed.",
      syntax:
        "# Mutable\n[1, 2].append(3)\n{'a': 1}['b'] = 2\n\n# Immutable — these return new objects\n'ab' + 'c'\n(1, 2) + (3,)\n1 + 1",
      example:
        "s = 'hello'\ns2 = s.upper()\nprint(s, s2)        # 'hello' 'HELLO' — original unchanged\n\nlst = [1, 2, 3]\nlst.append(4)\nprint(lst)          # [1, 2, 3, 4]\n\n# Strings are immutable, so this raises:\n# s[0] = 'H'  -> TypeError",
      commonMistakes: [
        "Trying to modify a string by index.",
        "Using mutable defaults: `def f(items=[])` — shared across calls.",
        "Calling `lst.sort()` and assigning the result: it returns None.",
      ],
      interviewQuestions: [
        "Which built-in Python types are immutable?",
        "Why can a tuple be a dictionary key but a list cannot?",
        "What is the difference between `lst.sort()` and `sorted(lst)`?",
      ],
      revisionNotes: [
        "Hashable ⇒ usable as a dict key or set element.",
        "Tuples are hashable only if all their elements are hashable.",
        "In-place methods (`append`, `sort`, `extend`) usually return None.",
      ],
      exercise: {
        prompt:
          "Why does the second print show [1, 2, 3] and not the sorted list?",
        starter:
          "lst = [3, 1, 2]\nresult = lst.sort()\nprint(result)\nprint(lst)",
        expectedOutput: "None\n[1, 2, 3]",
        hint: "`.sort()` mutates in place and returns None.",
      },
      docsUrl: "https://docs.python.org/3/glossary.html#term-mutable",
    },
  ],
  quiz: [
    {
      question:
        "Given `a = [1, 2]; b = a; b.append(3)`, what does `print(a)` show?",
      options: ["[1, 2]", "[1, 2, 3]", "Error", "None"],
      answerIndex: 1,
      explanation:
        "`b` is the same list object as `a`, so mutating it via `b` also affects `a`.",
    },
    {
      question: "What does `bool('False')` return?",
      options: ["False", "True", "None", "ValueError"],
      answerIndex: 1,
      explanation:
        "Any non-empty string is truthy regardless of its content. The string 'False' is non-empty.",
    },
    {
      question: "Which type is immutable?",
      options: ["list", "dict", "set", "tuple"],
      answerIndex: 3,
      explanation:
        "Tuples, strings, numbers, bytes, and frozensets are immutable.",
    },
    {
      question: "What does `int(3.9)` return?",
      options: ["4", "3", "3.9", "ValueError"],
      answerIndex: 1,
      explanation:
        "`int()` truncates toward zero; use `round()` to round to nearest.",
    },
    {
      question: "Which check does `is` perform?",
      options: [
        "Equality of values",
        "Type equality",
        "Same object identity",
        "Hash equality",
      ],
      answerIndex: 2,
      explanation: "`is` checks whether two names point to the same object.",
    },
  ],
};
