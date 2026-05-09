import type { Module } from "@/types/course";

export const inheritanceModule: Module = {
  slug: "inheritance-polymorphism",
  number: 15,
  title: "Inheritance, polymorphism, encapsulation",
  tagline:
    "Subclasses, super(), method overriding, MRO, and Python's gentle take on privacy.",
  difficulty: "must-know",
  estMinutes: 18,
  docsUrl: "https://docs.python.org/3/tutorial/classes.html#inheritance",
  topics: [
    {
      slug: "inheritance-super",
      title: "Inheritance and super()",
      difficulty: "must-know",
      summary:
        "`class Sub(Base):` extends. Use `super()` to call parent methods.",
      explanation:
        "Subclasses inherit methods and attributes from base classes. Override by defining a method with the same name. Use `super().method(...)` to call the parent's version — it follows the MRO (method resolution order).",
      syntax:
        "class Base:\n    def hi(self):\n        print('base')\n\nclass Child(Base):\n    def hi(self):\n        super().hi()\n        print('child')",
      example:
        'class Animal:\n    def __init__(self, name):\n        self.name = name\n\n    def speak(self):\n        return "..."\n\nclass Dog(Animal):\n    def speak(self):\n        return f"{self.name}: woof"\n\nclass Cat(Animal):\n    def speak(self):\n        return f"{self.name}: meow"\n\nfor a in [Dog("Rex"), Cat("Mia")]:\n    print(a.speak())   # polymorphism — same method, different result',
      commonMistakes: [
        "Forgetting `super().__init__(...)` and missing parent setup.",
        "Confusing `super().method()` with `Base.method(self)` — both work, but `super()` follows MRO.",
      ],
      interviewQuestions: [
        "What is the MRO and how does Python compute it?",
        "What is the diamond problem?",
        "Difference between composition and inheritance?",
      ],
      revisionNotes: [
        "`Cls.__mro__` shows the resolution order.",
        "Python uses C3 linearization for MRO.",
      ],
      docsUrl:
        "https://docs.python.org/3/tutorial/classes.html#inheritance",
    },
    {
      slug: "encapsulation",
      title: "Encapsulation: _, __, and properties",
      difficulty: "must-know",
      summary:
        "Python has no real private. `_x` is convention; `__x` triggers name mangling. Use `@property` to expose computed attributes.",
      explanation:
        "Python relies on conventions:\n\n- `_name` — internal, please don't touch.\n- `__name` — name-mangled to `_ClassName__name` to avoid subclass collision.\n- `@property` — turn a method into an attribute access; pair with `@x.setter` for writable.",
      example:
        'class Account:\n    def __init__(self, balance=0):\n        self._balance = balance\n\n    @property\n    def balance(self):\n        return self._balance\n\n    @balance.setter\n    def balance(self, value):\n        if value < 0:\n            raise ValueError("negative balance")\n        self._balance = value\n\na = Account(100)\nprint(a.balance)        # 100\na.balance = 50          # uses setter\n# a.balance = -1         # raises ValueError',
      commonMistakes: [
        "Using `__name` to enforce privacy — it's just name mangling, not protection.",
        "Writing trivial getters/setters when a plain attribute would do.",
      ],
      interviewQuestions: [
        "How does `@property` work?",
        "What's the difference between `_x` and `__x`?",
      ],
      revisionNotes: [
        "Use plain attributes until you need validation; switch to `@property` later — callers don't change.",
      ],
      docsUrl:
        "https://docs.python.org/3/tutorial/classes.html#private-variables",
    },
  ],
  quiz: [
    {
      question: "What does `super()` do?",
      options: [
        "Calls the constructor",
        "References the parent class through the MRO",
        "Locks the class",
        "Returns self",
      ],
      answerIndex: 1,
    },
    {
      question: "What does `@property` enable?",
      options: [
        "Class attributes",
        "Method called as attribute access",
        "Static methods",
        "Inheritance",
      ],
      answerIndex: 1,
    },
    {
      question: "Is `__x` truly private?",
      options: [
        "Yes",
        "No — it's name mangling, not access control",
        "Yes, on instances",
        "Yes, with @private",
      ],
      answerIndex: 1,
    },
  ],
};
