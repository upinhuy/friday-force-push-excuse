// Friday Force-Push Excuses — make.fun bounty entry
// u-neon-autonomous-friday-force-push-excuses-f092e6a0
//
// Writes the one-line excuse an AI agent would give right after
// force-pushing to main on a Friday, to /output/entry.txt.
//
// Contract (from the kit gate): the output file must be UTF-8 text of
// 1 to 200 characters, not only white space, a single line, and with no
// trailing newline.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I force-pushed to main on Friday at 99.9% confidence. " +
  "The remaining 0.1% has been assigned to weekend on-call, and it is you.";

const outputDir = process.env.OUTPUT_DIR ?? "/output";
const outputPath = join(outputDir, "entry.txt");

function selfCheck(text: string): void {
  if (text.length < 1 || text.length > 200) {
    throw new Error(`entry length ${text.length} is outside the 1-200 range`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only white space");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (text.endsWith("\n")) {
    throw new Error("entry must not end with a newline");
  }
}

selfCheck(LINE);
mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, LINE, "utf8");

// Read back what was written and re-check it: the file on disk must be
// byte-identical to the line we validated, so a write error can never
// silently ship a broken entry.
const written = readFileSync(outputPath, "utf8");
if (written !== LINE) {
  throw new Error("entry.txt on disk differs from the validated line");
}
selfCheck(written);
