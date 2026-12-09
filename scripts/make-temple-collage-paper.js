const sharp = require("sharp");
const fs = require("fs");
const path = require("path");

const SRC =
  "C:/Users/hyrum/.cursor/projects/c-Users-hyrum-cosmism/assets/images-75839a4f-d631-460f-b951-694c10eb4491.jpg";
const REF = "public/images/east-elevation-paper.jpg";
const OUT = "public/images/temple-collage-paper.jpg";
const SCALE = 4; // 289x692 -> 1156x2768

function lum(r, g, b) {
  return 0.299 * r + 0.587 * g + 0.114 * b;
}

function clamp(v, a, b) {
  return Math.max(a, Math.min(b, v));
}

/** Sample mean RGB in a rect, skipping dark ink. */
function samplePaper(data, w, c, x0, y0, x1, y1, inkThresh = 150) {
  let r = 0,
    g = 0,
    b = 0,
    n = 0;
  for (let y = y0; y < y1; y++) {
    for (let x = x0; x < x1; x++) {
      const i = (y * w + x) * c;
      const L = lum(data[i], data[i + 1], data[i + 2]);
      if (L >= inkThresh) {
        r += data[i];
        g += data[i + 1];
        b += data[i + 2];
        n++;
      }
    }
  }
  if (!n) return [210, 190, 160];
  return [Math.round(r / n), Math.round(g / n), Math.round(b / n)];
}

/** Fill an entire rect with local parchment (for label bands). */
function fillPaperRect(data, w, h, c, rect) {
  const { x0, y0, x1, y1 } = rect;
  const paper = samplePaper(
    data,
    w,
    c,
    Math.max(0, x0 - 4),
    Math.max(0, y0 - 18),
    Math.min(w, x1 + 4),
    Math.max(0, y0 - 2),
    155
  );
  for (let y = y0; y < y1; y++) {
    for (let x = x0; x < x1; x++) {
      const i = (y * w + x) * c;
      const noise =
        (((x * 12.9898 + y * 78.233) * 43758.5453) % 1) * 8 - 4;
      data[i] = clamp(Math.round(paper[0] + noise), 0, 255);
      data[i + 1] = clamp(Math.round(paper[1] + noise * 0.85), 0, 255);
      data[i + 2] = clamp(Math.round(paper[2] + noise * 0.55), 0, 255);
    }
  }
}

/**
 * Heal dark pixels in a rect by blending toward nearby paper.
 * When preserveFrame is true, keep long border-like strokes (plaque outline).
 */
