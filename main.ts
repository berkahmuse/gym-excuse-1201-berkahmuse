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

// Validate the entry line against the gate and report every problem
// found, so a bad line fails loudly instead of silently.
function validateLine(line: string): string[] {
  const problems: string[] = [];
  const chars = [...line].length;
  if (chars < 1 || chars > MAX_LINE_CHARS) {
    problems.push(`length ${chars} outside 1-${MAX_LINE_CHARS}`);
  }
  if (line.includes("\n")) {
    problems.push("must be a single line");
  }
  if (line.trim().length === 0) {
    problems.push("must not be blank");
  }
  return problems;
}

const LINE_CHARS = [...LINE].length;
const problems = validateLine(LINE);
if (problems.length > 0) {
  throw new Error(
    `entry line must be one non-blank line of 1-${MAX_LINE_CHARS} characters, got ${LINE_CHARS}: ${problems.join("; ")}`,
  );
}

// Write the validated line to the entry path, creating the output
// directory first. No trailing newline: the gate counts the line
// itself, and a newline would add a byte the judge never asked for.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
