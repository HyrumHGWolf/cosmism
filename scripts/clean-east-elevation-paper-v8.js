/**
 * East elevation: remove scan junk only (black void, top-right black triangle,
 * white scanner lip). Keep full canvas + paper geometry — no rectangular crop.
 */
const sharp = require("sharp");
const path = require("path");

const SRC = "public/images/east-elevation-source.webp";
const OUT = "public/images/east-elevation-paper-v8.png";
const DEBUG = "public/images/east-elevation-paper-v8-mask-debug.png";

function lum(data, i) {
  const o = i * 4;
  return 0.2126 * data[o] + 0.7152 * data[o + 1] + 0.0722 * data[o + 2];
}

function chroma(data, i) {
  const o = i * 4;
  return (
    Math.max(data[o], data[o + 1], data[o + 2]) -
    Math.min(data[o], data[o + 1], data[o + 2])
  );
}

function isScanBlack(data, i) {
  const o = i * 4;
  const r = data[o];
  const g = data[o + 1];
  const b = data[o + 2];
  const mx = Math.max(r, g, b);
  const mn = Math.min(r, g, b);
  // Near-black scanner void (allows slight blue cast from the bed).
  // Brown foxing is warmer / higher luma and is not flood-reachable from borders.
  if (mx <= 34) return true;
  // Very dark but slightly lifted JPEG fringe
  if (mx <= 42 && mx - mn <= 22 && 0.2126 * r + 0.7152 * g + 0.0722 * b < 30) {
    return true;
  }
  return false;
}

/** Neutral gray scanner chassis / edge strip (not warm parchment). */
function isScanGray(data, i) {
  const o = i * 4;
  const r = data[o];
  const g = data[o + 1];
  const b = data[o + 2];
  const mx = Math.max(r, g, b);
  const mn = Math.min(r, g, b);
  const L = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  // Cool/neutral mid-dark; parchment is warmer with higher chroma
  return L < 110 && mx - mn <= 10 && !(r > g + 8 && g >= b - 2);
}

function isScannerWhite(data, i, y) {
  // Only near the top bed — bright lip / glare (not warm mid-paper)
  if (y > 22) return false;
  const o = i * 4;
  const r = data[o];
  const g = data[o + 1];
  const b = data[o + 2];
  const L = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  const c = Math.max(r, g, b) - Math.min(r, g, b);
  // Cool scanner glare (blueish / neutral bright)
  if (L > 220 && b >= r - 2 && c < 40) return true;
  // Extreme top strip: warmer bright lip still counts
  if (y <= 3 && L > 235 && c < 45) return true;
  // Slightly lower: only very bright + relatively flat
  if (y <= 10 && L > 242 && c < 34) return true;
  return L > 232 && c < 28;
}

function isJunkSeed(data, i, x, y, W, H) {
  if (isScanBlack(data, i) || isScannerWhite(data, i, y)) return true;
  // Gray chassis only as an edge seed / edge-connected fringe (outer 3px)
  const onRim = x <= 2 || y <= 2 || x >= W - 3 || y >= H - 3;
  if (onRim && isScanGray(data, i)) return true;
  return false;
}

function isJunkFlood(data, i, x, y, W, H) {
  if (isScanBlack(data, i) || isScannerWhite(data, i, y)) return true;
  // Allow gray flood only near borders so we don't eat graphite in the drawing
  const nearRim = x <= 4 || y <= 4 || x >= W - 5 || y >= H - 5;
  if (nearRim && isScanGray(data, i)) return true;
  return false;
}

