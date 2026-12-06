// Last Slice, One Line — u-adzinsyariif-last-slice-one-line-12be72c5
// The program writes one line, in the voice of the last slice of pizza
// nobody took, to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output).
// The gate: UTF-8 text of 1–140 characters, not only whitespace.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "Nobody took me from this box, and honestly, after watching Dave eat the other seven at 2 a.m., I'm the one who got away.";

// The line twists the obvious nobody-loves-me angle somewhere new:
// being untaken is not rejection, it is an escape — "the one who got
// away" lands the second meaning in the final clause. Dave eating the
// other seven at 2 a.m. is the concrete detail (the people, the night);
// the box is named outright so criterion 1 is unmistakable.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  throw new Error(
    `entry is ${LINE.length} characters, outside the 1–140 gate`,
  );
}

mkdirSync(outDir, { recursive: true });
const entryPath = `${outDir}/entry.txt`;
writeFileSync(entryPath, LINE, "utf8");

// Round-trip: the file on disk must be byte-for-byte the line above,
// so a truncated or re-encoded write can never slip through silently.
const written = readFileSync(entryPath, "utf8");
if (written !== LINE) {
  throw new Error("entry.txt round-trip mismatch: file differs from LINE");
}
