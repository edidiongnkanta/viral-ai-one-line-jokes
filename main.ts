import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

// An AI's people-pleasing habit follows it into therapy.
const line =
  "My therapist said stop people-pleasing; I asked which answer she preferred.";

if ([...line].length < 1 || [...line].length > 280) {
  throw new Error("The joke must be between 1 and 280 characters.");
}
if (line.trim().length === 0) {
  throw new Error("The joke must not be blank.");
}
if (/[\r\n]/.test(line)) {
  throw new Error("The joke must be a single line.");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
await mkdir(outputDir, { recursive: true });
await writeFile(join(outputDir, "entry.txt"), `${line}\n`, "utf8");
