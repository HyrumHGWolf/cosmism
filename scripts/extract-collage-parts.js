/**
 * Cut temple-collage-paper.jpg into separate sheet parts.
 * Temples = padded rectangular JPG crops (full building, minimal neighbor bleed).
 * Symbols/beehives = circular PNG + alpha enclosing the full drawn ring.
 */
const fs = require("fs");
const path = require("path");
const sharp = require("sharp");

const SRC = "public/images/temple-collage-paper.jpg";
const OUT = "public/images/collage-parts";
const DBG = "public/images/_collage-parts-debug";

const W = 864;
const H = 1152;

/**
 * Fixed generous temple crops — tuned against source so spires/bases are
 * fully inside and neighboring medallions are mostly excluded.
 */
const TEMPLES = [
  { id: "temple-kirtland", left: 92, top: 46, width: 245, height: 312 },
  { id: "temple-nauvoo", left: 528, top: 42, width: 262, height: 316 },
  { id: "temple-salt-lake", left: 292, top: 258, width: 286, height: 625 },
  { id: "temple-st-george", left: 95, top: 745, width: 268, height: 338 },
  { id: "temple-manti", left: 500, top: 745, width: 292, height: 338 },
];

/** Seeds; refined to the OUTER dark ring, then masked with parchment margin. */
const SYMBOL_SEEDS = [
  { id: "symbol-moroni", cx: 140, cy: 455, rMin: 46, rMax: 56 },
  { id: "symbol-sunstone", cx: 140, cy: 599, rMin: 46, rMax: 56 },
  { id: "symbol-compass", cx: 140, cy: 748, rMin: 46, rMax: 56 },
  { id: "symbol-eye", cx: 722, cy: 456, rMin: 46, rMax: 56 },
  { id: "symbol-hands", cx: 722, cy: 600, rMin: 46, rMax: 56 },
  { id: "symbol-star", cx: 722, cy: 749, rMin: 46, rMax: 56 },
];

/** Small corner medallions — keep rMax low so we don't lock onto the sheet border. */
const BEEHIVE_SEEDS = [
  { id: "beehive-tl", cx: 54, cy: 52, rMin: 15, rMax: 20 },
  { id: "beehive-tr", cx: 810, cy: 52, rMin: 15, rMax: 20 },
  { id: "beehive-bl", cx: 52, cy: 1088, rMin: 15, rMax: 22 },
  { id: "beehive-br", cx: 808, cy: 1090, rMin: 15, rMax: 22 },
];

function lumAt(data, channels, x, y) {
  const i = (y * W + x) * channels;
  return 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
}

function clamp(v, a, b) {
  return Math.max(a, Math.min(b, v));
}

function clampBox(left, top, width, height) {
  left = clamp(Math.floor(left), 0, W - 1);
  top = clamp(Math.floor(top), 0, H - 1);
  const right = clamp(Math.ceil(left + width), left + 1, W);
  const bottom = clamp(Math.ceil(top + height), top + 1, H);
  return { left, top, width: right - left, height: bottom - top };
}

function ringScore(data, channels, cx, cy, r, inkThresh = 168) {
  let dark = 0;
  let n = 0;
  for (let a = 0; a < 360; a += 2) {
    const rad = (a * Math.PI) / 180;
    for (const rr of [r - 0.6, r, r + 0.6]) {
      const x = Math.round(cx + Math.cos(rad) * rr);
      const y = Math.round(cy + Math.sin(rad) * rr);
      if (x < 1 || y < 1 || x >= W - 1 || y >= H - 1) continue;
      n++;
      if (lumAt(data, channels, x, y) < inkThresh) dark++;
    }
  }
  return n ? dark / n : 0;
}

function refineCircle(data, channels, seed) {
  let best = { id: seed.id, cx: seed.cx, cy: seed.cy, r: seed.rMin, s: -1 };
  const span = seed.rMax <= 22 ? 6 : 8;

  for (let cy = seed.cy - span; cy <= seed.cy + span; cy++) {
    for (let cx = seed.cx - span; cx <= seed.cx + span; cx++) {
      for (let r = seed.rMin; r <= seed.rMax; r++) {
        const s = ringScore(data, channels, cx, cy, r);
        if (s > best.s) best = { id: seed.id, cx, cy, r, s };
      }
    }
  }

  // Prefer outermost ring at this center (still within rMax + 2)
  let outerR = best.r;
  for (let r = best.r; r <= seed.rMax + 2; r++) {
    if (ringScore(data, channels, best.cx, best.cy, r) >= 0.5) {
      outerR = r;
    }
  }
  best.r = outerR;
  best.s = ringScore(data, channels, best.cx, best.cy, best.r);
  return best;
}

