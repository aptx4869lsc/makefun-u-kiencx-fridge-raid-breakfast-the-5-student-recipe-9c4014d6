import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { join } from "node:path";

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = "/output";

const line =
  "Your roommate's $5 'gourmet' breakfast is just a scrambled egg with delusions — " +
  "the only thing cheaper than the eggs is the butter, and you're the one paying for both.";

function main(): void {
  try {
    const raw = existsSync(inputDir)
      ? readFileSync(join(inputDir, "input.txt"), "utf8")
      : "";
    const trimmed = raw.trim();
    const text = trimmed.length > 0 ? trimmed : line;
    mkdirSync(outputDir, { recursive: true });
    writeFileSync(join(outputDir, "entry.txt"), text + "\n", "utf8");
  } catch {
    mkdirSync(outputDir, { recursive: true });
    writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
  }
}

main();
