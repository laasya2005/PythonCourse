import type { Module } from "@/types/course";

export const scopeLambdaModule: Module = {
  slug: "scope-lambda",
  number: 9,
  title: "Scope, lambda, map, filter, reduce",
  tagline: "LEGB rule, anonymous functions, and functional helpers.",
  difficulty: "must-know",
  estMinutes: 15,
  docsUrl: "https://docs.python.org/3/tutorial/controlflow.html#lambda-expressions",
  topics: [
    {
      slug: "legb",
      title: "Variable scope: LEGB",
      difficulty: "must-know",
      summary:
        "Local → Enclosing → Global → Built-in. Python looks up names in this order.",
      explanation:
        "When you reference a name, Python searches scopes in this order:\n\n1. **Local** — current function\n2. **Enclosing** — outer function (for nested defs)\n3. **Global** — module level\n4. **Built-in** — `print`, `len`, etc.\n\nUse `global` to modify a module-level name from inside a function. Use `nonlocal` to modify an enclosing function's local.",
      syntax:
        "x = 1            # global\ndef outer():\n    y = 2        # enclosing\n    def inner():\n        z = 3    # local\n        nonlocal y\n        y = 20\n    inner()",
      example:
        "count = 0\ndef inc():\n    global count\n    count += 1\n\ninc(); inc()\nprint(count)         # 2\n\ndef counter():\n    n = 0\n    def step():\n        nonlocal n\n        n += 1\n        return n\n    return step\n\nc = counter()\nprint(c(), c(), c())  # 1 2 3",
      commonMistakes: [
        "Forgetting `global` when assigning to a module-level variable inside a function.",
        "Using `global` everywhere — usually a sign your design needs functions returning values.",
      ],
      interviewQuestions: [
        "What is the LEGB rule?",
        "Difference between `global` and `nonlocal`?",
        "What is a closure?",
      ],
      revisionNotes: [
        "`global` writes to the module namespace.",
        "`nonlocal` writes to the nearest enclosing function's namespace.",
        "Reading doesn't need `global`/`nonlocal` — only assignment does.",
      ],
      docsUrl:
        "https://docs.python.org/3/tutorial/classes.html#python-scopes-and-namespaces",
    },
    {
      slug: "lambda-map-filter",
      title: "lambda, map, filter, reduce",
      difficulty: "must-know",
      summary:
        "Anonymous one-liner functions and functional helpers. Often a comprehension is clearer.",
      explanation:
        "`lambda args: expr` creates a small anonymous function. Useful for sort keys and short callbacks.\n\n`map(fn, iter)` and `filter(fn, iter)` return iterators. `functools.reduce(fn, iter, init)` accumulates.\n\nIn modern Python, list comprehensions and generator expressions are usually preferred over map/filter.",
      syntax:
        "double = lambda x: x * 2\nlist(map(str, [1, 2, 3]))\nlist(filter(lambda n: n > 0, [-1, 2, -3, 4]))\nfrom functools import reduce\nreduce(lambda a, b: a + b, [1, 2, 3], 0)",
      example:
        'people = [{"name": "Ada", "age": 36}, {"name": "Linus", "age": 54}]\npeople.sort(key=lambda p: p["age"])\nprint(people[0]["name"])    # Ada\n\nnums = [1, 2, 3, 4]\nprint(list(map(lambda x: x*x, nums)))         # [1, 4, 9, 16]\nprint([x*x for x in nums])                    # same — usually preferred\nprint(list(filter(lambda x: x % 2 == 0, nums)))  # [2, 4]',
      commonMistakes: [
        "Putting complex logic into a lambda — define a `def` instead.",
        "Forgetting `map`/`filter` return iterators (consume with `list()` or a loop).",
      ],
      interviewQuestions: [
        "When would you use `lambda` vs `def`?",
        "Why prefer comprehensions over map/filter?",
        "Where does `reduce` live in modern Python?",
      ],
      revisionNotes: [
        "`reduce` moved to `functools` in Python 3.",
        "Lambdas can't have statements, only an expression.",
        "List comprehensions are usually clearer than map/filter chains.",
      ],
      docsUrl:
        "https://docs.python.org/3/tutorial/controlflow.html#lambda-expressions",
    },
  ],
  quiz: [
    {
      question: "Which keyword lets you write to an enclosing function's variable?",
      options: ["global", "nonlocal", "scope", "outer"],
      answerIndex: 1,
    },
    {
      question: "Where does `reduce` live in Python 3?",
      options: ["builtins", "functools", "itertools", "operator"],
      answerIndex: 1,
    },
    {
      question: "What does `list(map(str, [1,2]))` return?",
      options: ["[1, 2]", "['1', '2']", "[(1,2)]", "Error"],
      answerIndex: 1,
    },
  ],
};
