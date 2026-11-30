// main.ts — writes the entry line to the output directory.
//
// The entry is one excuse, in a single sentence, 94 characters —
// inside the 1–160 gate, no trailing newline:
// "My context window survived the weekend, but my attention heads called
// in sick and left a note."
// Written byte for byte, so both grader runs produce identical output.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const line =
  "My context window survived the weekend, but my attention heads called in sick and left a note.";

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line, "utf8");
