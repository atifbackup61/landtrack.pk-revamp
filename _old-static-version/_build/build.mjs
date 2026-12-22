// Static site generator for the Landtrack.pk clone.
// Usage:  node _build/build.mjs            (with live analytics tags)
//         ANALYTICS=0 node _build/build.mjs (staging build, no analytics)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE, SERVICES, TILES, UNIQUE, STATS, TESTIMONIALS, ACHIEVEMENTS, CLIENTS } from './content.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const POSTS = JSON.parse(fs.readFileSync(path.join(ROOT, '_build/data/posts.json'), 'utf8'))
  .sort((a, b) => new Date(b.date) - new Date(a.date));
const ANALYTICS = process.env.ANALYTICS !== '0';

const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const fmtDate = (d) => new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
const isExt = (h) => /^https?:/.test(h);
const extAttr = (h) => (isExt(h) ? ' target="_blank" rel="noopener"' : '');

// ---------------------------------------------------------------------------
// Icons (inline SVG, stroke style)
// ---------------------------------------------------------------------------
const P = {
  phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>',
  mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
  pin: '<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>',
  clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  chevron: '<path d="m6 9 6 6 6-6"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  ext: '<path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
  menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
  close: '<path d="M18 6 6 18M6 6l12 12"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',
  link: '<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',
  chart: '<path d="M3 3v18h18"/><path d="m7 15 4-4 3 3 6-6"/>',
  map: '<path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3z"/><path d="M9 3v15M15 6v15"/>',
  target: '<circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/>',
  coins: '<circle cx="8" cy="8" r="6"/><path d="M18.1 10.4A6 6 0 1 1 10.3 18M7 6h1v4M16.7 13.9l.7.7-2.8 2.8"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',
  layers: '<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 17 10 5 10-5M2 12l10 5 10-5"/>',
  megaphone: '<path d="m3 11 18-5v12L3 14v-3z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>',
  users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',
  bot: '<rect x="3" y="11" width="18" height="10" rx="2"/><circle cx="12" cy="5" r="2"/><path d="M12 7v4M8 16h.01M16 16h.01"/>',
  mic: '<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M19 10v2a7 7 0 0 1-14 0v-2M12 19v3"/>',
  globe: '<circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>',
  vr: '<path d="M3 8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-4l-2-3h-2l-2 3H5a2 2 0 0 1-2-2z"/><circle cx="8" cy="11" r="1.5"/><circle cx="16" cy="11" r="1.5"/>',
  cube: '<path d="M21 16V8a2 2 0 0 0-1-1.7l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.7l7 4a2 2 0 0 0 2 0l7-4a2 2 0 0 0 1-1.7z"/><path d="M3.3 7 12 12l8.7-5M12 22V12"/>',
  scale: '<path d="M12 3v18M7 21h10M5 7h14M5 7l-3 7a3 3 0 0 0 6 0zM19 7l-3 7a3 3 0 0 0 6 0z"/>',
  file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M16 13H8M16 17H8M10 9H8"/>',
  handshake: '<path d="m11 17 2 2a1 1 0 1 0 3-3"/><path d="m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.9-3.9a3 3 0 0 0-4.2 0l-.9.9a1 1 0 1 1-3-3l2.8-2.8a5.8 5.8 0 0 1 7 .9L21 7.7"/><path d="m21 3 1 11h-2M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3M3 4h8"/>',
  building: '<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M9 22v-4h6v4M8 6h.01M16 6h.01M12 6h.01M12 10h.01M12 14h.01M16 10h.01M16 14h.01M8 10h.01M8 14h.01"/>',
  chip: '<rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"/>',
  wifi: '<path d="M5 12.6a10 10 0 0 1 14 0M8.5 16.1a5 5 0 0 1 7 0M2 8.8a15 15 0 0 1 20 0M12 20h.01"/>',
  leaf: '<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.5 19 2c1 2 2 4.2 2 8 0 5.5-4.8 10-10 10z"/><path d="M2 21c0-3 1.9-5.4 5.1-6"/>',
  eye: '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>',
  flag: '<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1zM4 22v-7"/>',
  heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z"/>',
};
const icon = (n, cls = '') => `<svg${cls ? ` class="${cls}"` : ''} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n] || ''}</svg>`;

// Brand icons (filled)
const B = {
  whatsapp: '<path d="M17.5 14.4c-.3-.1-1.8-.9-2-1-.3-.1-.5-.1-.7.1-.2.3-.8 1-.9 1.2-.2.2-.3.2-.6.1-.3-.1-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.4-.5.3-.5v-.5c0-.1-.7-1.6-.9-2.2-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.8-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.1-.3-.2-.6-.3zM12 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4A9.8 9.8 0 0 1 12 2.2a9.8 9.8 0 0 1 9.8 9.8c0 5.4-4.4 9.8-9.8 9.8zM20.5 3.5A11.8 11.8 0 0 0 1.9 17.7L.2 24l6.4-1.7A11.8 11.8 0 0 0 24 12c0-3.2-1.2-6.2-3.5-8.5z"/>',
  facebook: '<path d="M24 12a12 12 0 1 0-13.9 11.9v-8.4H7.1V12h3V9.4c0-3 1.8-4.7 4.5-4.7 1.3 0 2.7.2 2.7.2v3h-1.5c-1.5 0-2 .9-2 1.9V12h3.4l-.5 3.5h-2.9v8.4A12 12 0 0 0 24 12z"/>',
  instagram: '<path d="M12 2.2c3.2 0 3.6 0 4.8.1 3.3.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-3.3-.1-4.8-1.7-4.9-4.9C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8C2.4 3.9 3.9 2.4 7.2 2.3 8.4 2.2 8.8 2.2 12 2.2zM12 0C8.7 0 8.3 0 7.1.1 2.7.3.3 2.7.1 7.1 0 8.3 0 8.7 0 12s0 3.7.1 4.9c.2 4.4 2.6 6.8 7 7 1.2.1 1.6.1 4.9.1s3.7 0 4.9-.1c4.4-.2 6.8-2.6 7-7 .1-1.2.1-1.6.1-4.9s0-3.7-.1-4.9c-.2-4.4-2.6-6.8-7-7C15.7 0 15.3 0 12 0zm0 5.8a6.2 6.2 0 1 0 0 12.4 6.2 6.2 0 0 0 0-12.4zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.4-11.8a1.4 1.4 0 1 0 0 2.9 1.4 1.4 0 0 0 0-2.9z"/>',
  linkedin: '<path d="M20.4 20.5h-3.6v-5.6c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9v5.7H9.4V9h3.4v1.6c.5-.9 1.6-1.8 3.4-1.8 3.6 0 4.3 2.4 4.3 5.5v6.2zM5.3 7.4a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2zm1.8 13.1H3.6V9h3.6v11.5zM22.2 0H1.8C.8 0 0 .8 0 1.7v20.6c0 .9.8 1.7 1.8 1.7h20.4c1 0 1.8-.8 1.8-1.7V1.7C24 .8 23.2 0 22.2 0z"/>',
  youtube: '<path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8zM9.6 15.6V8.4l6.2 3.6-6.2 3.6z"/>',
  tiktok: '<path d="M12.5 0h4c.2 2 1 3.5 2.2 4.4 1 .8 2.2 1.2 3.5 1.2v4c-2 0-4-.7-5.6-1.8v8.5a7.7 7.7 0 1 1-6.6-7.6v4.1a3.6 3.6 0 1 0 2.5 3.5V0z"/>',
  x: '<path d="M18.2 2.3h3.4l-7.4 8.4L23 21.7h-6.8l-5.3-7-6.1 7H1.4l7.9-9L.9 2.3h7l4.8 6.4 5.5-6.4zm-1.2 17.4h1.9L7 4.2H5z"/>',
  play: '<path d="M8 5v14l11-7z"/>',
};
const brand = (n) => `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">${B[n]}</svg>`;

