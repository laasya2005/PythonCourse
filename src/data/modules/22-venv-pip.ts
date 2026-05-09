import type { Module } from "@/types/course";

export const venvPipModule: Module = {
  slug: "venv-and-pip",
  number: 22,
  title: "Virtual environments and pip",
  tagline: "Isolated dependencies per project.",
  difficulty: "must-know",
  estMinutes: 8,
  docsUrl: "https://docs.python.org/3/library/venv.html",
  topics: [
    {
      slug: "venv-create",
      title: "Creating and activating a venv",
      difficulty: "must-know",
      summary:
        "`python3 -m venv .venv` then activate. Keeps your global Python clean.",
      explanation:
        "A virtual environment is just a folder with its own Python interpreter and `site-packages`. Activating it puts that folder's Python first on PATH.\n\nNever `pip install` into your system Python on macOS/Linux — you can break the OS.",
      syntax:
        "python3 -m venv .venv\nsource .venv/bin/activate     # macOS/Linux\n.venv\\Scripts\\activate        # Windows\ndeactivate                    # exit\npip install requests\npip freeze > requirements.txt\npip install -r requirements.txt",
      example:
        "$ python3 -m venv .venv\n$ source .venv/bin/activate\n(.venv) $ pip install requests\n(.venv) $ python -c 'import requests; print(requests.__version__)'\n(.venv) $ deactivate",
      commonMistakes: [
        "Committing the `.venv` folder to git — add it to `.gitignore`.",
        "Activating one shell and forgetting another shell isn't.",
      ],
      interviewQuestions: [
        "Why use a virtual environment?",
        "What does `pip freeze` produce?",
        "Difference between `requirements.txt` and `pyproject.toml`?",
      ],
      revisionNotes: [
        "Modern alternatives: `uv`, `poetry`, `hatch`, `pdm`.",
        "Pin versions in `requirements.txt` for reproducibility.",
      ],
      docsUrl: "https://docs.python.org/3/tutorial/venv.html",
    },
  ],
  quiz: [
    {
      question: "Which command creates a venv?",
      options: [
        "python3 venv .venv",
        "python3 -m venv .venv",
        "pip venv .venv",
        "virtualenv .venv",
      ],
      answerIndex: 1,
    },
    {
      question: "Should `.venv` be in version control?",
      options: ["Yes", "No", "Only on Windows", "Only with poetry"],
      answerIndex: 1,
    },
    {
      question: "What does `pip freeze` do?",
      options: [
        "Locks pip itself",
        "Lists installed packages with versions",
        "Pauses installs",
        "Compresses packages",
      ],
      answerIndex: 1,
    },
  ],
};
