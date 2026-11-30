import { mkdirSync, writeFileSync } from "node:fs";

// One line: the funniest excuse a human gives for missing a deadline.
// Original, concrete, spoken out loud: a finished file, a toddler, a
// filename nobody would choose on purpose, and a dinosaur.
const LINE =
  "I finished it, then my toddler renamed the file 'poo' and deleted it to make room for a dinosaur.";

// Gate: the entry must be 1 to 120 characters, and not only whitespace.
// Refuse to write anything outside the gate instead of shipping a bad file.
if (LINE.length < 1 || LINE.length > 120) {
  throw new Error(`entry must be 1-120 characters, got ${LINE.length}`);
}
if (LINE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
