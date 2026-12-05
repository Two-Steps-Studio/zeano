// Generates social sharing image + PNG icons from the logo and renders.
import sharp from 'sharp';
import { readFileSync } from 'node:fs';
const logo = readFileSync('public/zeano-logo.svg', 'utf8').replace(/currentColor/g, '#242522');

// 1200x630 Open Graph image
const W = 1200, H = 630;
const bg = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
  <defs><radialGradient id="g" cx="68%" cy="60%" r="60%"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#ECECE7"/></radialGradient></defs>
  <rect width="${W}" height="${H}" fill="url(#g)"/></svg>`);
const logoPng = await sharp(Buffer.from(logo)).resize({ width: 420 }).png().toBuffer();
const device = await sharp('public/renders/kreda-hero.webp').resize({ width: 820 }).png().toBuffer();
await sharp(bg)
  .composite([
    { input: device, left: 380, top: 8 },
    { input: logoPng, left: 72, top: 72 },
  ])
  .png()
  .toFile('public/og/zeano-og.png');

// square icons: logo on soft white
const icon = async (size, file, pad = 0.14) => {
  const inner = Math.round(size * (1 - pad * 2));
  const l = await sharp(Buffer.from(logo)).resize({ width: inner }).png().toBuffer();
  const m = await sharp(l).metadata();
  await sharp({ create: { width: size, height: size, channels: 4, background: '#F7F7F4' } })
    .composite([{ input: l, left: Math.round((size - m.width) / 2), top: Math.round((size - m.height) / 2) }])
    .png()
    .toFile(file);
};
await icon(32, 'public/favicon-32.png', 0.06);
await icon(180, 'public/apple-touch-icon.png');
await icon(192, 'public/icon-192.png');
await icon(512, 'public/icon-512.png');
console.log('ok');

// Page-specific sharing images
const ogBase = () => sharp(bg);
// ZEANO Pocket: graphite 3/4 view
{
  const dev = await sharp('public/renders/grafit-hero.webp').resize({ width: 820 }).png().toBuffer();
  await ogBase().composite([{ input: dev, left: 380, top: 8 }, { input: logoPng, left: 72, top: 72 }]).png().toFile('public/og/zeano-og-pocket.png');
}
// Shop: the three finishes side by side
{
  const fronts = await Promise.all(['kreda', 'grafit', 'szalwia'].map((v) => sharp(`public/renders/${v}-front.webp`).resize({ width: 520 }).png().toBuffer()));
  const logoSmall = await sharp(Buffer.from(logo)).resize({ width: 260 }).png().toBuffer();
  await ogBase()
    .composite([
      { input: fronts[0], left: 0, top: 200 },
      { input: fronts[2], left: 680, top: 200 },
      { input: fronts[1], left: 340, top: 150 },
      { input: logoSmall, left: 470, top: 56 },
    ])
    .png()
    .toFile('public/og/zeano-og-shop.png');
}
console.log('og pages ok');
