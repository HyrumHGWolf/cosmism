const fs = require("fs");
const svg = fs.readFileSync("public/images/east-elevation-traced.svg", "utf8");
const fills = [...svg.matchAll(/fill="([^"]+)"/g)].map((m) => m[1]);
const counts = {};
for (const f of fills) counts[f] = (counts[f] || 0) + 1;
console.log(counts);
console.log("head", svg.slice(0, 400));
console.log("sample path", svg.match(/<path[^/]*\/>/)?.[0]?.slice(0, 200));