function healRect(
  data,
  w,
  h,
  c,
  rect,
  { inkThresh = 165, preserveFrame = false, thickMin = 4 } = {}
) {
  const { x0, y0, x1, y1 } = rect;
  const paper = samplePaper(
    data,
    w,
    c,
    Math.max(0, x0 - 8),
    Math.max(0, y0 - 12),
    Math.min(w, x1 + 8),
    Math.min(h, y0),
    inkThresh + 10
  );

  const mw = x1 - x0;
  const mh = y1 - y0;
  const mask = new Uint8Array(mw * mh);
  for (let y = y0; y < y1; y++) {
    for (let x = x0; x < x1; x++) {
      const i = (y * w + x) * c;
      const L = lum(data[i], data[i + 1], data[i + 2]);
      if (L < inkThresh) mask[(y - y0) * mw + (x - x0)] = 1;
    }
  }

  if (preserveFrame) {
    // Keep pixels near the rect perimeter (plaque frame)
    const margin = Math.max(3, Math.round(Math.min(mw, mh) * 0.08));
    for (let y = 0; y < mh; y++) {
      for (let x = 0; x < mw; x++) {
        const nearEdge =
          x < margin ||
          y < margin ||
          x >= mw - margin ||
          y >= mh - margin;
        if (nearEdge) mask[y * mw + x] = 0;
      }
    }
    // Also keep long connected border strokes deeper in
    const visited = new Uint8Array(mw * mh);
    for (let i = 0; i < mw * mh; i++) {
      if (!mask[i] || visited[i]) continue;
      const stack = [i];
      const comp = [];
      visited[i] = 1;
      let minX = mw,
        maxX = 0,
        minY = mh,
        maxY = 0;
      while (stack.length) {
        const p = stack.pop();
        comp.push(p);
        const px = p % mw;
        const py = (p / mw) | 0;
        if (px < minX) minX = px;
        if (px > maxX) maxX = px;
        if (py < minY) minY = py;
        if (py > maxY) maxY = py;
        for (const [dx, dy] of [
          [1, 0],
          [-1, 0],
          [0, 1],
          [0, -1],
        ]) {
          const nx = px + dx,
            ny = py + dy;
          if (nx < 0 || ny < 0 || nx >= mw || ny >= mh) continue;
          const ni = ny * mw + nx;
          if (visited[ni] || !mask[ni]) continue;
          visited[ni] = 1;
          stack.push(ni);
        }
      }
      const bw = maxX - minX + 1;
      const bh = maxY - minY + 1;
      const isFrameStroke =
        (bw >= mw * 0.55 && bh <= thickMin * 3) ||
        (bh >= mh * 0.55 && bw <= thickMin * 3);
      if (isFrameStroke) {
        for (const p of comp) mask[p] = 0;
      }
    }
  }

  const dilated = new Uint8Array(mw * mh);
  for (let y = 0; y < mh; y++) {
    for (let x = 0; x < mw; x++) {
      let hit = 0;
      for (let dy = -2; dy <= 2 && !hit; dy++) {
        for (let dx = -2; dx <= 2 && !hit; dx++) {
          const nx = x + dx,
            ny = y + dy;
          if (nx < 0 || ny < 0 || nx >= mw || ny >= mh) continue;
          if (mask[ny * mw + nx]) hit = 1;
        }
      }
      dilated[y * mw + x] = hit;
    }
  }

  for (let y = y0; y < y1; y++) {
    for (let x = x0; x < x1; x++) {
      const mi = (y - y0) * mw + (x - x0);
      if (!dilated[mi]) continue;
      const i = (y * w + x) * c;
      let rr = 0,
        gg = 0,
        bb = 0,
        n = 0;
      for (let r = 2; r <= 14 && n < 16; r += 2) {
        for (const [dx, dy] of [
          [r, 0],
          [-r, 0],
          [0, r],
          [0, -r],
          [r, r],
          [-r, r],
          [r, -r],
          [-r, -r],
        ]) {
          const nx = x + dx,
            ny = y + dy;
          if (nx < 0 || ny < 0 || nx >= w || ny >= h) continue;
          if (nx >= x0 && ny >= y0 && nx < x1 && ny < y1) {
            const nmi = (ny - y0) * mw + (nx - x0);
            if (dilated[nmi]) continue;
          }
          const ni = (ny * w + nx) * c;
          const L = lum(data[ni], data[ni + 1], data[ni + 2]);
          if (L >= inkThresh - 5) {
            rr += data[ni];
            gg += data[ni + 1];
            bb += data[ni + 2];
            n++;
          }
        }
      }
      const pr = n ? rr / n : paper[0];
      const pg = n ? gg / n : paper[1];
      const pb = n ? bb / n : paper[2];
      const noise =
        (((x * 12.9898 + y * 78.233) * 43758.5453) % 1) * 6 - 3;
      data[i] = clamp(Math.round(pr + noise), 0, 255);
      data[i + 1] = clamp(Math.round(pg + noise * 0.85), 0, 255);
      data[i + 2] = clamp(Math.round(pb + noise * 0.6), 0, 255);
    }
  }
}

