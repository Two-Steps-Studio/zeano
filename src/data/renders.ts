// Looks up product renders in public/renders/ at build time.
// Naming: <variant>-<view>.<ext>, e.g. kreda-hero.webp, grafit-front.webp
import { existsSync } from 'node:fs';
import { join } from 'node:path';

const dir = join(process.cwd(), 'public', 'renders');
const exts = ['webp', 'avif', 'png', 'jpg'];

export function findRender(variant: string, view: string): string | null {
  for (const ext of exts) {
    if (existsSync(join(dir, `${variant}-${view}.${ext}`))) return `/renders/${variant}-${view}.${ext}`;
  }
  return null;
}
