// Deliver the finished front page to the grader's output directory.
// The artwork is final — entry.png, sitting beside this file — so the
// job here is a faithful copy: no recompression, no resampling, the
// exact bytes that were drawn.

import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const source = join(root, "entry.png");

// Sanity check before delivering: the first eight bytes of any PNG are
// a fixed signature. If the packaged artwork is corrupt or was swapped
// for another format, fail loudly here instead of shipping bad bytes.
const PNG_SIGNATURE = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
const head = readFileSync(source).subarray(0, 8);
if (!PNG_SIGNATURE.every((byte, i) => head[i] === byte)) {
  throw new Error("entry.png does not start with a PNG signature");
}

const targetDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const target = join(targetDir, "entry.png");

mkdirSync(targetDir, { recursive: true });
copyFileSync(source, target);

console.log(`front page delivered: ${statSync(target).size} bytes -> ${target}`);
