import type { Module } from "@/types/course";

export const functionsModule: Module = {
  slug: "functions",
  number: 8,
  title: "Functions",
  tagline:
    "Defining functions, arguments, returns, *args/**kwargs, defaults, and annotations.",
  difficulty: "must-know",
  estMinutes: 25,
  docsUrl: "https://docs.python.org/3/tutorial/controlflow.html#defining-functions",
  topics: [
    {
      slug: "defining-functions",
      title: "Defining and calling functions",
      difficulty: "must-know",
      summary:
        "`def name(params): ...` — a function is a reusable block of code you can call by name.",
      analogy:
        "A function is like a recipe. Once you've written it down, you don't have to think through every step again — you just say 'make the cake' and pass in the ingredients (arguments) you want.",
      explanation:
        "A Python function is just an object created by `def` (or `lambda`). The function name is a regular variable that points to the callable object. You can pass functions as arguments, return them from other functions, store them in lists.\n\nA function returns `None` by default if there's no `return` statement.",
      syntax:
        'def name(param1, param2):\n    """Optional docstring."""\n    return param1 + param2',
      example:
        'def greet(name):\n    """Return a greeting for the given name."""\n    return f"Hello, {name}!"\n\nprint(greet("Ada"))           # Hello, Ada!\n\n# Functions are first-class\nsay_hi = greet\nprint(say_hi("Linus"))        # Hello, Linus!\n\n# Pass as argument\ndef apply(fn, value):\n    return fn(value)\nprint(apply(greet, "Grace"))  # Hello, Grace!',
      commonMistakes: [
        "Forgetting `return` — the function returns `None`.",
        "Calling `print(...)` instead of `return`-ing — fine for scripts, bad for testable functions.",
        "Defining the function but forgetting to call it.",
      ],
      interviewQuestions: [
        "What does it mean that functions are 'first-class' in Python?",
        "What is the default return value if no return statement is given?",
      ],
      revisionNotes: [
        "Functions are objects with attributes: `f.__name__`, `f.__doc__`.",
        "Add docstrings — they show up in `help(f)`.",
        "Type hints are not enforced; they document and aid tools.",
      ],
      exercise: {
        prompt: "Write a function `square(x)` that returns x*x.",
        solution: "def square(x):\n    return x * x\n\nprint(square(5))",
        expectedOutput: "25",
      },
      docsUrl:
        "https://docs.python.org/3/tutorial/controlflow.html#defining-functions",
    },
    {
      slug: "arguments",
      title: "Positional, keyword, default, *args, **kwargs",
      difficulty: "must-know",
      summary:
        "Python supports flexible argument styles. Know how they combine.",
      explanation:
        "Positional args are matched by position. Keyword args by name. You can give parameters defaults to make them optional.\n\n`*args` collects extra positional args into a tuple. `**kwargs` collects extra keyword args into a dict.\n\nYou can force keyword-only args with `*` (no name) or positional-only with `/`.",
      syntax:
        "def f(a, b=10, *args, c, **kwargs):\n    ...\n\n# 'a' positional/keyword, 'b' has default,\n# anything after *args is keyword-only,\n# **kwargs catches the rest.",
      example:
        'def report(user, score=0, *tags, verbose=False, **extra):\n    print(f"{user}: {score}")\n    if tags:\n        print("  tags:", tags)\n    if verbose:\n        print("  extra:", extra)\n\nreport("Ada")\nreport("Linus", 99)\nreport("Grace", 100, "math", "cs", verbose=True, dept="CS")\n# Ada: 0\n# Linus: 99\n# Grace: 100\n#   tags: (\'math\', \'cs\')\n#   extra: {\'dept\': \'CS\'}',
      commonMistakes: [
        "Mutable default arguments: `def f(items=[])` — the list is shared across calls. Use `None` and create inside.",
        "Putting a positional arg after a keyword arg in a call.",
        "Mixing up `*args` (tuple) and `**kwargs` (dict) in calls.",
      ],
      interviewQuestions: [
        "What's the danger of `def f(x=[])`? How do you fix it?",
        "What's the difference between `*args` and `**kwargs`?",
        "What does `def f(*, x)` mean?",
      ],
      revisionNotes: [
        "Mutable defaults are evaluated ONCE at function definition.",
        "`*` alone in the signature means following params are keyword-only.",
        "`/` means preceding params are positional-only (Python 3.8+).",
        "Unpack with `f(*lst)` and `f(**d)` at call sites.",
      ],
      exercise: {
        prompt:
          "Write `merge(*dicts)` that merges any number of dicts left-to-right.",
        solution:
          "def merge(*dicts):\n    result = {}\n    for d in dicts:\n        result.update(d)\n    return result\n\nprint(merge({'a':1}, {'b':2}, {'a':99}))",
        expectedOutput: "{'a': 99, 'b': 2}",
      },
      docsUrl:
        "https://docs.python.org/3/tutorial/controlflow.html#more-on-defining-functions",
    },
    {
      slug: "type-hints",
      title: "Type hints (annotations)",
      difficulty: "must-know",
      summary:
        "Optional `param: Type` and `-> ReturnType` syntax. Documentation + tooling, not enforcement.",
      explanation:
        "Python doesn't check types at runtime, but annotations help readers, IDEs, and static checkers like `mypy`.\n\n`def add(x: int, y: int) -> int: return x + y` — clear contract.\n\nUse `from __future__ import annotations` (or Python 3.10+) for `list[int]`, `dict[str, int]`, `int | None` instead of the older `List`, `Dict`, `Optional` from `typing`.",
      syntax:
        "def f(x: int, y: int = 0) -> int: ...\nfrom typing import Iterable, Callable\ndef apply(fn: Callable[[int], int], values: Iterable[int]) -> list[int]:\n    return [fn(v) for v in values]",
      example:
        'def greet(name: str, times: int = 1) -> str:\n    return ("Hi " + name + "! ") * times\n\nprint(greet("Ada", 3))\n\n# Annotations are accessible at runtime:\nprint(greet.__annotations__)\n# {\'name\': <class \'str\'>, \'times\': <class \'int\'>, \'return\': <class \'str\'>}',
      commonMistakes: [
        "Expecting Python to *enforce* types at runtime — it doesn't.",
        "Mixing old-style `List[int]` and new-style `list[int]` in the same project.",
        "Adding annotations everywhere when they don't help (private one-liners).",
      ],
      interviewQuestions: [
        "Are Python type hints enforced at runtime?",
        "What is `mypy` and why use it?",
        "How do you annotate a function that returns a string or None?",
      ],
      revisionNotes: [
        "Hints are stored in `__annotations__`.",
        "`int | None` (3.10+) replaces `Optional[int]`.",
        "Use `Any` to opt out, but sparingly.",
      ],
      exercise: {
        prompt:
          "Add type hints to: def avg(nums): return sum(nums) / len(nums)",
        solution:
          "from typing import Iterable\n\ndef avg(nums: Iterable[float]) -> float:\n    nums = list(nums)\n    return sum(nums) / len(nums)\n\nprint(avg([1, 2, 3]))",
        expectedOutput: "2.0",
      },
      docsUrl: "https://docs.python.org/3/library/typing.html",
    },
    {
      slug: "return-vs-print",
      title: "Return vs. print (and side effects)",
      difficulty: "must-know",
      summary:
        "Functions that compute should `return`. Print is for showing things to humans.",
      explanation:
        "Beginners often write functions that `print` results instead of `return`-ing them. This makes code untestable and uncomposable.\n\nA function that returns its result can be combined, tested, and used in expressions. A function that only prints is a dead end.",
      example:
        '# Bad: untestable\ndef add_bad(a, b):\n    print(a + b)\n\n# Good: composable, testable\ndef add(a, b):\n    return a + b\n\ntotal = add(2, 3) + add(4, 5)\nprint(total)         # 14',
      commonMistakes: [
        "Printing inside helper functions instead of returning.",
        "Mixing return + print and being confused about why callers see None.",
      ],
      interviewQuestions: [
        "What's the difference between print and return?",
        "Why is `print` not a substitute for return?",
      ],
      revisionNotes: [
        "Pure functions are easier to test and reason about.",
        "Logging is for humans; return values are for callers.",
      ],
      exercise: {
        prompt: "Refactor: convert this print-style function to return.",
        starter: "def double(x):\n    print(x * 2)\n# fix so doubled = double(5) holds 10",
        solution:
          "def double(x):\n    return x * 2\n\ndoubled = double(5)\nprint(doubled)",
        expectedOutput: "10",
      },
      docsUrl: "https://docs.python.org/3/tutorial/controlflow.html#defining-functions",
    },
  ],
  quiz: [
    {
      question:
        "What does `def f(x=[]): x.append(1); return x` return on the third call (no args)?",
      options: ["[1]", "[1, 1]", "[1, 1, 1]", "Error"],
      answerIndex: 2,
      explanation:
        "The default `[]` is created once at definition time and shared across calls.",
    },
    {
      question: "What is `*args` in a function signature?",
      options: [
        "A pointer",
        "A tuple of extra positional arguments",
        "A dict of keyword arguments",
        "A type hint",
      ],
      answerIndex: 1,
    },
    {
      question:
        "Given `def f(*, x): return x`, which call works?",
      options: ["f(1)", "f(x=1)", "f([1])", "f((1,))"],
      answerIndex: 1,
      explanation: "`*` makes following params keyword-only.",
    },
    {
      question: "Are Python type hints enforced at runtime?",
      options: [
        "Yes — TypeError if mismatched",
        "No — they are documentation only",
        "Only with `assert`",
        "Only for return types",
      ],
      answerIndex: 1,
    },
    {
      question:
        "What does a function return if it has no `return` statement?",
      options: ["0", "Empty string", "None", "False"],
      answerIndex: 2,
    },
  ],
};
