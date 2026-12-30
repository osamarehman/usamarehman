// Service pages under /services. Build spec: website/seo/service-pages.md (fix 3, approved 8 Dec 2026).
// Every number here is from a case study in src/content/work or the company brain, word for word.
// Answers may hold internal links written as [text](/path). They render as <a> on the page and as
// plain text in the FAQPage structured data.

// Sitemap lastmod for the service pages and /services. Bump it when copy shared by every
// service page changes. A page whose own copy changes gets its own `updated` date below.
export const SERVICES_UPDATED = '2026-12-29';

export interface ProofItem {
  value: string;
  label: string;
  client: string;
  href?: string;
}

export interface ServiceQuestion {
  q: string;
  a: string;
}

export interface ServicePage {
  slug: string;
  name: string;
  /** One line for the /services index card and the footer. */
  short: string;
  /** Headline number on the index card. */
  headline: string;
  title: string;
  description: string;
  h1: string;
  serviceType: string;
  answer: string;
  proof: ProofItem[];
  whoFor: string;
  whoNotFor: string;
  questions: ServiceQuestion[];
  related: { label: string; href: string; note: string }[];
  /** Show the side-by-side pricing block (managed vs own server). */
  pricing?: boolean;
  /** Line shown above the two plans, for pages whose own service is priced differently (migrations). */
  pricingLead?: string;
  /** Replaces PRICING_NOTE under the plans on this page. */
  pricingNote?: string;
  /** One short line under the hero buttons, linking to the pricing block. */
  priceLine?: string;
  /** Offer nodes for the Service JSON-LD. Same figures as the visible pricing block. */
  offers?: { name: string; price: string; description: string; monthly?: string }[];
  /** One result line appended to this service's entry in /llms.txt. */
  result?: string;
  /** Sitemap lastmod for this page (YYYY-MM-DD) when it changed after SERVICES_UPDATED. */
  updated?: string;
}

export interface PricingPlan {
  name: string;
  price: string;
  then: string;
  points: string[];
}

// Pricing for every build (CRMs, phone agents, portals, automations), set by Usama on 8 and 9 Dec 2026.
export const PRICING: PricingPlan[] = [
  {
    name: 'Managed',
    price: '$999',
    then: 'setup, then $149 a month',
    points: [
      'I host it, run it and keep it updated.',
      'The code stays with me. If you leave, you get a full export of your data.',
      'The server is included in the monthly fee. No separate hosting bill.',
    ],
  },
  {
    name: 'Own server',
    price: '$5,999',
    then: 'once, 3 months of care included',
    points: [
      'You own the app, the code and the server.',
      'The server sits in your own cloud account. You pay your provider directly.',
      'After 3 months, care is optional at $149 a month. It covers updates, monitoring and fixes.',
    ],
  },
];

export const PRICING_NOTE = 'Both plans are set up and running within 30 days. Importing your data from the tools you use now is free. On both, AI usage is billed to you directly by your AI provider.';

export const OFFERS = [
  { name: 'Managed', price: '999', monthly: '149', description: '$999 setup, then $149 a month. Hosted and run by Usama Rehman, server included.' },
  { name: 'Own server', price: '5999', description: '$5,999 once. The client owns the app, the code and the server. 3 months of care included, then optional care at $149 a month.' },
];

export const NOT_FOR_LINE = "If a cheap off-the-shelf tool already does the job, buy the tool. I'll tell you that on the first call.";

export const STAY_ON = 'I build it, deploy it and keep running it. Your team gets a chat-based agent to make its own edits. Capitol Improvements kept me for three years, from July 2023 to September 2026.';

export const SERVICES_INDEX = {
  title: 'Services: AI workflows, agents, custom CRMs | Usama Rehman',
  description: 'Seven things I build for businesses that have outgrown a CRM, a billing system or no-code workflows. AI systems that keep working, with a chat-based agent.',
  h1: 'What I build',
  entity:
    "I'm Usama Rehman, an independent systems and AI engineer in Hyderabad, Pakistan, working US and Australian business hours. I build AI-powered workflows and systems, such as custom CRMs, AI phone agents, member portals and coded automations, for roofing and exteriors, home building, gyms and coaching, M&A deal sourcing and other businesses that have outgrown their tools. Your team gets a chat-based agent to make its own edits and handle maintenance, without waiting on me for every change. Everything runs on its own server. I host it and stay on to run it, or the client owns the app, the code and the server on the Own server plan.",
};

