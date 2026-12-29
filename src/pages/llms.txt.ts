import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE } from '../data/site';
import { SERVICE_PAGES } from '../data/services';
import { getPosts } from '../lib/blog';

// /llms.txt (https://llmstxt.org): the entity facts and the page list in one plain file for AI crawlers.
// Built from the same content collection as /work, so a new or renamed case study shows up here on the next build.
// Track-record figures follow the company brain: 47 contracts, 4,560 hours, since 2022.

const url = (path: string) => new URL(path, SITE.url).toString().replace(/\/$/, '');
const oneLine = (value: string) => value.replace(/\s+/g, ' ').trim();

export const GET: APIRoute = async () => {
  const work = (await getCollection('work', ({ data }) => !data.draft)).sort((a, b) => a.data.order - b.data.order);
  const clientWork = work.filter((entry) => entry.data.category === 'client');
  const productWork = work.filter((entry) => entry.data.category === 'product');
  const posts = await getPosts();
  const caseLine = (entry: (typeof work)[number]) =>
    `- [${entry.data.client}: ${oneLine(entry.data.title)}](${url(`/work/${entry.id}`)}): ${oneLine(entry.data.headlineMetric)}.`;

  const text = `# ${SITE.name}

> ${SITE.name} is an independent systems and AI engineer based in ${SITE.location} (${SITE.timezone}), working remotely with businesses in the US, Australia and Europe. He builds AI-powered workflows and systems that keep working, and keep improving, when he is not around, and hands each client a chat-based agent its team uses to make its own edits and handle maintenance. Examples are custom CRMs, AI phone agents, member portals and coded automations for businesses that have outgrown their CRM, billing system or no-code workflows. Each runs on its own server, hosted by him or owned by the client on the Own server plan, and he stays on to run them.

Facts:
- 30+ clients since 2022, mainly roofing and construction, gyms and coaching, and M&A.
- Upwork: Top Rated Plus, 100% Job Success, 47 contracts, 4,560 hours, since 2022.
- Builds in ordinary code. No n8n, Zapier or Make in new builds. Hosting is one server per system with encrypted backups and a runbook, on one of two plans. Managed: hosted and run by Usama, server included in the monthly fee, the code stays with Usama, and the client gets a full data export on leaving. Own server: the client owns the app, the code and the server in their own cloud account. Importing data from the client's current tools is free on both. AI usage is billed to the client by their AI provider on both. Pricing is the same for every build (custom CRMs, AI phone agents, portals, automations): managed $999 setup, then $149 a month. Own server $5,999 once, with 3 months of care included, then optional care at $149 a month.
- Works US and Australian business hours.
- To start a project: send the workflow that costs the most hours through the contact form at ${SITE.url}/#contact or email ${SITE.email}.

## Services

- [All services](${url('/services')}): every service, one page each.
${SERVICE_PAGES.map((page) => `- [${page.name}](${url(`/services/${page.slug}`)}): ${oneLine(page.short)}${page.result ? ` ${page.result}` : ''}`).join('\n')}

## Case studies

${clientWork.map(caseLine).join('\n')}

## Products

- [Runova](https://runova.dev): runs Claude Code, Codex, Gemini CLI or any coding CLI in the browser, on a Linux server you connect over SSH. Sessions survive closed tabs and dropped connections. 14-day free trial, no card needed, then $49.99 a month.
${productWork.map(caseLine).join('\n')}
- [Runova CRM public demo](https://crm.runova.dev): the live demo of Runova CRM, with demo data.
- [SureCaller](https://play.google.com/store/apps/details?id=com.surecaller.app): Android caller-ID app, on Google Play in Pakistan only. Names unknown callers, blocks spam, alerts your family about reported scam numbers. Server code is open source (AGPL-3.0): https://github.com/osamarehman/surecaller-server
- [Hisaab](https://github.com/osamarehman/Hisaab): open source household finance app (AGPL-3.0), web, Android and iOS, built on Sure. In closed testing, not public yet.
- [Sabiluna](https://play.google.com/store/apps/details?id=com.usamarehman.sabiluna): Islamic companion app for Android. Its Quran reader shows scanned Indo-Pak mushafs (16 line Taj Company, 9 line Gaba Sons) page by page. In closed testing.

${posts.length ? `## Notes

${posts.map((post) => `- [${oneLine(post.data.title)}](${url(`/blog/${post.id}`)}): ${oneLine(post.data.description)}`).join('\n')}

` : ''}## Pages

- [Home](${url('/')}): services, products, about, how I work and contact.
- [All work](${url('/work')}): every case study.${posts.length ? `\n- [Notes](${url('/blog')}): blog posts from production work.` : ''}

## Profiles

- [LinkedIn](${SITE.links.linkedin})
- [Upwork](${SITE.links.upwork})
- [GitHub](${SITE.links.github})
- [X](${SITE.links.x})

## Contact

- Email: ${SITE.email}
- Contact form: ${SITE.url}/#contact
`;

  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