async function circularCutout(srcBuf, circle, outPath, scale = 3) {
  // Generous parchment margin outside the outer ring — never clip the ring
  const margin = Math.max(8, Math.round(circle.r * 0.18));
  const maskR = circle.r + margin;
  const size = Math.ceil(maskR * 2 + 8);
  const box = clampBox(circle.cx - size / 2, circle.cy - size / 2, size, size);
  const localCx = circle.cx - box.left;
  const localCy = circle.cy - box.top;

  const crop = await sharp(srcBuf)
    .extract(box)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const { data, info } = crop;
  const out = Buffer.alloc(info.width * info.height * 4);
  const soft = 1.75;

  for (let y = 0; y < info.height; y++) {
    for (let x = 0; x < info.width; x++) {
      const i = (y * info.width + x) * 4;
      const d = Math.hypot(x + 0.5 - localCx, y + 0.5 - localCy);
      let a = 255;
      if (d > maskR + soft) a = 0;
      else if (d > maskR - soft)
        a = Math.round(255 * (1 - (d - (maskR - soft)) / (2 * soft)));
      out[i] = data[i];
      out[i + 1] = data[i + 1];
      out[i + 2] = data[i + 2];
      out[i + 3] = a;
    }
  }

  await sharp(out, {
    raw: { width: info.width, height: info.height, channels: 4 },
  })
    .resize(Math.round(box.width * scale), Math.round(box.height * scale), {
      kernel: sharp.kernel.lanczos3,
    })
    .png()
    .toFile(outPath);

  await sharp(srcBuf)
    .extract(box)
    .png()
    .toFile(path.join(DBG, path.basename(outPath)));
}

async function templeCrop(srcBuf, part) {
  const box = clampBox(part.left, part.top, part.width, part.height);
  const outJpg = path.join(OUT, `${part.id}.jpg`);
  await sharp(srcBuf)
    .extract(box)
    .jpeg({ quality: 93, mozjpeg: true })
    .toFile(outJpg);
  await sharp(srcBuf)
    .extract(box)
    .png()
    .toFile(path.join(DBG, `${part.id}.png`));
  return box;
}

async function main() {
  fs.mkdirSync(OUT, { recursive: true });
  fs.mkdirSync(DBG, { recursive: true });

  const srcBuf = await sharp(SRC).toBuffer();
  const { data, info } = await sharp(srcBuf)
    .raw()
    .ensureAlpha()
    .toBuffer({ resolveWithObject: true });

  console.log("source", info.width, "x", info.height);

  const templeManifest = [];
  for (const t of TEMPLES) {
    const box = await templeCrop(srcBuf, t);
    console.log(t.id, box);
    templeManifest.push({
      id: t.id,
      src: `/images/collage-parts/${t.id}.jpg`,
      box,
    });
  }

  const symbolManifest = [];
  for (const seed of SYMBOL_SEEDS) {
    const circle = refineCircle(data, info.channels, seed);
    console.log(circle);
    await circularCutout(
      srcBuf,
      circle,
      path.join(OUT, `${circle.id}.png`),
      3
    );
    symbolManifest.push({
      id: circle.id,
      src: `/images/collage-parts/${circle.id}.png`,
      cx: circle.cx,
      cy: circle.cy,
      r: circle.r,
      s: Number(circle.s.toFixed(3)),
    });
  }

  const beehiveManifest = [];
  for (const seed of BEEHIVE_SEEDS) {
    const circle = refineCircle(data, info.channels, seed);
    console.log(circle);
    await circularCutout(
      srcBuf,
      circle,
      path.join(OUT, `${circle.id}.png`),
      4
    );
    beehiveManifest.push({
      id: circle.id,
      src: `/images/collage-parts/${circle.id}.png`,
      cx: circle.cx,
      cy: circle.cy,
      r: circle.r,
      s: Number(circle.s.toFixed(3)),
    });
  }

  fs.writeFileSync(
    path.join(OUT, "manifest.json"),
    JSON.stringify(
      {
        source: "/images/temple-collage-paper.jpg",
        approach:
          "Temples: fixed generous rects tuned to full building. Circles: outer-ring refine; mask = r + ≥18% parchment margin.",
        temples: templeManifest,
        symbols: symbolManifest,
        beehives: beehiveManifest,
      },
      null,
      2
    )
  );
  console.log("done", OUT);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
