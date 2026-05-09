import type { ReferenceEntry } from "@/types/course";

export const referenceEntries: ReferenceEntry[] = [
  // Built-ins
  { name: "print", category: "built-in", signature: "print(*objects, sep=' ', end='\\n', file=sys.stdout, flush=False)", description: "Print objects to a stream.", example: "print('a', 'b', sep='-')   # a-b" },
  { name: "len", category: "built-in", signature: "len(obj)", description: "Return the number of items in a container.", example: "len([1, 2, 3])   # 3" },
  { name: "range", category: "built-in", signature: "range(start, stop[, step])", description: "Lazy sequence of integers.", example: "list(range(0, 10, 2))  # [0,2,4,6,8]" },
  { name: "enumerate", category: "built-in", signature: "enumerate(iterable, start=0)", description: "Yield (index, value) pairs.", example: "for i, v in enumerate(['a','b']): ..." },
  { name: "zip", category: "built-in", signature: "zip(*iterables, strict=False)", description: "Pair items from iterables, stops at shortest.", example: "list(zip([1,2],[3,4]))   # [(1,3),(2,4)]" },
  { name: "map", category: "built-in", signature: "map(func, *iterables)", description: "Apply func to each item, returns iterator.", example: "list(map(str, [1, 2]))   # ['1','2']" },
  { name: "filter", category: "built-in", signature: "filter(func, iterable)", description: "Keep items where func(x) is truthy.", example: "list(filter(None, [0,1,2]))   # [1,2]" },
  { name: "sorted", category: "built-in", signature: "sorted(iterable, *, key=None, reverse=False)", description: "Return a new sorted list.", example: "sorted([3,1,2])   # [1,2,3]" },
  { name: "reversed", category: "built-in", signature: "reversed(seq)", description: "Iterator over the sequence in reverse.", example: "list(reversed([1,2,3]))   # [3,2,1]" },
  { name: "sum", category: "built-in", signature: "sum(iterable, /, start=0)", description: "Sum items.", example: "sum([1,2,3])   # 6" },
  { name: "min", category: "built-in", signature: "min(iterable, *, key=None, default=...)", description: "Smallest item.", example: "min([3,1,2])   # 1" },
  { name: "max", category: "built-in", signature: "max(iterable, *, key=None, default=...)", description: "Largest item.", example: "max(['ab','c'], key=len)   # 'ab'" },
  { name: "any", category: "built-in", signature: "any(iterable)", description: "True if any item is truthy.", example: "any([0, '', 1])   # True" },
  { name: "all", category: "built-in", signature: "all(iterable)", description: "True if all items are truthy.", example: "all([1, 2, 3])   # True" },
  { name: "isinstance", category: "built-in", signature: "isinstance(obj, classinfo)", description: "True if obj is an instance of class (or tuple of).", example: "isinstance(3, (int, float))   # True" },
  { name: "type", category: "built-in", signature: "type(obj)", description: "Get the type of an object.", example: "type({})   # <class 'dict'>" },
  { name: "open", category: "built-in", signature: "open(file, mode='r', encoding=None)", description: "Open a file. Use with `with`.", example: "with open('f.txt') as f: ..." },

  // String methods
  { name: "str.split", category: "str method", signature: "str.split(sep=None, maxsplit=-1)", description: "Split into list. No sep splits on whitespace.", example: "'a b c'.split()   # ['a','b','c']" },
  { name: "str.join", category: "str method", signature: "str.join(iterable)", description: "Concatenate iterable of strings using self as separator.", example: "'-'.join(['a','b'])   # 'a-b'" },
  { name: "str.strip", category: "str method", signature: "str.strip(chars=None)", description: "Strip leading and trailing whitespace (or chars).", example: "'  hi  '.strip()   # 'hi'" },
  { name: "str.replace", category: "str method", signature: "str.replace(old, new, count=-1)", description: "Return copy with substrings replaced.", example: "'aba'.replace('a','X')   # 'XbX'" },
  { name: "str.format", category: "str method", signature: "str.format(*args, **kwargs)", description: "Older formatter; prefer f-strings.", example: "'{} {}'.format('a','b')" },

  // List
  { name: "list.append", category: "list method", signature: "list.append(x)", description: "Append item to end. O(1).", example: "lst.append(4)" },
  { name: "list.extend", category: "list method", signature: "list.extend(iterable)", description: "Extend list with items.", example: "lst.extend([4,5])" },
  { name: "list.sort", category: "list method", signature: "list.sort(*, key=None, reverse=False)", description: "Sort in place; returns None.", example: "lst.sort(key=str)" },

  // Dict
  { name: "dict.get", category: "dict method", signature: "dict.get(key, default=None)", description: "Return value or default — never KeyError.", example: "d.get('k', 0)" },
  { name: "dict.setdefault", category: "dict method", signature: "dict.setdefault(key, default=None)", description: "Get or set+return default.", example: "d.setdefault('k', []).append(1)" },
  { name: "dict.update", category: "dict method", signature: "dict.update(other)", description: "Merge other into self in place.", example: "d.update({'a':1})" },
  { name: "dict.items", category: "dict method", signature: "dict.items()", description: "View of (key, value) pairs.", example: "for k,v in d.items(): ..." },

  // collections
  { name: "Counter", category: "collections", signature: "Counter([iterable])", description: "Dict subclass for counting hashables.", example: "Counter('abca').most_common(2)" },
  { name: "defaultdict", category: "collections", signature: "defaultdict(default_factory)", description: "Dict that auto-creates missing keys.", example: "defaultdict(list)['k'].append(1)" },
  { name: "deque", category: "collections", signature: "deque(iterable=(), maxlen=None)", description: "Fast O(1) appends/pops at both ends.", example: "deque([1,2]).appendleft(0)" },
  { name: "namedtuple", category: "collections", signature: "namedtuple(typename, field_names)", description: "Tuple subclass with named fields.", example: "Point = namedtuple('Point', 'x y')" },

  // itertools
  { name: "itertools.chain", category: "itertools", signature: "chain(*iterables)", description: "Iterate items from each iterable in order.", example: "list(chain([1,2],[3,4]))   # [1,2,3,4]" },
  { name: "itertools.islice", category: "itertools", signature: "islice(iterable, stop) | islice(iterable, start, stop[, step])", description: "Slice an iterator.", example: "list(islice(count(), 5))   # [0,1,2,3,4]" },
  { name: "itertools.combinations", category: "itertools", signature: "combinations(iterable, r)", description: "All unordered r-combinations.", example: "list(combinations('abc', 2))" },
  { name: "itertools.permutations", category: "itertools", signature: "permutations(iterable, r=None)", description: "All ordered r-permutations.", example: "list(permutations('abc', 2))" },
  { name: "itertools.product", category: "itertools", signature: "product(*iterables, repeat=1)", description: "Cartesian product.", example: "list(product([0,1], repeat=2))" },
  { name: "itertools.groupby", category: "itertools", signature: "groupby(iterable, key=None)", description: "Group consecutive items by key.", example: "for k, g in groupby('aaabbc'): ..." },

  // functools
  { name: "functools.lru_cache", category: "functools", signature: "@lru_cache(maxsize=128, typed=False)", description: "Memoize function results up to maxsize.", example: "@lru_cache\ndef fib(n): ..." },
  { name: "functools.cache", category: "functools", signature: "@cache", description: "Unbounded memoization (3.9+).", example: "@cache\ndef fib(n): ..." },
  { name: "functools.wraps", category: "functools", signature: "@wraps(wrapped)", description: "Preserve metadata when writing decorators.", example: "@wraps(fn)\ndef wrapper(*a, **k): ..." },
  { name: "functools.reduce", category: "functools", signature: "reduce(function, iterable[, initializer])", description: "Cumulatively apply function from left to right.", example: "reduce(lambda a,b: a+b, [1,2,3], 0)" },

  // os / pathlib
  { name: "os.environ", category: "os", signature: "os.environ", description: "Mapping of environment variables.", example: "os.environ.get('HOME')" },
  { name: "os.path.join", category: "os.path", signature: "os.path.join(*paths)", description: "Join paths with the right separator.", example: "os.path.join('a','b')" },
  { name: "Path", category: "pathlib", signature: "Path(*pathsegments)", description: "OO path object.", example: "Path('a') / 'b.txt'" },
  { name: "Path.read_text", category: "pathlib", signature: "Path.read_text(encoding=None)", description: "Read entire file as text.", example: "Path('f.txt').read_text(encoding='utf-8')" },

  // json
  { name: "json.dumps", category: "json", signature: "json.dumps(obj, indent=None, sort_keys=False, default=None)", description: "Serialize obj to a JSON string.", example: "json.dumps({'a': 1}, indent=2)" },
  { name: "json.loads", category: "json", signature: "json.loads(s)", description: "Parse JSON string.", example: "json.loads('{\"a\": 1}')" },

  // re
  { name: "re.search", category: "re", signature: "re.search(pattern, string, flags=0)", description: "Search anywhere; first match or None.", example: "re.search(r'\\d+', 'abc 12')" },
  { name: "re.findall", category: "re", signature: "re.findall(pattern, string, flags=0)", description: "All non-overlapping matches as list.", example: "re.findall(r'\\d+', 'a1 b22')" },
  { name: "re.sub", category: "re", signature: "re.sub(pattern, repl, string, count=0)", description: "Replace matches.", example: "re.sub(r'\\s+', ' ', '  a   b ')" },

  // datetime
  { name: "datetime.now", category: "datetime", signature: "datetime.now(tz=None)", description: "Current local (or tz-aware) datetime.", example: "datetime.now(timezone.utc)" },
  { name: "datetime.strptime", category: "datetime", signature: "datetime.strptime(date_string, format)", description: "Parse string to datetime.", example: "datetime.strptime('2026-05-09', '%Y-%m-%d')" },
  { name: "timedelta", category: "datetime", signature: "timedelta(days, seconds, ...)", description: "Duration between two datetimes.", example: "now + timedelta(days=7)" },

  // typing / dataclasses
  { name: "@dataclass", category: "dataclasses", signature: "@dataclass(*, init=True, repr=True, eq=True, frozen=False, slots=False)", description: "Auto-generate __init__, __repr__, __eq__.", example: "@dataclass\nclass User: name: str" },
  { name: "field", category: "dataclasses", signature: "field(*, default, default_factory, repr, ...)", description: "Customize a dataclass field.", example: "tags: list[str] = field(default_factory=list)" },
  { name: "Protocol", category: "typing", signature: "class P(Protocol): ...", description: "Structural typing — duck typing for type checkers.", example: "class HasName(Protocol):\n    name: str" },

  // asyncio
  { name: "asyncio.run", category: "asyncio", signature: "asyncio.run(coro)", description: "Run a coroutine in a fresh event loop.", example: "asyncio.run(main())" },
  { name: "asyncio.gather", category: "asyncio", signature: "asyncio.gather(*aws, return_exceptions=False)", description: "Run awaitables concurrently and return results.", example: "await asyncio.gather(a(), b())" },
  { name: "asyncio.sleep", category: "asyncio", signature: "asyncio.sleep(delay, result=None)", description: "Async sleep — does NOT block the loop.", example: "await asyncio.sleep(1)" },
];
