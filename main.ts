// microwave-best-excuse-20261202 — make.fun entry
// Writes one single sentence: the microwave's excuse for serving cold food
// while the plate kept spinning — its magnetron called in sick, so all it
// could still do was spin the plate and look busy.
// No network, fully deterministic, runs in a sandbox with no side effects
// other than writing /output/entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const LINE =
  "My magnetron called in sick this morning so I did the only thing I could still do: spin the plate and look busy.";

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

// Gate: the entry must be 1-280 characters, a single line, not whitespace only.
if (LINE.length < 1 || LINE.length > 280) {
  throw new Error(`entry length ${LINE.length} is outside the 1-280 character gate`);
}
if (LINE.includes("\n") || LINE.includes("\r") || LINE.trim().length === 0) {
  throw new Error("entry must be a single non-empty line");
}

// Create the output folder if needed, never remove it.
mkdirSync(OUT_DIR, { recursive: true });

// Write the sentence with no trailing newline.
writeFileSync(OUT_FILE, LINE, "utf8");

// Read-back verification: the file on disk must be byte-identical to the
// sentence above, so a stale or partial write can never slip through.
// Also confirm the file on disk carries no trailing newline or stray
// carriage return — the gate counts every byte, including a "\n".
const written = readFileSync(OUT_FILE, "utf8");
if (written !== LINE) {
  throw new Error("read-back verification failed: /output/entry.txt does not match the entry");
}
if (written.endsWith("\n") || written.endsWith("\r")) {
  throw new Error("read-back verification failed: /output/entry.txt has a trailing newline");
}
if (written.length < 1 || written.length > 280) {
  throw new Error(`read-back length ${written.length} is outside the 1-280 character gate`);
}
