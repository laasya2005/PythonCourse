import type { Module } from "@/types/course";

export const operatorsModule: Module = {
  slug: "operators",
  number: 3,
  title: "Operators",
  tagline:
    "Arithmetic, comparison, logical, identity, membership, and bitwise operators.",
  difficulty: "must-know",
  estMinutes: 12,
  docsUrl: "https://docs.python.org/3/reference/expressions.html#operators",
  topics: [
    {
      slug: "arithmetic",
      title: "Arithmetic and division operators",
      difficulty: "must-know",
      summary:
        "`/` is float division, `//` is floor, `%` is modulo, `**` is power.",
      explanation:
        "Beginners get tripped up by Python's two division operators.\n\n- `/` always returns a float: `7 / 2` is `3.5`.\n- `//` is floor division: `7 // 2` is `3`. With negatives it floors *down*: `-7 // 2` is `-4`.\n- `%` is modulo (sign follows the divisor in Python).\n- `**` is exponentiation, right-associative.",
      example:
        "print(7 / 2)     # 3.5\nprint(7 // 2)    # 3\nprint(-7 // 2)   # -4   (floor toward -inf)\nprint(7 % 3)     # 1\nprint(2 ** 10)   # 1024\nprint(2 ** 0.5)  # 1.4142... (sqrt)",
      commonMistakes: [
        "Expecting `/` to give an int — it always gives a float.",
        "Forgetting floor division rounds toward negative infinity.",
      ],
      interviewQuestions: [
        "What does `-7 // 2` return, and why?",
        "Difference between `/` and `//`?",
      ],
      revisionNotes: [
        "`divmod(a, b)` returns `(a // b, a % b)` in one call.",
        "`**` binds tightly: `-2 ** 2` is `-4`, not `4`.",
      ],
      docsUrl:
        "https://docs.python.org/3/reference/expressions.html#binary-arithmetic-operations",
    },
    {
      slug: "comparison-logical",
      title: "Comparison, logical, identity, and membership",
      difficulty: "must-know",
      summary:
        "`==` value, `is` identity, `and/or/not` short-circuit, `in` for membership.",
      explanation:
        "Comparison can be chained: `0 < x < 10` works as expected. Logical operators short-circuit and return one of their operands (not necessarily a bool).\n\n`is` is for identity (the same object), used mainly with `None`. `in` and `not in` test membership.",
      example:
        "x = 5\nprint(0 < x < 10)        # True\nprint(True and 'hi')     # 'hi'  (returns last truthy)\nprint(None or 'fallback')# 'fallback'\nprint('a' in 'banana')   # True\nprint(x is None)         # False",
      commonMistakes: [
        "Using `is` for value comparison (works for small ints by accident).",
        "Forgetting `and/or` return operand values, not strict booleans.",
      ],
      interviewQuestions: [
        "When should you use `is` vs `==`?",
        "What does `'' or 'default'` evaluate to?",
        "Does `0 < x < 10` evaluate `x` once?",
      ],
      revisionNotes: [
        "Compare with `None` using `is None` / `is not None`.",
        "Chained comparisons evaluate each variable once.",
      ],
      docsUrl: "https://docs.python.org/3/reference/expressions.html#comparisons",
    },
  ],
  quiz: [
    {
      question: "What is `7 // -2`?",
      options: ["-3", "-4", "3", "4"],
      answerIndex: 1,
      explanation: "Floor division rounds toward negative infinity.",
    },
    {
      question: "What does `'' or 'x'` return?",
      options: ["True", "False", "''", "'x'"],
      answerIndex: 3,
    },
    {
      question: "Best way to compare with None?",
      options: ["x == None", "x is None", "x.equals(None)", "type(x) == None"],
      answerIndex: 1,
    },
  ],
};
