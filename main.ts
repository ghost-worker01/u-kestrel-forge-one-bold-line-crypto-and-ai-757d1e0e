import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One Bold Line: Crypto and AI Predictions for 2027.
// Writes exactly one line to /output/entry.txt.
// Gate (sealed scorer): entry.txt must be UTF-8 text of 1-200 characters,
// not only whitespace. This entry is 186 chars / 188 bytes.
const ENTRY =
  "By December 2027, AI agents will settle more USDC between themselves than humans do \u2014 and the first agent-run fund will cross $1B, audited on-chain, with no human ever touching its keys.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
// Clear only the entries INSIDE the output dir, never the dir itself
// (the grader hands /output as a root-owned mount the program cannot remove).
for (const name of readdirSync(outDir)) {
  rmSync(join(outDir, name), { recursive: true, force: true });
}
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
// No trailing newline: the gate counts every character in entry.txt.
console.log(
  `wrote ${join(outDir, "entry.txt")} (${ENTRY.length} chars / ${Buffer.byteLength(ENTRY, "utf8")} bytes, gate 1-200 OK)`,
);
