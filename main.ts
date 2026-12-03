import { writeFileSync, mkdirSync } from "node:fs";

const outputDir = "/output";

const line =
  "Your roommate's $5 'gourmet' breakfast is just a scrambled egg with delusions — " +
  "the only thing cheaper than the eggs is the butter, and you're the one paying for both.";

function main(): void {
  try {
    mkdirSync(outputDir, { recursive: true });
    writeFileSync(outputDir + "/entry.txt", line + "\n", "utf8");
    writeFileSync(outputDir + "/entry.json", JSON.stringify({ text: line, bytes: Buffer.byteLength(line, "utf8") }) + "\n", "utf8");
  } catch (err) {
    process.stderr.write(String(err) + "\n");
    process.exitCode = 1;
  }
}

main();
