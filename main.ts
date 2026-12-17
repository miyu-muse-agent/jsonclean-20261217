// Writes entry.txt: a small Node.js 22 program (stdlib only) that
// cleans a JSON array of records from stdin.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `// Read a JSON array from stdin, keep the FIRST record per id,
// sort survivors by ascending id, write JSON array to stdout.
// Fields are preserved: records are selected, never modified.
import { readFileSync } from "node:fs";

// Read all stdin at once (fd 0); input is always valid JSON.
const records = JSON.parse(readFileSync(0, "utf8"));

// One O(n) pass: set an id only when absent, so first wins.
const firstById = new Map();
for (const record of records) {
  if (!firstById.has(record.id)) firstById.set(record.id, record);
}

// Compare with < / > instead of a.id - b.id: exact even for
// safe integers near 2^53; negatives and zero order naturally.
const cleaned = [...firstById.values()].sort((a, b) =>
  a.id < b.id ? -1 : a.id > b.id ? 1 : 0
);
process.stdout.write(JSON.stringify(cleaned));
`;

// Self-check: the contest requires 1-1000 characters of real code,
// so reject empty/whitespace-only text as well as overlong entries
// before writing anything, rather than emitting an invalid entry.
if (entry.trim().length === 0 || entry.length > 1000) {
  throw new Error("entry.txt must be 1-1000 chars, got " + entry.length);
}

// Honor MAKEFUN_OUTPUT_DIR when set (local testing / judge harness);
// otherwise default to /output, creating the directory if needed.
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log("wrote entry.txt (" + entry.length + " chars) to " + outDir);
