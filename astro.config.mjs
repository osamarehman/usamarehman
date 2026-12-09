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

// lastmod for each case study from its front matter `updated` (last content change, never the build date).
// /work takes the newest. Files without `updated` get no lastmod rather than a guessed one.
const workDir = './src/content/work';
const workDates = Object.fromEntries(
  readdirSync(workDir)
    .filter((file) => file.endsWith('.md'))
    .map((file) => [`/work/${file.replace(/\.md$/, '')}`, readFileSync(`${workDir}/${file}`, 'utf8').match(/^updated:\s*(\S+)/m)?.[1]])
    .filter(([, date]) => date),
);
const newestWork = Object.values(workDates).sort().at(-1);

// Last content change of the home page and the service pages, kept in src/data next to the copy.
const HOME_UPDATED = readFileSync('./src/data/site.ts', 'utf8').match(/HOME_UPDATED = '([\d-]+)'/)[1];
const servicesSrc = readFileSync('./src/data/services.ts', 'utf8');
const SERVICES_UPDATED = servicesSrc.match(/SERVICES_UPDATED = '([\d-]+)'/)[1];
const serviceDates = Object.fromEntries(
  servicesSrc.split(/\n  \{\n    slug: '/).slice(1)
    .map((block) => [`/services/${block.split("'")[0]}`, block.match(/^    updated: '([\d-]+)'/m)?.[1]])
    .filter(([, date]) => date && date > SERVICES_UPDATED),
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
      // lastmod for home, /services and each service page from the dates in src/data, posts and case studies from front matter.
      serialize(item) {
        const path = new URL(item.url).pathname;
        if (path === '/') item.lastmod = HOME_UPDATED;
        if (/^\/services(\/|$)/.test(path)) item.lastmod = serviceDates[path] ?? SERVICES_UPDATED;
        if (postDates[path]) item.lastmod = postDates[path];
        if (path === '/blog' && newestPost) item.lastmod = newestPost;
        if (workDates[path]) item.lastmod = workDates[path];
        if (path === '/work' && newestWork) item.lastmod = newestWork;
        return item;
      },
    }),
  ],
});
