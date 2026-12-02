// Sell Sunscreen to a Vampire — make.fun entry
// Writes the single sales line to /output/entry.txt (1-199 chars, UTF-8).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Vampire, SPF 5000 isn't sunscreen — it's portable night: twelve wearable hours of darkness for brunch, the beach, and every wedding you've skipped for 400 years, guaranteed smolder-free.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
