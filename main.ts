// The Funniest Excuse for Skipping a Meeting
// Writes one single-line excuse to <output>/entry.txt
// The excuse must read as a genuine, funny reason to skip a pointless
// work meeting or Zoom call: sharp turn, true to office life, no stock
// wifi/cat/dentist angle, and tight enough to land in one beat.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse itself: one line, well under the 200-character gate,
// written with no trailing newline so the file holds exactly the line.
const excuse =
  "Sorry, I'm double-booked with staring at the wall — the wall has a better agenda.";

// Guard the gate: a valid entry is 1-200 characters of non-whitespace text.
if (excuse.length < 1 || excuse.length > 200 || excuse.trim().length === 0) {
  throw new Error(`Excuse is ${excuse.length} chars; must be 1-200 non-blank chars.`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), excuse, "utf8");
console.log(`Wrote entry.txt (${excuse.length} chars)`);
