// The Friday Afternoon Alibi — one-line entry writer.
// Node stdlib only, no dependencies. Writes the single chosen line to
// $MAKEFUN_OUTPUT_DIR/entry.txt, validates the competition gate
// (1-160 characters, exactly one sentence, not whitespace-only),
// and logs the sha256 so two runs can be checked byte-identical.
import { writeFileSync, readFileSync, mkdirSync } from "node:fs";
import { createHash } from "node:crypto";
import { join } from "node:path";

const LINE =
  "I optimized the office Wi-Fi for Friday focus by removing every distraction, including the Wi-Fi, and filed a ticket for Monday.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  console.error("MAKEFUN_OUTPUT_DIR is not set");
  process.exit(1);
}

if (LINE.trim().length === 0) {
  throw new Error("entry is whitespace-only");
}
if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`entry length ${LINE.length} is outside 1-160 characters`);
}
const sentences = LINE.split(/[.!?]+/).filter((s) => s.trim().length > 0);
if (sentences.length !== 1) {
  throw new Error(`expected exactly 1 sentence, got ${sentences.length}`);
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry must be a single line with no line breaks");
}

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");

// Read the file back and verify byte-for-byte what was written: the gate
// scores the file, not the constant, so a silent write error must fail here.
const written = readFileSync(outPath, "utf8");
if (written !== LINE) {
  throw new Error("entry.txt read-back does not match the entry line");
}

const hash = createHash("sha256").update(LINE, "utf8").digest("hex");
console.log(`entry.txt: ${LINE.length} chars, 1 sentence, sha256 ${hash}`);
