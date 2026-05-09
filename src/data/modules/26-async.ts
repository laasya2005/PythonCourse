import type { Module } from "@/types/course";

export const asyncModule: Module = {
  slug: "async-basics",
  number: 26,
  title: "Async Python basics",
  tagline: "async/await, the event loop, and concurrent I/O.",
  difficulty: "advanced",
  estMinutes: 15,
  docsUrl: "https://docs.python.org/3/library/asyncio.html",
  topics: [
    {
      slug: "async-await",
      title: "async / await and asyncio.run",
      difficulty: "advanced",
      summary:
        "`async def` makes a function that can pause and let others run. `await` is where it pauses. Great for waiting on networks or files — not for heavy math.",
      analogy:
        "Async is like a chef cooking three dishes at once: while the pasta boils (an `await`), the chef chops vegetables for the next dish, then comes back to drain the pasta. One cook, many dishes — but only useful when there's actual waiting time.",
      explanation:
        "`async def` defines a coroutine function — calling it returns a coroutine object that doesn't run until an event loop drives it.\n\n`await x` yields control to the loop until `x` (also a coroutine or future) finishes. Use `asyncio.gather(...)` to run coroutines concurrently.\n\nAsync gives you concurrency for I/O (network, files), not for CPU-bound work — for CPU work, use `multiprocessing`.",
      syntax:
        "import asyncio\nasync def main():\n    await asyncio.sleep(1)\n    return 'done'\n\nasyncio.run(main())",
      example:
        'import asyncio, time\n\nasync def fetch(name, delay):\n    await asyncio.sleep(delay)\n    return f"{name} after {delay}s"\n\nasync def main():\n    t0 = time.perf_counter()\n    a, b, c = await asyncio.gather(\n        fetch("a", 1),\n        fetch("b", 1),\n        fetch("c", 1),\n    )\n    print(a, b, c, f"in {time.perf_counter()-t0:.2f}s")\n\nasyncio.run(main())\n# all three finish in ~1s, not 3s',
      commonMistakes: [
        "Calling an async function without `await` — you just create a coroutine object that never runs.",
        "Mixing blocking calls (`time.sleep`, `requests`) inside async — they freeze the loop.",
        "Calling `asyncio.run` from inside an already-running loop (e.g. in Jupyter).",
      ],
      interviewQuestions: [
        "Difference between `asyncio.run` and `asyncio.create_task`?",
        "When does async help vs. threads vs. multiprocessing?",
        "What does `await` actually do?",
      ],
      revisionNotes: [
        "Async = single-threaded concurrency. Great for I/O bound.",
        "`asyncio.gather` runs coroutines concurrently.",
        "Use libs like `httpx` / `aiohttp` for async HTTP.",
      ],
      docsUrl: "https://docs.python.org/3/library/asyncio-task.html",
    },
  ],
  quiz: [
    {
      question: "What does calling an async function (without await) return?",
      options: [
        "The result",
        "A coroutine object",
        "None",
        "An error",
      ],
      answerIndex: 1,
    },
    {
      question: "Which is best for CPU-bound parallelism?",
      options: ["asyncio", "threading", "multiprocessing", "subprocess"],
      answerIndex: 2,
    },
    {
      question: "Which gathers coroutines concurrently?",
      options: [
        "asyncio.run",
        "asyncio.gather",
        "asyncio.queue",
        "asyncio.future",
      ],
      answerIndex: 1,
    },
  ],
};
