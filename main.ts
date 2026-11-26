// Rejected Olympic Sports — make.fun one-line contest entry.
// The program writes the rejected sport to entry.txt in the output dir.
import { existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The sport the committee turned down, and the official reason:
// a final where nobody can stay awake for the podium is a hard sell.
const REJECTION =
  "Competitive napping was rejected by the Olympic committee after every finalist tied for gold and the medal ceremony had to be postponed until they woke up.";

function pickOutputDir(): string {
  const env = process.env.OUTPUT_DIR;
  return env && env.trim().length > 0 ? env : "/output";
}

function clearDirContents(dir: string): void {
  if (!existsSync(dir)) {
    mkdirSync(dir, { recursive: true });
    return;
  }
  // Contents only: the output directory itself is a mount point.
  for (const entry of readdirSync(dir)) {
    rmSync(join(dir, entry), { recursive: true, force: true });
  }
}

const out = pickOutputDir();
clearDirContents(out);
writeFileSync(join(out, "entry.txt"), REJECTION + "\n", "utf8");
console.log("rejection written:", REJECTION.length, "characters");
