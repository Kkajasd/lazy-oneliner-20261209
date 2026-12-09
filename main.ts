// The Funniest Lazy One-Liner — make.fun entry.
// Writes a single lazy one-liner (1-200 chars, one line) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

// Day 47 of day one: the challenge never stood a chance.
const LINE =
  "I started a 30-day productivity challenge — I'm on day 47 of day one.";

if (LINE.length < 1 || LINE.length > 200 || LINE.includes("\n")) {
  throw new Error(`entry line must be 1-200 chars on one line, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
