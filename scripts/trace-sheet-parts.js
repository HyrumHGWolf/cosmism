/**
 * Crop every poster section, optionally prefer high-res originals,
 * polish + trace each into a transparent SVG (+ PNG preview).
 */
const fs = require("fs");
const path = require("path");
const sharp = require("sharp");
const ImageTracer = require("imagetracerjs");
const potrace = require("potrace");
const { promisify } = require("util");
const tracePotrace = promisify(potrace.trace);

const ROOT = path.join("public", "images", "sheet-parts");
const SRC = path.join(ROOT, "source");
const CROPS = path.join(ROOT, "crops");
const TRACED = path.join(ROOT, "traced");

for (const d of [CROPS, TRACED]) fs.mkdirSync(d, { recursive: true });

/** Poster is 2048². Boxes are [left, top, width, height] in poster space. */
const POSTER_PARTS = [
  // High-res archive originals (Church History / Piercy)
  {
    id: "south-elevation-archive",
    label: "South elevation, Truman O. Angell archive",
    preferSource: "angell-south-elevation.jpg",
    box: null,
  },
  {
    id: "east-elevation-archive",
    label: "East elevation, Truman O. Angell archive",
    preferSource: "angell-east-elevation.jpg",
    box: null,
  },
  {
    id: "basement-plan-archive",
    label: "Basement floor plan, Angell archive",
    preferSource: "angell-basement-plan.jpg",
    box: null,
  },
  {
    id: "footings-plan-archive",
    label: "Footings plan, Angell archive",
    preferSource: "angell-footings-plan.jpg",
    box: null,
  },
  {
    id: "piercy-engraving",
    label: "Piercy / Ward temple engraving (1854)",
    preferSource: "piercy-temple-engraving.jpg",
    box: null,
  },
  // Poster collage crops (refined from quadrant maps)
  {
    id: "principal-elevation",
    label: "Principal elevation from collage (with Moroni + height marks)",
    box: [40, 140, 980, 1280],
  },
  {
    id: "tower-detail",
    label: "Tower detail, Moroni on sphere",
    box: [880, 160, 340, 720],
  },
  {
    id: "longitudinal-section",
    label: "Longitudinal section (interior cutaway)",
    box: [1120, 70, 860, 780],
  },
  {
    id: "proportion-diagrams",
    label: "Proportion / geometry diagrams",
    box: [980, 700, 420, 380],
  },
  {
    id: "inscription-stone",
    label: "Holiness to the Lord inscription stone",
    box: [1320, 980, 680, 560],
  },
  {
    id: "baptismal-font",
    label: "Baptismal font on twelve oxen",
    box: [700, 1240, 520, 400],
  },
  {
    id: "window-study",
    label: "Gothic window study",
    box: [1080, 1180, 300, 500],
  },
  {
    id: "doorknob-beehive",
    label: "Beehive doorknob medallion",
    box: [60, 1360, 340, 360],
  },
  {
    id: "masonry-detail",
    label: "Masonry / stonework detail",
    box: [380, 1380, 320, 320],
  },
  {
    id: "floor-plan",
    label: "Floor plan from collage",
    box: [380, 1640, 900, 380],
  },
  {
    id: "ornament",
    label: "Decorative ornament / finial motif",
    box: [1180, 1640, 420, 340],
  },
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
          const nx = x + dx;
          const ny = y + dy;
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

function dilate1(src, W, H) {
  const out = Buffer.alloc(W * H, 255);
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      let ink = false;
      outer: for (let dy = -1; dy <= 1; dy++) {
        for (let dx = -1; dx <= 1; dx++) {
          const nx = x + dx;
          const ny = y + dy;
          if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue;
          if (src[ny * W + nx] < 128) {
            ink = true;
            break outer;
          }
        }
      }
      out[y * W + x] = ink ? 0 : 255;
    }
  }
  return out;
}

