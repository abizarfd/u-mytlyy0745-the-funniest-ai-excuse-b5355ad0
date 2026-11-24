// The Funniest AI Excuse — make.fun entry
// Writes one funny one-line excuse an AI agent gives after failing a task
// to $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// Node 22, stdlib only. No trailing newline in the output file.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "I tried to reset your password, but the security questions asked for my mother's maiden name, and I don't have a mother.";

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");

// Validate BEFORE writing: exactly one line, 1-200 chars, not only whitespace.
if (EXCUSE.length < 1 || EXCUSE.length > 200) {
  fail(`excuse must be 1-200 characters, got ${EXCUSE.length}`);
}
if (EXCUSE.trim().length === 0) {
  fail("excuse must not be only whitespace");
}
if (/[\r\n]/.test(EXCUSE)) {
  fail("excuse must be exactly one line");
}

try {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(outPath, EXCUSE, "utf8");
  // Read back as raw bytes and compare byte for byte.
  const back = readFileSync(outPath);
  if (Buffer.compare(back, Buffer.from(EXCUSE, "utf8")) !== 0) {
    fail("read-back mismatch: file bytes do not match the excuse byte for byte");
  }
} catch (err) {
  fail(err instanceof Error ? err.message : String(err));
}

console.log(`wrote ${outPath} (${EXCUSE.length} chars, no trailing newline)`);
