'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Icon } from './Icons';
import { SITE, LINKS, DIGITAL_SERVICES, ECOSYSTEM } from '@/lib/site';

const isExt = (h) => /^https?:/.test(h);

function NavLink({ href, children, active, onClick }) {
  if (isExt(href)) {
    return (
      <a className="nav__link" href={href} target="_blank" rel="noopener">
        {children}
        <Icon name="ext" />
      </a>
    );
  }
  return (
    <Link className="nav__link" href={href} aria-current={active ? 'page' : undefined} onClick={onClick}>
      {children}
    </Link>
  );
}

function Dropdown({ label, items, active, open, onToggle, onNavigate }) {
  return (
    <div className={`nav__item${open ? ' is-open' : ''}`}>
      <button className="nav__toggle" type="button" aria-expanded={open} aria-current={active ? 'page' : undefined} onClick={onToggle}>
        {label}
        <Icon name="chevron" />
      </button>
      <ul className="dropdown">
        {items.map(([href, text]) => (
          <li key={href}>
            {isExt(href) ? (
              <a href={href} target="_blank" rel="noopener">{text}</a>
            ) : href.startsWith('/#') ? (
              // Plain link so the browser jumps to the card (and opens its tab) on the home page.
              <a href={href} onClick={onNavigate}>{text}</a>
            ) : (
              <Link href={href} onClick={onNavigate}>{text}</Link>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Header() {
  const pathname = usePathname() || '/';
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDd, setOpenDd] = useState(null);

  const close = () => { 
    setMenuOpen(false);
    setOpenDd(null);
  };

  useEffect(close, [pathname]);
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    const onKey = (e) => e.key === 'Escape' && close();
    const onClick = (e) => !e.target.closest('.nav__item') && setOpenDd(null);
    document.addEventListener('keydown', onKey);
    document.addEventListener('click', onClick);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('click', onClick);
    };
  }, [menuOpen]);

  const toggle = (key) => setOpenDd((k) => (k === key ? null : key));
  const is = (p) => pathname === p || pathname.startsWith(p);

  return (
    <>
      <div className="topbar">
        <div className="container">
          <div className="topbar__contact">
            <a href={SITE.phoneHref}><Icon name="phone" />{SITE.phone}</a>
            <a href={`mailto:${SITE.email}`} className="hide-sm"><Icon name="mail" />{SITE.email}</a>
          </div>
          <div className="topbar__regions">
            <span><img src="/images/ksa.webp" alt="" width="16" height="16" />KSA</span>
            <span><img src="/images/uae.webp" alt="" width="16" height="16" />UAE</span>
            <span><img src="/images/trk.webp" alt="" width="16" height="16" />Turkey</span>
            <span className="topbar__lang">English</span>
          </div>
        </div>
      </div>
      <header className="header">
        <div className="container">
          <Link className="logo" href="/" aria-label="LandTrack.pk home">
            <img src="/images/landtrack-logo.webp" alt="LandTrack.pk" width="150" height="30" />
          </Link>
          <nav className={`nav${menuOpen ? ' is-open' : ''}`} id="site-nav" aria-label="Main">
            <button className="menu-btn nav-close" type="button" onClick={close} aria-label="Close menu">
              <Icon name="close" />
            </button>
            <NavLink href="/about-us/" active={is('/about-us')}>About Us</NavLink>
            <Dropdown
              label="Services"
              active={is('/services')}
              open={openDd === 'services'}
              onToggle={() => toggle('services')}
              onNavigate={close}
              items={[...DIGITAL_SERVICES.map((d) => [d.page, d.menu]), ['/services/', 'All services']]}
            />
            {/* <NavLink href="/about-us/#why-us">Why Us</NavLink> */}
            {/* <NavLink href={LINKS.platform}>Platform</NavLink> */}
            <Dropdown
              label="Events"
              open={openDd === 'events'}
              onToggle={() => toggle('events')}
              items={[['https://proptechclub.org', 'PropTech Club'], [LINKS.convention, 'PropTech Convention']]}
            />
            <Dropdown
              label="Our Ecosystem"
              open={openDd === 'products'}
              onToggle={() => toggle('products')}
              onNavigate={close}
              items={ECOSYSTEM}
            />
            <NavLink href="/blog/" active={is('/blog')}>Blogs</NavLink>
            <NavLink href="/contact/" active={is('/contact')}>Contact</NavLink>
          </nav>
          <button className="menu-btn" type="button" onClick={() => setMenuOpen(true)} aria-controls="site-nav" aria-expanded={menuOpen} aria-label="Open menu">
            <Icon name="menu" />
          </button>
        </div>
      </header>
      {menuOpen && <div className="nav-backdrop" onClick={close} />}
    </>
  );
}