// ---------------------------------------------------------------------------
// Layout
// ---------------------------------------------------------------------------
const NAV = (r, active) => {
  const L = (href, label, key) =>
    `<a class="nav__link" href="${isExt(href) ? href : r + href}"${extAttr(href)}${active === key ? ' aria-current="page"' : ''}>${label}${isExt(href) ? icon('ext') : ''}</a>`;
  const DD = (label, key, items) => `
        <div class="nav__item">
          <button class="nav__toggle" type="button" aria-expanded="false"${active === key ? ' aria-current="page"' : ''}>${label}${icon('chevron')}</button>
          <ul class="dropdown">${items.map(([h, t]) => `<li><a href="${isExt(h) ? h : r + h}"${extAttr(h)}>${t}</a></li>`).join('')}</ul>
        </div>`;
  return `
      <nav class="nav" id="site-nav" aria-label="Main">
        <button class="menu-btn nav-close" type="button" data-nav-close aria-label="Close menu">${icon('close')}</button>
        ${L('about.html', 'About Us', 'about')}
        ${DD('Services', 'services', [['services.html', 'All Services'], ...SERVICES.map((s) => [`services/${s.slug}.html`, s.navLabel])])}
        ${L('about.html#why-us', 'Why Us', 'why')}
        ${L(SITE.links.platform, 'Platform', 'platform')}
        ${DD('Events', 'events', [[SITE.links.convention, 'PropTech Convention'], [SITE.links.club, 'PropTech Club'], [SITE.links.clubEvents, 'Club Events']])}
        ${DD('Products', 'products', [[SITE.links.datastate, 'DataState.ai'], [SITE.links.chatbot, 'AI Realtor Bot'], [SITE.links.lawtrack, 'Lawtrack']])}
        ${L('blog.html', 'Blogs', 'blog')}
        ${L('contact.html', 'Contact', 'contact')}
      </nav>`;
};

const analytics = () => (!ANALYTICS ? '' : `
  <script async src="https://www.googletagmanager.com/gtag/js?id=${SITE.gaId}"></script>
  <script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${SITE.gaId}');</script>
  <script>!function(t,h,e,j,s,n){t.hj=t.hj||function(){(t.hj.q=t.hj.q||[]).push(arguments)},t._hjSettings={hjid:${SITE.hotjarId},hjsv:6},s=h.getElementsByTagName("head")[0],(n=h.createElement("script")).async=1,n.src="https://static.hotjar.com/c/hotjar-"+t._hjSettings.hjid+".js?sv="+t._hjSettings.hjsv,s.appendChild(n)}(window,document)</script>`);

