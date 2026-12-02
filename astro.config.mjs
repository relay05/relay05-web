// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://relay05.vn',
  trailingSlash: 'always',
  integrations: [sitemap({ filter: (page) => !page.includes('/cam-on/') })],
  vite: { plugins: [tailwindcss()] },
});
