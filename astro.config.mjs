import { defineConfig } from 'astro/config';
import agentDocs from './integrations/agent-docs.mjs';

// Public address used for canonical URLs, sitemap and sharing images.
// Override with PUBLIC_SITE_URL once the own domain is live (keep in sync with siteUrl in src/data/site.ts).
const site = (process.env.PUBLIC_SITE_URL || 'https://zeano.vercel.app').replace(/\/$/, '');

export default defineConfig({
  site,
  trailingSlash: 'ignore',
  devToolbar: { enabled: false },
  integrations: [agentDocs()],
});
