import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

interface EntrySpec {
  readonly outputDir: string;
  readonly filename: string;
  readonly username: string;
}

const MIN_WORD_LENGTH = 1;
const MAX_WORD_LENGTH = 30;

const submission: EntrySpec = {
  outputDir: "/output",
  filename: "entry.txt",
  username: "injourney",
};

function validateSingleWord(value: string): string {
  if (value.length < MIN_WORD_LENGTH || value.length > MAX_WORD_LENGTH) {
    throw new RangeError(
      `Username length must be between ${MIN_WORD_LENGTH} and ${MAX_WORD_LENGTH} characters (got ${value.length}).`,
    );
  }

  if (/\s/.test(value)) {
    throw new Error(`Username must be a single word without whitespace (got "${value}").`);
  }

  return value;
}

function main(spec: EntrySpec): void {
  const payload = validateSingleWord(spec.username);
  const targetPath = join(spec.outputDir, spec.filename);

  mkdirSync(spec.outputDir, { recursive: true });
  writeFileSync(targetPath, payload, "utf8");
}

main(submission);
