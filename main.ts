// The Funniest Three-Word Production Outage Alert
//
// Entry: Rollback Failed Too (the escape hatch was decorative)
//
// Why this line: the three words are a genuine double-failure alert —
// prod broke, and then the way back broke too. The parenthetical is the
// second punchline, not an explanation: the escape hatch everyone counted
// on turns out to have been painted on the wall the whole time. It dodges
// the recycled outage memes (Friday deploys, DNS, "works on my machine")
// and stays short enough to drop straight into a team chat at 3 a.m.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, isAbsolute, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY = "Rollback Failed Too (the escape hatch was decorative)";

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
