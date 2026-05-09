import type { Module } from "@/types/course";

export const stringsModule: Module = {
  slug: "strings",
  number: 4,
  title: "Strings and string methods",
  tagline: "f-strings, slicing, and the methods you need every interview.",
  difficulty: "must-know",
  estMinutes: 20,
  docsUrl: "https://docs.python.org/3/library/stdtypes.html#text-sequence-type-str",
  topics: [
    {
      slug: "string-basics",
      title: "Strings are immutable sequences of Unicode characters",
      difficulty: "must-know",
      summary:
        "Single, double, triple quotes all make the same `str` type. Once created, a string can't be changed.",
      analogy:
        "A string is like a printed sentence on paper. You can read it, copy it, even rearrange the letters into a new sentence — but you can't erase a single letter and rewrite it. You always make a fresh copy.",
      complexity: [
        { operation: "s[i] (index)", bigO: "O(1)" },
        { operation: "len(s)", bigO: "O(1)" },
        { operation: "s + t (concat)", bigO: "O(n + m)", note: "creates a new string" },
        { operation: "s in t (substring)", bigO: "O(n × m)", note: "worst case" },
        { operation: "''.join(parts)", bigO: "O(total length)", note: "fast — preferred over += in loops" },
      ],
      explanation:
        "Python strings store Unicode by default — text from any language works without encoding gymnastics. Triple-quoted strings span multiple lines and are commonly used for docstrings.\n\nBecause strings are immutable, every 'modification' (`upper()`, `replace()`, slicing, concatenation) returns a new string. Reassign the result if you want to keep it.",
      syntax:
        "s1 = 'hello'\ns2 = \"hello\"\ns3 = '''multi-\nline'''\ns4 = r'C:\\path'   # raw, no escapes\ns5 = b'bytes'     # bytes literal, not str",
      example:
        's = "Python"\nprint(len(s))         # 6\nprint(s[0], s[-1])    # P n\nprint(s.upper())      # PYTHON\nprint(s)              # Python  (unchanged)\n\n# Concat builds a new string each time — slow in loops:\nout = ""\nfor part in ["a", "b", "c"]:\n    out += part        # OK for tiny inputs only\nprint(out)             # abc\n\n# Faster, idiomatic:\nprint("".join(["a", "b", "c"]))   # abc',
      commonMistakes: [
        "Trying to modify a string by index — strings are immutable.",
        "Using `+` in a loop to build large strings; `''.join(...)` is much faster.",
        "Confusing `bytes` (b'...') with `str` — they don't compare equal.",
      ],
      interviewQuestions: [
        "Why are Python strings immutable? Pros and cons?",
        "What's the difference between `str` and `bytes`?",
        "Why is `''.join(list)` faster than `+=` in a loop?",
      ],
      revisionNotes: [
        "Strings are sequences — indexing, slicing, `len`, `in` all work.",
        "Use raw strings `r'...'` for regex or Windows paths.",
        "Encode with `s.encode('utf-8')`, decode bytes with `b.decode('utf-8')`.",
      ],
      exercise: {
        prompt: "Build a string of n='abc' joined with '-' efficiently.",
        starter: "parts = ['py', 'is', 'fun']\n# produce 'py-is-fun'",
        solution: 'parts = ["py", "is", "fun"]\nprint("-".join(parts))',
        expectedOutput: "py-is-fun",
      },
      docsUrl: "https://docs.python.org/3/library/stdtypes.html#textseq",
    },
    {
      slug: "f-strings",
      title: "f-strings (formatted string literals)",
      difficulty: "must-know",
      summary:
        "The modern way to mix variables into text. Faster and easier to read than `%` or `.format()`.",
      analogy:
        "Think of an f-string as a fill-in-the-blank sentence. The `{name}` slots are blanks, and Python plugs in the value of each variable as it builds the final sentence.",
      explanation:
        "f-strings embed Python expressions inside `{...}`. They're faster than `%` and `.format()` and easier to read. You can format numbers, dates, and use `=` to debug.\n\n`{value:.2f}` — fixed two decimals, `{n:,}` — thousands separators, `{name!r}` — repr, `{x=}` — Python 3.8+ self-documenting expressions.",
      syntax:
        "f'literal {expression}'\nf'{value:format_spec}'\nf'{x = }'   # debug",
      example:
        'name = "Ada"\nage = 36\nprint(f"{name} is {age} years old")   # Ada is 36 years old\n\npi = 3.14159\nprint(f"pi = {pi:.2f}")               # pi = 3.14\nprint(f"{1234567:,}")                 # 1,234,567\n\nx = 42\nprint(f"{x = }")                      # x = 42  (great for debugging)',
      commonMistakes: [
        "Forgetting the `f` prefix — `'{name}'` is a literal string with braces.",
        "Mixing quotes incorrectly: `f'{d['key']}'` breaks. Use different quotes inside.",
        "Putting complex multi-line logic inside `{...}` — extract a variable first.",
      ],
      interviewQuestions: [
        "What's the difference between f-strings, `.format()`, and `%`?",
        "How do you format a float to two decimal places?",
        "What does `{x=}` do in an f-string?",
      ],
      revisionNotes: [
        "f-strings are evaluated at runtime in the local scope.",
        "Use `!r` for repr, `!s` for str, `!a` for ascii.",
        "f-strings can format dates: `f\"{datetime.now():%Y-%m-%d}\"`.",
      ],
      exercise: {
        prompt: "Format a price as currency with 2 decimals and a $ sign.",
        starter: "price = 1499.5\n# produce '$1,499.50'",
        solution: 'price = 1499.5\nprint(f"${price:,.2f}")',
        expectedOutput: "$1,499.50",
      },
      docsUrl: "https://docs.python.org/3/reference/lexical_analysis.html#f-strings",
    },
    {
      slug: "string-slicing",
      title: "Indexing and slicing",
      difficulty: "must-know",
      summary:
        "`s[start:stop:step]` — Python slicing reads cleanly and never raises on out-of-range.",
      explanation:
        "Strings (and lists, tuples, bytes) all share the same slice grammar.\n\n- `s[i]` — character at index i\n- `s[-1]` — last character\n- `s[a:b]` — substring from a (inclusive) to b (exclusive)\n- `s[::2]` — every other character\n- `s[::-1]` — reversed\n\nSlicing never raises an `IndexError` for out-of-range bounds — it just returns whatever is in range.",
      syntax: "s[i]\ns[start:stop]\ns[start:stop:step]",
      example:
        's = "interview"\nprint(s[0])         # i\nprint(s[-1])        # w\nprint(s[0:3])       # int\nprint(s[3:])        # rview\nprint(s[:3])        # int\nprint(s[::-1])      # weivretni  (reverse trick)\nprint(s[::2])       # itrve\nprint(s[100:200])   # \'\' — no error',
      commonMistakes: [
        "Forgetting that the stop index is exclusive.",
        "Using a negative step with confused start/stop bounds.",
        "Trying `s[2:5] = 'XX'` — strings are immutable.",
      ],
      interviewQuestions: [
        "Reverse a string without using `reversed()`.",
        "What does `s[1:-1]` return?",
        "What's the difference between `s[i]` and `s[i:i+1]`?",
      ],
      revisionNotes: [
        "Slicing returns a new object; it never raises for out-of-range bounds.",
        "Negative indices count from the end (-1 is last).",
        "`s[::-1]` is the standard reverse idiom.",
      ],
      exercise: {
        prompt: "Reverse a string using slicing.",
        starter: 's = "hello"\n# produce "olleh"',
        solution: 's = "hello"\nprint(s[::-1])',
        expectedOutput: "olleh",
      },
      docsUrl: "https://docs.python.org/3/library/stdtypes.html#common-sequence-operations",
    },
    {
      slug: "string-methods",
      title: "Essential string methods",
      difficulty: "must-know",
      summary:
        "split, join, strip, replace, find, startswith, endswith, lower/upper. Know these cold.",
      explanation:
        "These are the methods you'll reach for daily and that interviewers love.\n\n- `split(sep)` — break string into list. With no arg, splits on any whitespace and drops empties.\n- `'sep'.join(iter)` — opposite: join an iterable of strings.\n- `strip()` / `lstrip()` / `rstrip()` — remove whitespace (or specific chars) from ends.\n- `replace(old, new)` — return new string with substitutions.\n- `find(sub)` — return index or -1; `index()` raises if missing.\n- `startswith()` / `endswith()` accept tuples for multiple options.",
      syntax:
        's.split()\ns.split(",")\n",".join(parts)\ns.strip()\ns.replace("a", "b")\ns.find("x")\ns.startswith(("http://", "https://"))',
      example:
        "line = '  hello, world!  '\nprint(line.strip())                 # 'hello, world!'\nprint(line.strip().split(','))      # ['hello', ' world!']\nprint('-'.join(['a', 'b', 'c']))    # 'a-b-c'\n\nemail = 'me@example.com'\nprint(email.endswith(('.com', '.org')))   # True\nprint(email.replace('@', ' AT '))         # 'me AT example.com'\n\nprint('Hello'.lower())              # 'hello'\nprint('hello'.title())              # 'Hello'\nprint('  '.isspace())               # True",
      commonMistakes: [
        "Calling `s.strip('abc')` and expecting it to remove the substring 'abc' — it strips any of those chars from both ends.",
        "Using `s.replace(...)` and forgetting it returns a new string.",
        "Using `find()` when you actually want a `ValueError` on miss — use `index()`.",
      ],
      interviewQuestions: [
        "Difference between `split()` and `split(' ')`?",
        "How would you check if a string is a palindrome?",
        "Difference between `find()` and `index()`?",
      ],
      revisionNotes: [
        "`split()` with no args is whitespace-aware and skips empties; `split(' ')` is literal.",
        "`startswith` and `endswith` accept tuples.",
        "`maxsplit` arg limits split count: `'a,b,c'.split(',', 1)` -> `['a', 'b,c']`.",
      ],
      exercise: {
        prompt:
          "Check if a string is a palindrome (ignore case and non-letters).",
        starter:
          's = "A man, a plan, a canal: Panama"\n# produce True',
        solution:
          's = "A man, a plan, a canal: Panama"\ncleaned = "".join(c.lower() for c in s if c.isalnum())\nprint(cleaned == cleaned[::-1])',
        expectedOutput: "True",
      },
      docsUrl: "https://docs.python.org/3/library/stdtypes.html#string-methods",
    },
  ],
  quiz: [
    {
      question: "What does `'  hi '.strip()` return?",
      options: ["'hi '", "' hi'", "'hi'", "'  hi '"],
      answerIndex: 2,
      explanation: "`strip()` removes leading and trailing whitespace.",
    },
    {
      question: "Which is the most efficient way to build a string from a list?",
      options: [
        "Looping with `+=`",
        "Using `f'{x}{y}{z}'`",
        "`''.join(parts)`",
        "List comprehension `[x for x in parts]`",
      ],
      answerIndex: 2,
      explanation:
        "`join` allocates the result string once instead of allocating a new string each iteration.",
    },
    {
      question: "What's the result of `'hello'[::-1]`?",
      options: ["'hello'", "'olleh'", "'h'", "TypeError"],
      answerIndex: 1,
      explanation: "Negative-step slicing reverses the sequence.",
    },
    {
      question: "Which f-string format gives you 2 decimal places?",
      options: ["f'{x:2}'", "f'{x:.2f}'", "f'{x:,}'", "f'{x!r}'"],
      answerIndex: 1,
      explanation: "`.2f` is fixed-point with 2 decimals.",
    },
    {
      question: "What does `'a,b,,c'.split(',')` return?",
      options: [
        "['a', 'b', 'c']",
        "['a', 'b', '', 'c']",
        "['a,b,,c']",
        "TypeError",
      ],
      answerIndex: 1,
      explanation: "`split(',')` is literal — empty fields are preserved.",
    },
  ],
};
