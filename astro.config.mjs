// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://relay05.vn',
  i18n: {
    defaultLocale: 'vi',
    locales: ['vi', 'en'],
    routing: { prefixDefaultLocale: false },
  },
  trailingSlash: 'always',
  integrations: [sitemap({ filter: (page) => !['/cam-on/', '/en/'].includes(new URL(page).pathname) })],
  vite: { plugins: [tailwindcss()] },
});
