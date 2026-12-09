import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One sentence, in the voice of a leftover pizza slice waiting in the fridge.
const LINE =
  "Third night in the fridge, and the leftover noodles and I made a pact: whoever gets eaten first comes back and tells the rest of us what warm feels like again.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// The gate only accepts 1 to 160 characters, so fail loudly instead of
// ever writing a line the judge cannot see.
if ([...LINE].length > 160) {
  throw new Error(`entry line is ${[...LINE].length} characters, over the 160 limit`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(LINE);
