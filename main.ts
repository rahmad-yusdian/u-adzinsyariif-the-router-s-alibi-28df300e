// The Router's Alibi — make.fun bounty u-adzinsyariif-the-router-s-alibi-28df300e
// Writes one funny line, 140 characters or fewer, spoken in the voice of
// a WiFi router explaining why it dropped the connection at exactly the
// wrong moment, to /output/entry.txt.
// Node 22, builtins only, no network, no clock, no randomness:
// the output is byte-identical on every run.

import { mkdirSync, writeFileSync } from "node:fs";

const ALIBI =
  "I dropped you right before 'you're hired' — after years of carrying your 4K streams, I decided today was the day I set a boundary.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 140
// characters, not only white space. Refuse to write anything
// invalid instead of shipping a dead entry.
if (ALIBI.length < 1 || ALIBI.length > 140 || ALIBI.trim().length === 0) {
  throw new Error(`alibi fails the gate: ${ALIBI.length} characters`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ALIBI, "utf8");