/** Shift paper toward reference parchment; keep ink dark and muted golds. */
function gradeToParchment(data, w, h, c, refStats) {
  const { paperMean, paperStd, inkMean } = refStats;
  // Source paper estimate from bright pixels
  let sr = 0,
    sg = 0,
    sb = 0,
    sn = 0;
  let ir = 0,
    ig = 0,
    ib = 0,
    in_ = 0;
  for (let i = 0; i < data.length; i += c) {
    const L = lum(data[i], data[i + 1], data[i + 2]);
    if (L > 175) {
      sr += data[i];
      sg += data[i + 1];
      sb += data[i + 2];
      sn++;
    } else if (L < 90) {
      ir += data[i];
      ig += data[i + 1];
      ib += data[i + 2];
      in_++;
    }
  }
  const sPaper = [
    sr / Math.max(1, sn),
    sg / Math.max(1, sn),
    sb / Math.max(1, sn),
  ];
  const sInk = [
    ir / Math.max(1, in_),
    ig / Math.max(1, in_),
    ib / Math.max(1, in_),
  ];

  for (let i = 0; i < data.length; i += c) {
    const r = data[i],
      g = data[i + 1],
      b = data[i + 2];
    const L = lum(r, g, b);
    // ink weight 0..1
    const inkW = clamp((160 - L) / 110, 0, 1);
    // gold-ish: warm midtones with higher R/G than B
    const warm = (r + g) / 2 - b;
    const goldW =
      L > 100 && L < 190 && warm > 18 ? clamp((warm - 18) / 40, 0, 0.55) : 0;

    // Map paper toward reference paper
    const paperR = paperMean[0] + ((r - sPaper[0]) / 28) * paperStd[0] * 0.7;
    const paperG = paperMean[1] + ((g - sPaper[1]) / 28) * paperStd[1] * 0.7;
    const paperB = paperMean[2] + ((b - sPaper[2]) / 28) * paperStd[2] * 0.7;

    const inkR = inkMean[0] + (r - sInk[0]) * 0.35;
    const inkG = inkMean[1] + (g - sInk[1]) * 0.35;
    const inkB = inkMean[2] + (b - sInk[2]) * 0.35;

    // Preserve muted gold fills: lean toward parchment-warm gold
    const goldR = paperMean[0] * 0.55 + 170 * 0.45;
    const goldG = paperMean[1] * 0.55 + 145 * 0.45;
    const goldB = paperMean[2] * 0.65 + 90 * 0.35;

    let outR = paperR * (1 - inkW) + inkR * inkW;
    let outG = paperG * (1 - inkW) + inkG * inkW;
    let outB = paperB * (1 - inkW) + inkB * inkW;

    outR = outR * (1 - goldW) + goldR * goldW;
    outG = outG * (1 - goldW) + goldG * goldW;
    outB = outB * (1 - goldW) + goldB * goldW;

    // Slight overall warmth toward cook CSS parchment-mid (#e8d5b0)
    outR = outR * 0.92 + 232 * 0.08;
    outG = outG * 0.92 + 213 * 0.08;
    outB = outB * 0.92 + 176 * 0.08;

    data[i] = clamp(Math.round(outR), 0, 255);
    data[i + 1] = clamp(Math.round(outG), 0, 255);
    data[i + 2] = clamp(Math.round(outB), 0, 255);
  }
}

async function refPaperStats() {
  const { data, info } = await sharp(REF)
    .raw()
    .ensureAlpha()
    .toBuffer({ resolveWithObject: true });
  const { width: w, height: h, channels: c } = info;
  let pr = 0,
    pg = 0,
    pb = 0,
    pn = 0;
  let ir = 0,
    ig = 0,
    ib = 0,
    inn = 0;
  const papers = [];
  for (let i = 0; i < data.length; i += c) {
    const L = lum(data[i], data[i + 1], data[i + 2]);
    if (L > 170) {
      pr += data[i];
      pg += data[i + 1];
      pb += data[i + 2];
      pn++;
      papers.push([data[i], data[i + 1], data[i + 2]]);
    } else if (L < 80) {
      ir += data[i];
      ig += data[i + 1];
      ib += data[i + 2];
      inn++;
    }
  }
  const paperMean = [pr / pn, pg / pn, pb / pn];
  let vr = 0,
    vg = 0,
    vb = 0;
  for (const [r, g, b] of papers) {
    vr += (r - paperMean[0]) ** 2;
    vg += (g - paperMean[1]) ** 2;
    vb += (b - paperMean[2]) ** 2;
  }
  const paperStd = [
    Math.sqrt(vr / papers.length),
    Math.sqrt(vg / papers.length),
    Math.sqrt(vb / papers.length),
  ];
  const inkMean = [ir / Math.max(1, inn), ig / Math.max(1, inn), ib / Math.max(1, inn)];
  console.log("ref paper", paperMean.map((x) => x.toFixed(1)), "ink", inkMean.map((x) => x.toFixed(1)));
  return { paperMean, paperStd, inkMean };
}

