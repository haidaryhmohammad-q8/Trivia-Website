/**
 * Parses JSON written by a language model, repairing common formatting slips:
 * Markdown code fences, text before or after the JSON, curly quotes used as
 * JSON quotes, comments and trailing commas. Returns undefined when the text
 * still isn't valid JSON after every repair.
 */
export function parseLooseJson(text: string): unknown {
  const attempts: ((s: string) => string)[] = [
    (s) => s,
    stripFences,
    extractOuterJson,
    (s) => removeTrailingCommas(removeComments(normalizeQuotes(extractOuterJson(s)))),
  ];
  let current = text.trim();
  for (const repair of attempts) {
    current = repair(current);
    try {
      return JSON.parse(current);
    } catch {
      // Try the next, more aggressive repair.
    }
  }
  return undefined;
}

/** Removes ```json … ``` fences around the payload. */
function stripFences(s: string) {
  const fenced = s.match(/```(?:json|JSON)?\s*([\s\S]*?)```/);
  return fenced ? fenced[1].trim() : s;
}

/** Keeps only the text from the first { or [ to its last matching } or ]. */
function extractOuterJson(s: string) {
  const start = s.search(/[{[]/);
  if (start === -1) return s;
  const close = s[start] === "{" ? "}" : "]";
  const end = s.lastIndexOf(close);
  return end > start ? s.slice(start, end + 1) : s.slice(start);
}

/** Curly double quotes used as JSON delimiters become straight quotes. */
function normalizeQuotes(s: string) {
  return s.replace(/[“”]/g, '"');
}

/** Drops // line comments and block comments that sit outside strings. */
function removeComments(s: string) {
  let out = "";
  let inString = false;
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (inString) {
      out += c;
      if (c === "\\") out += s[++i] ?? "";
      else if (c === '"') inString = false;
    } else if (c === '"') {
      inString = true;
      out += c;
    } else if (c === "/" && s[i + 1] === "/") {
      while (i < s.length && s[i] !== "\n") i++;
    } else if (c === "/" && s[i + 1] === "*") {
      i = s.indexOf("*/", i + 2);
      if (i === -1) break;
      i++;
    } else {
      out += c;
    }
  }
  return out;
}

/** Removes commas that directly precede a closing } or ]. */
function removeTrailingCommas(s: string) {
  return s.replace(/,\s*([}\]])/g, "$1");
}
