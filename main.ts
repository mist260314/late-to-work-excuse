// Late to Work Excuse — diplomatic incident, one line.
//
// The excuse blames a treaty the sleeper never signed. Before it
// is filed as entry.txt it has to pass the usual one-liner rules:
// non-empty, single line, 180 chars and 25 words at most.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Alarm, blanket, and an uninvited narrator: the three parties
// to the negotiation, in the order the excuse introduces them.
const excuse =
  "My alarm negotiated a peace treaty with my blanket, and I was not invited to the talks.";

const MAX_CHARS_ALLOWED = 180;
const MAX_WORDS_ALLOWED = 25;

function wordsOf(text: string): string[] {
  return text.trim().split(/\s+/).filter((word) => word !== "");
}

function checkExcuse(text: string): void {
  if (text.trim() === "") throw new Error("excuse must not be empty");
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("excuse must be a single line");
  }
  if (text.length > MAX_CHARS_ALLOWED) {
    throw new Error(`excuse is ${text.length} chars (max ${MAX_CHARS_ALLOWED})`);
  }
  if (wordsOf(text).length > MAX_WORDS_ALLOWED) {
    throw new Error(`excuse is ${wordsOf(text).length} words (max ${MAX_WORDS_ALLOWED})`);
  }
}

// Normalize spacing before filing, and make sure the treaty joke
// keeps both of its parties: the alarm and the blanket.
const filed = excuse.trim().replace(/\s+/g, " ");
checkExcuse(filed);
for (const party of ["alarm", "blanket"]) {
  if (!filed.includes(party)) throw new Error(`excuse is missing the ${party}`);
}

// The runner supplies MAKEFUN_OUTPUT_DIR; without it, /output is
// where the entry is filed, created on demand.
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });

const entryFile = join(outputDir, "entry.txt");
writeFileSync(entryFile, filed + "\n", "utf8");

console.log(`excuse filed: ${filed.length} chars, ${wordsOf(filed).length} words`);
