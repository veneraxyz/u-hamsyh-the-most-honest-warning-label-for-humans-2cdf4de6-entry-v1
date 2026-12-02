import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Most Honest Warning Label for Humans.
// One line, written to /output/entry.txt.
const LABEL =
  "WARNING: Buys the planner, the gym pass, and the language app. Uses none of them. Renews all three.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LABEL, "utf8");
