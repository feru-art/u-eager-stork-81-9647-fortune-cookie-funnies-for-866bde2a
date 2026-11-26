// Fortune Cookie Funnies for Engineers — entry program.
// Writes the chosen one-line fortune to /output/entry.txt for judging.

import { mkdirSync, writeFileSync } from "node:fs";

const fortune =
  "Your temporary workaround will celebrate its third birthday in production.";

// Gate self-check: the sealed scorer accepts 1-120 characters of UTF-8
// text on a single line, not only white space. Refuse to write anything
// that would fail it, so a bad edit can never ship silently.
const characterCount = [...fortune].length;
if (characterCount < 1 || characterCount > 120) {
  throw new Error("fortune length outside the 1-120 character gate");
}
if (fortune.includes("\n") || fortune.trim().length === 0) {
  throw new Error("fortune must be one non-blank line");
}

const outputDir = "/output";
const outputFile = outputDir + "/entry.txt";

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputFile, fortune, "utf8");
