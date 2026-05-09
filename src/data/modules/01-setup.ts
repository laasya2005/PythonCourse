import type { Module } from "@/types/course";

export const setupModule: Module = {
  slug: "python-setup",
  number: 1,
  title: "Python setup and running scripts",
  tagline:
    "Install Python 3, run scripts, use the REPL, and pick the right tooling.",
  difficulty: "must-know",
  estMinutes: 12,
  docsUrl: "https://docs.python.org/3/using/index.html",
  topics: [
    {
      slug: "install-python",
      title: "Installing Python 3",
      difficulty: "must-know",
      summary:
        "Always use Python 3.x — Python 2 is end-of-life. Verify your version before anything else.",
      explanation:
        "Python ships preinstalled on macOS and most Linux distros, but the system Python is often outdated and used by the OS — don't rely on it for projects. Install a current Python 3 from python.org, your distro's package manager, or a version manager like pyenv.\n\nAfter installing, run `python3 --version` to confirm. On Windows, the launcher uses `py` instead of `python3` and lets you select a version with `py -3.12`.",
      syntax: "python3 --version\npython3 -V\npy -3.12 --version  # Windows",
      example:
        "# Check installed Python\n$ python3 --version\nPython 3.12.4\n\n# Run a script\n$ python3 hello.py\n\n# Start an interactive REPL\n$ python3",
      commonMistakes: [
        "Calling `python` (often Python 2 or missing) instead of `python3`.",
        "Installing packages into the system Python — break your OS by accident. Use a venv.",
        "Forgetting to add Python to PATH on Windows during install.",
      ],
      interviewQuestions: [
        "What is the difference between Python 2 and Python 3?",
        "How do you check the Python version from the command line?",
        "What is a Python interpreter, and what does CPython mean?",
      ],
      revisionNotes: [
        "Use Python 3.10+ for modern features (match, better errors, type-hint upgrades).",
        "`python3` on macOS/Linux, `py` on Windows.",
        "CPython is the reference implementation; PyPy is a faster JIT alternative.",
      ],
      exercise: {
        prompt: "From your terminal, print your installed Python version.",
        starter: "$ python3 --version",
        expectedOutput: "Python 3.x.y",
      },
      docsUrl: "https://docs.python.org/3/using/index.html",
    },
    {
      slug: "running-scripts",
      title: "Running .py scripts",
      difficulty: "must-know",
      summary:
        "Three ways to run Python: a file, the REPL, or a one-liner with `-c`.",
      explanation:
        "A Python program is just a text file ending in `.py`. The interpreter reads the file top to bottom and executes statements as it goes. You can also paste code into the REPL for instant feedback, or run a quick snippet from the shell with `-c`.",
      syntax:
        "python3 script.py            # run a file\npython3 -c 'print(2+2)'      # run a one-liner\npython3 -m module_name       # run a module as a script\npython3                      # interactive REPL",
      example:
        '# hello.py\nname = "world"\nprint(f"Hello, {name}!")\n\n# Run it:\n# $ python3 hello.py\n# Hello, world!',
      commonMistakes: [
        "Running a file with the wrong Python (e.g. system Python instead of your venv).",
        "Forgetting `python3 -m` when running modules — `python3 module.py` won't resolve relative imports.",
        "Naming your file `random.py` or `email.py` and shadowing the standard library.",
      ],
      interviewQuestions: [
        "What does the `-m` flag do?",
        "What is the difference between running a file and importing it?",
        "How does Python decide which file to run?",
      ],
      revisionNotes: [
        "`python3 -m pytest` runs pytest as a module — uses sys.path correctly.",
        "Use `if __name__ == '__main__':` to make a file safe to import and run.",
        "The REPL is great for quick checks; use Jupyter for richer notebooks.",
      ],
      exercise: {
        prompt:
          "Create a file `greet.py` that prints `Hello!`. Run it with `python3 greet.py`.",
        starter: '# greet.py\nprint("Hello!")',
        expectedOutput: "Hello!",
      },
      docsUrl: "https://docs.python.org/3/using/cmdline.html",
    },
    {
      slug: "main-guard",
      title: "The __name__ == '__main__' idiom",
      difficulty: "must-know",
      summary:
        "Lets a file double as both an importable module and a runnable script.",
      explanation:
        "When Python imports a file, it runs the top-level code once. That's a problem if the file also contains script code (like calling `main()`) — anyone who imports it would trigger your script.\n\nThe solution: Python sets a special variable `__name__` to `\"__main__\"` only when the file is run directly. So wrap your entry-point code in `if __name__ == '__main__':` and it'll only fire when run as a script.",
      syntax:
        "def main():\n    ...\n\nif __name__ == '__main__':\n    main()",
      example:
        "# calc.py\ndef add(a, b):\n    return a + b\n\ndef main():\n    print(add(2, 3))\n\nif __name__ == '__main__':\n    main()\n\n# Direct run:\n#   python3 calc.py  ->  5\n# Imported elsewhere:\n#   from calc import add  ->  no print",
      commonMistakes: [
        "Putting heavy code (DB connections, network calls) at module top level — fires on every import.",
        "Comparing to the wrong string, e.g. `'main'` instead of `'__main__'`.",
      ],
      interviewQuestions: [
        "Why do we use `if __name__ == '__main__':`?",
        "What is the value of `__name__` when you import a module versus run it directly?",
      ],
      revisionNotes: [
        "Direct run -> `__name__ == '__main__'`.",
        "Imported -> `__name__` equals the module name.",
      ],
      exercise: {
        prompt:
          "Make a file `mod.py` that prints 'imported' on import and 'ran' when run directly.",
        solution:
          'print("imported")\n\nif __name__ == "__main__":\n    print("ran")',
      },
      docsUrl: "https://docs.python.org/3/library/__main__.html",
    },
  ],
  quiz: [
    {
      question: "Which command runs a Python file in a terminal?",
      options: [
        "run python file.py",
        "python3 file.py",
        "execute file.py",
        "py.exe -file",
      ],
      answerIndex: 1,
      explanation:
        "Use `python3 file.py` (or `py file.py` on Windows). `python` may point to Python 2 on older systems.",
    },
    {
      question: "What does `__name__ == '__main__'` evaluate to when the file is imported?",
      options: ["True", "False", "None", "The module name"],
      answerIndex: 1,
      explanation:
        "When imported, `__name__` is the module's name, so the comparison is False.",
    },
    {
      question: "Which Python version should you target for new projects?",
      options: ["Python 2.7", "Python 3.6", "Python 3.10+", "Any version"],
      answerIndex: 2,
      explanation:
        "Python 2 is end-of-life, and 3.10+ adds match statements and clearer errors.",
    },
  ],
};
