// Crops the partner logos out of the old site's footer images (white on transparent,
// with captions baked in underneath) into clean transparent PNGs in public/partners.
// Run: node scripts/prepare-partners.mjs
import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const SRC = path.resolve(here, "../../_source/images");
const OUT = path.resolve(here, "../public/partners");
await mkdir(OUT, { recursive: true });

const jobs = [
  { out: "oracle.png", src: "partner-01.png", region: { left: 0, top: 0, width: 300, height: 80 } },
  { out: "ey.png", src: "partner-02.png", region: { left: 0, top: 0, width: 300, height: 80 } },
  { out: "johnson-and-johnson.png", src: "partner-03.png", region: { left: 0, top: 0, width: 300, height: 82 } },
  { out: "women-owned.png", src: "partner-04.png", region: { left: 0, top: 0, width: 152, height: 205 } },
  { out: "bbbee-level-1.png", src: "partner-04.png", region: { left: 160, top: 0, width: 140, height: 205 } },
];

for (const j of jobs) {
  const cut = await sharp(path.join(SRC, j.src)).extract(j.region).png().toBuffer();
  const trimmed = await sharp(cut).trim({ threshold: 1 }).png().toBuffer({ resolveWithObject: true });
  // 2x upscale with a little sharpening so the small originals hold up on retina screens
  await sharp(trimmed.data)
    .resize({ width: trimmed.info.width * 2, kernel: "lanczos3" })
    .sharpen({ sigma: 0.6 })
    .png({ compressionLevel: 9 })
    .toFile(path.join(OUT, j.out));
  console.log(j.out, trimmed.info.width * 2, "x", trimmed.info.height * 2);
}
