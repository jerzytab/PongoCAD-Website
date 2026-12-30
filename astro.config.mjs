import { defineConfig } from 'astro/config';
import vue from '@astrojs/vue';

// SITE_URL: the public address, needed for canonical links, e.g. https://example.org
// BASE_PATH: only when the site lives in a subfolder, e.g. /PongoCAD-Website
export default defineConfig({
  site: process.env.SITE_URL || undefined,
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'always',
  integrations: [vue()],
});
