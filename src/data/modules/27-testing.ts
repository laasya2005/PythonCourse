import type { Module } from "@/types/course";

export const testingModule: Module = {
  slug: "testing",
  number: 27,
  title: "Testing with unittest and pytest",
  tagline: "Write tests, run them, and use fixtures.",
  difficulty: "must-know",
  estMinutes: 12,
  docsUrl: "https://docs.python.org/3/library/unittest.html",
  topics: [
    {
      slug: "pytest-basics",
      title: "pytest basics",
      difficulty: "must-know",
      summary:
        "Plain functions named `test_*`. Use `assert`. Run with `pytest`.",
      explanation:
        "pytest discovers files named `test_*.py` and functions named `test_*`. Use plain `assert` — pytest rewrites it to give nice failure output.\n\nFixtures (`@pytest.fixture`) provide setup. Parametrize tests with `@pytest.mark.parametrize`.",
      syntax:
        "# test_math.py\nimport pytest\n\ndef add(a, b): return a + b\n\ndef test_add():\n    assert add(2, 3) == 5\n\n@pytest.mark.parametrize('a,b,want', [(1,1,2), (2,3,5)])\ndef test_param(a, b, want):\n    assert add(a, b) == want",
      example:
        '# Run:\n#   pip install pytest\n#   pytest -q\n# Output:\n#   ..      [100%]\n#   2 passed in 0.01s\n\n# Fixture\nimport pytest\n\n@pytest.fixture\ndef sample_data():\n    return [1, 2, 3]\n\ndef test_uses_fixture(sample_data):\n    assert sum(sample_data) == 6',
      commonMistakes: [
        "Forgetting the `test_` prefix — pytest skips your functions.",
        "Importing your test file from the package — keep tests in `tests/`.",
      ],
      interviewQuestions: [
        "Difference between unittest and pytest?",
        "What is a fixture?",
        "How do you parametrize a pytest test?",
      ],
      revisionNotes: [
        "Run a single test: `pytest path::test_name`.",
        "`pytest -q` for quiet, `-x` to stop on first failure.",
        "`pytest.raises(ValueError)` to assert an exception.",
      ],
      exercise: {
        prompt: "Write a pytest for: def add(a,b): return a+b — test the happy path and a negative.",
        solution:
          "def add(a, b): return a + b\n\ndef test_add_pos():\n    assert add(2, 3) == 5\n\ndef test_add_neg():\n    assert add(-1, -1) == -2",
      },
      docsUrl: "https://docs.pytest.org/",
    },
  ],
  quiz: [
    {
      question: "What's the test discovery convention in pytest?",
      options: [
        "Files start with `_test.py`",
        "Files start with `test_` and functions start with `test_`",
        "Class names start with `Test`",
        "Any file in `tests/`",
      ],
      answerIndex: 1,
    },
    {
      question: "How do you assert an exception is raised?",
      options: [
        "assert raises ValueError",
        "with pytest.raises(ValueError):",
        "@expects(ValueError)",
        "pytest.raise(ValueError)",
      ],
      answerIndex: 1,
    },
    {
      question: "Which decorator parametrizes a pytest test?",
      options: [
        "@pytest.parametrize",
        "@pytest.mark.parametrize",
        "@pytest.params",
        "@pytest.cases",
      ],
      answerIndex: 1,
    },
  ],
};
