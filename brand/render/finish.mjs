// PNG masters (brand/render/png) -> web-ready WebP with soft-faded shadow edges.
import sharp from 'sharp';
import { readdirSync } from 'node:fs';
const IN = 'brand/render/png', OUT = 'public/renders';
for (const f of readdirSync(IN).filter((f) => f.endsWith('.png'))) {
  const { data, info } = await sharp(`${IN}/${f}`).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const { width: W, height: H } = info;
  // bbox of the solid object
  let x0 = W, y0 = H, x1 = 0, y1 = 0;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    if (data[(y * W + x) * 4 + 3] > 245) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  }
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2 + (y1 - y0) * 0.15;
  const rx = (x1 - x0) / 2 * 1.18, ry = (y1 - y0) / 2 * 1.25;
  const ss = (a, b, t) => { const k = Math.min(1, Math.max(0, (t - a) / (b - a))); return k * k * (3 - 2 * k); };
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const i = (y * W + x) * 4 + 3, a = data[i];
    if (a > 245) continue;
    const r = Math.hypot((x - cx) / rx, (y - cy) / ry);
    // fade the shadow around the device...
    const m = 1 - ss(0.45, 0.95, r);
    // ...and always to zero well before the image border (no visible cut-off)
    const edge = Math.min(x / W, (W - 1 - x) / W, y / H, (H - 1 - y) / H);
    const e = ss(0.02, 0.14, edge);
    data[i] = Math.round(a * m * e * 0.9);
  }
  const name = f.replace('.png', '');
  const img = sharp(data, { raw: { width: W, height: H, channels: 4 } });
  await img.clone().webp({ quality: 88, alphaQuality: 100, smartSubsample: true }).toFile(`${OUT}/${name}.webp`);
  // smaller copy for phones (srcset)
  await img.clone().resize({ width: 800 }).webp({ quality: 84, alphaQuality: 100, smartSubsample: true }).toFile(`${OUT}/${name}-800.webp`);
  console.log(name, x0, y0, x1, y1);
}
