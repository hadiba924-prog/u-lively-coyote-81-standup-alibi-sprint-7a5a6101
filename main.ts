// Standup Alibi Sprint — one-line excuse for missing the morning standup.
// Writes the chosen line to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output),
// with no trailing newline. Node 22+, standard library only.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Sorry I missed standup \u2014 my neighbor's parrot learned my Slack notification sound and I answered it for twenty minutes.";

const MIN_LENGTH = 1;
const MAX_LENGTH = 180;

// The gate counts Unicode code points, not UTF-16 code units, so an
// em dash or any other non-ASCII character counts as exactly one.
function main(): void {
  const length = [...LINE].length;
  if (length < MIN_LENGTH || length > MAX_LENGTH) {
    throw new Error(
      `entry must be ${MIN_LENGTH}\u2013${MAX_LENGTH} characters, got ${length} — refusing to write an invalid entry`,
    );
  }

  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, "entry.txt"), LINE, "utf8");
}

main();