async function main() {
  const { data, info } = await sharp(SRC)
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const W = info.width;
  const H = info.height;
  const N = W * H;
  const mask = new Uint8Array(N); // 1 = non-paper junk

  // Seed flood from border pixels that look like scan junk
  const q = [];
  const push = (x, y) => {
    const i = y * W + x;
    if (mask[i]) return;
    if (isJunkSeed(data, i, x, y, W, H)) {
      mask[i] = 1;
      q.push(i);
    }
  };

  for (let x = 0; x < W; x++) {
    push(x, 0);
    push(x, H - 1);
  }
  for (let y = 0; y < H; y++) {
    push(0, y);
    push(W - 1, y);
  }

  // Flood through connected scan junk (black void, white lip, rim gray)
  const neigh = [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
  ];
  while (q.length) {
    const i = q.pop();
    const x = i % W;
    const y = (i / W) | 0;
    for (const [dx, dy] of neigh) {
      const nx = x + dx;
      const ny = y + dy;
      if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue;
      const ni = ny * W + nx;
      if (mask[ni]) continue;
      if (isJunkFlood(data, ni, nx, ny, W, H)) {
        mask[ni] = 1;
        q.push(ni);
      }
    }
  }

  // Light dilate (1px) so ragged void fringes clear without eating paper
  const dilate = new Uint8Array(mask);
  for (let y = 1; y < H - 1; y++) {
    for (let x = 1; x < W - 1; x++) {
      const i = y * W + x;
      if (mask[i]) continue;
      let hit = 0;
      for (const [dx, dy] of neigh) {
        if (mask[(y + dy) * W + (x + dx)]) {
          hit = 1;
          break;
        }
      }
      if (!hit) continue;
      // Only dilate into near-black / near-white fringe, never mid-tone paper
      const L = lum(data, i);
      const o = i * 4;
      const mx = Math.max(data[o], data[o + 1], data[o + 2]);
      const mn = Math.min(data[o], data[o + 1], data[o + 2]);
      const nearRim = x <= 5 || y <= 5 || x >= W - 6 || y >= H - 6;
      if (
        (mx <= 48 && mx - mn <= 24 && L < 36) ||
        (y < 24 && isScannerWhite(data, i, y)) ||
        (nearRim && isScanGray(data, i))
      ) {
        dilate[i] = 1;
      }
    }
  }

  let junk = 0;
  const out = Buffer.from(data);
  for (let i = 0; i < N; i++) {
    if (!dilate[i]) continue;
    junk++;
    const o = i * 4;
    out[o + 3] = 0; // transparent — page parchment shows through; paper silhouette kept
  }

  // Soften junk→paper boundary: feather alpha on paper edge pixels adjacent to junk
  for (let y = 1; y < H - 1; y++) {
    for (let x = 1; x < W - 1; x++) {
      const i = y * W + x;
      if (dilate[i]) continue;
      let n = 0;
      for (const [dx, dy] of neigh) {
        if (dilate[(y + dy) * W + (x + dx)]) n++;
      }
      if (n === 0) continue;
      const o = i * 4;
      // only feather dark fringe / bright lip remnants still marked as paper
      const L = lum(data, i);
      if (L < 55 || (L > 230 && y < 22)) {
        out[o + 3] = Math.max(0, 255 - n * 55);
      }
    }
  }

  await sharp(out, { raw: { width: W, height: H, channels: 4 } })
    .png()
    .toFile(OUT);

  // Debug mask visualization
  const dbg = Buffer.alloc(N * 4);
  for (let i = 0; i < N; i++) {
    const o = i * 4;
    if (dilate[i]) {
      dbg[o] = 255;
      dbg[o + 1] = 40;
      dbg[o + 2] = 40;
      dbg[o + 3] = 255;
    } else {
      dbg[o] = data[o];
      dbg[o + 1] = data[o + 1];
      dbg[o + 2] = data[o + 2];
      dbg[o + 3] = 255;
    }
  }
  await sharp(dbg, { raw: { width: W, height: H, channels: 4 } })
    .png()
    .toFile(DEBUG);

  // Sanity: TEMPLE. region and bottom paper still opaque
  const sampleOpaque = (x, y) => out[(y * W + x) * 4 + 3];
  console.log({
    out: path.resolve(OUT),
    size: `${W}x${H}`,
    junkPixels: junk,
    junkPct: ((junk / N) * 100).toFixed(2) + "%",
    alpha_TEMPLE_approx: sampleOpaque(580, 70),
    alpha_center: sampleOpaque((W / 2) | 0, (H / 2) | 0),
    alpha_bottom_mid_paperish: sampleOpaque(333, 970),
    alpha_bottom_void: sampleOpaque(50, 1010),
    alpha_TR_corner: sampleOpaque(W - 5, 5),
    alpha_top_mid: sampleOpaque(333, 2),
  });
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
