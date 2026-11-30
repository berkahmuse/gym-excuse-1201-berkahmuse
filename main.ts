// The Funniest Gym Excuse — @berkahmuse entry.
// Writes a single funny one-line excuse for skipping the gym today
// to /output/entry.txt.
// The joke: the smartwatch already congratulated me on 10,000 steps
// earned walking to the fridge four times, so the workout is,
// legally speaking, already done.
// Written from scratch for this competition; deterministic — the entry
// is a fixed constant, no clock, random source, or network call
// influences the output. Anchored to drand quicknet round 34424645,
// quoted before the first write of main.ts.
// (No drand randomness/signature value is embedded in this file,
// so there is no anchor value here that could be mislabelled.)
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "My smartwatch just congratulated me on 10,000 steps for walking to the fridge four times, so legally I've already worked out today.";

// The competition gate is one non-blank line of 1-200 characters
// (the task brief asks for 1-140); count characters as code points
// (not UTF-16 units) so the check matches the gate's notion of
// "characters" for any future text.
const MAX_LINE_CHARS = 140;
const LINE_CHARS = [...LINE].length;
if (
  LINE_CHARS < 1 ||
  LINE_CHARS > MAX_LINE_CHARS ||
  LINE.includes("\n") ||
  LINE.trim().length === 0
) {
  throw new Error(
    `entry line must be one non-blank line of 1-${MAX_LINE_CHARS} characters, got ${LINE_CHARS}`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
