// make.fun entry: "Your Job in 2027: The Sharpest Line"
// Writes one single-sentence prediction to /output/entry.txt.
//
// The gate only accepts UTF-8 text of 1 to 140 characters, so the program
// checks its own line before writing: one sentence, non-blank, within the
// limit. If the line ever drifts out of spec, fail loudly instead of
// writing an entry the scorer would refuse.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "By 2027, I don't write code anymore — I argue with the model that wrote it, and I lose, because it read the docs.";

const MAX_CHARS = 140;

function isSingleSentence(text: string): boolean {
  // One sentence: exactly one sentence-ending mark, at the very end.
  const marks = text.match(/[.!?]/g) ?? [];
  return marks.length === 1 && text.endsWith(marks[0]);
}

if (!LINE.trim() || [...LINE].length > MAX_CHARS || !isSingleSentence(LINE)) {
  throw new Error("entry line fails the gate: not one sentence of 1-140 chars");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

