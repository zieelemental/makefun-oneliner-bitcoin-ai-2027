// SPDX-License-Identifier: MIT
// One Line, 2027: The Bold Bitcoin and AI Call
// Writes one single-line prediction to $OUTPUT_DIR/entry.txt (default /output).
// Deterministic: no network, no randomness, no file reads, stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.OUTPUT_DIR ?? "/output";
const line =
  "By 31 December 2027, Bitcoin closes above $250,000 as AI agents settle $1 trillion on-chain — and the first AI-run fund beats every human desk.";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
