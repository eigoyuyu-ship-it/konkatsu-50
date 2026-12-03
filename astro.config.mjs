// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Production URL: Cloudflare Pages project "konkatsu-50"
// If a custom domain is attached later, update
// `site` to that domain so canonical/sitemap URLs follow it.
export default defineConfig({
  site: 'https://konkatsu-50.pages.dev',
  trailingSlash: 'always',
  integrations: [sitemap()],
});
