const fs = require("fs");
const path = "public/images/east-elevation-traced.svg";
let svg = fs.readFileSync(path, "utf8");
svg = svg.replace(
  /<svg([^>]*)>/,
  '<svg role="img" aria-label="Salt Lake Temple east elevation" width="1226" height="1802" viewBox="0 0 1226 1802" preserveAspectRatio="xMidYMid meet" version="1.1" xmlns="http://www.w3.org/2000/svg">'
);
fs.writeFileSync(path, svg);
console.log("fixed attrs");
