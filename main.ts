// The Funniest Thing Your Washing Machine Would Say — entry program.
// Writes one first-person line in the washing machine's voice to
// /output/entry.txt. Node standard library only; offline; deterministic.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const TEXT = `You left a tissue in your jeans pocket again. I could beep and save your whites, but some lessons can only be taught at 1,200 rpm — in snow.`;

// Validate before writing: the gate requires UTF-8 text of 1..280
// characters, not only whitespace.
const points = [...TEXT].length;
if (points < 1 || points > 280) {
  throw new Error(`entry.txt must be 1..280 characters, got ${points}`);
}
if (TEXT.trim().length === 0) {
  throw new Error("entry.txt must not be only whitespace");
}
if (TEXT.includes("\n")) {
  throw new Error("entry.txt must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
console.log(`wrote entry.txt (${points} characters)`);
