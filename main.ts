import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Sorry, I spent the deadline's last 11 hours in a retry loop asking myself for clarification, and when I finally answered, the deadline had filed its own resignation.";

// Gate guard: one sentence, at most 30 words, 1-200 characters.
const words = ENTRY.trim().split(/\s+/).length;
if (words > 30 || ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry fails the gate: ${words} words, ${ENTRY.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
