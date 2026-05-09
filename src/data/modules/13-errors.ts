import type { Module } from "@/types/course";

export const errorsModule: Module = {
  slug: "errors-and-exceptions",
  number: 13,
  title: "Error handling and exceptions",
  tagline: "try / except / else / finally, raise, custom exceptions.",
  difficulty: "must-know",
  estMinutes: 15,
  docsUrl: "https://docs.python.org/3/tutorial/errors.html",
  topics: [
    {
      slug: "try-except",
      title: "try / except / else / finally",
      difficulty: "must-know",
      summary:
        "When something might go wrong, `try` it. If it fails, `except` catches the error so the program doesn't crash.",
      analogy:
        "Think of it as a safety net. You try the trapeze act (`try`), catch yourself if you fall (`except`), do a victory wave if you nailed it (`else`), and pack up the net at the end either way (`finally`).",
      explanation:
        "`try:` runs guarded code. `except SomeError as e:` handles specific types — never use bare `except:` (catches `KeyboardInterrupt` too).\n\n`else` runs if no exception occurred. `finally` runs no matter what — perfect for cleanup.",
      syntax:
        "try:\n    risky()\nexcept ValueError as e:\n    handle(e)\nexcept (KeyError, IndexError):\n    handle_one_of()\nelse:\n    on_success()\nfinally:\n    cleanup()",
      example:
        "def parse_int(s):\n    try:\n        return int(s)\n    except ValueError:\n        return None\n\nprint(parse_int('42'))     # 42\nprint(parse_int('abc'))    # None\n\n# Re-raise after logging\ntry:\n    1/0\nexcept ZeroDivisionError as e:\n    print('logged:', e)\n    # raise   # would re-throw",
      commonMistakes: [
        "Bare `except:` swallows everything including `KeyboardInterrupt` and bugs.",
        "Catching `Exception` and not logging.",
        "Doing too much inside the `try` block — narrow it to the line that can fail.",
      ],
      interviewQuestions: [
        "Why is `except:` discouraged?",
        "Difference between `except Exception` and `except:`?",
        "When does `finally` not run?",
      ],
      revisionNotes: [
        "`finally` runs even if you `return` from the try.",
        "`except (A, B):` catches multiple types in one block.",
        "`raise` with no args re-raises the current exception.",
      ],
      docsUrl: "https://docs.python.org/3/tutorial/errors.html#handling-exceptions",
    },
    {
      slug: "raise-custom",
      title: "Raising and custom exceptions",
      difficulty: "must-know",
      summary:
        "`raise ValueError('msg')` to signal errors. Subclass `Exception` for your own.",
      explanation:
        "Raise specific built-in exceptions when they fit (`ValueError`, `KeyError`, `TypeError`). Define your own by subclassing `Exception` for domain-specific errors.\n\nUse `raise SomeError(...) from cause` to chain exceptions and preserve the original traceback.",
      example:
        "class InsufficientFundsError(Exception):\n    pass\n\ndef withdraw(balance, amount):\n    if amount > balance:\n        raise InsufficientFundsError(f'Need {amount}, have {balance}')\n    return balance - amount\n\ntry:\n    withdraw(10, 50)\nexcept InsufficientFundsError as e:\n    print('error:', e)",
      commonMistakes: [
        "Inheriting from `BaseException` instead of `Exception`.",
        "Raising a string: `raise 'oops'` — Python 3 disallows this.",
      ],
      interviewQuestions: [
        "How do you create a custom exception?",
        "What does `raise NewError() from original` do?",
      ],
      revisionNotes: [
        "Subclass `Exception`, not `BaseException`.",
        "`raise X from Y` chains causes.",
      ],
      docsUrl:
        "https://docs.python.org/3/tutorial/errors.html#raising-exceptions",
    },
  ],
  quiz: [
    {
      question: "Which is the safest exception to catch generically?",
      options: ["BaseException", "Exception", "object", "Error"],
      answerIndex: 1,
    },
    {
      question: "Does `finally` run if the `try` block returns?",
      options: ["No", "Yes", "Only with break", "Only on exception"],
      answerIndex: 1,
    },
    {
      question: "What does bare `except:` catch?",
      options: [
        "Only ValueError",
        "Everything including KeyboardInterrupt",
        "Nothing",
        "Only your custom exceptions",
      ],
      answerIndex: 1,
    },
  ],
};
