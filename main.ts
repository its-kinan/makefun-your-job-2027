// Your Job in 2027: The Sharpest Line
// Writes one prediction/roast line about what AI does to a specific job
// by 2027 to /output/entry.txt. Deterministic, offline, no clock, no random.
//
// The line: a junior lawyer in 2027. The insider detail is the billable
// hour — the actual economic unit of junior legal work. The AI does the
// drafting; the human's remaining job is checking it and, perversely,
// billing the client for the very hours the machine saved. That is the
// twist the brief asks for: a detail only someone who does that work
// would think of, and a claim that feels true to how the work is really
// done (firms bill hours; AI cutting hours is the live anxiety in law).

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "By 2027 the junior lawyer\u2019s job is proofreading the AI\u2019s briefs \u2014 and billing the client for the hours the AI saved.";

// Gate (RULES.txt): UTF-8 text, 1-140 characters, not only whitespace,
// single line, no setup paragraph, no second sentence, no explainer.
const chars = [...LINE];
if (chars.length < 1 || chars.length > 140) {
  throw new Error(`line is ${chars.length} chars, outside the 1-140 gate`);
}
if (LINE.trim().length === 0 || LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("line must be a single non-blank line");
}
// No control characters other than none at all: the file must be clean
// UTF-8 text, and the judge reads exactly these bytes.
if (/[\u0000-\u001F\u007F]/.test(LINE)) {
  throw new Error("line contains control characters");
}

const OUT = "/output/entry.txt";
mkdirSync("/output", { recursive: true });
writeFileSync(OUT, LINE, "utf8");

// Read back and verify: what the grader reads must be exactly the line.
if (readFileSync(OUT, "utf8") !== LINE) {
  throw new Error("round-trip mismatch on /output/entry.txt");
}
