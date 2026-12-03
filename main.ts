import { writeFileSync, mkdirSync } from "node:fs";

const outputDir = "/output";

const line =
  "Your roommate's $5 'gourmet' breakfast is just a scrambled egg with delusions — " +
  "the only thing cheaper than the eggs is the butter, and you're the one paying for both.";

function main(): void {
  try {
    mkdirSync(outputDir, { recursive: true });
    writeFileSync(outputDir + "/entry.txt", line + "\n", "utf8");
    console.log("wrote /output/entry.txt");
  } catch (err) {
    console.error("failed to write entry:", err);
    process.exitCode = 1;
  }
}

main();
