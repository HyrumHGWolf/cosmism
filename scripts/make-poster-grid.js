const sharp = require("sharp");

async function main() {
  const base = await sharp(
    "public/images/sheet-parts/source/poster-fullxfull.jpg"
  )
    .resize(1024, 1024)
    .png()
    .toBuffer();

  let lines = "";
  for (let i = 0; i <= 1024; i += 64) {
    lines += `<line x1="${i}" y1="0" x2="${i}" y2="1024" stroke="red" stroke-width="1" opacity="0.45"/>`;
    lines += `<line x1="0" y1="${i}" x2="1024" y2="${i}" stroke="red" stroke-width="1" opacity="0.45"/>`;
    if (i % 128 === 0) {
      lines += `<text x="${i + 2}" y="14" font-size="11" fill="#c00" font-family="monospace">${i}</text>`;
      lines += `<text x="2" y="${i + 14}" font-size="11" fill="#c00" font-family="monospace">${i}</text>`;
    }
  }
  const svg = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024">${lines}</svg>`
  );
  await sharp(base)
    .composite([{ input: svg }])
    .jpeg({ quality: 92 })
    .toFile("public/images/sheet-parts/source/poster-grid.jpg");
  console.log("grid ready");
}

main();
