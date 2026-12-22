'use client';
import { useEffect, useId, useState } from 'react';
import { SITE, HELP_OPTIONS } from '@/lib/site';

// Contact form (section 15). Sends the lead to Bitrix24, same as the live site.
export default function LeadForm({ source = 'Website', defaultHelp = '', submitLabel = 'Send message' }) {
  const id = useId();
  const [help, setHelp] = useState(defaultHelp);
  const [status, setStatus] = useState({ type: '', msg: '' });
  const [sending, setSending] = useState(false);

  useEffect(() => {
    const onHelp = (e) => setHelp(e.detail);
    window.addEventListener('lt:help', onHelp);
    return () => window.removeEventListener('lt:help', onHelp);
  }, []);

  async function onSubmit(e) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const v = (k) => String(f.get(k) || '').trim();
    if (!v('firstName') || !v('lastName') || !v('email') || !v('phone')) {
      setStatus({ type: 'err', msg: 'Please fill in all required fields.' });
      return;
    }
    if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v('email'))) {
      setStatus({ type: 'err', msg: 'Please enter a valid email address.' });
      return;
    }
    const comments = [help && `I need help with: ${help}`, v('message')].filter(Boolean).join('\n');
    const payload = {
      fields: {
        TITLE: `Website enquiry: ${help || source}`,
        NAME: v('firstName'),
        LAST_NAME: v('lastName'),
        EMAIL: [{ VALUE: v('email'), VALUE_TYPE: 'WORK' }],
        PHONE: [{ VALUE: v('phone'), VALUE_TYPE: 'WORK' }],
        COMMENTS: comments,
        SOURCE_DESCRIPTION: `${source} — ${window.location.href}`,
      },
    };
    setSending(true);
    setStatus({ type: '', msg: '' });
    try {
      const res = await fetch(SITE.bitrixLeadUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (data?.result) {
        setStatus({ type: 'ok', msg: 'Thank you. Our team will contact you shortly.' });
        e.target.reset();
        setHelp(defaultHelp);
        window.gtag?.('event', 'generate_lead', { form_source: source });
      } else {
        setStatus({ type: 'err', msg: `We could not send the form. Please try again or call ${SITE.phone}.` });
      }
    } catch {
      setStatus({ type: 'err', msg: 'Something went wrong. Please try again later or message us on WhatsApp.' });
    } finally {
      setSending(false);
    }
  }

  return (
    <form className="form" onSubmit={onSubmit} noValidate>
      <div className="form__row">
        <div className="field"><label htmlFor={`${id}-fn`}>First name *</label><input id={`${id}-fn`} name="firstName" autoComplete="given-name" required /></div>
        <div className="field"><label htmlFor={`${id}-ln`}>Last name *</label><input id={`${id}-ln`} name="lastName" autoComplete="family-name" required /></div>
      </div>
      <div className="field"><label htmlFor={`${id}-em`}>Email address *</label><input id={`${id}-em`} name="email" type="email" autoComplete="email" required /></div>
      <div className="field"><label htmlFor={`${id}-ph`}>Contact number *</label><input id={`${id}-ph`} name="phone" type="tel" autoComplete="tel" placeholder="321 0000000" required /></div>
      <div className="field">
        <label htmlFor={`${id}-hw`}>I need help with (optional)</label>
        <select id={`${id}-hw`} name="help" value={help} onChange={(e) => setHelp(e.target.value)}>
          <option value="">Choose one</option>
          {HELP_OPTIONS.map((o) => <option key={o}>{o}</option>)}
        </select>
      </div>
      <div className="field"><label htmlFor={`${id}-ms`}>Your message</label><textarea id={`${id}-ms`} name="message" placeholder="Tell us the project name, the area and what you need help with" /></div>
      <button className="btn btn--navy btn--block" type="submit" disabled={sending}>{sending ? 'Sending…' : submitLabel}</button>
      <p className={`form-status${status.type ? ` is-${status.type}` : ''}`} role="status" aria-live="polite">{status.msg}</p>
    </form>
  );
}
