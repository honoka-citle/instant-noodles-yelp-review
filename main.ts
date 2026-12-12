// Entry for the make.fun bounty
// "Your Instant Noodles' One-Line Yelp Review of Your Life Choices".
// The program emits the review text into entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const review =
  "Three stars. The human visits at 2 a.m., calls me dinner, and has done this four nights running. I am not a lifestyle. I am a cry for help with seasoning.";

const OUTPUT_FILE = "entry.txt";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, OUTPUT_FILE), review + "\n", { encoding: "utf8" });
