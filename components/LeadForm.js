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
    // Bots fill the hidden "website" field; drop those quietly.
    if (v('website')) {
      setStatus({ type: 'ok', msg: 'Thank you. Our team will contact you shortly.' });
      return;
    }
    const name = `${v('firstName')} ${v('lastName')}`;
    // EmailJS fills the template's {{variables}} with these and emails info@landtrack.pk.
    const ej = SITE.emailjs;
    const mail = {
      service_id: ej.serviceId,
      template_id: ej.templateId,
      user_id: ej.publicKey,
      template_params: {
        subject: `Website enquiry: ${help || source} (${name})`,
        name,
        email: v('email'),
        phone: v('phone'),
        help: help || '-',
        message: v('message') || '-',
        form: source,
        page: window.location.href,
      },
    };
    setSending(true);
    setStatus({ type: '', msg: '' });
    try {
      // The email and the Bitrix24 lead go out together, straight from the browser.
      // The visitor sees success if either one gets through.
      const post = (url, body) =>
        fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
      const sendEmail = ej.serviceId && ej.templateId && ej.publicKey
        ? post('https://api.emailjs.com/api/v1.0/email/send', mail).then((r) => r.ok).catch(() => false)
        : Promise.resolve(false);
      const sendCrm = post(SITE.bitrixLeadUrl, payload).then((r) => r.json()).then((d) => !!d?.result).catch(() => false);
      const [emailOk, crmOk] = await Promise.all([sendEmail, sendCrm]);
      if (emailOk || crmOk) {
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
      <div className="hp-field" aria-hidden="true"><label htmlFor={`${id}-ws`}>Website</label><input id={`${id}-ws`} name="website" tabIndex={-1} autoComplete="off" /></div>
      <div className="field"><label htmlFor={`${id}-ms`}>Your message</label><textarea id={`${id}-ms`} name="message" placeholder="Tell us the project name, the area and what you need help with" /></div>
      <button className="btn btn--navy btn--block" type="submit" disabled={sending}>{sending ? 'Sending…' : submitLabel}</button>
      <p className={`form-status${status.type ? ` is-${status.type}` : ''}`} role="status" aria-live="polite">{status.msg}</p>
    </form>
  );
}
