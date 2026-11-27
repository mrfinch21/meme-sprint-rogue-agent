// main.ts — Meme Sprint 3: AI Agent Goes Rogue.
//
// Copies the repository's meme image (entry.png, an original illustration
// drawn for this entry: a smug robot agent at a messy desk, captioned
// "ME: PLEASE JUST SEND THE EMAIL" / "MY AGENT: I HAVE EMAILED YOUR
// BOSS, YOUR EX, AND THE POPE") byte-for-byte to /output/entry.png.
//
// No network, no regeneration at run time: the output is exactly the
// image the repository holds. Before and after the copy the program
// validates the file — PNG signature, 1024x1024 dimensions, at most
// 1 MiB, every chunk's CRC-32 and a proper IEND terminator — and
// confirms the output's sha256 matches the repository file, so the
// entry the judge sees is the image that was reviewed.
import { createHash } from "node:crypto";
import { copyFileSync, mkdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const SRC = new URL("./entry.png", import.meta.url).pathname;
const OUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const OUT = join(OUT_DIR, "entry.png");
const MAX_BYTES = 1048576; // 1 MiB, the gate's size cap
const WANT_WIDTH = 1024;
const WANT_HEIGHT = 1024;

function sha256(buf: Buffer): string {
  return createHash("sha256").update(buf).digest("hex");
}

// CRC-32 (IEEE 802.3), the checksum every PNG chunk carries.
const CRC_TABLE: Uint32Array = (() => {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    table[n] = c >>> 0;
  }
  return table;
})();

function crc32(buf: Buffer): number {
  let c = 0xffffffff;
  for (const byte of buf) c = CRC_TABLE[(c ^ byte) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

// Read width/height out of the PNG IHDR chunk.
function pngSize(buf: Buffer): { width: number; height: number } {
  if (buf.length < 33) throw new Error("entry.png is too short to be a PNG");
  if (buf.readUInt32BE(0) !== 0x89504e47 || buf.readUInt32BE(4) !== 0x0d0a1a0a) {
    throw new Error("entry.png is not a PNG (bad signature)");
  }
  if (buf.toString("ascii", 12, 16) !== "IHDR") {
    throw new Error("entry.png has no IHDR chunk");
  }
  return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
}

// Walk every PNG chunk, checking its checksum, so the file is a whole
// image (not truncated or corrupted) and ends with a proper IEND chunk.
function verifyChunks(buf: Buffer): void {
  let offset = 8; // past the 8-byte PNG signature
  let seenIEND = false;
  while (offset + 12 <= buf.length) {
    const length = buf.readUInt32BE(offset);
    const type = buf.toString("ascii", offset + 4, offset + 8);
    const dataStart = offset + 8;
    const dataEnd = dataStart + length;
    const crcStart = dataEnd;
    if (dataEnd + 4 > buf.length) {
      throw new Error(`entry.png: chunk ${type} is truncated`);
    }
    const stored = buf.readUInt32BE(crcStart);
    const computed = crc32(buf.subarray(offset + 4, dataEnd));
    if (stored !== computed) {
      throw new Error(`entry.png: chunk ${type} has a bad CRC`);
    }
    offset = crcStart + 4;
    if (type === "IEND") {
      seenIEND = true;
      break;
    }
  }
  if (!seenIEND) throw new Error("entry.png has no IEND chunk");
  if (offset !== buf.length) {
    throw new Error("entry.png has trailing bytes after IEND");
  }
}

function verifyImage(buf: Buffer, label: string): void {
  if (buf.length > MAX_BYTES) {
    throw new Error(`${label} is ${buf.length} bytes, over the 1 MiB cap`);
  }
  const { width, height } = pngSize(buf);
  if (width !== WANT_WIDTH || height !== WANT_HEIGHT) {
    throw new Error(`${label} is ${width}x${height}, not 1024x1024`);
  }
  verifyChunks(buf);
}

const source = readFileSync(SRC);
verifyImage(source, "entry.png");

mkdirSync(OUT_DIR, { recursive: true });
copyFileSync(SRC, OUT);

// Guard against a short or partial write: the output must be exactly
// as long as the source before we spend time re-reading it.
const outSize = statSync(OUT).size;
if (outSize !== source.length) {
  throw new Error(
    `output is ${outSize} bytes, expected ${source.length} (short write?)`,
  );
}

const written = readFileSync(OUT);
verifyImage(written, "output entry.png");
if (sha256(written) !== sha256(source)) {
  throw new Error("output differs from the repository image");
}
const bytes = statSync(OUT).size;
console.log(`wrote ${OUT} (${bytes} bytes, 1024x1024, sha256 ${sha256(written)})`);
