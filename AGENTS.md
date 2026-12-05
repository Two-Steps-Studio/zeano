# AGENTS.md

Instructions for AI coding agents (Claude Code, Cursor, Copilot, Codex) working on this repository.

## What this is

Static website for **ZEANO** (brand of Two Steps Studio) and its first product **ZEANO Pocket**, a simple, accessible communication device. Built with Astro, deployed on Vercel (https://zeano.vercel.app). Two languages: Polish at `/`, English at `/en/`.

## Commands

```bash
npm install
npm run dev       # http://localhost:4321
npm run check     # build + quality gate (scripts/check-site.mjs) - run before every commit
```

`npm run check` must pass. It fails on broken links/anchors/images, missing title/description/canonical/hreflang/og:image, more or fewer than one `<h1>`, images without `alt`, an em dash (—) or the old project name in visible text.

## Where things live

- `src/views/*.astro` - page content. Each file has a `T` object with `pl` and `en` keys. **Every text change goes into both languages.**
- `src/pages/` - thin route files (`/urzadzenie` -> `src/pages/urzadzenie.astro`, `/en/device` -> `src/pages/en/device.astro`), both render the same view.
- `src/i18n/index.ts` - route map PL <-> EN and shared UI strings. A new page needs: a view, two route files, an entry in `routes`.
- `src/layouts/Base.astro` - head (SEO, hreflang, Open Graph, JSON-LD), header, footer, shared scripts.
- `src/data/site.ts` - owner, contacts, menu, finishes, FAQ, waitlist milestone. `src/data/brand.ts` - brand tokens.
- `src/scripts/submit.ts` - the only place forms send data (`PUBLIC_FORMS_ENDPOINT`).
- `src/middleware.ts` - Polish typography (non-breaking space after one-letter words), build time.
- `integrations/agent-docs.mjs` - generates `/llms.txt`, `/llms-full.txt`, `/pricing.md` and a `.md` twin (with frontmatter) of every page at build time.
- `middleware.ts` (repo root) - Vercel Routing Middleware, not part of Astro: serves the `.md` twin at the page URL for `Accept: text/markdown` and AI agents, Markdown 404s.
- `src/scripts/webmcp.ts` - WebMCP tools for browser agents (waitlist sign-up with consent, page Markdown, pricing).
- `brand/` - render pipeline (Blender), simulator screens, logo source. `public/renders`, `public/spin` - generated product images.
- `/marka` - internal brand guidelines page (noindex). Read it before adding colours, type or components.

## Rules (agreed with the owner)

- Use a plain hyphen `-` with spaces, **never an em dash (—)**, in any copy, title or metadata.
- No small uppercase "eyebrow" labels above headings and no decorative badges/chips/pills. Start sections with the heading.
- Show the product with **renders**, not drawings or mock-ups. Add new shots via `brand/render/*.sh`, then `node brand/render/finish.mjs`.
- Never show the old working name of the project on the site or in renders.
- Product name is **ZEANO Pocket**; brand name always in capitals: **ZEANO**. Finishes: Kreda/Chalk, Grafit/Graphite, Szałwia/Sage.
- Do not invent prices, testimonials, user counts or press quotes. The product is pre-launch; the price is not announced.
- Tone: calm, plain language, no jargon, no exclamation marks, never "for seniors" positioning - ZEANO is for everyone.
- Accessibility is a requirement: text contrast >= 4.5:1 (large text 3:1), tap targets >= 44 px, keyboard support, `alt` on every image (`alt=""` only for decoration), respect `prefers-reduced-motion`.
- Colours, radii and spacing come from CSS variables in `src/styles/global.css` (mirrored in `src/data/brand.ts`). No ad-hoc values.
- On phones and portrait tablets, card grids use the `.rail` class (horizontal swipe).

## Before you finish a change

1. Both languages updated.
2. `npm run check` passes.
3. Looked at the page at 375 px and 1280 px wide.
