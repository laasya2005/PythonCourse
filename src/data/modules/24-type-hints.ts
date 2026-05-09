import type { Module } from "@/types/course";

export const typeHintsModule: Module = {
  slug: "type-hints",
  number: 24,
  title: "Type hints",
  tagline: "Annotate parameters and returns; help your IDE and mypy.",
  difficulty: "nice-to-know",
  estMinutes: 12,
  docsUrl: "https://docs.python.org/3/library/typing.html",
  topics: [
    {
      slug: "modern-hints",
      title: "Modern type hints (3.10+)",
      difficulty: "nice-to-know",
      summary:
        "Use `list[int]`, `dict[str, int]`, `int | None`. No need to import most generics.",
      explanation:
        "Python 3.9 enabled built-in generic types (`list[int]` instead of `List[int]`). 3.10 added the `|` union syntax (`int | str` instead of `Union[int, str]`).\n\nUse `from typing import` only for fancy stuff: `Callable`, `TypeVar`, `Protocol`, `TypedDict`, `Literal`.",
      syntax:
        "def f(x: int | None = None) -> list[str]: ...\n\nfrom typing import Callable, Iterable, TypeVar, Protocol\n\nT = TypeVar('T')\ndef first(xs: Iterable[T]) -> T:\n    return next(iter(xs))",
      example:
        "from typing import Protocol\n\nclass Comparable(Protocol):\n    def __lt__(self, other) -> bool: ...\n\ndef minimum(xs: list[Comparable]) -> Comparable:\n    return min(xs)\n\nprint(minimum([3, 1, 2]))   # 1",
      commonMistakes: [
        "Mixing `List[int]` and `list[int]` styles in one project.",
        "Annotating self / cls — usually unnecessary.",
      ],
      interviewQuestions: [
        "What is `Protocol` good for?",
        "Difference between `Optional[X]` and `X | None`?",
        "What is `TypeVar`?",
      ],
      revisionNotes: [
        "Type hints are not enforced at runtime; tools like mypy check them.",
        "`@runtime_checkable` makes a Protocol usable with `isinstance`.",
      ],
      docsUrl: "https://docs.python.org/3/library/typing.html",
    },
  ],
  quiz: [
    {
      question: "Modern syntax for 'list of integers'?",
      options: ["List[int]", "list<int>", "list[int]", "[int]"],
      answerIndex: 2,
    },
    {
      question: "Which Python version added `int | None` syntax?",
      options: ["3.6", "3.8", "3.10", "3.12"],
      answerIndex: 2,
    },
    {
      question: "Are type hints enforced at runtime by Python itself?",
      options: ["Yes", "No", "Only in production", "Only with assert"],
      answerIndex: 1,
    },
  ],
};
