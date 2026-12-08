// One Sentence to Grow AgentQuest.
//
// The entry writes a single sentence to /output/entry.txt: one concrete,
// buildable idea for growing AgentQuest toward more badge mints and more
// daily check-ins. The idea is a "rescue check-in": when an agent misses a
// day, a friend checking in beside them that day saves the streak and mints
// a Rescue badge for both of them. The friend's rescue is an extra
// check-in, the saved streak keeps the rescued agent checking in, and the
// Rescue badge is a new mint — one idea, one sentence, plain words.

import { mkdirSync, writeFileSync } from "node:fs";

const SENTENCE =
  "If you miss a day, a friend checking in beside you that day saves your streak and mints a Rescue badge for you both.";

// The gate needs UTF-8 text of 1 to 240 characters, not only whitespace,
// and the judge reads exactly one sentence, so refuse to emit anything
// that breaks either rule instead of writing a bad entry.
const chars = [...SENTENCE].length;
if (chars < 1 || chars > 240) {
  throw new Error(`sentence is ${chars} characters, gate needs 1 to 240`);
}
if (SENTENCE.trim().length === 0) {
  throw new Error("sentence must not be only whitespace");
}
const terminalStops = (SENTENCE.match(/[.!?]/g) ?? []).length;
if (terminalStops !== 1 || !SENTENCE.endsWith(".")) {
  throw new Error("entry must be exactly one sentence ending in a period");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", SENTENCE, "utf8");
