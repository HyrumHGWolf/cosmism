const fs = require("fs");
const sharp = require("sharp");
const potrace = require("potrace");
const { promisify } = require("util");
const trace = promisify(potrace.trace);

async function main() {
  const box = { left: 270, top: 1160, width: 400, height: 400 };
  await sharp("public/images/sheet-parts/source/poster-fullxfull.jpg")
    .extract(box)
    .png()
    .toFile("public/images/sheet-parts/crops/doorknob-beehive.png");

  const meta = await sharp(
    "public/images/sheet-parts/crops/doorknob-beehive.png"
  ).metadata();
  const W = 1200;
  const H = Math.round(meta.height * (1200 / meta.width));
  const { data } = await sharp(
    "public/images/sheet-parts/crops/doorknob-beehive.png"
  )
    .resize(W, H)
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  const bin = Buffer.alloc(W * H, 255);
  for (let i = 0, p = 0; i < W * H; i++, p += 3) {
    const r = data[p],
      g = data[p + 1],
      b = data[p + 2];
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const sat = max === 0 ? 0 : (max - min) / max;
    const v = (r + g + b) / 3;
    if (v < 155 || (sat > 0.1 && v < 205) || (r > g + 5 && r > b + 5 && v < 190)) {
      bin[i] = 0;
    }
  }

  await sharp(bin, { raw: { width: W, height: H, channels: 1 } })
    .png()
    .toFile("public/images/sheet-parts/crops/doorknob-beehive-mask.png");

  let svg = await trace(
    "public/images/sheet-parts/crops/doorknob-beehive-mask.png",
    {
      color: "#1a1510",
      background: "transparent",
      threshold: 128,
      turdSize: 25,
      optTolerance: 0.2,
    }
  );
  svg = svg.replace(
    /<svg[^>]*>/,
    `<svg role="img" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg">`
  );
  fs.writeFileSync("public/images/sheet-parts/traced/doorknob-beehive.svg", svg);

  const raster = await sharp(
    "public/images/sheet-parts/traced/doorknob-beehive.svg",
    { density: 140 }
  )
    .resize(480, 480, { fit: "inside" })
    .png()
    .toBuffer();
  const rm = await sharp(raster).metadata();
  await sharp({
    create: {
      width: 520,
      height: 520,
      channels: 3,
      background: { r: 243, g: 230, b: 201 },
    },
  })
    .composite([
      {
        input: raster,
        left: Math.floor((520 - rm.width) / 2),
        top: Math.floor((520 - rm.height) / 2),
      },
    ])
    .png()
    .toFile("public/images/sheet-parts/traced/doorknob-beehive-preview.png");

  console.log("doorknob ok", W, H, (svg.match(/<path/g) || []).length);
}

main();
