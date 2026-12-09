const fs = require("fs");
const sharp = require("sharp");
const ImageTracer = require("imagetracerjs");

async function main() {
  // Cleaner ink: crop torn bottom/edge noise, invert so ink is black fill on transparent
  const meta = await sharp("public/images/east-elevation-source.webp").metadata();
  const w = meta.width;
  const h = meta.height;

  // Crop away heavy distressed border / torn bottom (~4% margins, bottom 8%)
  const left = Math.round(w * 0.04);
  const top = Math.round(h * 0.03);
  const width = Math.round(w * 0.92);
  const height = Math.round(h * 0.88);

  await sharp("public/images/east-elevation-source.webp")
    .extract({ left, top, width, height })
    .resize(width * 2, height * 2, { kernel: "lanczos3" })
    .greyscale()
    .normalise()
    .linear(2.2, -100)
    .threshold(138)
    .png()
    .toFile("public/images/east-elevation-ink-clean.png");

  const { data, info } = await sharp("public/images/east-elevation-ink-clean.png")
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  // Make white background transparent in raw before tracing? Tracer uses colors.
  // Trace with 2 colors then strip white fills from SVG.
  const imagedata = { width: info.width, height: info.height, data };
  const options = {
    ltres: 0.5,
    qtres: 0.5,
    pathomit: 2,
    rightangleenhance: true,
    colorsampling: 0,
    numberofcolors: 2,
    mincolorratio: 0,
    colorquantcycles: 1,
    blurradius: 0,
    linefilter: false,
    strokewidth: 1,
    scale: 1,
    roundcoords: 1,
    viewbox: true,
    desc: false,
  };

  let svg = ImageTracer.imagedataToSVG(imagedata, options);

  // Drop near-white fills (background), keep dark ink fills
  svg = svg.replace(
    /<path[^>]*fill="rgb\(\s*(2[0-9]{2}|1[89]\d)\s*,\s*(2[0-9]{2}|1[89]\d)\s*,\s*(2[0-9]{2}|1[89]\d)\s*\)"[^>]*\/>/g,
    ""
  );
  svg = svg.replace(
    /<path[^>]*fill="#(?:f|e|d)[0-9a-f]{5}"[^>]*\/>/gi,
    ""
  );
  // Also remove white by checking rgb high values more loosely
  svg = svg.replace(/<path[^>]*fill="rgb\(([^)]+)\)"[^>]*\/>/g, (full, rgb) => {
    const [r, g, b] = rgb.split(",").map((n) => parseInt(n.trim(), 10));
    if (r > 180 && g > 180 && b > 180) return "";
    // unify ink color
    return full.replace(
      /fill="rgb\([^)]+\)"/,
      'fill="#1a1510"'
    );
  });

  // Ensure svg has sensible attrs
  svg = svg.replace(
    /<svg /,
    '<svg role="img" aria-label="Salt Lake Temple east elevation" '
  );

  fs.writeFileSync("public/images/east-elevation-traced.svg", svg);
  const paths = (svg.match(/<path/g) || []).length;
  console.log({
    bytes: svg.length,
    paths,
    viewBox: svg.match(/viewBox="[^"]+"/)?.[0],
  });
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
