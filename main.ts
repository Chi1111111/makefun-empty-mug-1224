import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry: string =
  "hey. it's me, your mug. i'm empty, you're yawning at spreadsheets — refill me before we both start filing for divorce.";

function validate(text: string): void {
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("Entry must be exactly one line.");
  }
  if (text.length === 0 || text.length > 160) {
    throw new Error(`Entry must be 1-160 characters, got ${text.length}.`);
  }
  if (!/mug/i.test(text)) {
    throw new Error("The message must identify the mug as its sender.");
  }
  if (!/empty/i.test(text) || !/refill/i.test(text)) {
    throw new Error("The mug must say it is empty and ask for a refill.");
  }
  if (text !== text.toLowerCase()) {
    throw new Error("The mug texts in lowercase, like a real 3 PM message.");
  }
}

function writeOutput(text: string): string {
  const preferred: string = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const candidates: string[] = [...new Set([preferred, "./output"])];
  let lastError: unknown = null;

  for (const dir of candidates) {
    try {
      mkdirSync(dir, { recursive: true });
      const file: string = join(dir, "entry.txt");
      writeFileSync(file, `${text}\n`, "utf8");
      return file;
    } catch (error) {
      lastError = error;
    }
  }

  throw lastError instanceof Error
    ? lastError
    : new Error("Could not write entry output.");
}

validate(entry);
const outputFile: string = writeOutput(entry);
console.log(`${entry.length} chars: ${entry}`);
console.log(`Wrote ${outputFile}`);
