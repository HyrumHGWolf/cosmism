const fs = require("fs");
const sharp = require("sharp");
const ImageTracer = require("imagetracerjs");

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

function dilate1(src, W, H) {
  const out = Buffer.alloc(W * H, 255);
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      let ink = false;
      outer: for (let dy = -1; dy <= 1; dy++) {
        for (let dx = -1; dx <= 1; dx++) {
          const nx = x + dx,
            ny = y + dy;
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
          for (let px = paperStart; px < paperStart + run; px++) {
            out[y * W + px] = 0;
          }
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
          for (let py = paperStart; py < paperStart + run; py++) {
            out[py * W + x] = 0;
          }
        }
        paperStart = -1;
        run = 0;
      }
    }
  }
  return out;
}

async function main() {
  const src = "public/images/east-elevation-source.webp";
  const meta = await sharp(src).metadata();
  const w = meta.width;
  const h = meta.height;

  const left = Math.round(w * 0.05);
  const top = Math.round(h * 0.04);
  const width = Math.round(w * 0.9);
  const height = Math.round(h * 0.86);
  const scale = 3;
  const W = width * scale;
  const H = height * scale;

  const { data } = await sharp(src)
    .extract({ left, top, width, height })
    .resize(W, H, { kernel: "lanczos3" })
    .greyscale()
    .normalise()
    .linear(2.4, -105)
    .threshold(140)
    .raw()
    .toBuffer({ resolveWithObject: true });

  let bin = Buffer.alloc(W * H);
  for (let i = 0; i < W * H; i++) bin[i] = data[i] < 128 ? 0 : 255;

  const wipe = (x0, y0, x1, y1) => {
    for (let y = Math.max(0, y0); y < Math.min(H, y1); y++) {
      for (let x = Math.max(0, x0); x < Math.min(W, x1); x++) {
        bin[y * W + x] = 255;
      }
    }
  };

  // TEMPLE. label (top-right)
  wipe(Math.floor(W * 0.68), 0, W, Math.floor(H * 0.095));
  // top-left fringe / ghosts
  wipe(0, 0, Math.floor(W * 0.16), Math.floor(H * 0.07));
  const m = Math.floor(Math.min(W, H) * 0.014);
  wipe(0, 0, m, H);
  wipe(W - m, 0, W, H);
  wipe(0, 0, W, m);
  wipe(0, H - m, W, H);

  // Remove random specs
  bin = despeckle(bin, W, H, 40);

  // Mild connect: unify neighbors, bridge short axial gaps, unify again
  bin = dilate1(bin, W, H);
  bin = bridgeShort(bin, W, H, 4);
  bin = bridgeShort(bin, W, H, 4);
  bin = despeckle(bin, W, H, 50);

  wipe(Math.floor(W * 0.68), 0, W, Math.floor(H * 0.095));
  wipe(0, 0, Math.floor(W * 0.16), Math.floor(H * 0.07));

  await sharp(bin, { raw: { width: W, height: H, channels: 1 } })
    .png()
    .toFile("public/images/east-elevation-ink-clean.png");

  const rgba = await sharp("public/images/east-elevation-ink-clean.png")
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  let svg = ImageTracer.imagedataToSVG(
    { width: rgba.info.width, height: rgba.info.height, data: rgba.data },
    {
      ltres: 0.4,
      qtres: 0.4,
      pathomit: 10,
      rightangleenhance: true,
      colorsampling: 0,
      numberofcolors: 2,
      mincolorratio: 0,
      colorquantcycles: 1,
      blurradius: 0,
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
    const nums = d.match(/-?\d+\.?\d*/g) || [];
    if (nums.length < 28) return "";
    let minX = Infinity,
      minY = Infinity,
      maxX = -Infinity,
      maxY = -Infinity;
    for (let i = 0; i + 1 < nums.length; i += 2) {
      minX = Math.min(minX, nums[i]);
      maxX = Math.max(maxX, nums[i]);
      minY = Math.min(minY, nums[i + 1]);
      maxY = Math.max(maxY, nums[i + 1]);
    }
    if (minY < H * 0.1 && minX > W * 0.65) return "";
    if (maxY < H * 0.08 && maxX < W * 0.18) return "";
    if (maxX - minX < 8 && maxY - minY < 8) return "";
    return `<path fill="#1a1510" d="${d}"/>`;
  });

  svg = svg.replace(
    /<svg[^>]*>/,
    `<svg role="img" aria-label="Salt Lake Temple east elevation" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg">`
  );
  svg = svg.replace(/>\s+</g, "><");

  fs.writeFileSync("public/images/east-elevation-traced.svg", svg);
  console.log({
    W,
    H,
    paths: (svg.match(/<path/g) || []).length,
    bytes: svg.length,
  });

  const raster = await sharp("public/images/east-elevation-traced.svg", {
    density: 110,
  })
    .resize(500)
    .png()
    .toBuffer();

  await sharp({
    create: {
      width: 540,
      height: 800,
      channels: 3,
      background: { r: 243, g: 230, b: 201 },
    },
  })
    .composite([{ input: raster, gravity: "center" }])
    .png()
    .toFile("public/images/east-elevation-polish-preview.png");
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
