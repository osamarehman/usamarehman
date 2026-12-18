// Vercel Function: receives the "Start a project" form and emails it to Usama through Emailit.
// Env vars (set in Vercel → Project → Settings → Environment Variables):
//   EMAILIT_API_KEY  required (a "sending" key is enough)
//   CONTACT_FROM     optional, defaults to hello@usamarehman.dev. Must be on a domain verified in Emailit.
//   CONTACT_TO       optional, defaults to the address on the site

const DEFAULT_TO = 'osamarehmanmughal@gmail.com';
const DEFAULT_FROM = 'usamarehman.dev <hello@usamarehman.dev>';
const LIMITS = { name: 120, email: 200, workflow: 5000, tools: 500, from: 100 };
const FROM_RE = /^[a-z0-9/-]{1,100}$/;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const json = (status, body) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });

async function readFields(request) {
  const type = request.headers.get('content-type') || '';
  if (type.includes('application/json')) return { fields: await request.json(), isForm: false };
  const form = await request.formData();
  return { fields: Object.fromEntries(form.entries()), isForm: true };
}

export async function POST(request) {
  let fields;
  let isForm = false;
  try {
    ({ fields, isForm } = await readFields(request));
  } catch {
    return json(400, { ok: false, error: 'Could not read the form.' });
  }

  const clean = (key) => String(fields?.[key] ?? '').trim().slice(0, LIMITS[key] ?? 200);
  const name = clean('name');
  const email = clean('email');
  const workflow = clean('workflow');
  const tools = clean('tools') || 'Not specified';
  // Page the reader came from, e.g. blog/n8n-vs-claude-code. Anything else is dropped.
  const from = FROM_RE.test(clean('from')) ? clean('from') : '';
  const done = (status, body) =>
    isForm ? Response.redirect(new URL(body.ok ? '/?sent=1#contact' : '/?sent=0#contact', request.url), 303) : json(status, body);

  // Honeypot: real visitors never see or fill this field.
  if (String(fields?.company_website ?? '').trim()) return done(200, { ok: true });

  if (!name || !workflow || !EMAIL_RE.test(email)) {
    return done(400, { ok: false, error: 'Please fill in the workflow, your name and a valid email.' });
  }

  const key = process.env.EMAILIT_API_KEY;
  if (!key) return done(503, { ok: false, error: 'The form is not configured yet.' });

  const cameFrom = from ? `\n\nCame from:\nhttps://www.usamarehman.dev/${from}` : '';
  const text = `The workflow costing them the most hours:\n${workflow}\n\nTools involved:\n${tools}\n\nFrom:\n${name}\n${email}${cameFrom}\n\nSent from the form on usamarehman.dev. Reply to this email to answer ${name}.`;

  const res = await fetch('https://api.emailit.com/v2/emails', {
    method: 'POST',
    headers: { authorization: `Bearer ${key}`, 'content-type': 'application/json' },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM || DEFAULT_FROM,
      to: [process.env.CONTACT_TO || DEFAULT_TO],
      reply_to: email,
      subject: from ? `Project enquiry from ${name} (via /${from})` : `Project enquiry from ${name}`,
      text,
      tracking: false,
    }),
  }).catch(() => null);

  if (!res || !res.ok) return done(502, { ok: false, error: 'The message did not go through.' });
  return done(200, { ok: true });
}

export function GET() {
  return json(405, { ok: false, error: 'Use POST.' });
}
