import type { Module } from "@/types/course";

export const modulesPackagesModule: Module = {
  slug: "modules-and-packages",
  number: 11,
  title: "Modules and packages",
  tagline: "import, from-import, packages, __init__.py, and PYTHONPATH.",
  difficulty: "must-know",
  estMinutes: 12,
  docsUrl: "https://docs.python.org/3/tutorial/modules.html",
  topics: [
    {
      slug: "import-basics",
      title: "Importing modules",
      difficulty: "must-know",
      summary:
        "`import x` executes the module once and binds the name. Use `from x import y` for specific names.",
      explanation:
        "When you `import math`, Python finds `math.py` (or a built-in), runs it once, and caches it in `sys.modules`. Future imports return the cached module.\n\nAvoid `from module import *` outside REPL — it pollutes the namespace and hides where names came from.",
      syntax:
        "import math\nfrom math import sqrt, pi\nimport numpy as np\nfrom .helpers import util  # relative import inside a package",
      example:
        "import math\nprint(math.sqrt(16))     # 4.0\n\nfrom math import factorial\nprint(factorial(5))      # 120\n\nimport os\nprint(os.path.join('a', 'b'))    # 'a/b' or 'a\\\\b' on Windows",
      commonMistakes: [
        "Naming a file the same as a stdlib module (`random.py`, `email.py`) — it shadows the real one.",
        "Using `from x import *` and losing track of where names came from.",
        "Circular imports — extract shared code into a third module.",
      ],
      interviewQuestions: [
        "What happens the second time you `import` the same module?",
        "What does `if __name__ == '__main__':` have to do with imports?",
      ],
      revisionNotes: [
        "Modules are cached in `sys.modules` after first import.",
        "Use absolute imports inside packages.",
        "`__init__.py` marks a directory as a package (regular package).",
      ],
      docsUrl: "https://docs.python.org/3/tutorial/modules.html",
    },
  ],
  quiz: [
    {
      question: "Where does Python cache imported modules?",
      options: ["sys.path", "sys.modules", "os.environ", "globals()"],
      answerIndex: 1,
    },
    {
      question: "Why is `from module import *` discouraged?",
      options: [
        "It's slower",
        "It pollutes the namespace",
        "It causes syntax errors",
        "It's deprecated",
      ],
      answerIndex: 1,
    },
    {
      question: "What does naming your file `random.py` cause?",
      options: [
        "Faster imports",
        "Shadows the standard library `random`",
        "Auto-imports random",
        "Nothing",
      ],
      answerIndex: 1,
    },
  ],
};
