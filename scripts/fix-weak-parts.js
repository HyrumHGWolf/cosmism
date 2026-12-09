const fs = require("fs");
const path = require("path");
const sharp = require("sharp");
const potrace = require("potrace");
const { promisify } = require("util");
const tracePotrace = promisify(potrace.trace);

const SRC = "public/images/sheet-parts/source/poster-fullxfull.jpg";
const CROPS = "public/images/sheet-parts/crops";
const TRACED = "public/images/sheet-parts/traced";

const FIXES = [
  { id: "doorknob-beehive", box: [70, 1320, 360, 400], colorAware: true },
  { id: "baptismal-font", box: [760, 1220, 460, 360], colorAware: false },
  { id: "window-study", box: [1140, 1180, 260, 440], colorAware: false },
  { id: "masonry-detail", box: [400, 1360, 300, 340], colorAware: false },
  { id: "ornament", box: [1220, 1620, 380, 360], colorAware: true },
  { id: "floor-plan", box: [420, 1660, 860, 360], colorAware: false },
  { id: "inscription-stone", box: [1380, 1000, 620, 520], colorAware: false },
];

function despeckle(buf, W, H, minArea) {
  const visited = new Uint8Array(W * H);
  const out = Buffer.from(buf);
  const isInk = (i) => out[i] < 128;
  for (let i = 0; i < W * H; i++) {
    if (!isInk(i) || visited[i]) continue;
    const stack = [i];
    const cells = [];
    visited[i] = 1;
    while (stack.length) {
      const cur = stack.pop();
      cells.push(cur);
      const x = cur % W;
      const y = (cur / W) | 0;
      for (let dy = -1; dy <= 1; dy++) {
        for (let dx = -1; dx <= 1; dx++) {
          if (!dx && !dy) continue;
          const nx = x + dx,
            ny = y + dy;
          if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue;
          const ni = ny * W + nx;
          if (visited[ni] || !isInk(ni)) continue;
          visited[ni] = 1;
          stack.push(ni);
        }
      }
    }
    if (cells.length < minArea) for (const c of cells) out[c] = 255;
  }
  return out;
}

async function main() {
  for (const fix of FIXES) {
    const [l, t, w, h] = fix.box;
    const cropPath = path.join(CROPS, `${fix.id}.png`);
    await sharp(SRC).extract({ left: l, top: t, width: w, height: h }).png().toFile(cropPath);

    const meta = await sharp(cropPath).metadata();
    const scale = Math.max(1, 1200 / meta.width);
    const W = Math.round(meta.width * scale);
    const H = Math.round(meta.height * scale);

    let bin;
    if (fix.colorAware) {
      // Keep darker + more saturated pixels (bronze/gold details)
      const { data, info } = await sharp(cropPath)
        .resize(W, H, { kernel: "lanczos3" })
        .removeAlpha()
        .raw()
        .toBuffer({ resolveWithObject: true });
      bin = Buffer.alloc(W * H, 255);
      for (let i = 0, p = 0; i < W * H; i++, p += 3) {
        const r = data[p],
          g = data[p + 1],
          b = data[p + 2];
        const max = Math.max(r, g, b);
        const min = Math.min(r, g, b);
        const sat = max === 0 ? 0 : (max - min) / max;
        const v = (r + g + b) / 3;
        // parchment is light + low sat; ink/bronze is darker or warmer
        if (v < 150 || (sat > 0.12 && v < 200) || (r > g + 8 && r > b + 8 && v < 185)) {
          bin[i] = 0;
        }
      }
    } else {
      const { data } = await sharp(cropPath)
        .resize(W, H, { kernel: "lanczos3" })
        .greyscale()
        .normalise()
        .linear(2.4, -105)
        .threshold(140)
        .raw()
        .toBuffer({ resolveWithObject: true });
      bin = Buffer.alloc(W * H);
      for (let i = 0; i < W * H; i++) bin[i] = data[i] < 128 ? 0 : 255;
    }

    bin = despeckle(bin, W, H, 24);
    const maskPath = path.join(CROPS, `${fix.id}-mask.png`);
    await sharp(bin, { raw: { width: W, height: H, channels: 1 } })
      .png()
      .toFile(maskPath);

    let svg = await tracePotrace(maskPath, {
      color: "#1a1510",
      background: "transparent",
      threshold: 128,
      turdSize: 30,
      optTolerance: 0.2,
    });
    svg = svg.replace(
      /<svg[^>]*>/,
      `<svg role="img" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg">`
    );
    svg = svg.replace(/fill="black"/gi, 'fill="#1a1510"');
    const svgPath = path.join(TRACED, `${fix.id}.svg`);
    fs.writeFileSync(svgPath, svg);

    const raster = await sharp(svgPath, { density: 140 })
      .resize(500, 500, { fit: "inside" })
      .png()
      .toBuffer();
    const rm = await sharp(raster).metadata();
    await sharp({
      create: {
        width: 540,
        height: 540,
        channels: 3,
        background: { r: 243, g: 230, b: 201 },
      },
    })
      .composite([
        {
          input: raster,
          left: Math.floor((540 - rm.width) / 2),
          top: Math.floor((540 - rm.height) / 2),
        },
      ])
      .png()
      .toFile(path.join(TRACED, `${fix.id}-preview.png`));

    console.log("fixed", fix.id, `${W}x${H}`, "paths", (svg.match(/<path/g) || []).length);
  }
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
