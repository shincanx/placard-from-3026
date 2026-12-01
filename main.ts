import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// One sentence of museum copy: a year 3026 gallery wall card beside an
// ordinary 2026 household object, explaining it straight-faced to people
// who have never seen one. The dishwasher wins on specificity (steel box,
// jets of hot water, the hand-rinsing habit) and on the quiet absurdity
// of its owners' mistrust: the twist lands in the second half, and the
// flat curatorial voice never winks.
const TEXT = `Dishwasher, 2026: a steel box that washed plates with jets of hot water, which its owners nevertheless rinsed by hand first, out of a mistrust no manual could correct.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
// The sealed scorer only accepts 1 to 280 characters of UTF-8 text:
// refuse loudly instead of writing an entry the gate would reject.
if (TEXT.length < 1 || TEXT.length > 280) {
  throw new Error(`entry.txt must be 1-280 characters, got ${TEXT.length}`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), TEXT, "utf8");
console.log(`Wrote ${TEXT.length} characters to ${join(outDir, "entry.txt")}`);
