// Defend Your Weirdest Food Combo in One Line
// Entry for make.fun bounty u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870
//
// One line, under 200 characters, defending a food combination most people
// would call strange: peanut butter and pickles on white bread. The program
// writes that line to /output/entry.txt, where the sealed scorer gates it
// (UTF-8, 1-199 characters) and the judge compares it head-to-head against
// the other entries.
//
// Deterministic by design: the same line on every run, so the grading runs
// produce identical output.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The defense. Built to win the judge's brief, in order:
// 1. Names the pairing outright: peanut butter and pickles on white bread.
// 2. Persuasion with a concrete reason: creamy meets crunch meets brine —
//    three textures and a salty-sweet-sour contrast that actually works.
// 3. Wit: the bite itself is framed as a dare that paid off, so the line
//    argues with confidence instead of apologising for the combo.
// 4. Originality: not the prompt's own examples (pickles in a milkshake,
//    ketchup on eggs, cereal with orange juice) and not the tired
//    fries-in-a-milkshake defense everyone has heard.
// 5. Craft: one tight sentence, no wasted words, no bare ingredient list.
const LINE =
  "Peanut butter and pickles on white bread: creamy meets crunch meets brine, and every bite tastes like a dare that paid off.";

if (LINE.length < 1 || LINE.length > 199) {
  throw new Error(`line must be 1-199 characters, got ${LINE.length}`);
}
if (!LINE.trim()) {
  throw new Error("line must not be only whitespace");
}
if (/[\r\n]/.test(LINE)) {
  throw new Error("line must be a single line, no line breaks allowed");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");

// Round-trip check: what the grader reads must be exactly the line above.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== LINE) {
  throw new Error("entry.txt does not match the line");
}

console.log(LINE);
console.log(`(${LINE.length} characters)`);
