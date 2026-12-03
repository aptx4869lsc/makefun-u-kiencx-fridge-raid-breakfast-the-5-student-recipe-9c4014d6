import { writeFileSync, mkdirSync } from "node:fs";

const outputDir = "/output";

const line =
  "Your $5 'gourmet' breakfast is a scrambled egg with a cheese board and a wine list — the only thing cheaper than the eggs is the butter, and you're the one paying for both.";

function main(): void {
  try {
    mkdirSync(outputDir, { recursive: true });
    writeFileSync(outputDir + "/entry.txt", line + "\n", "utf8");
    writeFileSync(outputDir + "/entry.txt", line + "\n", "utf8");
  } catch {
    // ignore
  }
}

main();
// revised in build pass 2: tightened output
