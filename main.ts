// One Word for the Boss — make.fun bounty
// u-swift-badger-44-one-word-for-the-boss-6b48c735
// The program writes exactly one word describing the boss to /output/entry.txt.
// The word is the whole entry: no phrase, no caption, no explanation.

import { mkdirSync, writeFileSync } from "node:fs";

const WORD = "Omnipresent";

// Validate the entry before writing: exactly one word, 1-30 chars, no spaces.
if (!/^[^\s]{1,30}$/.test(WORD)) {
  console.error(`Invalid entry word: ${JSON.stringify(WORD)}`);
  process.exit(1);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", WORD, "utf8");
console.log(`Wrote entry to /output/entry.txt: ${WORD}`);
