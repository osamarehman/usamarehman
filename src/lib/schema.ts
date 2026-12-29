import { SITE, SERVICES } from '../data/site';

// One @id per entity, shared by every page, so search and AI engines tie them together.
export const HOME_URL = new URL('/', SITE.url).toString();
export const PERSON_ID = `${HOME_URL}#usama`;
export const WEBSITE_ID = `${HOME_URL}#website`;
export const SERVICE_ID = `${HOME_URL}#service`;

export const absolute = (path: string) => new URL(path, SITE.url).toString();
export const ref = (id: string) => ({ '@id': id });

const address = { '@type': 'PostalAddress', addressLocality: 'Hyderabad', addressCountry: 'PK' };

export const websiteNode = {
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  name: SITE.name,
  url: HOME_URL,
  inLanguage: 'en',
  publisher: ref(PERSON_ID),
};

export const personNode = {
  '@type': 'Person',
  '@id': PERSON_ID,
  name: SITE.name,
  url: HOME_URL,
  image: absolute('/profile.png'),
  jobTitle: SITE.role,
  description: 'Independent systems and AI engineer. Builds AI-powered workflows and systems, such as custom CRMs and AI phone agents, that keep working without him. Hands each client a chat-based agent for its own edits. Each runs on its own server, hosted by him, or owned by the client on the Own server plan.',
  email: SITE.email,
  address,
  knowsAbout: [
    'Custom CRM development',
    'AI agents',
    'Chat-based agents',
    'AI workflow automation',
    'AI phone agents',
    'Member and client portals',
    'Internal tools',
    'Workflow automation',
    'Replacing n8n, Zapier and Make with code',
    'Data migration',
    'Self-hosted infrastructure',
    'PostgreSQL',
    'Flask',
    'React',
    'VAPI',
    'Claude',
  ],
  sameAs: Object.values(SITE.links),
};

export const professionalServiceNode = {
  '@type': 'ProfessionalService',
  '@id': SERVICE_ID,
  name: `${SITE.name}, ${SITE.role}`,
  url: HOME_URL,
  image: absolute('/profile.png'),
  description: SITE.lead,
  email: SITE.email,
  address,
  founder: ref(PERSON_ID),
  areaServed: [
    { '@type': 'Country', name: 'United States' },
    { '@type': 'Country', name: 'Australia' },
    { '@type': 'Place', name: 'Europe' },
  ],
  serviceType: SERVICES.filter((service) => service.category !== 'team').map((service) => service.title),
};

export const breadcrumbs = (items: { name: string; path: string }[]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.name,
    item: absolute(item.path),
  })),
});

// Usama's own products, linked to him as creator. Listed on the home page next to the products section.
export const productNodes = [
  {
    '@type': 'SoftwareApplication',
    '@id': 'https://runova.dev/#app',
    name: 'Runova',
    url: 'https://runova.dev',
    applicationCategory: 'DeveloperApplication',
    operatingSystem: 'Web',
    description: 'Runs Claude Code, Codex, Gemini CLI or any coding CLI in the browser, on a Linux server you connect over SSH. Sessions survive closed tabs and dropped connections.',
    creator: ref(PERSON_ID),
  },
  {
    '@type': 'SoftwareApplication',
    '@id': 'https://crm.runova.dev/#app',
    name: 'Runova CRM',
    url: 'https://crm.runova.dev',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    description: 'A CRM for home-improvement contractors: lead, sales, sold and production pipelines, estimates for 6 trades and an AI Coworker. In active development, public demo with demo data.',
    creator: ref(PERSON_ID),
    subjectOf: { '@id': absolute('/work/runova-crm') },
  },
];
