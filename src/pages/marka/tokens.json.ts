// ZEANO design tokens for apps, firmware and design tools.
import type { APIRoute } from 'astro';
import { core, derived, functional, finishes, type, shape } from '../../data/brand';

export const GET: APIRoute = () => {
  const toMap = (list: { token: string; hex: string; name: string }[]) =>
    Object.fromEntries(list.map((c) => [c.token.replace(/^--/, ''), { value: c.hex, name: c.name }]));
  const tokens = {
    $description: 'ZEANO design tokens v1.0 - see /marka for usage rules',
    color: { core: toMap(core), derived: toMap(derived), functional: toMap(functional) },
    finish: Object.fromEntries(finishes.map((f) => [f.id, { name: { pl: f.pl, en: f.en }, body: f.body, buttons: f.buttons }])),
    font: {
      display: { family: type.display.family, weights: [500, 600, 700] },
      body: { family: type.body.family, weights: [400, 500, 600] },
      device: { family: type.device.family, weights: [400, 700] },
    },
    radius: Object.fromEntries(shape.radius.map((r) => [r.token.replace(/^--/, ''), `${r.px}px`])),
    layout: { maxWidth: `${shape.layout.maxWidth}px`, tapTarget: `${shape.layout.tapTarget}px` },
    motion: { ease: shape.motion.ease },
  };
  return new Response(JSON.stringify(tokens, null, 2), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
};
