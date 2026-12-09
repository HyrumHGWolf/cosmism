const sharp = require("sharp");

const SRC =
  "C:/Users/hyrum/.cursor/projects/c-Users-hyrum-cosmism/assets/temple-collage-paper-gen.jpg";
const REF = "public/images/east-elevation-paper.jpg";
const OUT = "public/images/temple-collage-paper.jpg";

function lum(r, g, b) {
  return 0.299 * r + 0.587 * g + 0.114 * b;
}
function clamp(v, a, b) {
  return Math.max(a, Math.min(b, v));
}

async function main() {
  const ref = await sharp(REF)
    .raw()
    .ensureAlpha()
    .toBuffer({ resolveWithObject: true });
  let pr = 0,
    pg = 0,
    pb = 0,
    pn = 0;
  let ir = 0,
    ig = 0,
    ib = 0,
    inn = 0;
  for (let i = 0; i < ref.data.length; i += ref.info.channels) {
    const L = lum(ref.data[i], ref.data[i + 1], ref.data[i + 2]);
    if (L > 175) {
      pr += ref.data[i];
      pg += ref.data[i + 1];
      pb += ref.data[i + 2];
      pn++;
    } else if (L < 85) {
      ir += ref.data[i];
      ig += ref.data[i + 1];
      ib += ref.data[i + 2];
      inn++;
    }
  }
  const paper = [pr / pn, pg / pn, pb / pn];
  const ink = [ir / Math.max(1, inn), ig / Math.max(1, inn), ib / Math.max(1, inn)];
  console.log("target paper", paper.map((x) => x.toFixed(1)));

  const meta = await sharp(SRC).metadata();
  // Keep a solid display size (~900px wide)
  const targetW = Math.min(900, meta.width);
  const { data, info } = await sharp(SRC)
    .resize({ width: targetW, withoutEnlargement: false, kernel: sharp.kernel.lanczos3 })
    .raw()
    .ensureAlpha()
    .toBuffer({ resolveWithObject: true });
  const { width: w, height: h, channels: c } = info;

  let sr = 0,
    sg = 0,
    sb = 0,
    sn = 0;
  for (let i = 0; i < data.length; i += c) {
    const L = lum(data[i], data[i + 1], data[i + 2]);
    if (L > 175) {
      sr += data[i];
      sg += data[i + 1];
      sb += data[i + 2];
      sn++;
    }
  }
  const sPaper = [sr / sn, sg / sn, sb / sn];
  console.log("src paper", sPaper.map((x) => x.toFixed(1)), w + "x" + h);

  for (let i = 0; i < data.length; i += c) {
    let r = data[i],
      g = data[i + 1],
      b = data[i + 2];
    const L = lum(r, g, b);
    const inkW = clamp((155 - L) / 105, 0, 1);
    const warm = (r + g) / 2 - b;
    const goldW =
      L > 95 && L < 195 && warm > 20 ? clamp((warm - 20) / 45, 0, 0.5) : 0;

    // Remap bright paper toward elevation parchment
    const paperR = paper[0] + (r - sPaper[0]) * 0.85;
    const paperG = paper[1] + (g - sPaper[1]) * 0.85;
    const paperB = paper[2] + (b - sPaper[2]) * 0.85;

    const inkR = ink[0] * 0.75 + r * 0.25;
    const inkG = ink[1] * 0.75 + g * 0.25;
    const inkB = ink[2] * 0.75 + b * 0.25;

    const goldR = paper[0] * 0.45 + 168 * 0.55;
    const goldG = paper[1] * 0.45 + 140 * 0.55;
    const goldB = paper[2] * 0.55 + 88 * 0.45;

    let outR = paperR * (1 - inkW) + inkR * inkW;
    let outG = paperG * (1 - inkW) + inkG * inkW;
    let outB = paperB * (1 - inkW) + inkB * inkW;
    outR = outR * (1 - goldW) + goldR * goldW;
    outG = outG * (1 - goldW) + goldG * goldW;
    outB = outB * (1 - goldW) + goldB * goldW;

    // Soft pull toward cook CSS parchment-mid #e8d5b0
    outR = outR * 0.9 + 232 * 0.1;
    outG = outG * 0.9 + 213 * 0.1;
    outB = outB * 0.9 + 176 * 0.1;

    data[i] = clamp(Math.round(outR), 0, 255);
    data[i + 1] = clamp(Math.round(outG), 0, 255);
    data[i + 2] = clamp(Math.round(outB), 0, 255);
  }

  // Gentle edge aging
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const nx = (x / (w - 1)) * 2 - 1;
      const ny = (y / (h - 1)) * 2 - 1;
      const edge = Math.max(Math.abs(nx), Math.abs(ny));
      const v = clamp((edge - 0.75) / 0.25, 0, 1);
      if (v <= 0) continue;
      const i = (y * w + x) * c;
      const shade = 1 - v * 0.12;
      data[i] = clamp(Math.round(data[i] * shade - v * 5), 0, 255);
      data[i + 1] = clamp(Math.round(data[i + 1] * shade - v * 9), 0, 255);
      data[i + 2] = clamp(Math.round(data[i + 2] * shade - v * 12), 0, 255);
    }
  }

  await sharp(data, { raw: { width: w, height: h, channels: c } })
    .jpeg({ quality: 92, mozjpeg: true })
    .toFile(OUT);
  console.log("wrote", OUT);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
