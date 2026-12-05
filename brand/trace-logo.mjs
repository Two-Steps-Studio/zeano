import sharp from 'sharp';
import potrace from 'potrace';
import { writeFileSync } from 'node:fs';

const src = process.argv[2];
const img = sharp(src).flatten({ background: '#ffffff' }).greyscale();
const { data, info } = await img.raw().toBuffer({ resolveWithObject: true });
let x0 = info.width, y0 = info.height, x1 = 0, y1 = 0;
for (let y = 0; y < info.height; y++) for (let x = 0; x < info.width; x++) {
  if (data[y * info.width + x] < 128) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
}
const w = x1 - x0 + 1, h = y1 - y0 + 1;
console.log('bbox', x0, y0, w, h);
const crop = await sharp(src).flatten({ background: '#ffffff' }).greyscale()
  .extract({ left: x0, top: y0, width: w, height: h }).resize({ width: w * 2 }).png().toBuffer();
potrace.trace(crop, { threshold: 128, turdSize: 40, optTolerance: 0.3, alphaMax: 1, color: 'currentColor', background: 'transparent' }, (err, svg) => {
  if (err) throw err;
  // round numbers to shrink file
  svg = svg.replace(/(\d+\.\d+)/g, (m) => (+m).toFixed(1));
  writeFileSync('brand/zeano-logo.svg', svg);
  console.log(svg.length, svg.slice(0, 160));
});