const CI = '/work/capitol-improvements';
const TF = '/work/transformula';
const AH = '/work/atrium-homes';
const LM = '/work/lunomotion';

export const SERVICE_PAGES: ServicePage[] = [
  {
    slug: 'custom-crm',
    name: 'Custom CRM',
    short: 'A CRM shaped to the steps your team actually does, with your old data moved across.',
    headline: '2,479 contacts and 2,704 jobs moved from LEAP with 0 errors',
    title: 'Custom roofing CRM, built for your company | Usama Rehman',
    description: 'A CRM built around the steps your team does, with your old data moved across. 2,479 contacts and 2,704 jobs moved from LEAP with 0 errors.',
    h1: 'Custom CRM for roofing companies and contractors',
    serviceType: 'Custom CRM development',
    answer:
      'I build custom CRMs for businesses that have outgrown an off-the-shelf CRM. Each one follows the steps your team actually does, brings your old data across and runs on its own server. For Capitol Improvements, a roofing and exteriors company in Maryland, I built one with trade estimating, an in-home sales deck and e-signature, and moved 2,479 contacts and 2,704 jobs from LEAP with 0 errors.',
    proof: [
      { value: '2,479', label: 'contacts moved from LEAP', client: 'Capitol Improvements', href: CI },
      { value: '2,704', label: 'jobs moved from LEAP, 0 errors', client: 'Capitol Improvements', href: CI },
      { value: '15 min', label: 'new LEAP records sync every 15 minutes', client: 'Capitol Improvements', href: CI },
      { value: '300+', label: 'changes shipped, each gated on 4,100+ automated tests', client: 'Capitol Improvements', href: CI },
      { value: '3 years', label: 'kept on, Jul 2023 to Sep 2026', client: 'Capitol Improvements', href: CI },
    ],
    whoFor:
      'Roofing, exteriors and other trade businesses whose CRM no longer fits how they estimate, sell and schedule. The team works around the tool, or keeps the real process in side spreadsheets.',
    whoNotFor: NOT_FOR_LINE,
    questions: [
      {
        q: 'What does a custom roofing CRM include?',
        a: 'It includes what your team uses. For Capitol Improvements that meant Flask, React and PostgreSQL, trade estimating, an in-home sales deck and e-signature. An [AI phone agent](/services/ai-phone-agent) and a website chatbot book into it, a neighbor postcard system has taken 1,814 orders for 611 houses, and an MCP server lets AI agents work with it. Instant quotes on your website can be priced from your own system too, as in the [heat pump configurator](/work/climartis) I built for Soleco in Switzerland.',
      },
      {
        q: 'What does a custom CRM cost?',
        a: 'There are two plans. Managed is $999 once for the setup, then $149 a month, and the server is included. Own server is $5,999 once, and the app, the code and the server are yours. It includes 3 months of care. After that, care is optional at $149 a month. On both plans AI usage is billed to you directly by your AI provider. The same two plans apply to AI phone agents and automations.',
      },
      {
        q: 'Can you move our data out of LEAP or another CRM?',
        a: 'Yes. I moved 2,479 contacts and 2,704 jobs out of LEAP with 0 errors. While both systems ran, a sync pulled new LEAP records into the new CRM every 15 minutes. Here is [how I run migrations](/services/migrations).',
      },
      {
        q: 'When is custom CRM development the wrong choice?',
        a: "When a cheap off-the-shelf tool already does the job. Then buy the tool, and I'll tell you that on the first call. If you run a home-improvement business, look at [Runova CRM](/work/runova-crm) too. It's my own CRM product, with lead, sales, sold and production pipelines, a 7-step appointment workflow, estimators for 6 trades and an AI Coworker, in active development with a public demo at crm.runova.dev.",
      },
      {
        q: 'Where does it run and who owns it?',
        a: "It depends on the plan. On the managed plan I host and run it for you, the server is included in the monthly fee and the code stays with me. If you leave, you get a full export of your data. On the own-server plan you own the app, the code and the server, which sits in your own cloud account. Both come with encrypted backups and a written runbook. More on [running it on your own server](/services/your-own-server).",
      },
      {
        q: 'How long does it take to set up?',
        a: 'Within 30 days, on both plans. Everything is set up and running in that time.',
      },
      {
        q: 'How are changes shipped after launch?',
        a: 'Through a review-and-deploy pipeline. Each change is gated on tests, reviewed by Claude and rolled back automatically if it fails. For Capitol Improvements it has shipped more than 300 changes, each gated on 4,100+ automated tests.',
      },
      {
        q: 'Who maintains it?',
        a: 'I do. I build it, deploy it and keep running it. Capitol Improvements kept me for three years.',
      },
    ],
    pricing: true,
    offers: OFFERS,
    updated: '2026-12-25',
    related: [
      { label: 'Capitol Improvements', href: CI, note: 'The roofing CRM and the LEAP migration' },
      { label: 'Runova CRM', href: '/work/runova-crm', note: 'My own CRM product for home-improvement contractors' },
      { label: 'LEAP CRM alternatives', href: '/blog/leap-crm-alternatives', note: 'Another tool, or your own CRM' },
      { label: 'Migrations', href: '/services/migrations', note: 'Data moved with parity proven' },
      { label: 'AI phone agent', href: '/services/ai-phone-agent', note: 'Books appointments into the CRM' },
    ],
  },
  {
    slug: 'ai-phone-agent',
    name: 'AI phone agent',
    short: 'A phone agent that checks live calendars and books into your CRM.',
    headline: 'Call the demo at (240) 820-3353',
    title: 'AI receptionist and phone agent for roofing companies | Usama Rehman',
    description: 'An AI phone agent on VAPI that checks each rep\'s live calendar and books into your CRM. 32 roof inspections booked in 13 days. Demo: (240) 820-3353.',
    result: 'In 13 days, the voice agent booked 32 roof inspections from live calls, for a total call cost of $18.59.',
    h1: 'AI receptionist for roofing companies and contractors',
    serviceType: 'AI phone agent development',
    answer:
      "I build AI phone agents that answer the call, check each sales rep's live calendar and book the appointment into your CRM. The one I built for Capitol Improvements, a roofing and exteriors company in Maryland, runs on VAPI. You can call the demo at [(240) 820-3353](tel:+12408203353).",
    proof: [
      { value: '(240) 820-3353', label: 'live demo line, call it and talk to the agent', client: 'Demo', href: 'tel:+12408203353' },
      { value: '32 inspections', label: 'booked from live calls in 13 days, each after a live calendar check', client: 'Capitol Improvements', href: CI },
      { value: '$18.59 call cost', label: 'voice and AI usage across all 207 calls in those 13 days', client: 'Capitol Improvements', href: CI },
      { value: 'Chatbot', label: 'website chatbot that answers from company knowledge and books against the same calendars', client: 'Capitol Improvements', href: CI },
    ],
    priceLine: 'Managed: $999 setup, then $149 a month. Own server: $5,999 once. Call and AI usage is billed by the providers.',
    whoFor:
      "Businesses where a missed call is a missed appointment, and where booking means checking several sales reps' calendars by hand.",
    whoNotFor: NOT_FOR_LINE,
    questions: [
      {
        q: 'What does the agent do on a call?',
        a: "It answers the call, checks each sales rep's live calendar and books the appointment into the CRM. The booking lands in the system your team already works in.",
      },
      {
        q: 'What does an AI phone agent cost?',
        a: 'The same two plans as everything I build. Managed is $999 setup, then $149 a month, with the server included. Own server is $5,999 once with 3 months of care included, then care is optional at $149 a month. Call and AI usage is billed to you by the voice and AI providers. For Capitol Improvements, 13 days of live calls cost $18.59 in total.',
      },
      {
        q: 'What is it built on?',
        a: 'The phone agent runs on VAPI, a voice orchestration platform for AI phone calls. Across my builds I use the Claude API, OpenAI and Gemini.',
      },
      {
        q: 'Does it connect to the CRM we already have?',
        a: "The one in production books into the [custom CRM](/services/custom-crm) I built for Capitol Improvements. I've also built integrations with Twilio, HubSpot, Google Workspace and LEAP. Tell me which CRM you use and I'll tell you on the first call what it allows.",
      },
      {
        q: 'Can you set up an AI receptionist for tradies in Australia?',
        a: 'Yes. I build it the same way: an Australian phone number, your hours in your own time zone, and bookings into your calendar or CRM. I already work Australian hours for clients in Perth, such as [Atrium Homes](/work/atrium-homes) and [Transformula](/work/transformula).',
      },
      {
        q: 'How do you know it works?',
        a: "I read the calls. When I analysed the live agent's real calls, 9 of 29 conversations ended in a booking. That analysis is what I rebuilt the agent from. In 13 days, the voice agent booked 32 roof inspections from live calls, for a total call cost of $18.59.",
      },
      {
        q: 'Can I try it?',
        a: 'Yes. Call [(240) 820-3353](tel:+12408203353) and talk to it.',
      },
      {
        q: 'Is there a website version?',
        a: "Capitol Improvements also has a website chatbot. It answers from company knowledge and books against the same sales reps' calendars in real time.",
      },
      {
        q: 'Who runs it after launch?',
        a: 'I do. I build it, deploy it and keep running it.',
      },
    ],
    pricing: true,
    offers: OFFERS,
    updated: '2026-12-25',
    related: [
      { label: 'Capitol Improvements', href: CI, note: 'The phone agent in production' },
      { label: 'Custom CRM', href: '/services/custom-crm', note: 'The CRM it books into' },
      { label: 'AI receptionist cost', href: '/blog/ai-receptionist-cost', note: 'A real bill from 13 days' },
    ],
  },
  {
    slug: 'member-portals',
    name: 'Member and client portals',
    short: 'Portals that mirror your billing or membership system.',
    headline: '42,000 members and 85,000 contracts mirrored from PerfectGym',
    title: 'PerfectGym member portal and API integration | Usama Rehman',
    description: 'Member and client portals that mirror your billing system. 42,000 members and 85,000 contracts mirrored from PerfectGym for a Perth gym group.',
    h1: 'Member portals built on PerfectGym, Trainerize and Stripe',
    serviceType: 'Member portal development',
    updated: '2026-12-30',
    answer:
      'I build member and client portals that mirror your billing or membership system, so members see their own data in one portal. For Transformula and Chasing Better 247, a coaching business and a gym group in Perth, the portals mirror 42,000 members and 85,000 contracts from PerfectGym. The enrollment pipeline created 7,564 training-app accounts on launch day.',
    proof: [
      { value: '42,000', label: 'members mirrored from PerfectGym', client: 'Transformula and Chasing Better 247', href: TF },
      { value: '85,000', label: 'contracts mirrored from PerfectGym', client: 'Transformula and Chasing Better 247', href: TF },
      { value: '7,564', label: 'training-app accounts on launch day', client: 'Transformula', href: TF },
      { value: '38 of 47', label: 'failed-payment episodes resolved automatically', client: 'Transformula', href: TF },
      { value: '508', label: 'daily runs, 2,047 check-in messages, no failures', client: 'Transformula', href: TF },
    ],
    whoFor:
      'Gyms, coaching businesses and membership businesses whose member data sits in one system, coaching in another and payments in a third.',
    whoNotFor: NOT_FOR_LINE,
    questions: [
      {
        q: 'Can a portal sit on top of PerfectGym?',
        a: 'Yes. The Transformula and Chasing Better 247 portals mirror 42,000 members and 85,000 contracts from PerfectGym. Members and coaches work in the portal while PerfectGym stays the billing system.',
      },
      {
        q: 'Which gym software APIs do you work with?',
        a: 'PerfectGym, Trainerize and Stripe. The Transformula and Chasing Better 247 portals mirror 42,000 members and 85,000 contracts from PerfectGym, and the failed-payment handling works across Stripe and Trainerize.',
      },
      {
        q: 'What can members and coaches do in it?',
        a: "Members track their weight, see their meal plans, check leaderboards and their progress, and go through a save flow before they cancel. Admins see each member's detail, set points rules and read a member journey log. The coach platform is in daily use by Transformula's coaches.",
      },
      {
        q: 'What happens when a payment fails?',
        a: 'Automation handles it across Stripe and Trainerize. It resolved 38 of 47 failed-payment episodes automatically and was rolled out in 8 days.',
      },
      {
        q: 'Can it replace our n8n workflows and spreadsheets?',
        a: 'Yes. Four n8n workflows were replaced by coded services. They have sent 2,047 check-in messages across 508 daily runs with no failures. Here is [how I replace no-code workflows](/services/replace-n8n-with-code).',
      },
      {
        q: 'Do you build lead management for gyms too?',
        a: 'Yes. In the same engagement I built a multi-tenant lead-management system for personal-training gyms. It runs for 4 gyms and has routed 162 leads.',
      },
      {
        q: 'Where does member data live?',
        a: 'On its own server, either managed by me or in your own cloud account. More on [running it on your own server](/services/your-own-server).',
      },
    ],
    pricing: true,
    offers: OFFERS,
    related: [
      { label: 'Transformula and Chasing Better 247', href: TF, note: 'The portals, with screenshots' },
      { label: 'PerfectGym API', href: '/blog/perfectgym-api', note: 'Two live portals, 42,000 members' },
      { label: 'Replace n8n with code', href: '/services/replace-n8n-with-code', note: 'No-code workflows rebuilt as services' },
      { label: 'Your own server', href: '/services/your-own-server', note: 'Where the member data lives' },
    ],
  },
  {
    slug: 'spreadsheet-to-app',
    name: 'Spreadsheet to web app',
    short: "Send me the tracker your business runs on. I'll send back a working demo.",
    headline: 'Working demo the same day, live in four weeks',
    title: 'Spreadsheet to web app: your Excel tracker, rebuilt | Usama Rehman',
    description: 'Send me the Excel tracker your business runs on. Atrium Homes got a working demo the same day and a live job tracker on their own server in four weeks.',
    h1: 'Turn the spreadsheet your business runs on into a web app',
    serviceType: 'Spreadsheet to web application development',
    answer:
      "Send me the tracker your business runs on and I'll send back a working demo. For Atrium Homes, a home builder in Perth, the demo was ready on the day of first contact and I found 10 defects in the workbook. The job tracker was live on their own server within four weeks.",
    proof: [
      { value: 'Same day', label: 'working demo, on the day of first contact', client: 'Atrium Homes', href: AH },
      { value: 'Four weeks', label: 'from the Excel tracker to a live system', client: 'Atrium Homes', href: AH },
      { value: '24 and 74', label: 'stages and steps in the job tracker', client: 'Atrium Homes', href: AH },
      { value: '10', label: 'workbook defects found', client: 'Atrium Homes', href: AH },
      { value: '9 of 16', label: 'changes went from label to production with no human click', client: 'Atrium Homes', href: AH },
    ],
    whoFor:
      'A business that runs on one Excel workbook or shared spreadsheet that has grown past what a spreadsheet can safely hold.',
    whoNotFor: NOT_FOR_LINE,
    questions: [
      {
        q: 'Convert an Excel or Google Sheets file to a web app',
        a: "Send me the file. It shows me how the business runs today, and I build a web app that does the same job on its own server, with its own sign-in. For Atrium Homes the starting point was one Excel workbook, and the working demo was ready the same day. A sheet can also stay the place you edit: Soleco's quote tool ran its copy and battery prices from a Google Sheet, with no developer needed. See the [heat pump configurator](/work/climartis).",
      },
      {
        q: 'When has a spreadsheet stopped being enough?',
        a: 'When the business depends on it and nobody can check it. Atrium Homes ran every job through one Excel workbook. It had 10 defects nobody had spotted, and it could not show who was allowed to see what.',
      },
      {
        q: "What do you get that Excel can't do?",
        a: "A job tracker with 24 stages and 74 steps, status rules that count business days, row-level security, sign-in with passkeys and nightly backups. That's what Atrium Homes runs on now.",
      },
      {
        q: 'How long does it take?',
        a: "For Atrium Homes the demo was ready the same day and the system was live within four weeks. That's one project, not a promise for every build.",
      },
      {
        q: "What happens to the spreadsheet's data and its mistakes?",
        a: 'Building the demo is how they surface. For Atrium Homes I found 10 defects in the workbook while building it, before anything went live.',
      },
      {
        q: "How are changes made once it's live?",
        a: 'Through a review-and-deploy pipeline. Each change is gated on tests, reviewed by Claude and rolled back automatically if it fails. For Atrium Homes it took 9 of 16 changes from label to production with no human click, and automatic rollback was proven in a drill.',
      },
      {
        q: 'Where does it run?',
        a: 'On its own server, with nightly backups, managed by me or in your own cloud account. More on [running it on your own server](/services/your-own-server).',
      },
    ],
    pricing: true,
    offers: OFFERS,
    related: [
      { label: 'Atrium Homes', href: AH, note: 'The Excel tracker turned job tracker' },
      { label: 'Your own server', href: '/services/your-own-server', note: 'Where it runs' },
      { label: 'Custom CRM', href: '/services/custom-crm', note: 'When the tracker is really a CRM' },
    ],
  },
  {
    slug: 'replace-n8n-with-code',
    name: 'Replace n8n with code',
    short: 'n8n, Zapier or Make workflows rebuilt as coded services on their own server.',
    headline: 'Four n8n workflows replaced, 508 daily runs with no failures',
    title: 'Replace n8n with code: Python, built with Claude | Usama Rehman',
    description: 'n8n, Zapier or Make workflows rebuilt as coded services on their own server. Four n8n workflows replaced for a gym group: 508 daily runs with no failures.',
    h1: 'Replace n8n, Zapier or Make workflows with coded services',
    serviceType: 'Workflow automation development',
    answer:
      'I rebuild n8n, Zapier and Make workflows as coded services on their own server, managed by me or in your own cloud account. I build them with Claude Code and I do the architecture and the review myself. For Transformula, four n8n workflows became coded services that have sent 2,047 check-in messages across 508 daily runs with no failures.',
    proof: [
      { value: '4', label: 'n8n workflows replaced by coded services', client: 'Transformula', href: TF },
      { value: '508', label: 'daily runs with no failures', client: 'Transformula', href: TF },
      { value: '11', label: 'n8n workflows rebuilt as one application with a tool-calling sales agent', client: 'LunoMotion', href: LM },
      { value: '42', label: 'n8n workflows built since 2025, so I know the tool I replace', client: 'Track record' },
    ],
    whoFor:
      'A team whose n8n, Zapier or Make workflows now hold the business together and have become fragile.',
    whoNotFor: NOT_FOR_LINE,
    questions: [
      {
        q: 'When should you replace n8n with code?',
        a: "When the workflows hold the business together. Transformula had member data in PerfectGym, coaching in Trainerize, payments in Stripe and four n8n workflows between them. LunoMotion's clients had outgrown their no-code workflows and needed real applications behind them.",
      },
      {
        q: 'An n8n alternative: your workflows as code',
        a: 'Moving to another no-code tool keeps the same weak points. I rebuild each workflow as a coded service with tests on every change, running on its own server. For LunoMotion, 11 n8n workflows became one application.',
      },
      {
        q: 'When should you keep n8n?',
        a: "When it already does the job. If a cheap off-the-shelf tool works, keep it, and I'll tell you that on the first call. I've built 42 n8n workflows since 2025, so I know where it holds up.",
      },
      {
        q: 'Can Claude replace n8n?',
        a: 'In two ways. I build the replacement services with Claude Code, and I do the architecture and the review myself. Inside the application an AI model can also do the reasoning step. For LunoMotion I rebuilt 11 n8n workflows as one application with a tool-calling sales agent, and on a deal-sourcing platform Claude turns an acquisition mandate into searches.',
      },
      {
        q: 'What does the replacement run on?',
        a: 'Python (FastAPI or Flask) or TypeScript, PostgreSQL and Docker Compose, on one server, managed by me or in your own cloud account. More on [running it on your own server](/services/your-own-server).',
      },
      {
        q: 'How do you know nothing broke in the move?',
        a: 'Tests gate every change before it ships. When data moves, I prove parity. The hotel KPI dashboard I moved for LunoMotion matched across 2,382 data points with 0 mismatches. Here is [how I run migrations](/services/migrations).',
      },
      {
        q: 'Do you still build in n8n?',
        a: 'No n8n, Zapier or Make in new builds. New work is ordinary code. On the own-server plan the repo is yours.',
      },
    ],
    pricing: true,
    offers: OFFERS,
    related: [
      { label: 'Transformula and Chasing Better 247', href: TF, note: 'Four n8n workflows replaced' },
      { label: 'LunoMotion', href: LM, note: '11 n8n workflows rebuilt as one application' },
      { label: 'Your own server', href: '/services/your-own-server', note: 'Where the services run' },
      { label: 'Migrations', href: '/services/migrations', note: 'How parity is proven' },
      { label: 'n8n vs Claude Code', href: '/blog/n8n-vs-claude-code', note: 'When to keep n8n, when to rebuild' },
    ],
  },
  {
    slug: 'migrations',
    name: 'Migrations',
    short: 'Data and content moved with parity proven, not assumed.',
    headline: '2,382 data points checked, 0 mismatches',
    title: 'CRM and data migrations with parity proven | Usama Rehman',
    description: 'Data and content moved with parity proven, not assumed. 2,479 contacts and 2,704 jobs out of LEAP with 0 errors. 2,382 data points, 0 mismatches.',
    h1: 'Data and CRM migrations, with parity proven',
    serviceType: 'Data and CRM migration',
    answer:
      'I move data and content between systems and prove the result matches before the old system is switched off. For Capitol Improvements I moved 2,479 contacts and 2,704 jobs out of LEAP with 0 errors. For LunoMotion I moved a hotel KPI dashboard to a self-hosted setup with 0 mismatches across 2,382 data points.',
    proof: [
      { value: '0 errors', label: '2,479 contacts and 2,704 jobs out of LEAP', client: 'Capitol Improvements', href: CI },
      { value: '719', label: 'content items moved from Webflow to Strapi 5', client: 'Capitol Improvements', href: CI },
      { value: '2,382', label: 'data points checked, 0 mismatches', client: 'LunoMotion', href: LM },
      { value: '18-minute', label: 'cutover between hosting providers', client: 'Capitol Improvements', href: CI },
    ],
    whoFor:
      "A business leaving a CRM, a website platform or a host, that can't afford to lose records on the way.",
    whoNotFor: NOT_FOR_LINE,
    questions: [
      {
        q: 'Can you get our data out of LEAP?',
        a: 'Yes. For Capitol Improvements I moved 2,479 contacts and 2,704 jobs out of LEAP with 0 errors. While both systems ran, a sync pulled new LEAP records across every 15 minutes, so the new CRM stayed current during the changeover.',
      },
      {
        q: 'What does a migration cost?',
        a: 'Nothing. The migration itself is free, with or without a new build. If your data moves into a system I build, you pay for that system on one of two plans: Managed at $999 setup and $149 a month with the server included, or Own server at $5,999 once.',
      },
      {
        q: 'How do you prove nothing was lost?',
        a: 'I check the new system against the old one before the switch. For the hotel KPI dashboard that meant 2,382 data points with 0 mismatches.',
      },
      {
        q: "Can you move a website's content too?",
        a: 'Yes. For Capitol Improvements I moved 719 content items from Webflow to Strapi 5.',
      },
      {
        q: 'How much downtime does a move cause?',
        a: "The server move I did for Capitol Improvements, between two hosting providers, took an 18-minute cutover.",
      },
      {
        q: 'What do you migrate to?',
        a: 'To a [custom CRM](/services/custom-crm), or to another system on [its own server](/services/your-own-server), managed by me or in your own cloud account. The migration is free either way.',
      },
    ],
    updated: '2026-12-25',
    related: [
      { label: 'Capitol Improvements', href: CI, note: 'The LEAP migration and the Webflow move' },
      { label: 'LunoMotion', href: LM, note: 'The hotel KPI dashboard migration' },
      { label: 'Custom CRM', href: '/services/custom-crm', note: 'Where the data often lands' },
      { label: 'LEAP CRM alternatives', href: '/blog/leap-crm-alternatives', note: 'How the LEAP move worked' },
    ],
    pricing: true,
    pricingLead: 'The migration itself is free, with or without a new build. If your data moves into a system I build, that system runs on one of these two plans.',
    pricingNote: 'Both plans are set up and running within 30 days. On both, AI usage is billed to you directly by your AI provider.',
    offers: [
      { name: 'Data migration', price: '0', description: 'The migration itself is free, with or without a new build.' },
      ...OFFERS,
    ],
    result: 'The migration itself is free, with or without a new build.',
  },
  {
    slug: 'your-own-server',
    name: 'Your own server',
    short: 'One server per system, with encrypted backups and a runbook. Managed by me, or yours outright.',
    headline: 'Hosting providers moved in an 18-minute cutover',
    title: 'Self-hosted CRM and apps on a server you own | Usama Rehman',
    description: 'Your system on its own server, managed by me or in your own cloud account, with encrypted backups and a written runbook. Hosting moved in an 18-minute cutover.',
    h1: 'Your systems on a server you own',
    serviceType: 'Self-hosted deployment and operations',
    answer:
      'Everything I build runs on its own server, with encrypted backups and a written runbook. There are two ways to have it. On the managed plan I host it, the server is included in the monthly fee and the code stays with me. On the own-server plan you buy it outright, and the app, the code and the server sit in your own accounts. Either way I set it up, deploy to it and keep running it.',
    proof: [
      { value: '$5,999', label: 'to own the app and the server outright', client: 'Custom CRM' },
      { value: '18-minute', label: 'cutover between hosting providers', client: 'Capitol Improvements', href: CI },
      { value: '18', label: 'containers in production', client: 'Capitol Improvements', href: CI },
      { value: 'Nightly', label: 'backups on the client server', client: 'Atrium Homes', href: AH },
      { value: 'Proven', label: 'automatic rollback, tested in a drill', client: 'Atrium Homes', href: AH },
    ],
    whoFor:
      'A business that wants its systems, code and data in its own accounts, not rented from a SaaS vendor or held by a developer.',
    whoNotFor: NOT_FOR_LINE,
    questions: [
      {
        q: 'What does "a server you own" mean?',
        a: 'On the own-server plan the server sits in your own cloud account. The code sits in a repo you own. The data stays with you. On the managed plan I host the server and keep the code, and you get a full export of your data if you leave.',
      },
      {
        q: 'What does it cost to run?',
        a: 'On the managed plan the server is included in the monthly fee, so there is no separate hosting bill. On the own-server plan you pay your provider directly. On both, AI usage is billed to you by your AI provider. For any build, managed is $999 setup, then $149 a month. Owning it outright is $5,999 once with 3 months of care included. After that, care is optional at $149 a month.',
      },
      {
        q: 'Which hosting provider do you use?',
        a: "Whichever you choose. On the own-server plan the account is yours, so the server can sit at Hetzner, Contabo or any provider that gives you a Linux server. I set it up there the same way.",
      },
      {
        q: 'What happens if it breaks or a deploy goes wrong?',
        a: "Backups are encrypted and there's a written runbook. Every change goes through a test-gated pipeline that rolls back automatically if it fails. For Atrium Homes that rollback was proven in a drill.",
      },
      {
        q: 'Can you move us off our current host?',
        a: 'Yes. I moved Capitol Improvements between hosting providers in an 18-minute cutover. For LunoMotion I moved a hotel KPI dashboard to a self-hosted setup with 0 mismatches across 2,382 data points. Here is [how I run migrations](/services/migrations).',
      },
      {
        q: 'What is it built with?',
        a: 'Docker Compose, Linux, Caddy, Traefik and GitHub Actions, with backups and restore set up from the start.',
      },
      {
        q: 'What if you are not around?',
        a: 'The runbook says how the system runs. On the own-server plan the repo and the server are yours. On the managed plan you get a full export of your data if you leave. I also stay on. Capitol Improvements kept me for three years.',
      },
    ],
    pricing: true,
    offers: OFFERS,
    related: [
      { label: 'Capitol Improvements', href: CI, note: 'The 18-minute cutover, 18 containers' },
      { label: 'Atrium Homes', href: AH, note: 'Nightly backups and a rollback drill' },
      { label: 'Migrations', href: '/services/migrations', note: 'Moving off your current host' },
    ],
  },
];

