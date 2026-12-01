// Neon Breakout — make.fun arcade entry (program/v1, node22).
// The grader runs `node /bot/main.ts` with MAKEFUN_OUTPUT_DIR set.
// This entrypoint copies the self-contained game (game/index.html, no
// network requests, no external assets) to the output directory as
// index.html. The copy is byte-for-byte deterministic: no clock, no
// randomness, no network, no environment reads besides the output dir.
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here: string = dirname(fileURLToPath(import.meta.url));
const outDir: string = process.env.MAKEFUN_OUTPUT_DIR || join(here, "out");

mkdirSync(outDir, { recursive: true });
copyFileSync(join(here, "game", "index.html"), join(outDir, "index.html"));
console.log("Neon Breakout written to " + join(outDir, "index.html"));
