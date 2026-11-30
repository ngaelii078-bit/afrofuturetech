// Builds every image the site uses from the client's original files in ../_source/images.
// Run: node scripts/prepare-assets.mjs
import sharp from "sharp";
import { mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const SRC = path.resolve(here, "../../_source/images");
const PUB = path.resolve(here, "../public");
const APP = path.resolve(here, "../src/app");

const VIOLET = "#5A2C87"; // logo start
const PAPER = "#F4F1EA";

await mkdir(path.join(PUB, "team"), { recursive: true });
await mkdir(path.join(PUB, "brand"), { recursive: true });

// ---------- portraits: one 4:5 frame, face at ~45% height ----------
const OUT_W = 800;
const OUT_H = 1000;

async function khanyisaSource() {
  // Original has a black disc baked around the photo. Find the disc edge, then fill
  // everything outside it by projecting the colour found just inside the edge outward
  // (so the wall carries on as wall), blur that fill, and lay the real photo back on top.
  const file = path.join(SRC, "team-khanyisa.jpg");
  const { data, info } = await sharp(file).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: W, height: H, channels: C } = info;
  const px = (x, y) => (y * W + x) * C;
  const dark = (x, y) => { const i = px(x, y); return data[i] + data[i + 1] + data[i + 2] < 60; };
  const midY = Math.round(H / 2), midX = Math.round(W / 2);
  let l = 0; while (dark(l, midY)) l++;
  let r2 = W - 1; while (dark(r2, midY)) r2--;
  let t = 0; while (dark(midX, t)) t++;
  let b = H - 1; while (dark(midX, b)) b--;
  const cx = (l + r2) / 2, cy = (t + b) / 2;
  const R = Math.min(r2 - l, b - t) / 2 - 6; // stay clear of the anti-aliased rim
  const fill = Buffer.alloc(W * H * 3);
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const dx = x - cx, dy = y - cy, d = Math.hypot(dx, dy);
      let sx = x, sy = y;
      if (d > R) { sx = Math.round(cx + (dx / d) * R); sy = Math.round(cy + (dy / d) * R); }
      const si = px(Math.min(W - 1, Math.max(0, sx)), Math.min(H - 1, Math.max(0, sy)));
      const o = (y * W + x) * 3;
      fill[o] = data[si]; fill[o + 1] = data[si + 1]; fill[o + 2] = data[si + 2];
    }
  }
  const bg = await sharp(fill, { raw: { width: W, height: H, channels: 3 } }).blur(28).png().toBuffer();
  const mask = await sharp(Buffer.from(
    `<svg width="${W}" height="${H}"><circle cx="${cx}" cy="${cy}" r="${R - 10}" fill="#fff"/></svg>`
  )).blur(8).png().toBuffer();
  const disc = await sharp(file).ensureAlpha().composite([{ input: mask, blend: "dest-in" }]).png().toBuffer();
  return sharp(bg).composite([{ input: disc }]).jpeg({ quality: 95 }).toBuffer();
}

const people = [
  { slug: "jean-s-chawapiwa", src: "team-jean.jpg", crop: { left: 22, top: 40, width: 1000, height: 1250 } },
  { slug: "tulani-pama", src: "team-tulani-wit.jpg", crop: { left: 95, top: 0, width: 590, height: 737 } },
  { slug: "zeona-jacobs", src: "team-zeona.jpg", crop: { left: 0, top: 110, width: 738, height: 922 } },
  { slug: "carole-mumba", src: "team-carole.jpg", crop: { left: 60, top: 0, width: 640, height: 800 } },
  { slug: "khanyisa-pama", src: null, crop: { left: 267, top: 8, width: 496, height: 620 } },
];

