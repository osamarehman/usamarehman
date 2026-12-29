import type { APIRoute } from 'astro';
import { SITE } from '../data/site';
import { getPosts } from '../lib/blog';

const escape = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const GET: APIRoute = async () => {
  const posts = await getPosts();
  const items = posts
    .map((post) => {
      const link = new URL(`/blog/${post.id}`, SITE.url).toString();
      return `    <item>
      <title>${escape(post.data.title)}</title>
      <link>${link}</link>
      <guid isPermaLink="true">${link}</guid>
      <description>${escape(post.data.description)}</description>
      <pubDate>${post.data.pubDate.toUTCString()}</pubDate>
${post.data.tags.map((tag) => `      <category>${escape(tag)}</category>`).join('\n')}
    </item>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escape(`${SITE.name}: notes`)}</title>
    <link>${new URL('/blog', SITE.url)}</link>
    <atom:link href="${new URL('/rss.xml', SITE.url)}" rel="self" type="application/rss+xml" />
    <description>${escape('Plain write-ups from the AI systems I build and run: n8n vs Claude Code, what an AI receptionist costs, LEAP CRM alternatives and more.')}</description>
    <language>en</language>
${posts[0] ? `    <lastBuildDate>${posts[0].data.pubDate.toUTCString()}</lastBuildDate>\n` : ''}${items}
  </channel>
</rss>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
};
