import { existsSync } from "node:fs";
import { join } from "node:path";
import { Language, Parser, Query } from "web-tree-sitter";
import { findClosingBacktick } from "./jte";

export const skipQuotedText = (text: string, start: number): number => {
  if (text.startsWith('"""', start)) {
    for (let i = start + 3; i < text.length; i++) {
      if (text.startsWith('"""', i) && !isEscaped(text, i)) {
        return i + 2;
      }
    }
    return text.length;
  }

  const quote = text[start];
  for (let i = start + 1; i < text.length; i++) {
    if (text[i] === "\\") {
      i++;
    } else if (text[i] === quote) {
      return i;
    }
  }

  return text.length;
};

export const isEscaped = (text: string, index: number): boolean => {
  let backslashes = 0;
  for (let i = index - 1; i >= 0 && text[i] === "\\"; i--) {
    backslashes++;
  }
  return backslashes % 2 === 1;
};

// Prettier awaits the parser before calling the synchronous printers. Share
// initialization across files, including concurrent format() calls.
let initialization: Promise<void> | undefined;
let parser: Parser;
let operators: Query;

export const initializeJava = () => (initialization ??= loadJava());

const loadJava = async () => {
  await Parser.init();
  const file = "tree-sitter-java_orchard.wasm";
  const bundled = join(__dirname, file);
  const language = await Language.load(
    existsSync(bundled)
      ? bundled
      : require.resolve(`tree-sitter-java-orchard/${file}`),
  );
  parser = new Parser().setLanguage(language);
  operators = new Query(
    language,
    `
    (binary_expression operator: _ @op)
    (assignment_expression operator: _ @op)
    (variable_declarator "=" @op)
    (resource "=" @op)
    (element_value_pair "=" @op)
    (ternary_expression ["?" ":"] @op)
    (enhanced_for_statement ":" @op)
    (assert_statement ":" @op)
    (catch_type "|" @op)
    (cast_expression "&" @op)
    (type_bound "&" @op)
    ["instanceof" "->"] @op
  `,
  );
};

// Keep offsets in the original UTF-16 string. Code blocks and template
// arguments already have placeholders, other fragments can contain raw JTE.
const maskContent = (text: string): string => {
  const masked = text.replace(/~#(\d+)#~/g, "__$1__");
  if (!masked.includes("@`")) return masked;

  const parts: string[] = [];
  let start = 0;
  for (let i = 0; i < masked.length; i++) {
    if (masked.startsWith("//", i)) {
      const end = masked.indexOf("\n", i + 2);
      if (end === -1) break;
      i = end;
    } else if (masked.startsWith("/*", i)) {
      const end = masked.indexOf("*/", i + 2);
      if (end === -1) break;
      i = end + 1;
    } else if (masked[i] === '"' || masked[i] === "'") {
      i = skipQuotedText(masked, i);
    } else if (masked.startsWith("@`", i)) {
      const end = findClosingBacktick(masked, i + 2);
      if (end === null) return masked;
      parts.push(masked.slice(start, i), "_".repeat(end + 1 - i));
      start = end + 1;
      i = end;
    }
  }
  return parts.join("") + masked.slice(start);
};

const wrappers = {
  expression: ["return ", "\n;"],
  code: ["", ""],
  param: ["", "\n;"],
  if: ["if (", "\n) {}"],
  elseif: ["if (", "\n) {}"],
  for: ["for (", "\n) {}"],
  template: ["call(", "\n);"],
} as const;

export const normalizeJavaOperators = (
  text: string,
  kind: keyof typeof wrappers,
): string => {
  // Java translates Unicode escapes before recognizing literals and comments.
  const masked = maskContent(text);
  if (/\\u+[0-9a-f]{4}/iu.test(masked)) return text;

  // JTE permits a trailing comma in template calls. Hide it from the Java
  // parser while keeping source offsets and the printer's comma policy intact.
  const java = kind === "template" ? masked.replace(/,(?=\s*$)/u, " ") : masked;
  const [prefix, suffix] = wrappers[kind];
  const tree = parser.parse(prefix + java + suffix);
  if (!tree) return text;

  try {
    const root = tree.rootNode;
    if (root.hasError) return text;
    const parts: string[] = [];
    let cursor = 0;
    for (const { node } of operators.captures(root)) {
      const start = node.startIndex - prefix.length;
      const end = node.endIndex - prefix.length;
      let left = start;
      let right = end;
      while (left > cursor && /[ \t]/.test(text[left - 1])) left--;
      while (right < text.length && /[ \t]/.test(text[right])) right++;
      parts.push(text.slice(cursor, left));
      if (left > 0 && text[left - 1] !== "\n") parts.push(" ");
      else parts.push(text.slice(left, start));
      parts.push(text.slice(start, end));
      if (right < text.length && text[right] !== "\n") parts.push(" ");
      cursor = right;
    }
    return parts.join("") + text.slice(cursor);
  } finally {
    tree.delete();
  }
};