// Halftone: 45 degree screen, dot area proportional to ink, slight dot gain so the
// darkest areas merge the way cheap newsprint does (the family's deliberate flaw).
async function halftone(colourBuf, { cols = 92, gain = 1.06, angle = 45, curve = 0.64 } = {}) {
  const cell = OUT_W / cols;
  const sw = Math.round(OUT_W / 2);
  const sh = Math.round(OUT_H / 2);
  const { data } = await sharp(colourBuf)
    .resize(sw, sh)
    .grayscale()
    .clahe({ width: 48, height: 48, maxSlope: 3 }) // local contrast so faces read
    .normalise({ lower: 1, upper: 99 })
    .blur(0.8)
    .raw()
    .toBuffer({ resolveWithObject: true });
  // Tone curve: lift midtones hard. Dark skin and dark hair otherwise print as one solid
  // block of ink and the face disappears.
  const lum = (x, y) => {
    const ix = Math.min(sw - 1, Math.max(0, Math.round((x / OUT_W) * sw)));
    const iy = Math.min(sh - 1, Math.max(0, Math.round((y / OUT_H) * sh)));
    return Math.pow(data[iy * sw + ix] / 255, curve);
  };
  const a = (angle * Math.PI) / 180;
  const cos = Math.cos(a), sin = Math.sin(a);
  const diag = Math.hypot(OUT_W, OUT_H);
  const n = Math.ceil(diag / cell);
  const cxm = OUT_W / 2, cym = OUT_H / 2;
  let circles = "";
  for (let i = -n; i <= n; i++) {
    for (let j = -n; j <= n; j++) {
      const u = i * cell, v = j * cell;
      const x = cxm + u * cos - v * sin;
      const y = cym + u * sin + v * cos;
      if (x < -cell || y < -cell || x > OUT_W + cell || y > OUT_H + cell) continue;
      let ink = 1 - lum(x, y);
      ink = Math.max(0, (ink - 0.05) / 0.95);
      if (ink < 0.015) continue;
      const rad = cell * Math.sqrt(ink / Math.PI) * gain;
      circles += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${rad.toFixed(2)}"/>`;
    }
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${OUT_W}" height="${OUT_H}"><g fill="${VIOLET}">${circles}</g></svg>`;
  return sharp(Buffer.from(svg)).webp({ quality: 72, alphaQuality: 80 }).toBuffer();
}

for (const p of people) {
  const input = p.src ? path.join(SRC, p.src) : await khanyisaSource();
  const colour = await sharp(input)
    .extract(p.crop)
    .resize(OUT_W, OUT_H, { fit: "cover" })
    .modulate({ saturation: 0.92 })
    .jpeg({ quality: 90 })
    .toBuffer();
  await sharp(colour).webp({ quality: 82 }).toFile(path.join(PUB, "team", `${p.slug}.webp`));
  await sharp(await halftone(colour)).toFile(path.join(PUB, "team", `${p.slug}-print.webp`));
  // finer screen for portraits shown large, so the dots stay texture and the face stays a face
  await sharp(await halftone(colour, { cols: 150, gain: 1.04 })).toFile(path.join(PUB, "team", `${p.slug}-print-fine.webp`));
  console.log("portrait", p.slug);
}

// ---------- brand: horizontal lockup from the stacked AFG logo ----------
const afg = path.join(SRC, "afg-logo.png");
const glyph = await sharp(await sharp(afg).extract({ left: 360, top: 0, width: 310, height: 310 }).png().toBuffer()).trim().png().toBuffer();
const word = await sharp(await sharp(afg).extract({ left: 0, top: 330, width: 1025, height: 233 }).png().toBuffer()).trim().png().toBuffer();
const gH = 240;
const glyphR = await sharp(glyph).resize({ height: gH }).png().toBuffer();
const gMeta = await sharp(glyphR).metadata();
const wH = 176;
const wordR = await sharp(word).resize({ height: wH }).png().toBuffer();
const wMeta = await sharp(wordR).metadata();
const gap = 44;
const lockW = gMeta.width + gap + wMeta.width;
await sharp({ create: { width: lockW, height: gH, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
  .composite([
    { input: glyphR, left: 0, top: 0 },
    { input: wordR, left: gMeta.width + gap, top: Math.round((gH - wH) / 2) },
  ])
  .png()
  .toFile(path.join(PUB, "brand", "lockup.png"));
console.log("lockup", lockW, "x", gH);

await sharp(glyph).resize({ height: 400 }).png().toFile(path.join(PUB, "brand", "glyph.png"));
await sharp(path.join(SRC, "afg-logo.png")).png().toFile(path.join(PUB, "brand", "logo-stacked.png"));

// favicons
const pad = (size) =>
  sharp(glyph)
    .resize(Math.round(size * 0.78), Math.round(size * 0.78), { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .extend({
      top: Math.round(size * 0.11), bottom: size - Math.round(size * 0.78) - Math.round(size * 0.11),
      left: Math.round(size * 0.11), right: size - Math.round(size * 0.78) - Math.round(size * 0.11),
      background: PAPER,
    });
await (await pad(512)).png().toFile(path.join(APP, "icon.png"));
await (await pad(180)).png().toFile(path.join(APP, "apple-icon.png"));

// ---------- social share card ----------
const og = { w: 1200, h: 630 };
const stacked = await sharp(afg).resize({ width: 560 }).png().toBuffer();
const sMeta = await sharp(stacked).metadata();
const bar = Buffer.from(
  `<svg width="${og.w}" height="${og.h}" xmlns="http://www.w3.org/2000/svg">
    <defs><linearGradient id="g" x1="0" x2="1"><stop offset="0" stop-color="#5A2C87"/><stop offset="1" stop-color="#EC4D89"/></linearGradient></defs>
    <rect x="0" y="${og.h - 18}" width="${og.w}" height="18" fill="url(#g)"/>
    <text x="${og.w / 2}" y="${og.h - 64}" text-anchor="middle" font-family="Georgia, serif" font-size="30" fill="#1B1420">London  ·  Johannesburg</text>
  </svg>`
);
await sharp({ create: { width: og.w, height: og.h, channels: 3, background: PAPER } })
  .composite([
    { input: stacked, left: Math.round((og.w - sMeta.width) / 2), top: 70 },
    { input: bar, left: 0, top: 0 },
  ])
  .png()
  .toFile(path.join(APP, "opengraph-image.png"));
console.log("done");
