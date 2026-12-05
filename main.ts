// One Line, No Mercy: Roast Your Wi-Fi — one original roast, single line, 1-180 chars.
// Node 22, stdlib only, no network, deterministic.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My Wi-Fi gaslights with full bars: freezes my boss-call face mid-blink, spins forever, whispers 'connected, no internet,' blames the walls, blinks green — and I apologise to it.";

function fail(message: string): never {
  console.error(`gate failed: ${message}`);
  process.exit(1);
}

// Gate: 1-180 characters, single line, not only whitespace, no padding or
// control characters, and the roast must actually name its target (Wi-Fi) —
// a generic complaint that never mentions the network would fail the brief
// even if it passed the length check.
const chars = [...LINE].length;
if (chars < 1 || chars > 180) fail(`character count ${chars} outside 1-180`);
if (/[\r\n]/.test(LINE)) fail("line must be a single line");
if (LINE.trim().length === 0) fail("line must not be only whitespace");
if (LINE !== LINE.trim()) fail("line must not have leading/trailing whitespace");
if (/[\u0000-\u001f\u007f]/.test(LINE)) fail("line must not contain control characters");
if (!/wi-?fi/i.test(LINE)) fail("line must roast the Wi-Fi by name");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE + "\n", "utf8");

// Verify what actually landed on disk before reporting success.
const written = readFileSync(outPath, "utf8").replace(/\n$/, "");
if (written !== LINE) fail("written entry.txt does not match the line");
if ([...written].length !== chars) fail("written character count mismatch");
if (/[\r\n]/.test(written)) fail("written entry.txt is not a single line");

console.log(LINE);
console.log(`ok: ${chars} chars, single line, written to ${outPath}`);
