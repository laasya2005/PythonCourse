import type { InterviewQA } from "@/types/course";

export const interviewQAs: InterviewQA[] = [
  {
    question: "What's the difference between a list and a tuple?",
    answer:
      "Lists are mutable and use square brackets; tuples are immutable and use parentheses. Tuples are hashable (if their contents are), so they can be dict keys or set elements; lists cannot. Tuples are slightly faster to construct and slightly smaller, but the real reason to choose them is to signal a fixed record vs a resizable collection.",
    tags: ["data-types", "must-know"],
    difficulty: "must-know",
  },
  {
    question: "Difference between `is` and `==`?",
    answer:
      "`==` checks value equality (calls `__eq__`). `is` checks identity — whether two names refer to the same object in memory. Use `is None` and `is not None` for None comparison; use `==` for everything else.",
    tags: ["language", "must-know"],
    difficulty: "must-know",
  },
  {
    question: "Why is `def f(x=[])` a bug?",
    answer:
      "The default `[]` is created once when the function is defined and reused on every call without args. Each call mutates the shared list. Fix: `def f(x=None): x = [] if x is None else x`.",
    tags: ["functions", "gotcha", "must-know"],
    difficulty: "must-know",
  },
  {
    question: "Explain the GIL.",
    answer:
      "The Global Interpreter Lock is a mutex in CPython that allows only one thread to execute Python bytecode at a time. Threads still help with I/O-bound work because they release the GIL during blocking syscalls. For CPU-bound parallelism, use `multiprocessing` or libraries that release the GIL (numpy, native code).",
    tags: ["concurrency", "must-know"],
    difficulty: "must-know",
  },
  {
    question: "How do Python decorators work?",
    answer:
      "A decorator is a callable that takes a function and returns a (usually wrapped) function. `@deco\\ndef f: ...` is equivalent to `f = deco(f)`. Use `functools.wraps` inside to preserve `__name__` and `__doc__`. Decorators with arguments are factories: `@deco(arg)` is `f = deco(arg)(f)`.",
    tags: ["functions", "advanced"],
    difficulty: "advanced",
  },
  {
    question: "Explain generators and how they save memory.",
    answer:
      "A function with `yield` is a generator. Calling it returns a generator object whose body runs lazily — only as items are consumed. State (local vars, position) is preserved between yields. Because values aren't materialized in a list, generators handle huge or infinite streams in constant memory.",
    tags: ["iteration", "advanced"],
    difficulty: "advanced",
  },
  {
    question: "Difference between `@staticmethod`, `@classmethod`, and a regular method?",
    answer:
      "Regular methods receive the instance as `self`. `@classmethod` receives the class as `cls` (use it for alternate constructors). `@staticmethod` receives nothing — it's just a function namespaced under the class.",
    tags: ["oop", "must-know"],
    difficulty: "must-know",
  },
  {
    question: "What is the difference between deep and shallow copy?",
    answer:
      "`copy.copy(x)` creates a new outer container but copies references to inner objects. `copy.deepcopy(x)` recursively copies everything, so mutations to nested structures don't leak. `list[:]` and `dict.copy()` are shallow.",
    tags: ["data-types", "must-know"],
    difficulty: "must-know",
  },
  {
    question: "How does Python find a name? (LEGB)",
    answer:
      "Local (current function) → Enclosing (outer function for nested defs) → Global (module) → Built-in. Use `global` to write to module-level names from inside a function and `nonlocal` to write to enclosing function names.",
    tags: ["scope", "must-know"],
    difficulty: "must-know",
  },
  {
    question: "Why are sets and dicts O(1) for lookup?",
    answer:
      "Both use hash tables. Hashing the key gives a slot directly — no scanning. Worst case is O(n) for adversarial collisions, but Python's hash randomization and resizing make that rare. Lists, by contrast, must scan linearly for `in`.",
    tags: ["data-types", "performance", "must-know"],
    difficulty: "must-know",
  },
  {
    question: "How would you remove duplicates while preserving order?",
    answer:
      "`list(dict.fromkeys(items))`. Dicts preserve insertion order (Python 3.7+) and ignore duplicate keys, so this gives unique items in original order in O(n).",
    tags: ["data-types"],
    difficulty: "must-know",
  },
  {
    question: "Explain context managers.",
    answer:
      "Objects that implement `__enter__` and `__exit__`, used in `with` blocks. They guarantee setup and teardown — even on exceptions. `__exit__` returns True to suppress an exception. `contextlib.contextmanager` lets you write one as a generator with a single `yield` between setup and teardown.",
    tags: ["control-flow", "advanced"],
    difficulty: "advanced",
  },
  {
    question: "What is monkey patching?",
    answer:
      "Modifying classes or modules at runtime — replacing methods or attributes with new versions. Useful for testing (mocking) but dangerous in production code because it makes behavior non-obvious.",
    tags: ["advanced"],
    difficulty: "advanced",
  },
  {
    question: "Difference between `range`, `xrange`, and a list?",
    answer:
      "In Python 3 there's only `range`, and it's lazy — like Python 2's `xrange`. It produces values on demand without allocating a list. `list(range(n))` materializes them.",
    tags: ["iteration", "must-know"],
    difficulty: "must-know",
  },
  {
    question: "What is duck typing?",
    answer:
      "If it walks like a duck and quacks like a duck, treat it as one. Python doesn't require interfaces or inheritance — code works on anything that has the methods/attributes it needs. `Protocol` types let static checkers verify duck-typed contracts.",
    tags: ["language", "must-know"],
    difficulty: "must-know",
  },
  {
    question: "How does Python pass arguments?",
    answer:
      "Pass-by-object-reference (sometimes called pass-by-assignment). The function gets a new local name bound to the same object as the caller. Mutating mutable objects affects the caller; rebinding the parameter does not.",
    tags: ["language", "must-know"],
    difficulty: "must-know",
  },
  {
    question: "What's `__slots__` and when do you use it?",
    answer:
      "`__slots__ = ('a', 'b')` restricts attributes to that tuple and removes the per-instance `__dict__`. It saves memory and speeds attribute access — useful for classes with many small instances. Tradeoff: no dynamic attributes.",
    tags: ["oop", "performance", "advanced"],
    difficulty: "advanced",
  },
  {
    question:
      "Why would you choose `multiprocessing` over `threading` in Python?",
    answer:
      "For CPU-bound work — `multiprocessing` gives true parallelism by running multiple Python interpreters. `threading` is only useful for I/O-bound concurrency because of the GIL. `concurrent.futures` provides a unified API for both.",
    tags: ["concurrency", "advanced"],
    difficulty: "advanced",
  },
  {
    question: "What does `0.1 + 0.2 != 0.3` mean?",
    answer:
      "Floats are IEEE 754 binary, and 0.1, 0.2, 0.3 can't be represented exactly. Their sum is `0.30000000000000004`. For exact decimal math (e.g. money), use `decimal.Decimal`. For approximate equality, `math.isclose(a, b)`.",
    tags: ["numbers", "must-know"],
    difficulty: "must-know",
  },
  {
    question: "When would you use `dataclass` vs `namedtuple` vs plain class?",
    answer:
      "Use `@dataclass` for mutable data containers; `frozen=True` for immutability with hashing. Use `NamedTuple` if you want a tuple subclass with named fields and immutability — useful when downstream code expects a tuple. Use a plain class when behavior is the main thing, not data.",
    tags: ["oop", "advanced"],
    difficulty: "nice-to-know",
  },
];
