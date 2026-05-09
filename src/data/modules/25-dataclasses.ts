import type { Module } from "@/types/course";

export const dataclassesModule: Module = {
  slug: "dataclasses",
  number: 25,
  title: "Dataclasses",
  tagline: "Boilerplate-free classes for data with @dataclass.",
  difficulty: "nice-to-know",
  estMinutes: 10,
  docsUrl: "https://docs.python.org/3/library/dataclasses.html",
  topics: [
    {
      slug: "dataclass-basics",
      title: "@dataclass basics",
      difficulty: "nice-to-know",
      summary:
        "Auto-generates __init__, __repr__, __eq__. Pass `frozen=True` for immutable.",
      explanation:
        "`@dataclass` saves you from writing `__init__`, `__repr__`, and `__eq__` by hand for plain data containers. `frozen=True` makes instances immutable (and hashable). `field(default_factory=list)` avoids the mutable-default trap.",
      syntax:
        "from dataclasses import dataclass, field\n\n@dataclass\nclass User:\n    name: str\n    age: int = 0\n    tags: list[str] = field(default_factory=list)\n\n@dataclass(frozen=True)\nclass Point:\n    x: float\n    y: float",
      example:
        'from dataclasses import dataclass\n\n@dataclass\nclass Book:\n    title: str\n    pages: int = 0\n\nb1 = Book("Fluent Python", 800)\nb2 = Book("Fluent Python", 800)\nprint(b1)            # Book(title=\'Fluent Python\', pages=800)\nprint(b1 == b2)      # True',
      commonMistakes: [
        "Using `tags: list = []` — mutable default. Use `field(default_factory=list)`.",
        "Mixing `@dataclass(frozen=True)` with attempts to mutate self.",
      ],
      interviewQuestions: [
        "What does `@dataclass` generate?",
        "Difference between `@dataclass(frozen=True)` and a regular class?",
        "When would you choose a NamedTuple over a dataclass?",
      ],
      revisionNotes: [
        "`asdict(obj)`, `astuple(obj)` for conversions.",
        "`field(repr=False)` hides a field from `__repr__`.",
        "`@dataclass(slots=True)` (3.10+) for memory savings.",
      ],
      docsUrl: "https://docs.python.org/3/library/dataclasses.html",
    },
  ],
  quiz: [
    {
      question: "What does `@dataclass(frozen=True)` make an instance?",
      options: ["Faster", "Immutable and hashable", "Lazy", "Threadsafe"],
      answerIndex: 1,
    },
    {
      question: "How do you avoid mutable default argument?",
      options: [
        "field(default=[])",
        "field(default_factory=list)",
        "default_value=list",
        "factory=list",
      ],
      answerIndex: 1,
    },
    {
      question: "Which methods does @dataclass generate by default?",
      options: [
        "__init__ only",
        "__init__, __repr__, __eq__",
        "All dunders",
        "Only __repr__",
      ],
      answerIndex: 1,
    },
  ],
};
