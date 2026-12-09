/**
 * Rematte TDW floorplan from JPG: key parchment (incl. yellowed corners /
 * edge vignette) to transparent; keep ink. Writes public/images/tdw/floorplan.png.
 */
const sharp = require("sharp");
const path = require("path");

const SRC = path.join("public", "images", "tdw", "floorplan.jpg");
const OUT = path.join("public", "images", "tdw", "floorplan.png");

function lum(r, g, b) {
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** Exterior / field parchment (including corner vignette). */
function isPaperFlood(r, g, b) {
  const L = lum(r, g, b);
  const mx = Math.max(r, g, b);
  const mn = Math.min(r, g, b);
  const warm = r >= g - 8 && g >= b - 10 && r - b >= 8;
  // Bright–mid parchment; corners are darker tan but still well above ink.
  if (warm && L >= 132) return true;
  // Soft mid paper with low ink contrast
  if (warm && L >= 118 && mx - mn <= 55) return true;
  return false;
}

async function main() {
  const { data: src, info } = await sharp(SRC)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const W = info.width;
  const H = info.height;
  const N = W * H;
  const paper = new Uint8Array(N);

  // Flood exterior parchment from the image border
  const visited = new Uint8Array(N);
  const q = [];
  const enqueue = (x, y) => {
    const k = y * W + x;
    if (visited[k]) return;
    visited[k] = 1;
    q.push(k);
  };
  for (let x = 0; x < W; x++) {
    enqueue(x, 0);
    enqueue(x, H - 1);
  }
  for (let y = 0; y < H; y++) {
    enqueue(0, y);
    enqueue(W - 1, y);
  }

  let qi = 0;
  while (qi < q.length) {
    const k = q[qi++];
    const i = k * 4;
    const r = src[i];
    const g = src[i + 1];
    const b = src[i + 2];
    if (!isPaperFlood(r, g, b)) continue;
    paper[k] = 1;
    const x = k % W;
    const y = (k / W) | 0;
    if (x + 1 < W) enqueue(x + 1, y);
    if (x > 0) enqueue(x - 1, y);
    if (y + 1 < H) enqueue(x, y + 1);
    if (y > 0) enqueue(x, y - 1);
  }

  const out = Buffer.alloc(N * 4);
  let inkPx = 0;
  let cleared = 0;

  for (let k = 0; k < N; k++) {
    const i = k * 4;
    const r = src[i];
    const g = src[i + 1];
    const b = src[i + 2];
    const L = lum(r, g, b);

    if (paper[k]) {
      out[i] = out[i + 1] = out[i + 2] = out[i + 3] = 0;
      cleared++;
      continue;
    }

    // Interior pockets of paper (rooms, etc.): key by brightness
    const warm = r >= g - 8 && g >= b - 10 && r - b >= 8;
    if (warm && L >= 155) {
      out[i] = out[i + 1] = out[i + 2] = out[i + 3] = 0;
      cleared++;
      continue;
    }

    // Ink strength vs light parchment: darker → more opaque
    const paperRef = 195;
    const strength = Math.max(0, paperRef - L);
    let a = Math.round(Math.min(255, (strength / 95) * 255));
    if (a < 18) {
      out[i] = out[i + 1] = out[i + 2] = out[i + 3] = 0;
      cleared++;
      continue;
    }
    if (a > 245) a = 255;

    out[i] = r;
    out[i + 1] = g;
    out[i + 2] = b;
    out[i + 3] = a;
    inkPx++;
  }

  // Final safety: wipe warm residual still touching the outer transparent field (1px)
  const kill = [];
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const i = (y * W + x) * 4;
      const a = out[i + 3];
      if (a === 0 || a >= 250) continue;
      const r = out[i];
      const g = out[i + 1];
      const b = out[i + 2];
      const L = lum(r, g, b);
      if (!(L > 125 && r >= g - 5 && g >= b - 5 && r - b >= 10)) continue;
      let nearT = false;
      for (let dy = -1; dy <= 1 && !nearT; dy++) {
        for (let dx = -1; dx <= 1; dx++) {
          if (!dx && !dy) continue;
          const nx = x + dx;
          const ny = y + dy;
          if (nx < 0 || ny < 0 || nx >= W || ny >= H) {
            nearT = true;
            break;
          }
          if (out[(ny * W + nx) * 4 + 3] === 0) {
            nearT = true;
            break;
          }
        }
      }
      if (nearT) kill.push(i);
    }
  }
  for (const i of kill) {
    out[i] = out[i + 1] = out[i + 2] = out[i + 3] = 0;
  }

  await sharp(out, { raw: { width: W, height: H, channels: 4 } })
    .png()
    .toFile(OUT);

  const sample = (x, y) => {
    const i = (y * W + x) * 4;
    return { r: out[i], g: out[i + 1], b: out[i + 2], a: out[i + 3] };
  };

  console.log({
    paperFlood: [...paper].filter(Boolean).length,
    cleared,
    inkPx,
    haloKilled: kill.length,
    TL: sample(0, 0),
    TR: sample(W - 1, 0),
    BL: sample(0, H - 1),
    BR: sample(W - 1, H - 1),
    midLeft: sample(0, (H / 2) | 0),
    center: sample((W / 2) | 0, (H / 2) | 0),
  });
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
