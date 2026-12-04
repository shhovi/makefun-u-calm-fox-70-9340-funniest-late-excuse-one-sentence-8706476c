import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Sorry I'm late; I got elected emergency negotiator for the office fern union, and it wouldn't settle until I apologized to the sun.";

const characterCount = [...entry].length;

if (characterCount < 1 || characterCount > 199) {
  throw new Error(`Entry must be 1-199 characters; got ${characterCount}.`);
}

if (!/^[^.!?\r\n]+[.!?]$/.test(entry)) {
  throw new Error("Entry must be exactly one sentence.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entry, "utf8");

console.log(`Wrote entry.txt (${characterCount} characters).`);