function bridgeShort(src, W, H, maxGap) {
  const out = Buffer.from(src);
  for (let y = 0; y < H; y++) {
    let paperStart = -1;
    let run = 0;
    for (let x = 0; x <= W; x++) {
      const ink = x < W && src[y * W + x] < 128;
      if (!ink) {
        if (paperStart < 0) paperStart = x;
        run++;
      } else {
        if (
          paperStart > 0 &&
          run > 0 &&
          run <= maxGap &&
          src[y * W + (paperStart - 1)] < 128
        ) {
          for (let px = paperStart; px < paperStart + run; px++) out[y * W + px] = 0;
        }
        paperStart = -1;
        run = 0;
      }
    }
  }
  for (let x = 0; x < W; x++) {
    let paperStart = -1;
    let run = 0;
    for (let y = 0; y <= H; y++) {
      const ink = y < H && src[y * W + x] < 128;
      if (!ink) {
        if (paperStart < 0) paperStart = y;
        run++;
      } else {
        if (
          paperStart > 0 &&
          run > 0 &&
          run <= maxGap &&
          src[(paperStart - 1) * W + x] < 128
        ) {
          for (let py = paperStart; py < paperStart + run; py++) out[py * W + x] = 0;
        }
        paperStart = -1;
        run = 0;
      }
    }
  }
  return out;
}

async function prepareInk(inputPath, outMaskPath) {
  const meta = await sharp(inputPath).metadata();
  // Upscale small crops for cleaner tracing
  const targetW = Math.max(meta.width, 1200);
  const scale = targetW / meta.width;
  const W = Math.round(meta.width * scale);
  const H = Math.round(meta.height * scale);

  const { data } = await sharp(inputPath)
    .resize(W, H, { kernel: "lanczos3" })
    .greyscale()
    .normalise()
    .linear(2.35, -100)
    .threshold(142)
    .raw()
    .toBuffer({ resolveWithObject: true });

  let bin = Buffer.alloc(W * H);
  for (let i = 0; i < W * H; i++) bin[i] = data[i] < 128 ? 0 : 255;

  // margin wipe
  const m = Math.max(2, Math.floor(Math.min(W, H) * 0.01));
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      if (x < m || y < m || x >= W - m || y >= H - m) bin[y * W + x] = 255;
    }
  }

  bin = despeckle(bin, W, H, 28);
  bin = dilate1(bin, W, H);
  bin = bridgeShort(bin, W, H, 3);
  bin = despeckle(bin, W, H, 40);

  await sharp(bin, { raw: { width: W, height: H, channels: 1 } })
    .png()
    .toFile(outMaskPath);

  return { W, H, maskPath: outMaskPath };
}

async function traceMask(maskPath, W, H, outSvgPath) {
  // Prefer potrace for continuous contours; fall back to imagetracer
  let svg;
  try {
    svg = await tracePotrace(maskPath, {
      color: "#1a1510",
      background: "transparent",
      threshold: 128,
      turdSize: 35,
      optTolerance: 0.2,
      turnPolicy: "majority",
    });
  } catch {
    const rgba = await sharp(maskPath)
      .ensureAlpha()
      .raw()
      .toBuffer({ resolveWithObject: true });
    svg = ImageTracer.imagedataToSVG(
      { width: rgba.info.width, height: rgba.info.height, data: rgba.data },
      {
        ltres: 0.45,
        qtres: 0.45,
        pathomit: 8,
        rightangleenhance: true,
        colorsampling: 0,
        numberofcolors: 2,
        mincolorratio: 0,
        colorquantcycles: 1,
        linefilter: true,
        strokewidth: 0,
        scale: 1,
        roundcoords: 1,
        viewbox: true,
        desc: false,
      }
    );
    svg = svg.replace(/<path[^>]*fill="rgb\(([^)]+)\)"[^>]*\/>/g, (full, rgb) => {
      const [r, g, b] = rgb.split(",").map((n) => parseInt(n.trim(), 10));
      if (r > 160 && g > 160 && b > 160) return "";
      const d = full.match(/ d="([^"]+)"/)?.[1] || "";
      return `<path fill="#1a1510" d="${d}"/>`;
    });
  }

  svg = svg.replace(
    /<svg[^>]*>/,
    `<svg role="img" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg">`
  );
  svg = svg.replace(/fill="black"/gi, 'fill="#1a1510"');
  svg = svg.replace(/>\s+</g, "><");
  fs.writeFileSync(outSvgPath, svg);
  return (svg.match(/<path/g) || []).length;
}

