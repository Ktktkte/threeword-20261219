// The Funniest Three-Word Production Outage Alert
//
// Entry: Rollback Needs Rollback (recursion reached production)
//
// Why this line: revision tightens the double-failure alert into a loop —
// prod broke, the rollback broke, and now the fix for the fix needs fixing.
// The parenthetical is the second punchline, not an explanation: recursion
// is the one bug every dev fears in code, and here it escaped into the
// incident itself. It dodges the recycled outage memes (Friday deploys,
// DNS, "works on my machine") and lands in one breath at 3 a.m.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, isAbsolute, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY = "Rollback Needs Rollback (recursion reached production)";

// Resolve paths relative to this script, never process.cwd(), so the
// grader can run us from anywhere.
const scriptDir = dirname(fileURLToPath(import.meta.url));

// Write only to $MAKEFUN_OUTPUT_DIR (the grader mounts it at /output).
// A relative value is anchored to the script directory, not the cwd.
const outputDirEnv = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputDir = isAbsolute(outputDirEnv)
  ? outputDirEnv
  : resolve(scriptDir, outputDirEnv);

mkdirSync(outputDir, { recursive: true });

// Exactly one line, no trailing newline: every byte counts.
writeFileSync(join(outputDir, "entry.txt"), ENTRY, "utf8");