function layout({ r = '', path: pagePath, title, description, active, body, ogImage, ogType = 'website', schema = [] }) {
  const url = `${SITE.url}/${pagePath === 'index.html' ? '' : pagePath}`;
  const img = `${SITE.url}/${ogImage || 'assets/img/site/landtrack-logo.webp'}`;
  const ld = [{
    '@context': 'https://schema.org', '@type': 'Organization', name: SITE.name, url: SITE.url,
    logo: `${SITE.url}/assets/img/site/landtrack-logo.webp`, email: SITE.email, telephone: SITE.phone,
    address: { '@type': 'PostalAddress', streetAddress: 'SA-48, 3rd Floor, Shahnaz Arcade, Shaheed-E-Millat Rd', addressLocality: 'Karachi', addressCountry: 'PK' },
    sameAs: Object.values(SITE.social),
  }, ...schema];
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <link rel="canonical" href="${url}">
  <meta name="theme-color" content="#083555">
  <meta property="og:type" content="${ogType}">
  <meta property="og:site_name" content="${SITE.name}">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:url" content="${url}">
  <meta property="og:image" content="${img}">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="icon" href="${r}assets/img/favicon.png">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&family=Raleway:wght@700;800&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="${r}assets/css/style.css">
  <script type="application/ld+json">${JSON.stringify(ld.length === 1 ? ld[0] : ld)}</script>${analytics()}
</head>
<body>
  <a class="skip-link" href="#main">Skip to content</a>
  <div class="topbar">
    <div class="container">
      <div class="topbar__contact">
        <a href="${SITE.phoneHref}">${icon('phone')}${SITE.phone}</a>
        <a href="mailto:${SITE.email}" class="hide-sm">${icon('mail')}${SITE.email}</a>
      </div>
      <div class="topbar__regions">
        <span class="topbar__region"><a href="${r}contact.html#regions"><img src="${r}assets/img/site/ksa.webp" alt="" width="16" height="16">KSA</a></span>
        <span class="topbar__region"><a href="${r}contact.html#regions"><img src="${r}assets/img/site/uae.webp" alt="" width="16" height="16">UAE</a></span>
        <span class="topbar__region"><a href="${r}contact.html#regions"><img src="${r}assets/img/site/trk.webp" alt="" width="16" height="16">Turkey</a></span>
        <span class="topbar__lang">English</span>
      </div>
    </div>
  </div>
  <header class="header">
    <div class="container">
      <a class="logo" href="${r}index.html" aria-label="Landtrack.pk home"><img src="${r}assets/img/site/landtrack-logo.webp" alt="Landtrack.pk" width="150" height="30"></a>
      ${NAV(r, active)}
      <button class="menu-btn" type="button" data-nav-open aria-controls="site-nav" aria-expanded="false" aria-label="Open menu">${icon('menu')}</button>
    </div>
  </header>
  <main id="main">
${body}
  </main>
  <footer class="footer">
    <div class="container">
      <div class="footer__grid">
        <div>
          <img class="footer__logo" src="${r}assets/img/site/landtrack-logo.webp" alt="Landtrack.pk" width="150" height="30" loading="lazy">
          <p>${SITE.about}</p>
        </div>
        <div>
          <h5>Company</h5>
          <ul>
            <li><a href="${r}about.html">About Us</a></li>
            <li><a href="${r}about.html#why-us">Why Us</a></li>
            <li><a href="${r}blog.html">Blogs</a></li>
            <li><a href="${r}contact.html">Contact</a></li>
            <li><a href="${SITE.links.affiliate}" target="_blank" rel="noopener">Affiliate Program</a></li>
          </ul>
        </div>
        <div>
          <h5>Services</h5>
          <ul>${SERVICES.map((s) => `<li><a href="${r}services/${s.slug}.html">${s.short}</a></li>`).join('')}</ul>
        </div>
        <div>
          <h5>Contact Us</h5>
          <ul class="footer__contact">
            <li>${icon('phone')}<a href="${SITE.phoneHref}">${SITE.phone}</a></li>
            <li>${icon('mail')}<a href="mailto:${SITE.email}">${SITE.email}</a></li>
            <li>${icon('pin')}<span>${SITE.address}</span></li>
          </ul>
          <h5 style="margin-top:26px">Lets Get Social</h5>
          <div class="social">
            ${Object.entries(SITE.social).map(([k, v]) => `<a href="${v}" target="_blank" rel="noopener" aria-label="${k}">${brand(k)}</a>`).join('')}
          </div>
        </div>
      </div>
      <div class="footer__bottom">
        <span>© <span data-year>2026</span> Landtrack.pk. All rights reserved.</span>
        <span>Pakistan's 1st PropTech Facilitation Platform</span>
      </div>
    </div>
  </footer>
  <a class="wa-float" href="${SITE.whatsapp}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">${brand('whatsapp')}</a>
  <script src="${r}assets/js/main.js" defer></script>
</body>
</html>
`;
}

// ---------------------------------------------------------------------------
// Shared blocks
// ---------------------------------------------------------------------------
const img = (r, file, alt = '', extra = '') => `<img src="${r}assets/img/site/${file}" alt="${esc(alt)}" loading="lazy"${extra}>`;

const leadForm = (r, source, { withService = false, heading = true } = {}) => `
      <form class="form" data-lead-form="${esc(source)}" novalidate>
        <div class="form__row">
          <div class="field"><label for="fn-${source.length}">First Name *</label><input id="fn-${source.length}" name="firstName" autocomplete="given-name" required></div>
          <div class="field"><label for="ln-${source.length}">Last Name *</label><input id="ln-${source.length}" name="lastName" autocomplete="family-name" required></div>
        </div>
        <div class="field"><label for="em-${source.length}">Email Address *</label><input id="em-${source.length}" name="email" type="email" autocomplete="email" required></div>
        <div class="form__row">
          <div class="field"><label for="ph-${source.length}">Contact No. *</label><input id="ph-${source.length}" name="phone" type="tel" autocomplete="tel" placeholder="+92 321 0000000" required></div>
          <div class="field"><label for="co-${source.length}">Company</label><input id="co-${source.length}" name="company" autocomplete="organization"></div>
        </div>
        ${withService ? `<div class="field"><label for="sv-${source.length}">I'm interested in</label><select id="sv-${source.length}" name="service"><option value="">Select a service</option>${SERVICES.map((s) => `<option>${s.short}</option>`).join('')}<option>PropTech Convention / Sponsorship</option><option>Something else</option></select></div>` : `<input type="hidden" name="service" value="${esc(source)}">`}
        <div class="field"><label for="ms-${source.length}">Your Message</label><textarea id="ms-${source.length}" name="message"></textarea></div>
        <button class="btn btn--navy btn--block" type="submit">Submit</button>
        <p class="form-status" role="status" aria-live="polite"></p>
        <p class="form__note">We reply within one working day. Your details go only to the Landtrack.pk team.</p>
      </form>`;

const contactSection = (r, source) => `
    <section class="section" id="get-in-touch">
      <div class="container form-split">
        <div class="reveal">
          <p class="eyebrow">Ready to Supercharge Your Real Estate Efforts?</p>
          <h2>Get In Touch With Us Today!</h2>
          <p class="lead" style="margin-top:28px">You may be an ambitious investor seeking information-driven insight or an eager buyer who needs expert advice.<br><b>We have what you Want!</b></p>
          <ul class="checklist checklist--navy" style="margin-top:24px">
            <li><a href="${SITE.phoneHref}">${SITE.phone}</a></li>
            <li><a href="mailto:${SITE.email}">${SITE.email}</a></li>
            <li>${SITE.address}</li>
          </ul>
        </div>
        <div class="reveal">${leadForm(r, source, { withService: true })}</div>
      </div>
    </section>`;

const testimonialsBlock = (r) => `
    <section class="testimonials">
      <div class="container">
        <div class="center reveal">
          <p class="eyebrow">Testimonials <span style="color:#ff0000;display:inline-block;width:22px;vertical-align:middle">${brand('youtube')}</span></p>
          <h2>What Our Clients Say</h2>
        </div>
        <div class="cards cards--4" style="margin-top:48px">
          ${TESTIMONIALS.map((t) => `
          <figure class="quote reveal" style="margin:0">
            <div class="quote__head">${img(r, t.img, t.name, ' width="58" height="58"')}<div><strong>${t.name}</strong><span>${t.role}</span></div></div>
            <blockquote style="margin:0"><p>${t.quote}</p></blockquote>
            <a class="btn btn--outline-navy btn--sm" href="${t.video}" target="_blank" rel="noopener">Watch <span style="width:12px;display:inline-block">${brand('play')}</span></a>
          </figure>`).join('')}
        </div>
        <div class="center" style="margin-top:40px"><a class="btn btn--outline-white" href="${SITE.links.conventionYoutube}" target="_blank" rel="noopener">Watch All ›</a></div>
      </div>
    </section>`;

const achievementsBlock = (r) => `
    <section class="section section--soft">
      <div class="container center">
        <h2 class="reveal">Our Achievements</h2>
        <div class="logos logos--lg reveal" style="margin-top:56px">
          ${ACHIEVEMENTS.map(([f, a]) => img(r, f, a)).join('')}
        </div>
      </div>
    </section>`;

const clientsBlock = (r) => `
    <section class="section">
      <div class="container center">
        <h2 class="reveal">Our Clients</h2>
      </div>
      <div class="marquee" style="margin-top:40px">
        <div class="marquee__track">
          ${[...CLIENTS, ...CLIENTS].map((c, i) => `<img src="${r}assets/img/site/${c}.webp" alt="${i < CLIENTS.length ? c.replace(/-/g, ' ') : ''}" loading="lazy"${i >= CLIENTS.length ? ' aria-hidden="true"' : ''}>`).join('')}
        </div>
      </div>
    </section>`;

const ctaBanner = (r, title, text, btn = ['Get In Touch', 'contact.html']) => `
    <section class="cta-banner">
      <div class="container">
        <div style="max-width:680px">
          <h2>${title}</h2>
          <p style="margin:0">${text}</p>
        </div>
        <div class="btn-row" style="margin:0">
          <a class="btn btn--orange" href="${r}${btn[1]}">${btn[0]} ›</a>
          <a class="btn btn--outline-white" href="${SITE.phoneHref}">Call Now</a>
        </div>
      </div>
    </section>`;

const pageHero = (r, { title, text, crumbs, img: heroImg, actions = '' , cls = ''}) => `
    <section class="page-hero ${cls}"${heroImg ? ` style="background-image:linear-gradient(90deg, rgba(8,53,85,.95), rgba(18,117,187,.75)), url('${r}${heroImg}')"` : ''}>
      <div class="container">
        <ol class="crumbs" aria-label="Breadcrumb">
          <li><a href="${r}index.html">Home</a></li>
          ${crumbs.map(([t, h]) => (h ? `<li><a href="${r}${h}">${t}</a></li>` : `<li aria-current="page">${t}</li>`)).join('')}
        </ol>
        <h1>${title}</h1>
        ${text ? `<p>${text}</p>` : ''}
        ${actions}
      </div>
    </section>`;

const breadcrumbLd = (items) => ({
  '@context': 'https://schema.org', '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, p], i) => ({ '@type': 'ListItem', position: i + 1, name, item: `${SITE.url}/${p}` })),
});

const postCard = (r, p, { cats = true } = {}) => `
          <article class="card post-card reveal" data-post data-cats="${esc(p.categories.join('|'))}">
            <a class="card__img" href="${r}blog/${p.slug}.html" tabindex="-1" aria-hidden="true">
              ${cats ? `<span class="post-cat">${esc(p.categories[0])}</span>` : ''}
              <img src="${r}${p.image}" alt="${esc(p.imageAlt)}" loading="lazy">
            </a>
            <div class="card__body">
              <div class="post-meta"><span>${fmtDate(p.date)}</span><span>${p.readMinutes} min read</span></div>
              <h3><a href="${r}blog/${p.slug}.html">${esc(p.title)}</a></h3>
              <p>${esc(p.excerpt)}…</p>
              <a class="read-more" href="${r}blog/${p.slug}.html" aria-label="Read: ${esc(p.title)}">Read More ${icon('arrow')}</a>
            </div>
          </article>`;

// ---------------------------------------------------------------------------
// Pages
// ---------------------------------------------------------------------------
const pages = {};

// ---- Home ------------------------------------------------------------------
pages['index.html'] = (() => {
  const r = '';
  const body = `
    <section class="hero">
      <div class="container">
        <div class="reveal">
          <h1>Pakistan's 1st PropTech Facilitation Platform</h1>
          <p>Empower your Real Estate Journey with Innovation and Clarity through AI</p>
          <div class="btn-row" style="margin-top:56px">
            <a class="btn btn--outline-orange" href="contact.html">Get In Touch</a>
            <a class="btn btn--orange" href="${SITE.phoneHref}">Call Now</a>
          </div>
        </div>
        ${img(r, 'ai-vector.webp', 'AI-powered real estate analytics illustration', ' class="hero__art" width="380" height="380" loading="eager"')}
      </div>
    </section>

    <section class="tiles">
      <div class="container">
        <div class="tiles__grid">
          ${TILES.map((t) => `
          <a class="tile" href="${t.href}"${extAttr(t.href)}>
            <span class="tile__bg" style="background-image:url('assets/img/site/${t.bg}')" aria-hidden="true"></span>
            ${img(r, t.img, '')}
            <h3>${t.title}</h3>
            <p>${t.text}</p>
          </a>`).join('')}
        </div>
      </div>
    </section>

    <section class="section" id="who-we-are">
      <div class="container split">
        ${img(r, 'diagram-1.webp', 'Landtrack PropTech ecosystem: buyers, sellers, agents, REITs, mortgaging, developers and legal services', ' class="reveal"')}
        <div class="reveal">
          <h2>Who We Are?</h2>
          <p class="lead">Imagine a world without uncertainty, an environment fueled by advanced technological solutions, informed decision-making, and real estate success stories that is the Landtrack.pk difference!</p>
          <ul class="checklist">
            <li>We utilize modern technology and AI for transparency.</li>
            <li>We leverage data insights for informed decison making.</li>
            <li>We Empower Home-owners &amp; buyers with due diligence.</li>
            <li>Supporting you from your first investment to a perfect home.</li>
          </ul>
          <div class="btn-row"><a class="btn btn--orange" href="about.html">More About Us ›</a></div>
        </div>
      </div>
    </section>

    <section class="section section--soft" id="services">
      <div class="container">
        <div class="reveal">
          <h2>We Support You Throughout<br>Your Journey</h2>
          <p>Enabling Real Estate Ease for Builders &amp; Developers with Advanced PropTech Solutions</p>
        </div>
        <div class="tabs" role="tablist" data-tabs>
          <button role="tab" aria-selected="true" aria-controls="tab-b2b" id="t-b2b">B2B</button>
          <button role="tab" aria-selected="false" aria-controls="tab-b2c" id="t-b2c">B2C</button>
        </div>
        <div class="svc-rows" id="tab-b2b" role="tabpanel" aria-labelledby="t-b2b">
          ${SERVICES.map((s, i) => `
          <article class="svc-row reveal">
            <div>
              <h3>${s.name}</h3>
              ${s.poweredBy ? `<div class="svc-row__powered">powered by ${img(r, s.poweredBy.logo, s.poweredBy.name)}</div>` : '<div style="height:26px"></div>'}
              <p>${s.summary}</p>
              <a class="btn ${i === 0 ? 'btn--navy' : s.poweredBy ? 'btn--navy' : 'btn--orange'}" href="services/${s.slug}.html">Explore More ›</a>
            </div>
            <div class="svc-row__media">${img(r, s.image, s.name)}</div>
          </article>`).join('')}
        </div>
        <div class="svc-rows" id="tab-b2c" role="tabpanel" aria-labelledby="t-b2c" hidden>
          <article class="svc-row">
            <div>
              <h3>Buying, Selling or Investing?</h3>
              <div style="height:26px"></div>
              <p>Home-owners, buyers and overseas Pakistanis get the same data, legal checks and expert guidance we provide to developers, so every decision is an informed one.</p>
              <a class="btn btn--orange" href="contact.html">Talk to an Advisor ›</a>
            </div>
            <div class="svc-row__media">${img(r, 'building-vector.webp', 'Real estate illustration')}</div>
          </article>
          <article class="svc-row">
            <div>
              <h3>Legal Due Diligence Before You Pay</h3>
              <div class="svc-row__powered">powered by ${img(r, 'lawtrack-logo.webp', 'Lawtrack')}</div>
              <p>Title verification, documentation and transfer support through Lawtrack, before your money changes hands.</p>
              <a class="btn btn--navy" href="services/legal-expertise.html">Explore More ›</a>
            </div>
            <div class="svc-row__media">${img(r, 'lawtrack-dashboard.webp', 'Lawtrack dashboard')}</div>
          </article>
        </div>
      </div>
    </section>

    <section class="band">
      <div class="container">
        <div class="reveal">
          ${img(r, 'al-knowledge-6.webp', 'PropTech Convention', ' style="height:44px;width:auto;margin-bottom:18px"')}
          <h2>PropTech &amp; SmarTech<br>Convention</h2>
          <div class="band__rule"></div>
          <p>Every year, Landtrack.pk organises the Proptech Convention— an industry event that facilitates:<br><b>Investors, Developers, Real Estate Professionals</b><br>with the striking opportunities for:</p>
          <ul class="checklist checklist--green checklist--2col">
            <li><b>Improving Property Ventures</b></li><li><b>Knowledge Sharing</b></li>
            <li><b>Exchanging Innovative ideas</b></li><li><b>Collaboration</b></li>
          </ul>
          <div class="btn-row"><a class="btn btn--outline-green" href="${SITE.links.convention}" target="_blank" rel="noopener">Read More ›</a></div>
        </div>
        <div class="stats reveal">
          ${STATS.map(([n, l]) => `<div><strong>${n}</strong><span>${l}</span></div>`).join('')}
        </div>
      </div>
    </section>

    <section class="section section--panel">
      <div class="container split split--wide-text">
        <div class="reveal">
          ${img(r, 'untitled-design.webp', 'PropTech Club', ' style="height:84px;width:auto;margin-bottom:22px"')}
          <p class="eyebrow">Let's Gather For A Change!</p>
          <h2>Building A Real Estate Community</h2>
          <p>Join our dynamic <b style="color:#d4a017">PropTech Club</b>, ask questions, receive expert advice, or interact with developers, investors, and property seekers.</p>
          <ul class="checklist checklist--navy checklist--2col">
            <li>Exclusive Networking</li><li>Expert Advice</li>
            <li>Interactive QnAs</li><li>Industry Updates</li>
          </ul>
          <p style="margin-top:28px;color:var(--navy);font-weight:600">Join hands with industry leaders, gain valuable insights, and stay ahead of market trends.</p>
          <a class="btn btn--navy" href="${SITE.links.clubWhatsapp}" target="_blank" rel="noopener">Join Here ›</a>
        </div>
        ${img(r, 'untitled-design-2.webp', 'PropTech Club WhatsApp community on a phone', ' class="reveal" style="max-width:340px;justify-self:center"')}
      </div>
    </section>

    <section class="section" id="why-us">
      <div class="container">
        <div class="center reveal">
          <p class="eyebrow">We Are Beyond the Ordinary</p>
          <h2>What Makes Us Unique!</h2>
        </div>
        <div class="cards" style="margin-top:48px">
          ${UNIQUE.slice(0, 3).map((u) => `
          <div class="card reveal"><div class="card__img card__img--accent">${img(r, u.img, u.title)}</div><div class="card__body"><h4>${u.title}</h4><p>${u.text}</p></div></div>`).join('')}
        </div>
        <div class="cards cards--2" style="margin:36px auto 0;max-width:820px">
          ${UNIQUE.slice(3).map((u) => `
          <div class="card reveal"><div class="card__img card__img--accent">${img(r, u.img, u.title)}</div><div class="card__body"><h4>${u.title}</h4><p>${u.text}</p></div></div>`).join('')}
        </div>
      </div>
    </section>
${testimonialsBlock(r)}

    <section class="section">
      <div class="container">
        <div class="center reveal">
          <p class="eyebrow">Insights To Empower You</p>
          <h2>Read Our Blogs</h2>
        </div>
        <div class="cards" style="margin-top:48px">
          ${POSTS.slice(0, 3).map((p) => postCard(r, p)).join('')}
        </div>
        <div class="center" style="margin-top:40px"><a class="btn btn--outline-navy" href="blog.html">Read All Blogs ›</a></div>
      </div>
    </section>
${achievementsBlock(r)}
${clientsBlock(r)}

    <section class="affiliate">
      <div class="container split">
        <div class="reveal">
          <p class="eyebrow">Be A Landtrack.pk Affiliate!</p>
          <h2>Join Our Affiliate Program</h2>
          <p style="margin-top:28px">Are you interested in spreading the word about Landtrack.pk while making commissions? Join our affiliate programme!</p>
          <p style="margin-top:28px"><b>Register on our website and complete a quick registration form.</b></p>
          <a class="btn btn--outline-white" href="${SITE.links.affiliate}" target="_blank" rel="noopener">Register Here ›</a>
        </div>
        ${img(r, 'line-14.webp', '', ' class="reveal" style="display:none"')}
        <div class="reveal" style="justify-self:center">
          <ul class="checklist" style="font-size:16px;gap:16px">
            <li>Flexible Schedule</li>
            <li>Comprehensive Support &amp; Training</li>
            <li>Lucrative Commissions</li>
            <li>Expand Your Professional Network</li>
          </ul>
        </div>
      </div>
    </section>
${contactSection(r, 'Home page')}`;
  return layout({
    r, path: 'index.html', active: 'home', body,
    title: 'Landtrack.pk - PropTech Facilitation Platform',
    description: 'Landtrack.pk redefines real estate in Pakistan with advanced PropTech solutions. Benefit from secure, data-driven investments and our comprehensive property management services.',
    schema: [{ '@context': 'https://schema.org', '@type': 'WebSite', name: SITE.name, url: SITE.url }],
  });
})();

// ---- About -----------------------------------------------------------------
pages['about.html'] = (() => {
  const r = '';
  const body = `${pageHero(r, {
    title: 'About Landtrack.pk',
    text: "Pakistan's 1st PropTech Facilitation Platform: technology, data and an industry network working together for developers, investors and home buyers.",
    crumbs: [['About Us']],
    img: 'assets/img/site/experience.webp',
    actions: `<div class="btn-row"><a class="btn btn--orange" href="contact.html">Get In Touch</a><a class="btn btn--outline-white" href="services.html">Our Services</a></div>`,
  })}

    <section class="section">
      <div class="container split">
        <div class="reveal">
          <p class="eyebrow">Who We Are</p>
          <h2>Real estate, made transparent with technology</h2>
          <p class="lead">Imagine a world without uncertainty, an environment fueled by advanced technological solutions, informed decision-making, and real estate success stories. That is the Landtrack.pk difference.</p>
          <p>Landtrack.pk leverages cutting-edge technology to deliver data-driven insights for the real estate market. We work with developers, brokerages, investors and home buyers, and connect them with the legal, financial and technology partners they need through one platform.</p>
          <ul class="checklist">
            <li>We utilize modern technology and AI for transparency.</li>
            <li>We leverage data insights for informed decision making.</li>
            <li>We empower home-owners &amp; buyers with due diligence.</li>
            <li>Supporting you from your first investment to a perfect home.</li>
          </ul>
        </div>
        ${img(r, 'diagram-1.webp', 'Landtrack PropTech ecosystem diagram', ' class="reveal"')}
      </div>
    </section>

    <section class="section section--soft">
      <div class="container">
        <div class="center reveal" style="margin-bottom:48px">
          <p class="eyebrow">What Drives Us</p>
          <h2>Mission, Vision &amp; Values</h2>
        </div>
        <div class="mv">
          <div class="feature reveal"><div class="feature__icon">${icon('flag')}</div><h4>Our Mission</h4><p>To educate and empower everyone in Pakistan's real estate market, from developers to first-time buyers, with technology and data that make every decision an informed one.</p></div>
          <div class="feature reveal"><div class="feature__icon">${icon('eye')}</div><h4>Our Vision</h4><p>A transparent, digitally transformed real estate industry in Pakistan, connected to investors and markets across the region.</p></div>
          <div class="feature reveal"><div class="feature__icon">${icon('heart')}</div><h4>Our Values</h4><p>Transparency in every transaction, data over guesswork, and collaboration across the whole industry, because no single company can transform it alone.</p></div>
        </div>
      </div>
    </section>

    <section class="section" id="why-us">
      <div class="container">
        <div class="center reveal">
          <p class="eyebrow">We Are Beyond the Ordinary</p>
          <h2>What Makes Us Unique!</h2>
        </div>
        <div class="cards" style="margin-top:48px">
          ${UNIQUE.slice(0, 3).map((u) => `
          <div class="card reveal"><div class="card__img card__img--accent">${img(r, u.img, u.title)}</div><div class="card__body"><h4>${u.title}</h4><p>${u.text}</p></div></div>`).join('')}
        </div>
        <div class="cards cards--2" style="margin:36px auto 0;max-width:820px">
          ${UNIQUE.slice(3).map((u) => `
          <div class="card reveal"><div class="card__img card__img--accent">${img(r, u.img, u.title)}</div><div class="card__body"><h4>${u.title}</h4><p>${u.text}</p></div></div>`).join('')}
        </div>
      </div>
    </section>

    <section class="band">
      <div class="container">
        <div class="reveal">
          <h2>The PropTech Convention, by the numbers</h2>
          <div class="band__rule"></div>
          <p>Every year, Landtrack.pk organises the PropTech Convention, bringing together investors, developers, real estate professionals, government and technology companies to improve property ventures, share knowledge and collaborate.</p>
          <div class="btn-row"><a class="btn btn--outline-green" href="${SITE.links.convention}" target="_blank" rel="noopener">Visit PropTech Convention ›</a></div>
        </div>
        <div class="stats reveal">${STATS.map(([n, l]) => `<div><strong>${n}</strong><span>${l}</span></div>`).join('')}</div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="center reveal" style="margin-bottom:48px">
          <p class="eyebrow">One Platform, Many Doors</p>
          <h2>The Landtrack Ecosystem</h2>
          <p class="lead">Products, events and communities built around one goal: helping Pakistan's real estate industry work smarter.</p>
        </div>
        <div class="ecosystem">
          <div class="eco reveal"><h4>DataState.ai</h4><p>Market analytics and feasibility data behind our research and reports.</p><a href="${SITE.links.datastate}" target="_blank" rel="noopener">Explore DataState.ai ›</a></div>
          <div class="eco reveal"><h4>RealtorBot</h4><p>AI sales assistant that answers buyers, qualifies leads and books site visits.</p><a href="${SITE.links.chatbot}" target="_blank" rel="noopener">Explore RealtorBot ›</a></div>
          <div class="eco reveal"><h4>Lawtrack</h4><p>Legal services platform for property due diligence, documentation and disputes.</p><a href="${SITE.links.lawtrack}" target="_blank" rel="noopener">Explore Lawtrack ›</a></div>
          <div class="eco reveal"><h4>PropTech Convention</h4><p>Pakistan's annual PropTech &amp; SmarTech Convention for industry leadership.</p><a href="${SITE.links.convention}" target="_blank" rel="noopener">Visit the Convention ›</a></div>
          <div class="eco reveal"><h4>PropTech Club</h4><p>A community of founders, professionals, developers and investors.</p><a href="${SITE.links.clubWhatsapp}" target="_blank" rel="noopener">Join the Club ›</a></div>
          <div class="eco reveal"><h4>Landtrack Global</h4><p>Our platform connecting Pakistani real estate with international markets.</p><a href="${SITE.links.platform}" target="_blank" rel="noopener">Visit the Platform ›</a></div>
        </div>
      </div>
    </section>
${achievementsBlock(r)}

    <section class="section">
      <div class="container">
        <div class="center reveal" style="margin-bottom:40px">
          <p class="eyebrow">Regional Presence</p>
          <h2>Pakistan and Beyond</h2>
          <p class="lead">Headquartered in Karachi, working with partners and investors across the region.</p>
        </div>
        <div class="regions" style="grid-template-columns:repeat(4,1fr)">
          <div class="region reveal"><span style="width:34px;height:34px;border-radius:50%;background:#01411c;display:grid;place-items:center;color:#fff;font-size:12px;font-weight:700">PK</span><div><strong>Pakistan</strong><span>Karachi HQ</span></div></div>
          <div class="region reveal">${img(r, 'ksa.webp', '')}<div><strong>KSA</strong><span>Saudi Arabia</span></div></div>
          <div class="region reveal">${img(r, 'uae.webp', '')}<div><strong>UAE</strong><span>United Arab Emirates</span></div></div>
          <div class="region reveal">${img(r, 'trk.webp', '')}<div><strong>Turkey</strong><span>Türkiye</span></div></div>
        </div>
      </div>
    </section>
${testimonialsBlock(r)}
${clientsBlock(r)}
${ctaBanner(r, "Let's build what's next in real estate", 'Talk to our team about data, marketing, technology or investment support for your next project.')}`;
  return layout({
    r, path: 'about.html', active: 'about', body,
    title: "About Us | Landtrack.pk - Pakistan's 1st PropTech Facilitation Platform",
    description: "Landtrack.pk is Pakistan's first PropTech facilitation platform, combining AI, data analytics, legal support and an industry network to make real estate transparent.",
    ogImage: 'assets/img/site/experience.webp',
    schema: [breadcrumbLd([['Home', ''], ['About Us', 'about.html']])],
  });
})();

// ---- Services hub ----------------------------------------------------------
pages['services.html'] = (() => {
  const r = '';
  const body = `${pageHero(r, {
    title: 'PropTech Services for Real Estate Businesses',
    text: 'Enabling real estate ease for builders &amp; developers with advanced PropTech solutions, from feasibility to funding.',
    crumbs: [['Services']],
    img: 'assets/img/site/cta-img.webp',
    actions: `<div class="btn-row"><a class="btn btn--orange" href="#get-in-touch">Get a Free Consultation</a></div>`,
  })}

    <section class="section section--soft">
      <div class="container">
        <div class="reveal" style="margin-bottom:40px">
          <h2>We Support You Throughout<br>Your Journey</h2>
          <p>Choose a service to see how it works, who it's for, and what you get.</p>
        </div>
        <div class="svc-rows">
          ${SERVICES.map((s) => `
          <article class="svc-row reveal">
            <div>
              <h3>${s.name}</h3>
              ${s.poweredBy ? `<div class="svc-row__powered">powered by ${img(r, s.poweredBy.logo, s.poweredBy.name)}</div>` : '<div style="height:26px"></div>'}
              <p>${s.summary}</p>
              <a class="btn ${s.poweredBy ? 'btn--navy' : 'btn--orange'}" href="services/${s.slug}.html">Explore More ›</a>
            </div>
            <div class="svc-row__media">${img(r, s.image, s.name)}</div>
          </article>`).join('')}
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="center reveal" style="margin-bottom:48px">
          <p class="eyebrow">How We Work</p>
          <h2>From First Call to Results</h2>
        </div>
        <div class="steps">
          <div class="step reveal"><h4>Discovery</h4><p>We learn about your project, your market and the problem you need solved.</p></div>
          <div class="step reveal"><h4>Proposal</h4><p>A clear scope, timeline and team, matched to your goals and budget.</p></div>
          <div class="step reveal"><h4>Delivery</h4><p>Our specialists and partners deliver, with regular updates along the way.</p></div>
          <div class="step reveal"><h4>Measure &amp; grow</h4><p>We report on results and keep improving what works.</p></div>
        </div>
      </div>
    </section>
${clientsBlock(r)}
${contactSection(r, 'Services page')}`;
  return layout({
    r, path: 'services.html', active: 'services', body,
    title: 'Services | Landtrack.pk - PropTech Solutions for Real Estate',
    description: 'Data analytics & feasibility studies, AI marketing & sales, AI realtor bot, AR/VR showcases, legal support, tech zone consultation and REIT advisory for real estate businesses in Pakistan.',
    schema: [breadcrumbLd([['Home', ''], ['Services', 'services.html']])],
  });
})();

// ---- Individual services ---------------------------------------------------
SERVICES.forEach((s, idx) => {
  const r = '../';
  const others = SERVICES.filter((x) => x.slug !== s.slug).slice(0, 3);
  const body = `${pageHero(r, {
    title: s.heroTitle,
    text: s.heroText,
    crumbs: [['Services', 'services.html'], [s.short]],
    img: `assets/img/site/${s.image}`,
    actions: `<div class="btn-row"><a class="btn btn--orange" href="#get-in-touch">Get a Free Consultation</a>${s.externalCta ? `<a class="btn btn--outline-white" href="${s.externalCta.href}" target="_blank" rel="noopener">${s.externalCta.label} ›</a>` : ''}</div>`,
  })}

    <section class="section">
      <div class="container split">
        <div class="reveal">
          <p class="eyebrow">${s.name}</p>
          <h2>${s.problemTitle}</h2>
          ${s.problem.map((p) => `<p>${p}</p>`).join('')}
          ${s.poweredBy ? `<div class="svc-row__powered" style="margin-top:20px">powered by <a href="${s.poweredBy.href}" target="_blank" rel="noopener">${img(r, s.poweredBy.logo, s.poweredBy.name, ' style="height:18px;width:auto"')}</a></div>` : ''}
        </div>
        <div class="reveal" style="background:var(--panel);border-radius:14px;padding:30px">${img(r, s.image, s.name, ' style="margin:auto;max-height:340px;width:auto"')}</div>
      </div>
    </section>

    <section class="section section--soft">
      <div class="container">
        <div class="center reveal" style="margin-bottom:48px">
          <p class="eyebrow">What You Get</p>
          <h2>What's Included</h2>
        </div>
        <div class="cards">
          ${s.features.map(([ic, t, d]) => `<div class="feature reveal"><div class="feature__icon">${icon(ic)}</div><h4>${t}</h4><p>${d}</p></div>`).join('')}
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="center reveal" style="margin-bottom:48px">
          <p class="eyebrow">Our Process</p>
          <h2>How It Works</h2>
        </div>
        <div class="steps">
          ${s.steps.map(([t, d]) => `<div class="step reveal"><h4>${t}</h4><p>${d}</p></div>`).join('')}
        </div>
      </div>
    </section>

    <section class="band">
      <div class="container">
        <div class="reveal">
          <h2>Who It's For</h2>
          <div class="band__rule"></div>
          <ul class="checklist checklist--green checklist--2col">${s.audience.map((a) => `<li><b>${a}</b></li>`).join('')}</ul>
        </div>
        <div class="reveal" style="text-align:center">
          <p style="font-size:17px">Not sure this is the right fit?</p>
          <a class="btn btn--outline-green" href="#get-in-touch">Talk to our team ›</a>
        </div>
      </div>
    </section>

    <section class="section section--soft">
      <div class="container">
        <div class="center reveal" style="margin-bottom:40px">
          <p class="eyebrow">Questions</p>
          <h2>Frequently Asked Questions</h2>
        </div>
        <div class="faq">
          ${s.faqs.map(([q, a], i) => `<details class="reveal"${i === 0 ? ' open' : ''}><summary>${q}</summary><p>${a}</p></details>`).join('')}
        </div>
      </div>
    </section>

    <section class="section">
      <div class="container">
        <div class="center reveal" style="margin-bottom:40px"><h2>Explore Other Services</h2></div>
        <div class="cards">
          ${others.map((o) => `
          <div class="card reveal">
            <div class="card__img" style="background:var(--panel);display:grid;place-items:center">${img(r, o.image, o.name, ' style="object-fit:contain;padding:18px"')}</div>
            <div class="card__body"><h4>${o.short}</h4><p>${o.summary}</p><a class="btn btn--orange btn--sm" href="${o.slug}.html">Explore More ›</a></div>
          </div>`).join('')}
        </div>
      </div>
    </section>
${contactSection(r, s.short)}`;
  pages[`services/${s.slug}.html`] = layout({
    r, path: `services/${s.slug}.html`, active: 'services', body,
    title: `${s.name} | Landtrack.pk`,
    description: `${s.heroText}`.slice(0, 158),
    ogImage: `assets/img/site/${s.image}`,
    schema: [
      { '@context': 'https://schema.org', '@type': 'Service', name: s.name, description: s.heroText, provider: { '@type': 'Organization', name: SITE.name, url: SITE.url }, areaServed: 'PK', serviceType: s.short },
      { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: s.faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
      breadcrumbLd([['Home', ''], ['Services', 'services.html'], [s.short, `services/${s.slug}.html`]]),
    ],
  });
});

// ---- Contact ---------------------------------------------------------------
pages['contact.html'] = (() => {
  const r = '';
  const body = `${pageHero(r, {
    title: 'Contact Us',
    text: 'Questions about a project, a partnership or the PropTech Convention? Our team replies within one working day.',
    crumbs: [['Contact']],
    img: 'assets/img/site/cta-img.webp',
    cls: 'contact-hero',
  })}

    <section style="padding-bottom:40px">
      <div class="container contact-cards">
        <div class="contact-card reveal">${icon('phone')}<h4>Call or WhatsApp</h4><p><a href="${SITE.phoneHref}">${SITE.phone}</a></p><p><a href="${SITE.whatsapp}" target="_blank" rel="noopener">Chat on WhatsApp ›</a></p></div>
        <div class="contact-card reveal">${icon('mail')}<h4>Email</h4><p><a href="mailto:${SITE.email}">${SITE.email}</a></p><p style="color:var(--muted)">For projects, partnerships &amp; media</p></div>
        <div class="contact-card reveal">${icon('pin')}<h4>Visit Our Office</h4><p>${SITE.address}</p></div>
      </div>
    </section>

    <section class="section" style="padding-top:56px">
      <div class="container form-split">
        <div class="reveal">
          <p class="eyebrow">Ready to Supercharge Your Real Estate Efforts?</p>
          <h2>Get In Touch With Us Today!</h2>
          <p class="lead" style="margin-top:24px">You may be an ambitious investor seeking information-driven insight or an eager buyer who needs expert advice. <b>We have what you want!</b></p>
          <p>Tell us a little about your project and what you need. The right specialist from our team will get back to you.</p>
          <ul class="checklist checklist--navy" style="margin-top:20px">
            <li>Free initial consultation</li>
            <li>Response within one working day</li>
            <li>Developers, brokerages, investors &amp; buyers welcome</li>
          </ul>
          <div style="margin-top:32px">
            <h4>Lets Get Social</h4>
            <div class="social" style="margin-top:12px">${Object.entries(SITE.social).map(([k, v]) => `<a href="${v}" target="_blank" rel="noopener" aria-label="${k}" style="background:var(--navy);color:#fff">${brand(k)}</a>`).join('')}</div>
          </div>
        </div>
        <div class="reveal" style="background:#fff;box-shadow:var(--shadow-lg);padding:34px;border-top:3px solid var(--orange)">
          <h3 style="margin-bottom:20px">Send Us a Message</h3>
          ${leadForm(r, 'Contact page', { withService: true })}
        </div>
      </div>
    </section>

    <section class="section section--soft" id="regions" style="padding:72px 0">
      <div class="container">
        <div class="center reveal" style="margin-bottom:36px">
          <p class="eyebrow">Regional Presence</p>
          <h2>Working Across the Region</h2>
        </div>
        <div class="regions">
          <div class="region reveal" style="background:#fff">${img(r, 'ksa.webp', '')}<div><strong>Saudi Arabia</strong><span>Partnerships &amp; investor connections</span></div></div>
          <div class="region reveal" style="background:#fff">${img(r, 'uae.webp', '')}<div><strong>United Arab Emirates</strong><span>Partnerships &amp; investor connections</span></div></div>
          <div class="region reveal" style="background:#fff">${img(r, 'trk.webp', '')}<div><strong>Turkey</strong><span>Partnerships &amp; investor connections</span></div></div>
        </div>
      </div>
    </section>

    <section aria-label="Office location map">
      <iframe class="map" title="Landtrack.pk office on Google Maps" loading="lazy" referrerpolicy="no-referrer-when-downgrade"
        src="https://maps.google.com/maps?q=${encodeURIComponent(SITE.mapQuery)}&amp;z=16&amp;output=embed"></iframe>
    </section>

    <section class="section">
      <div class="container">
        <div class="center reveal" style="margin-bottom:40px">
          <p class="eyebrow">Before You Reach Out</p>
          <h2>Common Questions</h2>
        </div>
        <div class="faq">
          <details class="reveal" open><summary>Which services can I enquire about?</summary><p>Any of our services, including data analytics &amp; feasibility studies, AI marketing &amp; sales, RealtorBot, AR/VR showcases, legal support, tech zone consultation and REIT advisory, as well as PropTech Convention sponsorship and partnerships.</p></details>
          <details class="reveal"><summary>Do you work with individual buyers or only businesses?</summary><p>Most of our work is with developers, brokerages and other real estate businesses, but we also help home buyers and investors with due diligence and expert advice.</p></details>
          <details class="reveal"><summary>Can overseas Pakistanis work with you remotely?</summary><p>Yes. We regularly work with clients and partners outside Pakistan over WhatsApp, email and video calls.</p></details>
          <details class="reveal"><summary>How do I become an affiliate?</summary><p>Register through our <a href="${SITE.links.affiliate}" target="_blank" rel="noopener" style="color:var(--orange)">affiliate registration form</a> and our team will be in touch.</p></details>
        </div>
      </div>
    </section>`;
  return layout({
    r, path: 'contact.html', active: 'contact', body,
    title: 'Contact Us | Landtrack.pk',
    description: `Contact Landtrack.pk in Karachi. Call ${SITE.phone}, email ${SITE.email} or send us a message about your real estate project.`,
    schema: [
      { '@context': 'https://schema.org', '@type': 'ContactPage', name: 'Contact Landtrack.pk', url: `${SITE.url}/contact.html` },
      breadcrumbLd([['Home', ''], ['Contact', 'contact.html']]),
    ],
  });
})();

// ---- Blog listing ----------------------------------------------------------
pages['blog.html'] = (() => {
  const r = '';
  const [featured, ...rest] = POSTS;
  const cats = [...new Set(POSTS.flatMap((p) => p.categories))];
  const body = `${pageHero(r, {
    title: 'Insights To Empower You',
    text: "News, guides and analysis on Pakistan's real estate market, PropTech and investment, from the Landtrack.pk team.",
    crumbs: [['Blogs']],
    img: featured ? featured.image : '',
  })}

    <section class="section">
      <div class="container">
        ${featured ? `
        <article class="featured-post reveal">
          <a class="card__img" href="blog/${featured.slug}.html" tabindex="-1" aria-hidden="true"><span class="post-cat">Latest</span><img src="${featured.image}" alt="${esc(featured.imageAlt)}"></a>
          <div class="featured-post__body">
            <div class="post-meta"><span>${esc(featured.categories[0])}</span><span>${fmtDate(featured.date)}</span><span>${featured.readMinutes} min read</span></div>
            <h2><a href="blog/${featured.slug}.html">${esc(featured.title)}</a></h2>
            <p>${esc(featured.excerpt)}…</p>
            <div><a class="btn btn--orange" href="blog/${featured.slug}.html">Read More ›</a></div>
          </div>
        </article>` : ''}

        <div class="blog-toolbar">
          <div class="chips" role="group" aria-label="Filter by category">
            <button class="chip" type="button" data-filter="all" aria-pressed="true">All</button>
            ${cats.map((c) => `<button class="chip" type="button" data-filter="${esc(c)}" aria-pressed="false">${esc(c)}</button>`).join('')}
          </div>
          <label class="search">${icon('search')}<span class="visually-hidden">Search articles</span><input type="search" placeholder="Search articles…" data-post-search></label>
        </div>

        <div class="cards" data-post-grid>
          ${rest.map((p) => postCard(r, p)).join('')}
        </div>
        <p class="empty" data-empty>No articles match your search.</p>
        <div class="center" style="margin-top:48px"><a class="btn btn--outline-navy" href="${SITE.links.oldBlog}" target="_blank" rel="noopener">View Article Archive ›</a></div>
      </div>
    </section>
${ctaBanner(r, 'Want insights like these for your project?', 'Our data and research team can build a custom market report for your location and product.', ['Request a Report', 'services/data-analytics-feasibility-studies.html'])}`;
  return layout({
    r, path: 'blog.html', active: 'blog', body,
    title: 'Blog | Landtrack.pk - Real Estate & PropTech Insights',
    description: "Real estate news, investment guides and PropTech insights for Pakistan's property market, from the Landtrack.pk team.",
    ogImage: featured?.image,
    schema: [
      { '@context': 'https://schema.org', '@type': 'Blog', name: 'Landtrack.pk Blog', url: `${SITE.url}/blog.html`, blogPost: POSTS.map((p) => ({ '@type': 'BlogPosting', headline: p.title, url: `${SITE.url}/blog/${p.slug}.html`, datePublished: p.date })) },
      breadcrumbLd([['Home', ''], ['Blogs', 'blog.html']]),
    ],
  });
})();

// ---- Single posts ----------------------------------------------------------
POSTS.forEach((p, i) => {
  const r = '../';
  // Give headings ids for the table of contents
  const toc = [];
  const content = p.content
    .replace(/<h([23])>([\s\S]*?)<\/h\1>/gi, (_, lvl, inner) => {
      const text = inner.replace(/<[^>]+>/g, '').trim();
      const id = text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60) || `section-${toc.length + 1}`;
      if (lvl === '2' || toc.length < 12) toc.push([id, text]);
      return `<h${lvl} id="${id}">${inner.replace(/<\/?b>|<\/?strong>/gi, '')}</h${lvl}>`;
    })
    // Point images inside posts at the original WordPress media (still hosted there)
    .replace(/<img([^>]*?)src="\/?wp-content/gi, '<img$1src="https://blog.landtrack.pk/wp-content')
    // External links open in new tab
    .replace(/<a href="(https?:[^"]+)"/gi, '<a href="$1" target="_blank" rel="noopener"');
  const prev = POSTS[i + 1];
  const next = POSTS[i - 1];
  const related = POSTS.filter((x) => x.slug !== p.slug).slice(0, 4);
  const url = `${SITE.url}/blog/${p.slug}.html`;
  const share = encodeURIComponent(url);
  const body = `
    <section class="page-hero post-hero">
      <div class="container" style="max-width:960px">
        <ol class="crumbs" aria-label="Breadcrumb">
          <li><a href="${r}index.html">Home</a></li>
          <li><a href="${r}blog.html">Blogs</a></li>
          <li aria-current="page">${esc(p.categories[0])}</li>
        </ol>
        <h1 style="font-size:clamp(30px,3.6vw,46px)">${esc(p.title)}</h1>
        <div class="post-meta">
          <span>${icon('calendar').replace('<svg', '<svg style="width:14px;height:14px;vertical-align:-2px;margin-right:4px"')}${fmtDate(p.date)}</span>
          <span>${icon('clock').replace('<svg', '<svg style="width:14px;height:14px;vertical-align:-2px;margin-right:4px"')}${p.readMinutes} min read</span>
          <span>${p.categories.map(esc).join(', ')}</span>
        </div>
      </div>
    </section>
    <div class="container post-cover" style="max-width:1100px">
      <img src="${r}${p.image}" alt="${esc(p.imageAlt)}">
    </div>
    <div class="container post-layout">
      <article>
        <div class="prose">
${content}
        </div>
        <div class="share">
          Share this article:
          <a href="https://www.facebook.com/sharer/sharer.php?u=${share}" target="_blank" rel="noopener" aria-label="Share on Facebook">${brand('facebook')}</a>
          <a href="https://www.linkedin.com/sharing/share-offsite/?url=${share}" target="_blank" rel="noopener" aria-label="Share on LinkedIn">${brand('linkedin')}</a>
          <a href="https://x.com/intent/tweet?url=${share}&amp;text=${encodeURIComponent(p.title)}" target="_blank" rel="noopener" aria-label="Share on X">${brand('x')}</a>
          <a href="https://wa.me/?text=${encodeURIComponent(p.title + ' ' + url)}" target="_blank" rel="noopener" aria-label="Share on WhatsApp">${brand('whatsapp')}</a>
          <button type="button" data-copy-link aria-label="Copy link">${icon('link')}</button>
        </div>
        <nav class="post-nav" aria-label="More articles">
          ${prev ? `<a href="${prev.slug}.html"><small>‹ Previous article</small>${esc(prev.title)}</a>` : '<span></span>'}
          ${next ? `<a href="${next.slug}.html"><small>Next article ›</small>${esc(next.title)}</a>` : '<span></span>'}
        </nav>
      </article>
      <aside class="sidebar">
        ${toc.length > 2 ? `<div class="widget"><h4>In this article</h4><ol class="toc">${toc.slice(0, 10).map(([id, t]) => `<li><a href="#${id}">${esc(t)}</a></li>`).join('')}</ol></div>` : ''}
        <div class="widget widget--cta">
          <h4>Need data for your next project?</h4>
          <p>Feasibility studies, market analytics and AI-powered sales systems for real estate businesses.</p>
          <a class="btn btn--orange btn--block" href="${r}contact.html">Get In Touch ›</a>
        </div>
        <div class="widget">
          <h4>Recent Articles</h4>
          ${related.map((x) => `<a class="mini-post" href="${x.slug}.html"><img src="${r}${x.image}" alt="" loading="lazy"><span>${esc(x.title)}</span></a>`).join('')}
        </div>
      </aside>
    </div>

    <section class="section section--soft">
      <div class="container">
        <div class="center reveal" style="margin-bottom:40px"><p class="eyebrow">Keep Reading</p><h2>Related Articles</h2></div>
        <div class="cards">${related.slice(0, 3).map((x) => postCard(r, x)).join('')}</div>
      </div>
    </section>
${ctaBanner(r, 'Ready to supercharge your real estate efforts?', 'Talk to the Landtrack.pk team about data, marketing and technology for your next project.')}`;
  pages[`blog/${p.slug}.html`] = layout({
    r, path: `blog/${p.slug}.html`, active: 'blog', body,
    title: `${p.title} | Landtrack.pk`,
    description: p.excerpt.slice(0, 158),
    ogImage: p.image,
    ogType: 'article',
    schema: [
      { '@context': 'https://schema.org', '@type': 'BlogPosting', headline: p.title, description: p.excerpt, image: `${SITE.url}/${p.image}`, datePublished: p.date, dateModified: p.modified, author: { '@type': 'Organization', name: SITE.name, url: SITE.url }, publisher: { '@type': 'Organization', name: SITE.name, logo: { '@type': 'ImageObject', url: `${SITE.url}/assets/img/site/landtrack-logo.webp` } }, mainEntityOfPage: url },
      breadcrumbLd([['Home', ''], ['Blogs', 'blog.html'], [p.title, `blog/${p.slug}.html`]]),
    ],
  });
});

// ---------------------------------------------------------------------------
// Write everything
// ---------------------------------------------------------------------------
fs.rmSync(path.join(ROOT, 'services'), { recursive: true, force: true });
fs.rmSync(path.join(ROOT, 'blog'), { recursive: true, force: true });
for (const [file, html] of Object.entries(pages)) {
  const out = path.join(ROOT, file);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, html);
}

// sitemap.xml + robots.txt
const today = new Date().toISOString().slice(0, 10);
const urls = Object.keys(pages).map((f) => {
  const post = POSTS.find((p) => f === `blog/${p.slug}.html`);
  return `  <url><loc>${SITE.url}/${f === 'index.html' ? '' : f}</loc><lastmod>${post ? post.modified.slice(0, 10) : today}</lastmod></url>`;
});
fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`);
fs.writeFileSync(path.join(ROOT, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${SITE.url}/sitemap.xml\n`);

console.log(`Built ${Object.keys(pages).length} pages${ANALYTICS ? '' : ' (analytics off)'}.`);
