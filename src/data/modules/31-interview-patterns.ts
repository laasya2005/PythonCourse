import type { Module } from "@/types/course";

export const interviewPatternsModule: Module = {
  slug: "interview-patterns",
  number: 31,
  title: "Python coding interview patterns",
  tagline:
    "Two pointers, sliding window, hash map, stack, BFS/DFS — the patterns to recognize.",
  difficulty: "advanced",
  estMinutes: 25,
  docsUrl: "https://docs.python.org/3/library/index.html",
  topics: [
    {
      slug: "two-pointers-sliding-window",
      title: "Two pointers and sliding window",
      difficulty: "must-know",
      summary:
        "Two simple tricks that turn many O(n²) array problems into O(n) solutions.",
      analogy:
        "Two pointers is like two friends meeting in a hallway from opposite ends. Sliding window is like looking through a magnifying glass that grows or shrinks as you slide it along a sentence.",
      complexity: [
        { operation: "Two pointers (sorted input)", bigO: "O(n)", note: "vs O(n²) brute force" },
        { operation: "Sliding window", bigO: "O(n)", note: "each item visited at most twice" },
        { operation: "Brute force nested loop", bigO: "O(n²)", note: "the version to avoid" },
      ],
      explanation:
        "**Two pointers**: when a sorted array suggests a quadratic search, use two indices moving toward each other to get O(n).\n\n**Sliding window**: maintain a window `[l..r]` and shrink/grow as you check a constraint.",
      example:
        "# Two-sum on a sorted array\ndef two_sum_sorted(nums, target):\n    l, r = 0, len(nums) - 1\n    while l < r:\n        s = nums[l] + nums[r]\n        if s == target:\n            return (l, r)\n        if s < target:\n            l += 1\n        else:\n            r -= 1\n    return None\n\n# Longest substring of unique chars (sliding window)\ndef longest_unique(s):\n    seen = {}\n    l = best = 0\n    for r, ch in enumerate(s):\n        if ch in seen and seen[ch] >= l:\n            l = seen[ch] + 1\n        seen[ch] = r\n        best = max(best, r - l + 1)\n    return best\n\nprint(longest_unique('abcabcbb'))   # 3",
      commonMistakes: [
        "Forgetting that two pointers requires sorted input.",
        "Window not shrinking — O(n^2) by accident.",
      ],
      interviewQuestions: [
        "Find the longest substring without repeating characters.",
        "Given a sorted array, find a pair that sums to k.",
      ],
      revisionNotes: [
        "Most array/string interview problems are one of: two pointers, sliding window, hash map, sort, or DP.",
      ],
      docsUrl: "https://docs.python.org/3/tutorial/datastructures.html",
    },
    {
      slug: "hash-map-counting",
      title: "Hash maps for counting and grouping",
      difficulty: "must-know",
      summary:
        "Counter for frequencies, defaultdict(list) for grouping, dict for lookups. Most counting problems are 1–2 lines.",
      complexity: [
        { operation: "Counter(items).most_common(k)", bigO: "O(n log k)", note: "uses a heap" },
        { operation: "Counter(items)", bigO: "O(n)" },
        { operation: "defaultdict insert/lookup", bigO: "O(1)", note: "average" },
      ],
      explanation:
        "Most 'find duplicate', 'group by', 'first occurrence' problems are 1–2 lines with a Counter or defaultdict.",
      example:
        "from collections import Counter, defaultdict\n\n# Anagrams group\nwords = ['eat', 'tea', 'tan', 'ate', 'nat', 'bat']\ngroups = defaultdict(list)\nfor w in words:\n    key = ''.join(sorted(w))\n    groups[key].append(w)\nprint(list(groups.values()))\n\n# Top k frequent\ncounts = Counter('aaabbc')\nprint(counts.most_common(2))    # [('a', 3), ('b', 2)]",
      commonMistakes: [
        "Reaching for a list when a dict gives O(1) lookup.",
        "Forgetting `Counter.most_common(k)`.",
      ],
      interviewQuestions: [
        "Find first non-repeating character.",
        "Group anagrams.",
        "Top-k frequent elements.",
      ],
      revisionNotes: [
        "When the question says 'frequency', think Counter.",
        "When the question says 'group', think defaultdict(list).",
      ],
      docsUrl: "https://docs.python.org/3/library/collections.html",
    },
    {
      slug: "stack-queue-bfs-dfs",
      title: "Stack, queue, BFS, DFS",
      difficulty: "advanced",
      summary:
        "Stack for parsing and back-tracking. Queue (deque) for BFS. Recursion or a stack for DFS.",
      analogy:
        "A stack is a pile of plates — you can only take or add the top one. A queue is a line at the bakery — first in, first served. BFS explores layer by layer, DFS dives deep along one path.",
      complexity: [
        { operation: "stack push/pop (list)", bigO: "O(1)" },
        { operation: "deque appendleft/popleft", bigO: "O(1)" },
        { operation: "BFS / DFS on n nodes, m edges", bigO: "O(n + m)" },
        { operation: "recursive DFS depth limit", bigO: "stack space O(depth)" },
      ],
      explanation:
        "Match brackets with a stack. Shortest path on an unweighted graph: BFS with `deque`. Tree traversals: DFS with recursion or an explicit stack.",
      example:
        "def valid_parens(s):\n    pairs = {')': '(', ']': '[', '}': '{'}\n    stack = []\n    for c in s:\n        if c in '([{':\n            stack.append(c)\n        elif c in pairs:\n            if not stack or stack.pop() != pairs[c]:\n                return False\n    return not stack\n\nprint(valid_parens('([]{})'))   # True\n\nfrom collections import deque\ndef bfs_distance(graph, start, target):\n    q = deque([(start, 0)])\n    seen = {start}\n    while q:\n        node, d = q.popleft()\n        if node == target:\n            return d\n        for n in graph[node]:\n            if n not in seen:\n                seen.add(n)\n                q.append((n, d + 1))\n    return -1",
      commonMistakes: [
        "Using `list` as a queue — O(n) `pop(0)`.",
        "Forgetting to mark visited nodes — infinite loops.",
      ],
      interviewQuestions: [
        "Validate bracket sequence.",
        "Shortest path in an unweighted graph.",
        "Inorder/preorder/postorder tree traversal.",
      ],
      revisionNotes: [
        "BFS = deque + visited set.",
        "DFS recursion has stack-depth limits — use an explicit stack for deep graphs.",
      ],
      docsUrl: "https://docs.python.org/3/library/collections.html#deque-objects",
    },
  ],
  quiz: [
    {
      question:
        "Best data structure for an unweighted shortest-path BFS?",
      options: ["list", "set", "deque", "heapq"],
      answerIndex: 2,
    },
    {
      question:
        "Most idiomatic way to count word frequency?",
      options: [
        "Manual dict + get",
        "collections.Counter",
        "list.count() per word",
        "sorted + groupby",
      ],
      answerIndex: 1,
    },
    {
      question: "What does the two-pointers technique require?",
      options: [
        "Hash map",
        "Sorted input usually",
        "Deque",
        "Recursion",
      ],
      answerIndex: 1,
    },
  ],
};
