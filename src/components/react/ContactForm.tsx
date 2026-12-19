import { useEffect, useState, type SyntheticEvent } from 'react';
import { SITE } from '../../data/site';
import { ArrowRight } from '../Icons';

type State = 'idle' | 'sending' | 'sent' | 'failed';

function mailtoDraft(data: FormData) {
  const name = String(data.get('name') || '');
  const email = String(data.get('email') || '');
  const workflow = String(data.get('workflow') || '');
  const tools = String(data.get('tools') || 'Not specified');
  const subject = `Project enquiry from ${name}`;
  const body = `Hi Usama,\n\nThe workflow costing us the most hours:\n${workflow}\n\nTools involved:\n${tools}\n\nFrom:\n${name}\n${email}`;
  return `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export default function ContactForm() {
  const [state, setState] = useState<State>('idle');
  const [draft, setDraft] = useState(`mailto:${SITE.email}`);
  const [sentTo, setSentTo] = useState('');
  const [from, setFrom] = useState('');

  // Result of a no-JavaScript submit, which the function redirects back with ?sent=1 or ?sent=0.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const sent = params.get('sent');
    // Page the reader came from (?from=blog/<slug>), sent with the enquiry. Same pattern the API accepts.
    const source = params.get('from') || '';
    if (/^[a-z0-9/-]{1,100}$/.test(source)) setFrom(source);
    if (sent === '1') setState('sent');
    if (sent === '0') setState('failed');
  }, []);

  const handleSubmit = async (event: SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity() || state === 'sending') return;
    const data = new FormData(form);
    setDraft(mailtoDraft(data));
    setState('sending');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(data.entries())),
      });
      if (!res.ok) throw new Error(String(res.status));
      setSentTo(String(data.get('email') || ''));
      setState('sent');
      form.reset();
    } catch {
      setState('failed');
    }
  };

  return (
    <form className="contact-form" action="/api/contact" method="post" onSubmit={handleSubmit}>
      <p className="terminal-command"><span>$</span> start-project</p>
      <div className="form-field form-field-full">
        <label htmlFor="workflow"><span>?</span> What workflow is costing you the most hours?</label>
        <textarea id="workflow" name="workflow" rows={4} maxLength={5000} placeholder="The process, where it slows down, and what a better day would look like" required />
      </div>
      <div className="form-field form-field-full">
        <label htmlFor="tools"><span>?</span> Which tools does it touch? <small>Optional</small></label>
        <input id="tools" name="tools" type="text" maxLength={500} placeholder="A spreadsheet, your CRM, Stripe, email, anything else" />
      </div>
      <div className="form-row">
        <div className="form-field">
          <label htmlFor="contact-name"><span>?</span> Your name</label>
          <input id="contact-name" name="name" type="text" autoComplete="name" maxLength={120} placeholder="First name is fine" required />
        </div>
        <div className="form-field">
          <label htmlFor="contact-email"><span>?</span> Your email</label>
          <input id="contact-email" name="email" type="email" autoComplete="email" maxLength={200} placeholder="you@company.com" required />
        </div>
      </div>
      <input type="hidden" name="from" value={from} />
      <div className="form-trap" aria-hidden="true" style={{ position: 'absolute', left: '-10000px', width: 1, height: 1, overflow: 'hidden' }}>
        <label htmlFor="company_website">Leave this empty</label>
        <input id="company_website" name="company_website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="form-submit">
        <button className="button" type="submit" disabled={state === 'sending'}>
          {state === 'sending' ? 'Sending…' : 'Send to Usama'} <ArrowRight size={15} />
        </button>
        <p>It goes straight to my inbox. I read every message myself.</p>
      </div>
      <div role="status" aria-live="polite">
        {state === 'sent' && <p className="form-status">Sent. I'll reply to {sentTo || 'your email'}.</p>}
        {state === 'failed' && (
          <p className="form-status">
            It did not go through. Email me at <a href={`mailto:${SITE.email}`} style={{ textDecoration: 'underline' }}>{SITE.email}</a> or <a href={draft} style={{ textDecoration: 'underline' }}>open it as an email draft</a>.
          </p>
        )}
      </div>
    </form>
  );
}
