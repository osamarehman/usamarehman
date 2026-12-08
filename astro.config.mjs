import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import { readdirSync, readFileSync, existsSync } from 'node:fs';

// /blog is noindex until the first post is published, so keep it out of the sitemap until then.
const blogDir = './src/content/blog';
const hasPosts = existsSync(blogDir) && readdirSync(blogDir).some(
  (file) => file.endsWith('.md') && !/^draft:\s*true\s*$/m.test(readFileSync(`${blogDir}/${file}`, 'utf8')),
);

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
      // Keep /blog out of the sitemap until the first post is published (fix 19).
      filter: (page) => hasPosts || !/\/blog\/?$/.test(page),
      // lastmod for the service pages (fix 3/13). Other pages keep their current entries.
      serialize(item) {
        if (/\/services(\/|$)/.test(new URL(item.url).pathname)) item.lastmod = '2026-12-08';
        return item;
      },
    }),
  ],
});
