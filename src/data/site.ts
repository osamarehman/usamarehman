// Sitemap lastmod for the home page. Bump it with every copy change on the home page.
export const HOME_UPDATED = '2026-12-19';

export const SITE = {
  name: 'Usama Rehman',
  role: 'Systems and AI engineer',
  location: 'Hyderabad, Pakistan',
  timezone: 'UTC+5',
  email: 'osamarehmanmughal@gmail.com',
  headline: 'I build the systems a business runs on, and I stay on to run them.',
  lead: 'Custom CRMs, AI phone agents and coded automations, built for your business. I host and run them for you, or you own them outright.',
  audience: 'For roofing, construction, gym and coaching businesses that have outgrown their CRM, billing system or no-code tools.',
  intro: 'I build the CRM, the automations and the AI agents a business runs on, deploy each one on its own server, hosted by me or owned by the client, and stay on to run them. One roofing company in Maryland has kept me for three years.',
  hours: 'I work US and Australian business hours.',
  url: 'https://www.usamarehman.dev',
  links: {
    linkedin: 'https://www.linkedin.com/in/usamamughal95/',
    upwork: 'https://www.upwork.com/freelancers/usamamughal95',
    github: 'https://github.com/osamarehman',
    x: 'https://x.com/usamarehman_dev',
  },
};

export const CLIENTS = [
  { name: 'Capitol Improvements', mark: 'CI' },
  { name: 'Transformula', mark: 'TF' },
  { name: 'Chasing Better 247', mark: 'CB' },
  { name: 'Atrium Homes', mark: 'AH' },
  { name: 'LunoMotion', mark: 'LM' },
  { name: 'ClientSpring', mark: 'CS' },
  { name: 'Climartis', mark: 'CL' },
];

export const PROOF_STATS = [
  { value: '47', label: 'contracts on Upwork' },
  { value: '4,560', label: 'hours on Upwork' },
  { value: '100%', label: 'Job Success' },
  { value: '4.9', label: 'from 22 reviews' },
  { value: '$200K+', label: 'earned on Upwork' },
  { value: 'Top Rated Plus', label: 'Upwork badge' },
];

export const SERVICES = [
  {
    index: '01',
    title: 'Custom CRM',
    category: 'build',
    description: 'A CRM shaped to the steps your team actually does, with your old data moved across.',
    note: '2,479 contacts and 2,704 jobs moved from LEAP with 0 errors.',
    art: 'crm',
  },
  {
    index: '02',
    title: 'AI phone agent',
    category: 'build',
    description: 'A phone agent that checks live calendars and books into your CRM.',
    note: 'Call the demo at (240) 820-3353.',
    art: 'phone',
  },
  {
    index: '03',
    title: 'Member and client portals',
    category: 'build',
    description: 'Portals that mirror your billing or membership system.',
    note: '42,000 members and 85,000 contracts mirrored from PerfectGym.',
    art: 'portal',
  },
  {
    index: '04',
    title: 'Internal tools from a spreadsheet',
    category: 'build',
    description: "Send me the tracker your business runs on. I'll send back a working demo.",
    note: 'Working demo the same day, live in four weeks.',
    art: 'sheet',
  },
  {
    index: '05',
    title: 'Replace no-code workflows',
    category: 'fix',
    description: 'n8n, Zapier or Make workflows rebuilt as coded services on their own server.',
    note: 'Four n8n workflows replaced. 508 daily runs with no failures.',
    art: 'workflow',
  },
  {
    index: '06',
    title: 'Migrations',
    category: 'fix',
    description: 'Data and content moved with parity proven, not assumed.',
    note: '2,382 data points checked, 0 mismatches.',
    art: 'migration',
  },
  {
    index: '07',
    title: 'Review-and-deploy pipeline',
    category: 'faster',
    description: 'Every change gated on tests, reviewed by Claude, rolled back automatically.',
    note: 'More than 300 changes gated on 4,100+ tests.',
    art: 'pipeline',
  },
  {
    index: '08',
    title: 'Your own server',
    category: 'faster',
    description: 'One server per system, with encrypted backups and a runbook. Managed by me, or yours outright.',
    note: 'Hosting providers moved in an 18-minute cutover.',
    art: 'server',
  },
  {
    index: '09',
    title: 'I stay on to run it',
    category: 'team',
    description: 'I build it, deploy it and keep running it.',
    note: 'One client kept me for three years.',
    art: 'operate',
  },
] as const;

