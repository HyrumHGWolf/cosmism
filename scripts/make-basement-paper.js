/**
 * Basement floor plan → aged parchment matching east-elevation-paper.
 * Prefer AI-cleaned gen (no labels); fall back to source+heal.
 * Paper field from heavily blurred elevation (foxing without ghost lines).
 */
const sharp = require("sharp");
const fs = require("fs");

const SRC = "public/images/basement-floor-source.png";
const ELEV = "public/images/east-elevation-paper-v6.jpg";
const GEN =
  "C:/Users/hyrum/.cursor/projects/c-Users-hyrum-cosmism/assets/basement-floor-paper-gen.jpg";
const OUT = "public/images/basement-floor-paper.jpg";
const OUT_V = "public/images/basement-floor-paper-v1.jpg";

function erode(src, W, H, r) {
  const out = new Uint8Array(W * H);
  for (let y = r; y < H - r; y++) {
    for (let x = r; x < W - r; x++) {
      if (!src[y * W + x]) continue;
      let ok = 1;
      outer: for (let dy = -r; dy <= r; dy++) {
        for (let dx = -r; dx <= r; dx++) {
          if (!src[(y + dy) * W + (x + dx)]) {
            ok = 0;
            break outer;
          }
        }
      }
      out[y * W + x] = ok;
    }
  }
  return out;
}

function dilate(src, W, H, r) {
  const out = new Uint8Array(W * H);
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      if (!src[y * W + x]) continue;
      for (let dy = -r; dy <= r; dy++) {
        for (let dx = -r; dx <= r; dx++) {
          const nx = x + dx;
          const ny = y + dy;
          if (nx >= 0 && ny >= 0 && nx < W && ny < H) out[ny * W + nx] = 1;
        }
      }
    }
  }
  return out;
}

function heal(grey, mask, W, H, radius = 8) {
  const out = Buffer.from(grey);
  let paperSum = 0;
  let paperN = 0;
  for (let i = 0; i < W * H; i += 9) {
    if (mask[i]) continue;
    if (grey[i] > 155) {
      paperSum += grey[i];
      paperN++;
    }
  }
  const mean = paperN ? paperSum / paperN : 200;

  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const i = y * W + x;
      if (!mask[i]) continue;
      let sum = 0;
      let n = 0;
      for (let dy = -radius; dy <= radius; dy++) {
        for (let dx = -radius; dx <= radius; dx++) {
          const nx = x + dx;
          const ny = y + dy;
          if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue;
          const ni = ny * W + nx;
          if (mask[ni]) continue;
          if (grey[ni] > 150) {
            sum += grey[ni];
            n++;
          }
        }
      }
      const base = n > 6 ? sum / n : mean;
      const grain = ((x * 17 + y * 31) % 5) - 2;
      out[i] = Math.max(0, Math.min(255, Math.round(base + grain)));
    }
  }
  return out;
}

async function buildPaperField(W, H) {
  // Heavy blur → parchment tone/foxing only, no elevation line ghosting
  const elev = await sharp(ELEV)
    .resize(W, H, { fit: "cover" })
    .blur(48)
    .modulate({ brightness: 1.08, saturation: 0.85 })
    .raw()
    .toBuffer();

  const out = Buffer.alloc(W * H * 3);
  for (let i = 0; i < W * H; i++) {
    const x = i % W;
    const y = (i / W) | 0;
    // Mix blurred elev with cream targets from elevation margins
    let r = elev[i * 3] * 0.45 + 243 * 0.55;
    let g = elev[i * 3 + 1] * 0.45 + 229 * 0.55;
    let b = elev[i * 3 + 2] * 0.45 + 201 * 0.55;

    // Soft vignette / edge aging
    const ex = Math.min(x / (W * 0.45), (W - 1 - x) / (W * 0.45), 1);
    const ey = Math.min(y / (H * 0.45), (H - 1 - y) / (H * 0.45), 1);
    const edge = Math.pow(1 - Math.min(ex, ey), 2.2) * 0.14;
    r = r * (1 - edge) + 200 * edge;
    g = g * (1 - edge) + 180 * edge;
    b = b * (1 - edge) + 150 * edge;

    // Gentle fox spots
    const spot = Math.max(
      0,
      Math.sin(x * 0.041 + 0.7) * Math.sin(y * 0.033 - 1.2) - 0.78
    );
    r -= spot * 32;
    g -= spot * 26;
    b -= spot * 18;

    // Fiber grain
    const n = ((x * 19 + y * 53) % 9) - 4;
    r += n;
    g += n * 0.9;
    b += n * 0.7;

    out[i * 3] = Math.max(0, Math.min(255, Math.round(r)));
    out[i * 3 + 1] = Math.max(0, Math.min(255, Math.round(g)));
    out[i * 3 + 2] = Math.max(0, Math.min(255, Math.round(b)));
  }
  return out;
}

