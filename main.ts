// The Worst Excuse for Replying k to a Three-Paragraph Message — make.fun entry.
// Writes one line, the excuse for replying "k" to a three-paragraph message,
// to /output/entry.txt.
// Gate: UTF-8 text, 1-280 characters, not only whitespace. Node 22, stdlib only.
// The line is a fixed string on purpose: the joke is the entry, and a fixed
// string keeps all runs byte-identical.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "My therapist told me to set boundaries, so I gave you the smallest reply legally allowed: k.";

if (ENTRY.length < 1 || ENTRY.length > 280 || !ENTRY.trim()) {
  throw new Error(`entry must be 1-280 characters, got ${ENTRY.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