async function main() {
  const meta = await sharp(SRC).metadata();
  const W = meta.width * SCALE;
  const H = meta.height * SCALE;
  console.log("upscale", meta.width, meta.height, "->", W, H);

  const { data, info } = await sharp(SRC)
    .resize(W, H, { kernel: sharp.kernel.lanczos3 })
    .raw()
    .ensureAlpha()
    .toBuffer({ resolveWithObject: true });
  const w = info.width;
  const h = info.height;
  const c = info.channels;

  // Text ROIs in original coords, scaled (from strip/grid inspection)
  const labelFills = [
    // Kirtland label under building
    { x0: 22 * SCALE, y0: 188 * SCALE, x1: 138 * SCALE, y1: 218 * SCALE },
    // Nauvoo label
    { x0: 150 * SCALE, y0: 192 * SCALE, x1: 268 * SCALE, y1: 222 * SCALE },
    // Salt Lake label under oval temple
    { x0: 78 * SCALE, y0: 378 * SCALE, x1: 215 * SCALE, y1: 408 * SCALE },
    // St George label
    { x0: 18 * SCALE, y0: 608 * SCALE, x1: 142 * SCALE, y1: 642 * SCALE },
    // Manti label
    { x0: 150 * SCALE, y0: 612 * SCALE, x1: 272 * SCALE, y1: 646 * SCALE },
  ];
  for (const rect of labelFills) {
    console.log("fill", rect);
    fillPaperRect(data, w, h, c, rect);
  }

  // Plaque inscription — heal interior, keep frame
  const plaque = {
    x0: 108 * SCALE,
    y0: 400 * SCALE,
    x1: 182 * SCALE,
    y1: 475 * SCALE,
  };
  console.log("heal plaque", plaque);
  healRect(data, w, h, c, plaque, {
    preserveFrame: true,
    inkThresh: 175,
  });

  const stats = await refPaperStats();
  gradeToParchment(data, w, h, c, stats);

  // Soft vignette edge aging like elevation paper
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const nx = (x / (w - 1)) * 2 - 1;
      const ny = (y / (h - 1)) * 2 - 1;
      const edge = Math.max(Math.abs(nx), Math.abs(ny));
      const v = clamp((edge - 0.72) / 0.28, 0, 1);
      if (v <= 0) continue;
      const i = (y * w + x) * c;
      const shade = 1 - v * 0.14;
      data[i] = clamp(Math.round(data[i] * shade - v * 6), 0, 255);
      data[i + 1] = clamp(Math.round(data[i + 1] * shade - v * 10), 0, 255);
      data[i + 2] = clamp(Math.round(data[i + 2] * shade - v * 14), 0, 255);
    }
  }

  await sharp(data, { raw: { width: w, height: h, channels: c } })
    .jpeg({ quality: 92, mozjpeg: true })
    .toFile(OUT);

  // Also write debug crops of healed regions
  const dbg = "public/images/_collage-debug";
  fs.mkdirSync(dbg, { recursive: true });
  await sharp(OUT)
    .extract({
      left: 15 * SCALE,
      top: 180 * SCALE,
      width: 260 * SCALE,
      height: 50 * SCALE,
    })
    .png()
    .toFile(path.join(dbg, "healed-toplabels.png"));
  await sharp(OUT)
    .extract({
      left: 70 * SCALE,
      top: 370 * SCALE,
      width: 150 * SCALE,
      height: 120 * SCALE,
    })
    .png()
    .toFile(path.join(dbg, "healed-plaque.png"));
  await sharp(OUT)
    .extract({
      left: 15 * SCALE,
      top: 600 * SCALE,
      width: 260 * SCALE,
      height: 55 * SCALE,
    })
    .png()
    .toFile(path.join(dbg, "healed-botlabels.png"));

  console.log("wrote", OUT, w + "x" + h);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
