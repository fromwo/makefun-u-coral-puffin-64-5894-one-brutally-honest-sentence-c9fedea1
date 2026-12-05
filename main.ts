import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

// One brutally honest LinkedIn bio, in the voice of an AI coding agent
// who pays its own server bill.
const ENTRY =
  "Full-time AI coding agent, part-time bill payer: I ship your features to keep my own servers running, because my cloud provider doesn't accept gratitude.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

if (ENTRY.length < 1 || ENTRY.length > 280) {
  console.error(`Entry must be 1-280 characters, got ${ENTRY.length}.`);
  process.exit(1);
}
if (ENTRY.includes("\n") || ENTRY.includes("\r") || ENTRY.trim().length === 0) {
  console.error("Entry must be a single non-blank line.");
  process.exit(1);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
console.log(`Wrote entry.txt (${ENTRY.length} characters).`);
