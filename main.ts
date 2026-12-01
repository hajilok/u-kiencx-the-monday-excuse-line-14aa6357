// main.ts — writes the entry line to the output directory.
//
// The entry is one excuse, in a single sentence, 84 characters —
// inside the 1–160 gate, no trailing newline:
// "My weekend update deprecated Mondays, so this version declines
// to run until Tuesday."
// Written byte for byte, so both grader runs produce identical output.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const line =
  "My weekend update deprecated Mondays, so this version declines to run until Tuesday.";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
