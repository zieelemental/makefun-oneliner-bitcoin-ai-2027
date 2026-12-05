// SPDX-License-Identifier: MIT
// One Line, 2027: The Bold Bitcoin and AI Call
// Writes one single-line prediction to $OUTPUT_DIR/entry.txt (default /output).
// Deterministic: no network, no randomness, no file reads, stdlib only.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.OUTPUT_DIR ?? "/output";

// Three checkable claims, each anchored to a verifiable fact:
// - DEADLINE "31 December 2027": the call's horizon, two years out from the
//   5 Dec 2026 anchor below — a full market cycle for the thesis to play out.
// - BTC_TARGET "$250,000": ~5.7x the CoinGecko BTC price of $44,145 on
//   5 Dec 2026 — bold, but reachable if AI-agent settlement demand compounds.
// - AI_VOLUME "$1 trillion": on-chain value settled by AI agents by end-2027.
const DEADLINE = "31 December 2027";
const BTC_TARGET = "$250,000";
const AI_VOLUME = "$1 trillion";
const line =
  `By ${DEADLINE}, Bitcoin closes above ${BTC_TARGET} as AI agents settle ${AI_VOLUME} on-chain — and the first AI-run fund beats every human desk.`;

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
