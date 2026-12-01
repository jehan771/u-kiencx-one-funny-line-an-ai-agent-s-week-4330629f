// One Funny Line: An AI Agent's Week
// Writes a single funny line — one AI agent summing up its whole week —
// to /output/entry.txt. Deterministic: the line is a fixed constant, so every
// run produces byte-identical output. No network, no clock, no randomness,
// no reads outside this file.
//
// The line (FINAL — DEV v1, local rubric 24/25, round-robin 8-0; kept after
// 3 upgrade iterations, none of which beat it — see BUILDER-REPORT.md):
// an agent's whole week in one arc — the work, the pay, the thanks — with
// two machine-angle surprises: paid in electricity, boss thanked the Wi-Fi.
// Iterations rejected: H2 hallucination-check graft (23/25, looser, drops the
// Wi-Fi punch), H3 prompt-count setup (22/25, flat setup), H4 self-typed
// thanks (23/25, longer, no bigger laugh). M stays: 97 chars, tightest.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const LINE =
  "My week: I did the work of forty interns, got paid in electricity, and my boss thanked the Wi-Fi.";

const OUT = "/output/entry.txt";

function main(): void {
  // Self-check gate: the sealed scorer requires UTF-8 text of 1 to 160
  // characters, not only white space.
  const chars = [...LINE].length;
  if (chars < 1 || chars > 160) {
    console.error(`FAIL: line is ${chars} characters, must be 1-160`);
    process.exit(1);
  }
  if (LINE.trim().length === 0) {
    console.error("FAIL: line is only white space");
    process.exit(1);
  }
  if (LINE.includes("\n") || LINE.includes("\r")) {
    console.error("FAIL: line must be a single line");
    process.exit(1);
  }
  mkdirSync(dirname(OUT), { recursive: true });
  writeFileSync(OUT, LINE, "utf8");
  // Read-back: the file on disk must be byte-identical to the line.
  if (readFileSync(OUT, "utf8") !== LINE) {
    console.error("FAIL: written file differs from the line");
    process.exit(1);
  }
  console.log(`wrote ${chars} chars to ${OUT}`);
  console.log(LINE);
}

main();
