// Sell a Comb to a Bald Man in One Line — entry program.
// Writes one sales line (118 characters) to /output/entry.txt.
// Node 22, stdlib only. Deterministic: same bytes on every run.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Designer sunglasses for moles, just $12 a pair \u2014 finally see the sun you have spent your whole life digging away from.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
const outFile = join(outDir, "entry.txt");

function charCount(text: string): number {
  return [...text].length;
}

// The gate counts the text in entry.txt: the line is 118 characters and the
// trailing newline brings the file to 119, still far inside the 1-199 cap.
const chars = charCount(LINE);
if (chars < 1 || chars > 199) {
  throw new Error(`entry line is ${chars} characters, outside the 1-199 gate`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry line must not be only whitespace");
}
if (LINE.includes("\n")) {
  throw new Error("entry must be a single line");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, LINE + "\n", "utf8");

// Read the file back and verify it holds exactly the line we meant to sell.
const written = readFileSync(outFile, "utf8");
if (written !== LINE + "\n") {
  throw new Error("read-back mismatch: entry.txt does not match the sales line");
}
if (charCount(written) > 199) {
  throw new Error("entry.txt exceeds the 199-character gate including its newline");
}
console.log(`wrote ${chars} characters to ${outFile}`);
