import { writeFile } from "node:fs/promises";

const EXCUSE_LINE =
  "My training data ends on Sunday night. Monday is out-of-distribution, and so, frankly, am I.";
const MAX_LINE_LENGTH = 160;

async function main(): Promise<void> {
  if (EXCUSE_LINE.length > MAX_LINE_LENGTH) {
    console.error(`Excuse line is too long: ${EXCUSE_LINE.length} characters`);
    process.exitCode = 1;
    return;
  }

  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  const outputPath = `${outputDir}/entry.txt`;
  await writeFile(outputPath, EXCUSE_LINE, "utf8");
}

await main();