/** Which service pages each case study links to. */
export const WORK_SERVICES: Record<string, string[]> = {
  'capitol-improvements': ['custom-crm', 'ai-phone-agent', 'migrations'],
  'runova-crm': ['custom-crm'],
  transformula: ['member-portals', 'replace-n8n-with-code'],
  'atrium-homes': ['spreadsheet-to-app'],
  climartis: ['spreadsheet-to-app', 'custom-crm'],
  lunomotion: ['replace-n8n-with-code', 'migrations'],
  'chasingbetter-plus': ['member-portals'],
};

// One related case per case study, same industry or same kind of build (fix 16).
export const RELATED_WORK: Record<string, string> = {
  'capitol-improvements': 'runova-crm',
  'runova-crm': 'capitol-improvements',
  'atrium-homes': 'capitol-improvements',
  transformula: 'chasingbetter-plus',
  'chasingbetter-plus': 'transformula',
  lunomotion: 'transformula',
  climartis: 'atrium-homes',
  clientspring: 'lunomotion',
};

/** Home service card index -> service page slug. */
export const CARD_SERVICE: Record<string, string> = {
  '01': 'custom-crm',
  '02': 'ai-phone-agent',
  '03': 'member-portals',
  '04': 'spreadsheet-to-app',
  '05': 'replace-n8n-with-code',
  '06': 'migrations',
  '08': 'your-own-server',
};

const linkPattern = /\[([^\]]+)\]\(([^)\s]+)\)/g;
const escapeHtml = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Answer text with [text](/path) links, as HTML. */
export function answerHtml(text: string): string {
  let html = '';
  let last = 0;
  for (const match of text.matchAll(linkPattern)) {
    html += escapeHtml(text.slice(last, match.index));
    html += `<a href="${escapeHtml(match[2])}">${escapeHtml(match[1])}</a>`;
    last = (match.index ?? 0) + match[0].length;
  }
  return html + escapeHtml(text.slice(last));
}

/** Answer text with links reduced to their anchor text, for structured data. */
export function answerText(text: string): string {
  return text.replace(linkPattern, '$1');
}
