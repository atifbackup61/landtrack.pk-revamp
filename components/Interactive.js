'use client';
// Small client-side pieces: tabs, testimonial slider, scroll reveal, app pop-up,
// "help with" links that pre-select the contact form, and copy-link.
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { Icon } from './Icons';
import { LINKS } from '@/lib/site';

/* ---------- Tabs (B2B / B2C) ---------- */
export function Tabs({ tabs }) {
  const [active, setActive] = useState(0);
  // A link such as /#seo-aeo-geo opens the tab that holds that card, then scrolls to it.
  useEffect(() => {
    const open = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      const el = id ? document.getElementById(id) : null;
      const panel = el?.closest('[role="tabpanel"]');
      const i = panel ? tabs.findIndex((t) => `panel-${t.id}` === panel.id) : -1;
      if (i < 0) return;
      setActive(i);
      requestAnimationFrame(() => el.scrollIntoView({ block: 'start' }));
    };
    open();
    window.addEventListener('hashchange', open);
    return () => window.removeEventListener('hashchange', open);
  }, []); // eslint-disable-line react-hooks/exhaustive-deps -- the tab list never changes
  return (
    <>
      <div className="tabs" role="tablist">
        {tabs.map((t, i) => (
          <button key={t.id} id={`tab-${t.id}`} role="tab" type="button" aria-selected={i === active} aria-controls={`panel-${t.id}`} onClick={() => setActive(i)}>
            {t.label}
          </button>
        ))}
      </div>
      {tabs.map((t, i) => (
        // Inactive panels stay in the HTML (crawlable) and are only hidden visually.
        <div key={t.id} id={`panel-${t.id}`} role="tabpanel" aria-labelledby={`tab-${t.id}`} className={i === active ? '' : 'tabpanel--hidden'}>
          {t.content}
        </div>
      ))}
    </>
  );
}

/* ---------- Testimonial slider ---------- */
export function Slider({ children, label }) {
  const track = useRef(null);
  const scroll = (dir) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector(':scope > *');
    el.scrollBy({ left: dir * ((card?.offsetWidth || 300) + 28), behavior: 'smooth' });
  };
  return (
    <div className="slider" aria-roledescription="carousel" aria-label={label}>
      <button type="button" className="slider__btn slider__btn--prev" onClick={() => scroll(-1)} aria-label="Previous"><Icon name="left" /></button>
      <div className="slider__track" ref={track}>{children}</div>
      <button type="button" className="slider__btn slider__btn--next" onClick={() => scroll(1)} aria-label="Next"><Icon name="right" /></button>
    </div>
  );
}

/* ---------- Reveal on scroll ---------- */
export function RevealObserver() {
  const pathname = usePathname();
  useEffect(() => {
    const els = document.querySelectorAll('.reveal:not(.is-visible)');
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && (e.target.classList.add('is-visible'), io.unobserve(e.target))),
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [pathname]);
  return null;
}

/* ---------- App pop-up (PropTech Club app) ---------- */
export function AppPopup() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (sessionStorage.getItem('lt-app-popup')) return;
    const t = setTimeout(() => setOpen(true), 8000);
    return () => clearTimeout(t);
  }, []);
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && close();
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);
  const close = () => {
    sessionStorage.setItem('lt-app-popup', '1');
    setOpen(false);
  };
  if (!open) return null;
  return (
    <div className="popup" role="dialog" aria-modal="true" aria-labelledby="popup-title" onClick={(e) => e.target === e.currentTarget && close()}>
      <div className="popup__box">
        <div className="popup__media"><img src="/images/mobile_app_image.webp" alt="PropTech Club app on a phone" /></div>
        <div className="popup__body">
          <button type="button" className="popup__close" onClick={close} aria-label="Close"><Icon name="close" /></button>
          <h2 id="popup-title">Take the PropTech Club with you</h2>
          <p>Meet other members, follow events and keep up with real estate news from your phone.</p>
          <a className="btn btn--play" href={LINKS.clubApp} target="_blank" rel="noopener" onClick={close}>
            <Icon name="googleplay" /> Download on Google Play
          </a>
        </div>
      </div>
    </div>
  );
}

/* ---------- Link that scrolls to the form and pre-selects "I need help with" ---------- */
export function HelpLink({ help, className, children }) {
  return (
    <a
      href="#contact"
      className={className}
      onClick={() => help && window.dispatchEvent(new CustomEvent('lt:help', { detail: help }))}
    >
      {children}
    </a>
  );
}

/* ---------- Copy link ---------- */
export function CopyLink() {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      aria-label={done ? 'Link copied' : 'Copy link'}
      title={done ? 'Link copied' : 'Copy link'}
      onClick={() => {
        navigator.clipboard?.writeText(window.location.href);
        setDone(true);
      }}
    >
      <Icon name={done ? 'check' : 'link'} />
    </button>
  );
}