export const PROCESS = [
  {
    index: '01',
    title: 'Send me the workflow',
    description: "Send the workflow that's costing you the most hours and the tools it touches. A spreadsheet is fine.",
  },
  {
    index: '02',
    title: 'Working demo',
    description: 'I build a working demo from your real process. For Atrium Homes that was the same day.',
  },
  {
    index: '03',
    title: 'Build on its own server',
    description: "The system goes onto one server, managed by me or in your own cloud account, with backups and a runbook.",
  },
  {
    index: '04',
    title: 'Live, then I run it',
    description: 'For Atrium Homes the job tracker was live within four weeks. I stay on to run it.',
  },
];

export const PRODUCTS = [
  {
    index: '02',
    name: 'Runova',
    status: 'Web, iOS and Android',
    description: 'Runs Claude Code, Codex, Gemini CLI or any coding CLI on a server you own. Sessions survive closed tabs and dropped connections. The phone apps run the same agents, and rooms let agents on different machines message each other.',
    proof: '165 changes gated, reviewed, merged and deployed against 832 backend tests.',
    href: 'https://runova.dev',
    art: 'terminal',
  },
  {
    index: '03',
    name: 'SureCaller',
    status: 'On Google Play in Pakistan',
    description: 'An Android caller-ID app. It names unknown callers, blocks spam and alerts your family when a reported scam number calls one of you. The server behind it is open source.',
    proof: 'Server code public under AGPL-3.0.',
    code: 'https://github.com/osamarehman/surecaller-server',
    href: 'https://play.google.com/store/apps/details?id=com.surecaller.app',
    art: 'caller',
  },
  {
    index: '04',
    name: 'Hisaab',
    status: 'In closed testing',
    description: 'A household finance app. A family shares one set of books, logs spending, plans budgets and tracks bills and loans, on the web, Android and iOS. Built on Sure, an open source finance app.',
    proof: 'Open source under AGPL-3.0. Self-hosts with Docker Compose.',
    code: 'https://github.com/osamarehman/Hisaab',
    art: 'expense',
  },
  {
    index: '05',
    name: 'Sabiluna',
    status: 'In closed testing',
    description: 'An Islamic companion app for Android. Its Quran reader shows scanned Indo-Pak mushafs page by page, in two editions: the 16 line Taj Company mushaf and the 9 line Gaba Sons mushaf.',
    proof: 'Page packs download on demand, checked by SHA-256.',
    href: 'https://play.google.com/store/apps/details?id=com.usamarehman.sabiluna',
    art: 'mushaf',
  },
];

export const SKILLS = [
  { group: 'Languages', items: 'TypeScript, JavaScript, Python, SQL, Bash' },
  { group: 'Backend', items: 'FastAPI, Flask, Express, Bun, Node.js, PostgreSQL, Redis, Celery, BullMQ' },
  { group: 'Frontend', items: 'React, SolidJS, Next.js, Tailwind CSS, Strapi, Webflow' },
  { group: 'AI', items: 'Claude API, Claude Code, OpenAI, Gemini, MCP servers, tool-calling agents, VAPI voice agents' },
  { group: 'Integrations', items: 'Stripe, Twilio, Trainerize, PerfectGym, LEAP, Monday.com, HubSpot, Google Workspace' },
  { group: 'Infrastructure', items: 'Docker Compose, Linux, Caddy, Traefik, GitHub Actions, backups and restore' },
];
