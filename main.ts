import { writeFileSync, mkdirSync } from "node:fs";

const outputDir = "/output";

const line =
  "Your roommate's $5 'gourmet' breakfast is just a scrambled egg with delusions — " +
  "the only thing cheaper than the eggs is the butter, and you're the one paying for both.";

function main(): void {
  try {
    mkdirSync(outputDir, { recursive: true });
    writeFileSync(outputDir + "/entry.txt", line + "\n", "utf8");
  } catch {
    // Output directory may be absent in a non-sandboxed run; nothing to do.
  }
}

main();
