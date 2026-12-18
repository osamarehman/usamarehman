import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const work = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/work' }),
  schema: ({ image }) =>
    z.object({
      order: z.number(),
      client: z.string(),
      // Structured-data 'about' when one case study covers several businesses. Defaults to [client].
      organizations: z.array(z.string()).optional(),
      title: z.string(),
      headlineMetric: z.string(),
      subtitle: z.string(),
      type: z.string(),
      stack: z.array(z.string()).default([]),
      summary: z.string(),
      // Direct answer shown under the H1 in place of the summary. Lets the summary stay short for the home cards.
      answer: z.string().optional(),
      // Overrides Article.about in the JSON-LD, e.g. a SoftwareApplication node.
      about: z.record(z.string(), z.unknown()).optional(),
      // Article.mentions in the JSON-LD, e.g. the client Organization with its parent group.
      mentions: z.record(z.string(), z.unknown()).optional(),
      // Page <title>. Lead with what was built, then the client. Falls back to "Client | Usama Rehman".
      seoTitle: z.string().optional(),
      // Meta description. Main number first, under about 155 characters. Falls back to summary.
      description: z.string().max(160).optional(),
      // Dates for Article structured data. The case studies went up with the Astro rebuild
      // on 2026-11-16. Set `updated` in each file to the date of its last content change:
      // it feeds Article dateModified and the sitemap lastmod.
      published: z.coerce.date().default(new Date('2026-11-16T00:00:00Z')),
      updated: z.coerce.date().default(new Date('2026-12-08T00:00:00Z')),
      challenge: z.string().optional(),
      architecture: z.string().optional(),
      outcome: z.string().optional(),
      // Heading of section 03. Set it while a project is still in build, so the heading matches the text.
      // Specific H2s per case (fix 6). The page falls back to the generic heading when one is missing.
      challengeTitle: z.string().optional(),
      architectureTitle: z.string().optional(),
      outcomeTitle: z.string().optional(),
      galleryTitle: z.string().optional(),
      metrics: z.array(z.object({ label: z.string(), value: z.string() })).default([]),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      coverCaption: z.string().optional(),
      gallery: z
        .array(z.object({ image: image(), alt: z.string(), caption: z.string() }))
        .default([]),
      kind: z
        .enum(['migration', 'product', 'portal', 'pipeline', 'configurator', 'editor'])
        .default('editor'),
      featured: z.boolean().default(false),
      category: z.enum(['client', 'product']).default('client'),
      status: z.string().optional(),
      links: z
        .array(z.object({ label: z.string(), href: z.string() }))
        .default([]),
      draft: z.boolean().default(false),
    }),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    // Shown in search results and link previews. Keep it under about 155 characters.
    description: z.string().max(170),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    // Slugs of case studies in src/content/work that the post draws on.
    related: z.array(z.string()).default([]),
    // Emit FAQPage from the post's own "## ...?" sections (question = heading, answer = the text under it).
    faq: z.boolean().default(false),
    // "Short answer" box under the subtitle: 1 to 2 sentences that answer the post's question. Copy from @copywriter.
    shortAnswer: z.string().max(320).optional(),
    // Slug of the page in src/data/services.ts the post belongs to. Linked from the /blog card.
    service: z.string().optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { work, blog };
