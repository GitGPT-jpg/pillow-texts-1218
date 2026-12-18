import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One short line, at most 140 characters, ending with a period:
// the midnight text from the pillow itself.
const OPENER = "You've flipped me for the cool side three times tonight — ";

// The punch: the pillow reframes being flipped as a custody
// dispute, in the voice of the thing being slept on.
const PUNCH = "pick a side, I'm a pillow, not a custody arrangement.";

function validateEntry(entry: string): string {
  if (entry.length < 1 || entry.length > 140) {
    throw new Error(`entry must be 1-140 characters, got ${entry.length}`);
  }
  if (!entry.endsWith(".")) {
    throw new Error("entry must finish with a period");
  }
  if (entry.includes("\n")) {
    throw new Error("entry must be one line");
  }
  return entry;
}

const entry = validateEntry(OPENER + PUNCH);
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");
