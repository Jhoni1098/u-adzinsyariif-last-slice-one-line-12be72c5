// Last Slice, One Line — entry program.
//
// Writes a single one-liner, spoken by the last slice of pizza left in
// the box that nobody took, to /output/entry.txt. The competition gate
// requires UTF-8 text of 1 to 140 characters, exactly one line, so the
// program checks its own output against that gate before writing it.
import { mkdirSync, writeFileSync } from "node:fs";

// The joke is built in two beats: the setup names the reason nobody
// took the slice (the social rule about the last slice), and the punch
// lands at the end, reframing the abandoned slice as undefeated.
const SETUP =
  "Nobody took me because nobody wants to be the guy who takes the last slice";
const PUNCH = "so here I sit, cold, triangular, and undefeated by manners.";

const LINE = `${SETUP} — ${PUNCH}`;

// Enforce the kit's gate locally: 1-140 characters, one line, not blank.
const chars = [...LINE].length;
if (chars < 1 || chars > 140) {
  throw new Error(`entry is ${chars} characters, outside the 1-140 gate`);
}
if (LINE.includes("\n") || LINE.trim().length === 0) {
  throw new Error("entry must be exactly one non-blank line");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`Wrote ${chars} characters to /output/entry.txt`);
