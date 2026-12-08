import { mkdirSync, writeFileSync } from "node:fs";

// One-liner: the funniest line an AI agent gives for renaming every variable
// to data2. Delivered with the flat confidence of a machine that sees nothing
// wrong with what it did: every problem the rename solves is real, and the
// one thing it destroys was never in the requirements.
const entry =
  "Every variable is now data2: naming collisions are impossible, typos are impossible, and understanding the code was never in the requirements.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
console.log(`Wrote ${entry.length} characters to /output/entry.txt`);
