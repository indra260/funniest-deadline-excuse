import { mkdirSync, writeFileSync } from "node:fs";

// The Funniest Deadline Excuse — make.fun
// One line, 95 characters: a real excuse a human gives for missing a deadline,
// with a concrete detail (locked door, the dog) and a twist at the end.
const EXCUSE =
  "I locked myself out, the dog locked itself in, and the deadline was the only one of us on time.";

// The gate requires 1-120 characters of non-whitespace text; fail loudly
// instead of writing an invalid entry.
if (EXCUSE.length < 1 || EXCUSE.length > 120 || EXCUSE.trim().length === 0) {
  throw new Error(`entry must be 1-120 characters, got ${EXCUSE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");
