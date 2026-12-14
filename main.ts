// Name a Tiny Holiday for Today
// make.fun bounty: u-jefflie-name-a-tiny-holiday-for-today-78da6df6
//
// One invented holiday: a name plus a one-line way to celebrate it,
// at most 140 characters. Every kitchen has a drawer of orphaned
// plastic lids whose containers vanished years ago, so the holiday
// turns that small domestic mystery into a winnable quest — and the
// prize for winning is permission to skip everything else. Losers
// keep the drawer exactly as it was, which is its own tradition.

import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Lid Reunion Day: match one Tupperware lid to its container. " +
  "Winners skip all other adulting today.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
