import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'blog'>;

/** Published posts, newest first. Drafts never build. */
export async function getPosts(): Promise<Post[]> {
  const posts = await getCollection('blog', ({ data }) => !data.draft);
  return posts.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

/**
 * Link to the contact form that tells the form where the reader came from, e.g. contactHref('blog/n8n-vs-claude-code').
 * The form copies `from` into a hidden field and the enquiry email names the page. Canonical stays "/".
 */
export function contactHref(from: string): string {
  return `/?from=${from}#contact`;
}

export function readingMinutes(body = ''): number {
  const words = body.replace(/```[\s\S]*?```/g, ' ').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 230));
}

export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(date);
}

/** Markdown to the plain text a reader sees: no link targets, emphasis, list markers or code fences. */
function plainText(markdown: string): string {
  return markdown
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/<aside[\s\S]*?<\/aside>/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/(\*\*|__|\*|_|`)(.+?)\1/g, '$2')
    .replace(/^\s*(?:[-*+]|\d+\.)\s+/gm, '')
    .replace(/^>\s?/gm, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Question-and-answer pairs from every "## ...?" section of a post body, for FAQPage. */
export function faqFromBody(body = ''): { q: string; a: string }[] {
  const sections = body.split(/^## /m).slice(1);
  return sections
    .map((section) => {
      const [heading, ...rest] = section.split('\n');
      const text = rest.join('\n').split(/^#{1,2} /m)[0];
      return { q: heading.trim(), a: plainText(text) };
    })
    .filter(({ q, a }) => q.endsWith('?') && a.length > 0);
}
