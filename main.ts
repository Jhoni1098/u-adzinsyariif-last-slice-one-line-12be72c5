// Last Slice, One Line — entry program.
// Writes one line, in the voice of the last slice of pizza nobody took,
// to /output/entry.txt. The gate: UTF-8 text, 1-140 characters, one line.
//
// The line is built from two beats — the setup (the promise made about the
// slice) and the punch (what its life in the box actually became) — so the
// turn of phrase lands at the very end, where a one-liner's punch belongs.

import { mkdirSync, writeFileSync } from "node:fs";

const SETUP =
  "I've been 'tomorrow's lunch' since Tuesday. It's Friday, the box is my apartment now,";
const PUNCH = "and the fridge light is my only fan.";

const OUTPUT_PATH = "/output/entry.txt";
const MAX_CHARS = 140;

// Join the beats with exactly one space and collapse any accidental
// double spacing, so the emitted text is a single clean line.
function composeLine(setup: string, punch: string): string {
  return `${setup} ${punch}`.replace(/\s+/g, " ").trim();
}

// Enforce every gate the scorer checks before anything is written:
// 1-140 characters, not only whitespace, exactly one line, valid UTF-8.
function gate(line: string): string {
  const chars = [...line].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`entry is ${chars} characters, must be 1-${MAX_CHARS}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (/[\r\n]/.test(line)) {
    throw new Error("entry must be exactly one line");
  }
  return line;
}

function main(): void {
  const line = gate(composeLine(SETUP, PUNCH));
  mkdirSync("/output", { recursive: true });
  writeFileSync(OUTPUT_PATH, line, "utf8");
  console.log(`wrote ${[...line].length} characters to ${OUTPUT_PATH}`);
}

main();