async function inkFromGen(W, H) {
  // Gen is already cream-on-parchment-ish; extract dark lines as alpha weight
  const { data } = await sharp(GEN)
    .resize(W, H, { fit: "fill", kernel: "lanczos3" })
    .greyscale()
    .normalise()
    .raw()
    .toBuffer({ resolveWithObject: true });

  // Soft ink weight 0..1
  const ink = new Float32Array(W * H);
  for (let i = 0; i < W * H; i++) {
    const v = data[i];
    // Paper ~200+, ink ~0-80. Keep mid greys as light hatch.
    const t = Math.max(0, Math.min(1, (175 - v) / 155));
    ink[i] = Math.pow(t, 1.15);
  }
  return ink;
}

async function inkFromSourceCleaned(W, H, sw, sh) {
  const SCALE = W / sw;
  const { data: grey0 } = await sharp(SRC)
    .resize(W, H, { kernel: "lanczos3" })
    .greyscale()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const bin = new Uint8Array(W * H);
  for (let i = 0; i < W * H; i++) bin[i] = grey0[i] < 118 ? 1 : 0;
  const thick = dilate(erode(bin, W, H, 2), W, H, 2);

  const wipe = new Uint8Array(W * H);
  const rects = [
    [250, 0, 520, 58],
    [170, 72, 345, 138],
    [248, 302, 405, 358],
    [348, 145, 412, 365],
    [475, 145, 690, 275],
    [475, 295, 690, 425],
    [465, 438, 710, 492],
    [305, 462, 455, 508],
    [0, 185, 42, 365],
    [708, 185, 751, 365],
    [240, 498, 530, 525],
  ];
  for (const [x0, y0, x1, y1] of rects) {
    const L = Math.round(x0 * SCALE);
    const T = Math.round(y0 * SCALE);
    const R = Math.round(x1 * SCALE);
    const B = Math.round(y1 * SCALE);
    for (let y = Math.max(0, T); y < Math.min(H, B); y++) {
      for (let x = Math.max(0, L); x < Math.min(W, R); x++) {
        const i = y * W + x;
        if (thick[i]) continue;
        if (grey0[i] < 160) wipe[i] = 1;
      }
    }
  }

  const cleaned = heal(grey0, wipe, W, H, 10);
  const ink = new Float32Array(W * H);
  for (let i = 0; i < W * H; i++) {
    const v = cleaned[i];
    const t = Math.max(0, Math.min(1, (175 - v) / 155));
    ink[i] = Math.pow(t, 1.2);
  }
  return ink;
}

async function main() {
  const useGen = fs.existsSync(GEN);
  // Output size: prefer gen native aspect upscaled, else source*3
  let W;
  let H;
  let ink;

  if (useGen) {
    const gm = await sharp(GEN).metadata();
    // Upscale gen for crisp display (~2x)
    W = gm.width * 2;
    H = gm.height * 2;
    ink = await inkFromGen(W, H);
    console.log("using gen ink", { W, H });
  } else {
    const sm = await sharp(SRC).metadata();
    W = sm.width * 3;
    H = sm.height * 3;
    ink = await inkFromSourceCleaned(W, H, sm.width, sm.height);
    console.log("using source ink", { W, H });
  }

  const paper = await buildPaperField(W, H);
  const inkCol = { r: 30, g: 24, b: 18 };
  const rgb = Buffer.alloc(W * H * 3);

  for (let i = 0; i < W * H; i++) {
    const w = Math.max(0, Math.min(1, ink[i]));
    const r = Math.round(paper[i * 3] * (1 - w) + inkCol.r * w);
    const g = Math.round(paper[i * 3 + 1] * (1 - w) + inkCol.g * w);
    const b = Math.round(paper[i * 3 + 2] * (1 - w) + inkCol.b * w);
    rgb[i * 3] = r;
    rgb[i * 3 + 1] = g;
    rgb[i * 3 + 2] = b;
  }

  const jpeg = await sharp(rgb, { raw: { width: W, height: H, channels: 3 } })
    .sharpen({ sigma: 0.6, m1: 0.75, m2: 0.35 })
    .jpeg({ quality: 93, mozjpeg: true })
    .toBuffer();

  fs.writeFileSync(OUT, jpeg);
  fs.writeFileSync(OUT_V, jpeg);

  // Tone sample
  const check = await sharp(jpeg).stats();
  console.log({
    out: OUT,
    bytes: jpeg.length,
    W,
    H,
    mean: check.channels.map((c) => Math.round(c.mean)),
  });
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
