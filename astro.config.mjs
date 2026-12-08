import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://www.usamarehman.dev',
  output: 'static',
  // One URL form everywhere: Vercel serves /work/x (cleanUrls, trailingSlash false),
  // so canonicals, og:url and the sitemap must not end in a slash.
  trailingSlash: 'never',
  build: { format: 'file' },
  integrations: [
    react(),
    sitemap({
      // lastmod for the service pages (fix 3/13). Other pages keep their current entries.
      serialize(item) {
        if (/\/services(\/|$)/.test(new URL(item.url).pathname)) item.lastmod = '2026-12-08';
        return item;
      },
    }),
  ],
});
