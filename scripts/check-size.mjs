// Fails when any source file exceeds the line limit (.claude/rules/code-structure.md §1, ADR-007).
import { readdirSync, readFileSync, statSync } from "node:fs";
import { extname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

export const MAX_LINES = 465;
const ROOTS = ["src", "tests", "scripts"];
const EXTENSIONS = new Set([".ts", ".tsx", ".js", ".mjs", ".cjs", ".css", ".json"]);
const SKIP_DIRS = new Set(["node_modules", ".next", "drizzle", "fixtures"]);
const GENERATED = [/tokens\.css$/];

export function countLines(text) {
  if (text.length === 0) return 0;
  const lines = text.split(/\r?\n/);
  return lines.at(-1) === "" ? lines.length - 1 : lines.length;
}

export function findOversized(root, files = walk(root)) {
  return files
    .filter((file) => !GENERATED.some((pattern) => pattern.test(file)))
    .map((file) => ({ file: relative(root, file), lines: countLines(readFileSync(file, "utf8")) }))
    .filter(({ lines }) => lines > MAX_LINES);
}

function walk(root) {
  const out = [];
  const visit = (dir) => {
    for (const entry of readdirSync(dir)) {
      const path = join(dir, entry);
      if (statSync(path).isDirectory()) {
        if (!SKIP_DIRS.has(entry)) visit(path);
      } else if (EXTENSIONS.has(extname(entry))) {
        out.push(path);
      }
    }
  };
  for (const name of ROOTS) {
    try {
      visit(join(root, name));
    } catch {
      // root folder absent — nothing to check
    }
  }
  return out;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const root = fileURLToPath(new URL("../", import.meta.url));
  const oversized = findOversized(root);
  if (oversized.length > 0) {
    console.error(`These files are over ${MAX_LINES} lines. Split them by responsibility:`);
    for (const { file, lines } of oversized) console.error(`  ${file}: ${lines} lines`);
    process.exit(1);
  }
  console.log(`All source files are within ${MAX_LINES} lines.`);
}
