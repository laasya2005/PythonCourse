// Tiny, dependency-free Python syntax highlighter.
// Returns HTML-safe spans with token classes that match globals.css.

const KEYWORDS = new Set([
  "False", "None", "True", "and", "as", "assert", "async", "await",
  "break", "class", "continue", "def", "del", "elif", "else", "except",
  "finally", "for", "from", "global", "if", "import", "in", "is",
  "lambda", "nonlocal", "not", "or", "pass", "raise", "return", "try",
  "while", "with", "yield", "match", "case",
]);

const BUILTINS = new Set([
  "print", "len", "range", "type", "isinstance", "issubclass", "input",
  "int", "str", "float", "bool", "list", "tuple", "dict", "set", "frozenset",
  "bytes", "bytearray", "open", "enumerate", "zip", "map", "filter", "reduce",
  "sorted", "reversed", "sum", "min", "max", "abs", "round", "any", "all",
  "next", "iter", "format", "repr", "object", "hash", "id", "callable",
  "getattr", "setattr", "hasattr", "delattr", "super", "self", "cls",
  "Exception", "ValueError", "TypeError", "KeyError", "IndexError",
  "StopIteration", "FileNotFoundError",
]);

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

export function highlightPython(src: string): string {
  let out = "";
  let i = 0;
  const n = src.length;

  while (i < n) {
    const ch = src[i];

    // Comments
    if (ch === "#") {
      let j = i;
      while (j < n && src[j] !== "\n") j++;
      out += `<span class="tok-com">${escapeHtml(src.slice(i, j))}</span>`;
      i = j;
      continue;
    }

    // Triple-quoted strings
    if (
      (src.startsWith('"""', i) || src.startsWith("'''", i))
    ) {
      const quote = src.substr(i, 3);
      let j = i + 3;
      while (j < n && !src.startsWith(quote, j)) j++;
      j = Math.min(n, j + 3);
      out += `<span class="tok-str">${escapeHtml(src.slice(i, j))}</span>`;
      i = j;
      continue;
    }

    // Single/double quoted strings (with optional f/r/b prefix)
    const prefixMatch = /^([fFrRbB]{0,2})(["'])/.exec(src.slice(i));
    if (prefixMatch && (prefixMatch[1] !== "" ? true : ch === '"' || ch === "'")) {
      const prefix = prefixMatch[1];
      const q = prefixMatch[2];
      let j = i + prefix.length + 1;
      while (j < n && src[j] !== q) {
        if (src[j] === "\\" && j + 1 < n) j += 2;
        else if (src[j] === "\n") break;
        else j++;
      }
      if (j < n) j++; // include closing quote
      out += `<span class="tok-str">${escapeHtml(src.slice(i, j))}</span>`;
      i = j;
      continue;
    }

    // Numbers
    if (/[0-9]/.test(ch)) {
      let j = i;
      while (j < n && /[0-9_.xXoObBeE+-]/.test(src[j])) {
        // be slightly conservative: only allow + or - after e/E
        if ((src[j] === "+" || src[j] === "-") && !/[eE]/.test(src[j - 1] ?? "")) break;
        j++;
      }
      out += `<span class="tok-num">${escapeHtml(src.slice(i, j))}</span>`;
      i = j;
      continue;
    }

    // Identifiers / keywords / builtins
    if (/[A-Za-z_]/.test(ch)) {
      let j = i;
      while (j < n && /[A-Za-z0-9_]/.test(src[j])) j++;
      const word = src.slice(i, j);
      let cls = "";
      if (KEYWORDS.has(word)) cls = "tok-kw";
      else if (BUILTINS.has(word)) cls = "tok-bi";
      else if (src[j] === "(") cls = "tok-fn";
      out += cls
        ? `<span class="${cls}">${escapeHtml(word)}</span>`
        : escapeHtml(word);
      i = j;
      continue;
    }

    out += escapeHtml(ch);
    i++;
  }

  return out;
}
