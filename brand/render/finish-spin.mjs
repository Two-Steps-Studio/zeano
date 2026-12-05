// Turntable PNG masters (brand/render/spin/<variant>/NN.png) -> public/spin/<variant>/NN.webp
// Same soft shadow fade as finish.mjs; every frame keeps the same canvas so the spin doesn't jump.
import sharp from 'sharp';
import { readdirSync, mkdirSync, existsSync } from 'node:fs';

const IN = 'brand/render/spin';
const OUT = 'public/spin';
const WIDTH = 960;
const ss = (a, b, t) => { const k = Math.min(1, Math.max(0, (t - a) / (b - a))); return k * k * (3 - 2 * k); };

if (!existsSync(IN)) { console.log('no spin masters - run brand/render/spin.sh first'); process.exit(0); }
for (const variant of readdirSync(IN)) {
  const frames = readdirSync(`${IN}/${variant}`).filter((f) => f.endsWith('.png')).sort();
  if (!frames.length) continue;
  mkdirSync(`${OUT}/${variant}`, { recursive: true });
  for (const f of frames) {
    const { data, info } = await sharp(`${IN}/${variant}/${f}`).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
    const { width: W, height: H } = info;
    let x0 = W, y0 = H, x1 = 0, y1 = 0;
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      if (data[(y * W + x) * 4 + 3] > 245) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
    }
    const cx = (x0 + x1) / 2, cy = y1 - (y1 - y0) * 0.1;
    const rx = Math.max((x1 - x0) / 2 * 1.35, W * 0.18), ry = Math.max((y1 - y0) / 2 * 0.9, H * 0.12);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const i = (y * W + x) * 4 + 3, a = data[i];
      if (a > 245) continue;
      const m = 1 - ss(0.45, 1.0, Math.hypot((x - cx) / rx, (y - cy) / ry));
      const e = ss(0.02, 0.14, Math.min(x / W, (W - 1 - x) / W, y / H, (H - 1 - y) / H));
      data[i] = Math.round(a * m * e * 0.9);
    }
    await sharp(data, { raw: { width: W, height: H, channels: 4 } })
      .resize({ width: WIDTH })
      .webp({ quality: 82, alphaQuality: 100, smartSubsample: true })
      .toFile(`${OUT}/${variant}/${f.replace('.png', '.webp')}`);
  }
  console.log(variant, frames.length, 'frames');
}
