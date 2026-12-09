import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import sitemap from '@astrojs/sitemap';
import { readdirSync, readFileSync, existsSync } from 'node:fs';

// /blog is noindex until the first post is published, so keep it out of the sitemap until then.
const blogDir = './src/content/blog';
const hasPosts = existsSync(blogDir) && readdirSync(blogDir).some(
  (file) => file.endsWith('.md') && !/^draft:\s*true\s*$/m.test(readFileSync(`${blogDir}/${file}`, 'utf8')),
);

// lastmod for each post from its front matter (updatedDate, else pubDate). /blog takes the newest.
const postDates = Object.fromEntries(
  (existsSync(blogDir) ? readdirSync(blogDir) : [])
    .filter((file) => file.endsWith('.md'))
    .map((file) => {
      const text = readFileSync(`${blogDir}/${file}`, 'utf8');
      const date = (text.match(/^updatedDate:\s*(\S+)/m) ?? text.match(/^pubDate:\s*(\S+)/m))?.[1];
      return [`/blog/${file.replace(/\.md$/, '')}`, date];
    })
    .filter(([, date]) => date),
);
const newestPost = Object.values(postDates).sort().at(-1);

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
        const path = new URL(item.url).pathname;
        if (/\/services(\/|$)/.test(path)) item.lastmod = '2026-12-08';
        if (postDates[path]) item.lastmod = postDates[path];
        if (path === '/blog' && newestPost) item.lastmod = newestPost;
        return item;
      },
    }),
  ],
});