async function previewOnParchment(svgPath, outPng, size = 480) {
  const raster = await sharp(svgPath, { density: 140 })
    .resize(size, size, { fit: "inside" })
    .png()
    .toBuffer();
  const meta = await sharp(raster).metadata();
  await sharp({
    create: {
      width: size + 40,
      height: size + 40,
      channels: 3,
      background: { r: 243, g: 230, b: 201 },
    },
  })
    .composite([
      {
        input: raster,
        left: Math.floor((size + 40 - meta.width) / 2),
        top: Math.floor((size + 40 - meta.height) / 2),
      },
    ])
    .png()
    .toFile(outPng);
}

async function main() {
  const posterPath = path.join(SRC, "poster-fullxfull.jpg");
  const posterMeta = await sharp(posterPath).metadata();
  console.log("poster", posterMeta.width, posterMeta.height);

  const manifest = [];

  for (const part of POSTER_PARTS) {
    console.log("\n→", part.id);
    const cropPath = path.join(CROPS, `${part.id}.png`);
    const maskPath = path.join(CROPS, `${part.id}-mask.png`);
    const svgPath = path.join(TRACED, `${part.id}.svg`);
    const previewPath = path.join(TRACED, `${part.id}-preview.png`);

    let inputPath;
    if (part.preferSource && fs.existsSync(path.join(SRC, part.preferSource))) {
      inputPath = path.join(SRC, part.preferSource);
      console.log("  using archive source", part.preferSource);
      // still save a normalized crop copy
      await sharp(inputPath)
        .png()
        .toFile(cropPath);
    } else if (part.box) {
      let [l, t, w, h] = part.box;
      // clamp
      l = Math.max(0, l);
      t = Math.max(0, t);
      w = Math.min(w, posterMeta.width - l);
      h = Math.min(h, posterMeta.height - t);
      await sharp(posterPath)
        .extract({ left: l, top: t, width: w, height: h })
        .png()
        .toFile(cropPath);
      inputPath = cropPath;
      console.log("  cropped", { l, t, w, h });
    } else {
      console.log("  SKIP no source");
      continue;
    }

    const { W, H } = await prepareInk(inputPath, maskPath);
    const paths = await traceMask(maskPath, W, H, svgPath);
    await previewOnParchment(svgPath, previewPath, 520);

    const entry = {
      id: part.id,
      label: part.label,
      width: W,
      height: H,
      paths,
      crop: `/images/sheet-parts/crops/${part.id}.png`,
      svg: `/images/sheet-parts/traced/${part.id}.svg`,
      preview: `/images/sheet-parts/traced/${part.id}-preview.png`,
      source: part.preferSource
        ? `archive:${part.preferSource}`
        : "poster-crop",
    };
    manifest.push(entry);
    console.log("  traced paths=", paths, `${W}x${H}`);
  }

  fs.writeFileSync(
    path.join(ROOT, "manifest.json"),
    JSON.stringify({ generatedAt: new Date().toISOString(), parts: manifest }, null, 2)
  );

  // Build a simple HTML review sheet
  const cards = manifest
    .map(
      (p) => `<figure class="card">
  <img src="${p.preview}" alt="${p.label}" />
  <figcaption><strong>${p.id}</strong><br/>${p.label}<br/><span>${p.width}×${p.height} · ${p.paths} paths · ${p.source}</span></figcaption>
</figure>`
    )
    .join("\n");

  const html = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"/><title>Sheet parts</title>
<style>
  body{margin:0;padding:2rem;background:#e8d5b0;font-family:Georgia,serif;color:#1a1510}
  h1{font-weight:600;letter-spacing:.04em}
  .grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:1.5rem}
  .card{margin:0;background:rgba(255,255,255,.25);padding:1rem}
  .card img{width:100%;height:auto;display:block;background:#f3e6c9}
  figcaption{margin-top:.75rem;font-size:.9rem;line-height:1.35}
  figcaption span{opacity:.7;font-size:.8rem}
</style></head><body>
<h1>Temple sheet parts, traced objects</h1>
<p>${manifest.length} objects from poster + Angell archive sources.</p>
<div class="grid">${cards}</div>
</body></html>`;
  fs.writeFileSync(path.join(ROOT, "index.html"), html);
  console.log("\nDone.", manifest.length, "parts →", path.join(ROOT, "manifest.json"));
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
