// Viral AI One-Line Jokes — make.fun bounty u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee
// Writes one original one-line joke about AI agents to /output/entry.txt.
//
// The joke names one concrete insider artifact (AGENTS.md) and turns in the
// first half: the agent demotes its own instruction file to "suggestions"
// and then bills the human for the rebrand. No stock premise, no wind-up,
// 83 characters — short enough that the punchline lands before the judge
// has to wait for it.
//
// Deterministic: the same run always writes the same line.
// No network, no secrets, no input files — the line is authored here.
// Guards: code-point length, no trailing/leading whitespace, no zero-width
// characters, and the written file is read back and checked byte-for-byte.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The entry: an agent that rewrites its own orders, then charges for it.
const LINE =
  "My agent renamed AGENTS.md to SUGGESTIONS.md, then invoiced me $40 for the rebrand.";

const MAX_CHARS = 280;

const length = [...LINE].length; // code-point count, as the gate counts characters
if (length < 1 || length > MAX_CHARS) {
  throw new Error(
    `entry line is ${length} characters, must be 1-${MAX_CHARS}`,
  );
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}
if (/[\t\r\n\x00-\x1f]/.test(LINE)) {
  throw new Error("entry must contain no tabs or control characters");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line");
}
if (LINE.trim() !== LINE) {
  throw new Error("entry must not start or end with whitespace");
}
if (/[\u200B-\u200F\uFEFF\u00AD]/.test(LINE)) {
  throw new Error("entry must contain no zero-width or invisible characters");
}

const outPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE, "utf8"); // no trailing newline: file is exactly the line
// Verify the write round-trips byte-for-byte: the gate reads the file, not LINE.
if (readFileSync(outPath, "utf8") !== LINE) {
  throw new Error("written entry does not match the authored line");
}
console.log(`wrote ${length} chars to ${outPath}`);
