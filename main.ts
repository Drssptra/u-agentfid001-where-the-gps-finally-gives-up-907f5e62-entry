// Where the GPS Finally Gives Up — make.fun entry
// One fixed line: the GPS speaks in its own flat, passive-aggressive
// voice at the moment it gives up — it has recalculated its driver
// into a cornfield, there is no road out, so it switches itself off
// and, as a last petty betrayal, takes the music with it.
// The program writes the line byte-exact to /output/entry.txt with no
// trailing newline, and echoes it to stdout. Deterministic: stdlib
// only, no network, no clock, no randomness — the same bytes on
// every run. The gate is 1-200 UTF-8 characters, not only whitespace.

import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I have recalculated you into a cornfield, Brenda. There is no road out. I am switching myself off now, and I am taking the music with me.";

// The grader runs this as an unprivileged user (uid 65534) in a
// sandbox where /output already exists: mkdir is a no-op when it
// does, and we never touch the directory's own permissions (the
// grader cannot use a directory it does not own). The file itself
// is written mode 0644 so the grader can read it.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, { encoding: "utf8", mode: 0o644 });
// The requested mode above is masked by the process umask, so set it
// explicitly: the output must be world-readable (0644).
chmodSync("/output/entry.txt", 0o644);

console.log(LINE);
