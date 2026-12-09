const sharp = require("sharp");

const SRC =
  "C:/Users/hyrum/.cursor/projects/c-Users-hyrum-cosmism/assets/Provo-City-Center-Temple-Drawing-Door-Hardware-321cbd03-8c90-4d27-a786-c81235ac3f23.jpg";
const ELEV = "public/images/east-elevation-paper-v6.jpg";
const OUT = "public/images/door-hardware-paper.jpg";

// Warm dark ink sampled from east-elevation-paper
const INK = [52, 44, 30];
// Soft graphite for mid tones
const MID = [110, 96, 72];

function mulberry32(a) {
  return function () {
    let t = (a += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Soft elliptical mask: 1 inside core, falls off to 0 at edge */
function ellipseMask(x, y, cx, cy, rx, ry) {
  const nx = (x - cx) / rx;
  const ny = (y - cy) / ry;
  const d = nx * nx + ny * ny;
  if (d >= 1) return 0;
  if (d < 0.55) return 1;
  return 1 - (d - 0.55) / 0.45;
}

async function main() {
  const srcMeta = await sharp(SRC).metadata();
  const W = srcMeta.width;
  const H = srcMeta.height;

  const { data: src } = await sharp(SRC)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  // --- 1. Clear annotations (heal to local white / nearby paper) ---
  // "light stipple" label (left of panel mid-body)
  // arrow / leader into panel face (stops before outer border ~x80)
  // title block oval 372 / PCCT / 14 AUG 2012
  const clearZones = [
    // label words
    { type: "ellipse", cx: 48, cy: 527, rx: 36, ry: 16 },
    // leader line left of border
    { type: "rect", x0: 22, y0: 366, x1: 78, y1: 373 },
    // title block cluster
    { type: "ellipse", cx: 438, cy: 700, rx: 42, ry: 28 },
    { type: "ellipse", cx: 440, cy: 735, rx: 48, ry: 18 },
    { type: "ellipse", cx: 442, cy: 755, rx: 52, ry: 16 },
  ];

  const mask = new Float32Array(W * H);
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      let m = 0;
      for (const z of clearZones) {
        if (z.type === "ellipse") {
          m = Math.max(m, ellipseMask(x, y, z.cx, z.cy, z.rx, z.ry));
        } else {
          if (x >= z.x0 && x <= z.x1 && y >= z.y0 && y <= z.y1) m = 1;
        }
      }
      // never clear into the main panel face (left border ~82)
      if (x >= 80 && y < 650 && x < 280) m = 0;
      mask[y * W + x] = m;
    }
  }

  // Telea-ish: iterative neighbor fill from unmasked pixels
  const cleaned = Buffer.from(src);
  for (let iter = 0; iter < 28; iter++) {
    const snap = Buffer.from(cleaned);
    for (let y = 1; y < H - 1; y++) {
      for (let x = 1; x < W - 1; x++) {
        const mi = y * W + x;
        if (mask[mi] < 0.05) continue;
        let sr = 0,
          sg = 0,
          sb = 0,
          sw = 0;
        for (let dy = -2; dy <= 2; dy++) {
          for (let dx = -2; dx <= 2; dx++) {
            if (!dx && !dy) continue;
            const nx = x + dx,
              ny = y + dy;
            const ni = ny * W + nx;
            const wgt = (1 - mask[ni] * 0.85) / (Math.abs(dx) + Math.abs(dy));
            if (wgt <= 0.02) continue;
            const pi = ni * 4;
            sr += snap[pi] * wgt;
            sg += snap[pi + 1] * wgt;
            sb += snap[pi + 2] * wgt;
            sw += wgt;
          }
        }
        if (sw < 0.01) {
          // fallback pure paper
          const pi = mi * 4;
          cleaned[pi] = 255;
          cleaned[pi + 1] = 255;
          cleaned[pi + 2] = 255;
          continue;
        }
        const t = mask[mi];
        const pi = mi * 4;
        const nr = sr / sw,
          ng = sg / sw,
          nb = sb / sw;
        cleaned[pi] = Math.round(snap[pi] * (1 - t) + nr * t);
        cleaned[pi + 1] = Math.round(snap[pi + 1] * (1 - t) + ng * t);
        cleaned[pi + 2] = Math.round(snap[pi + 2] * (1 - t) + nb * t);
      }
    }
  }

  // Force residual annotation ink in clear zones to paper white
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const mi = y * W + x;
      if (mask[mi] < 0.35) continue;
      const pi = mi * 4;
      const v = (cleaned[pi] + cleaned[pi + 1] + cleaned[pi + 2]) / 3;
      if (v < 245) {
        const lift = mask[mi];
        cleaned[pi] = Math.round(cleaned[pi] + (255 - cleaned[pi]) * lift);
        cleaned[pi + 1] = Math.round(
          cleaned[pi + 1] + (255 - cleaned[pi + 1]) * lift
        );
        cleaned[pi + 2] = Math.round(
          cleaned[pi + 2] + (255 - cleaned[pi + 2]) * lift
        );
      }
    }
  }

  // --- 2. Build aged parchment (cream + grain + foxing; no drawing ghost) ---
  // Sample paper-only colors from elevation sheet
  const elevMeta = await sharp(ELEV).metadata();
  const { data: elevRaw } = await sharp(ELEV)
    .raw()
    .toBuffer({ resolveWithObject: true });
  const eW = elevMeta.width;
  const eH = elevMeta.height;
  const eCh = elevMeta.channels || 3;
  const paperSamples = [];
  for (let y = 20; y < eH - 20; y += 4) {
    for (let x = 20; x < eW - 20; x += 4) {
      const i = (y * eW + x) * eCh;
      const r = elevRaw[i],
        g = elevRaw[i + 1],
        b = elevRaw[i + 2];
      const v = (r + g + b) / 3;
      // warm paper, not ink
      if (v > 175 && v < 250 && r >= g - 5 && r >= b) {
        paperSamples.push([r, g, b]);
      }
    }
  }
  let prSum = 0,
    pgSum = 0,
    pbSum = 0;
  for (const [r, g, b] of paperSamples) {
    prSum += r;
    pgSum += g;
    pbSum += b;
  }
  const baseR = Math.round(prSum / paperSamples.length);
  const baseG = Math.round(pgSum / paperSamples.length);
  const baseB = Math.round(pbSum / paperSamples.length);
  console.log("paper base", baseR, baseG, baseB, "n", paperSamples.length);

  const parchment = Buffer.alloc(W * H * 4);
  const rand = mulberry32(0xd00f);
  for (let i = 0; i < W * H; i++) {
    const pi = i * 4;
    const x = i % W;
    const y = (i / W) | 0;
    // low-frequency wash
    const wash =
      Math.sin(x * 0.011 + y * 0.007) * 6 +
      Math.sin(x * 0.003 - y * 0.005) * 8;
    // pick a nearby paper sample for natural variance
    const s = paperSamples[(i * 17) % paperSamples.length];
    const mix = 0.55;
    let r = baseR * (1 - mix) + s[0] * mix + wash;
    let g = baseG * (1 - mix) + s[1] * mix + wash * 0.9;
    let b = baseB * (1 - mix) + s[2] * mix + wash * 0.75;
    const n = (rand() - 0.5) * 12;
    parchment[pi] = Math.max(0, Math.min(255, r + n));
    parchment[pi + 1] = Math.max(0, Math.min(255, g + n * 0.92));
    parchment[pi + 2] = Math.max(0, Math.min(255, b + n * 0.78));
    parchment[pi + 3] = 255;
  }

  // Extra foxing blotches (warm brown)
  for (let k = 0; k < 48; k++) {
    const cx = Math.floor(rand() * W);
    const cy = Math.floor(rand() * H);
    const rx = 8 + Math.floor(rand() * 40);
    const ry = 6 + Math.floor(rand() * 32);
    const strength = 0.04 + rand() * 0.12;
    const fr = 150 + rand() * 40;
    const fg = 120 + rand() * 35;
    const fb = 80 + rand() * 30;
    for (let y = Math.max(0, cy - ry); y < Math.min(H, cy + ry); y++) {
      for (let x = Math.max(0, cx - rx); x < Math.min(W, cx + rx); x++) {
        const m = ellipseMask(x, y, cx, cy, rx, ry) * strength;
        if (m <= 0) continue;
        const pi = (y * W + x) * 4;
        parchment[pi] = Math.round(parchment[pi] * (1 - m) + fr * m);
        parchment[pi + 1] = Math.round(parchment[pi + 1] * (1 - m) + fg * m);
        parchment[pi + 2] = Math.round(parchment[pi + 2] * (1 - m) + fb * m);
      }
    }
  }

  // Soft edge yellowing
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const ex = Math.min(x, W - 1 - x) / (W * 0.12);
      const ey = Math.min(y, H - 1 - y) / (H * 0.1);
      const edge = Math.max(0, 1 - Math.min(ex, ey));
      if (edge <= 0) continue;
      const m = edge * edge * 0.16;
      const pi = (y * W + x) * 4;
      parchment[pi] = Math.round(parchment[pi] * (1 - m) + 190 * m);
      parchment[pi + 1] = Math.round(parchment[pi + 1] * (1 - m) + 160 * m);
      parchment[pi + 2] = Math.round(parchment[pi + 2] * (1 - m) + 110 * m);
    }
  }

  // --- 3. Composite warm ink onto parchment ---
  const out = Buffer.alloc(W * H * 4);
  for (let i = 0; i < W * H; i++) {
    const pi = i * 4;
    const L =
      0.299 * cleaned[pi] + 0.587 * cleaned[pi + 1] + 0.114 * cleaned[pi + 2];
    // Soft ink amount: preserve stipple mid-grays
    let ink = (250 - L) / 250;
    if (ink < 0) ink = 0;
    if (ink > 1) ink = 1;
    // gentle contrast curve — keep light stipple visible but not harsh
    ink = Math.pow(ink, 0.92);

    const pr = parchment[pi],
      pg = parchment[pi + 1],
      pb = parchment[pi + 2];

    // Blend ink color: darker strokes use INK, mid use MID
    const deep = Math.min(1, ink * 1.35);
    const ir = INK[0] * deep + MID[0] * (1 - deep);
    const ig = INK[1] * deep + MID[1] * (1 - deep);
    const ib = INK[2] * deep + MID[2] * (1 - deep);

    // Multiply-ish blend so paper grain shows through light ink
    const a = ink;
    const mulR = (pr * ir) / 255;
    const mulG = (pg * ig) / 255;
    const mulB = (pb * ib) / 255;
    out[pi] = Math.round(pr * (1 - a) + ir * a * 0.72 + mulR * a * 0.28);
    out[pi + 1] = Math.round(pg * (1 - a) + ig * a * 0.72 + mulG * a * 0.28);
    out[pi + 2] = Math.round(pb * (1 - a) + ib * a * 0.72 + mulB * a * 0.28);
    out[pi + 3] = 255;
  }

  await sharp(out, { raw: { width: W, height: H, channels: 4 } })
    .jpeg({ quality: 94, mozjpeg: true })
    .toFile(OUT);

  console.log("wrote", OUT, W + "x" + H);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
