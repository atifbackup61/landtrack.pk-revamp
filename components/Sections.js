// Server-rendered building blocks shared across pages.
import Link from 'next/link';
import { Icon } from './Icons';
import LeadForm from './LeadForm';
import { Slider } from './Interactive';
import { SITE, LINKS, TESTIMONIALS, ACHIEVEMENTS, CLIENTS, BRANDS } from '@/lib/site';
import { formatDate } from '@/lib/blog';

export function JsonLd({ data }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

export const breadcrumbLd = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: `${SITE.url}${path}` })),
});

// `photo` keeps the right side of the image visible (service pages with real photos);
// without it the image sits under a near-solid blue overlay.
export function PageHero({ title, text, crumbs, img, photo, children }) {
  const overlay = photo
    ? 'linear-gradient(90deg, rgba(8,53,85,.94) 0%, rgba(8,53,85,.82) 42%, rgba(8,53,85,.25) 75%, rgba(8,53,85,.05) 100%)'
    : 'linear-gradient(90deg, rgba(8,53,85,.95), rgba(18,117,187,.78))';
  return (
    <section
      className={`page-hero${photo ? ' page-hero--photo' : ''}`}
      style={img ? { backgroundImage: `${overlay}, url('${img}')` } : undefined}
    >
      <div className="container">
        <ol className="crumbs" aria-label="Breadcrumb">
          <li><Link href="/">Home</Link></li>
          {crumbs.map(([t, h]) => (h ? <li key={t}><Link href={h}>{t}</Link></li> : <li key={t} aria-current="page">{t}</li>))}
        </ol>
        <h1>{title}</h1>
        {text && <p>{text}</p>}
        {children}
      </div>
    </section>
  );
}

export function Checklist({ items, variant = '', twoCol = false }) {
  return (
    <ul className={`checklist${variant ? ` checklist--${variant}` : ''}${twoCol ? ' checklist--2col' : ''}`}>
      {items.map((t) => <li key={t}>{t}</li>)}
    </ul>
  );
}

export function PostCard({ post, title, text, headingLevel = 3 }) {
  const H = `h${headingLevel}`;
  const href = `/blog/${post.slug}/`;
  return (
    <article className="card post-card">
      <Link className="card__img" href={href} tabIndex={-1} aria-hidden="true">
        <span className="post-cat">{post.categories[0]}</span>
        {post.thumb && <img src={post.thumb} alt={post.imageAlt} loading="lazy" decoding="async" />}
      </Link>
      <div className="card__body">
        <div className="post-meta"><time dateTime={post.date}>{formatDate(post.date)}</time><span>{post.readMinutes} min read</span></div>
        <H className="post-card__title"><Link href={href}>{title || post.title}</Link></H>
        <p>{text || post.excerpt}</p>
        <Link className="read-more" href={href} aria-label={`Read more: ${title || post.title}`}>Read more <Icon name="arrow" /></Link>
      </div>
    </article>
  );
}

export function ContactSection({ source, defaultHelp, eyebrow = 'Talk to our team', title = 'Tell us about your project', text, submitLabel, children }) {
  return (
    <section className="section" id="contact">
      <div className="container form-split">
        <div className="reveal">
          <p className="eyebrow">{eyebrow}</p>
          <h2>{title}</h2>
          <p className="lead" style={{ marginTop: 24 }}>
            {text || 'Are you launching a project, trying to sell the last few units or looking for a good investment? Send us the details and we will suggest where to start.'}
          </p>
          <ul className="contact-list">
            <li><Icon name="phone" /><a href={SITE.phoneHref}>{SITE.phone}</a></li>
            <li><Icon name="mail" /><a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
            <li><Icon name="pin" /><span>{SITE.address}</span></li>
          </ul>
          {children}
        </div>
        <div className="reveal form-card">
          <LeadForm source={source} defaultHelp={defaultHelp} {...(submitLabel ? { submitLabel } : {})} />
        </div>
      </div>
    </section>
  );
}

export function Testimonials() {
  return (
    <section className="testimonials">
      <div className="container">
        <div className="center reveal">
          <p className="eyebrow">Testimonials <span className="yt-mark"><Icon name="youtube" /></span></p>
          <h2>What guests say about our Convention</h2>
        </div>
        <Slider label="Testimonials">
          {TESTIMONIALS.map((t) => (
            <figure className="quote" key={t.name}>
              <div className="quote__head">
                <img src={`/images/${t.img}`} alt={t.name} width="58" height="58" loading="lazy" />
                <figcaption><strong>{t.name}</strong><span>{t.role}</span></figcaption>
              </div>
              <blockquote><p>“{t.quote}”</p></blockquote>
              <a className="btn btn--outline-navy btn--sm btn--pill" href={t.video} target="_blank" rel="noopener" aria-label={`Watch ${t.name}'s video`}>
                Watch <Icon name="play" size={12} />
              </a>
            </figure>
          ))}
        </Slider>
        <div className="center" style={{ marginTop: 36 }}>
          <a className="btn btn--outline-white" href={LINKS.conventionYoutube} target="_blank" rel="noopener">Watch all ›</a>
        </div>
      </div>
    </section>
  );
}

export function Achievements() {
  return (
    <section className="section section--soft">
      <div className="container center">
        <h2 className="reveal">Awards and programmes</h2>
        <p className="lead reveal">
          Organisations and programmes that have been part of our journey. In January 2026, the Association of Builders and Developers of Pakistan (ABAD) also signed an MoU with LandTrack.pk to support property technology in the sector.
        </p>
        <div className="logos logos--lg reveal" style={{ marginTop: 48 }}>
          {ACHIEVEMENTS.map(([f, a]) => <img key={f} src={`/images/${f}`} alt={a} loading="lazy" />)}
        </div>
      </div>
    </section>
  );
}

export function Clients() {
  return (
    <section className="section">
      <div className="container center">
        <h2 className="reveal">Companies we have worked with</h2>
        <p className="lead reveal">Our clients include builders, brokerages and companies that serve the property industry.</p>
      </div>
      <div className="marquee" style={{ marginTop: 40 }}>
        <div className="marquee__track">
          {[...CLIENTS, ...CLIENTS].map(([f, name], i) => (
            <img key={`${f}-${i}`} src={`/images/${f}.webp`} alt={i < CLIENTS.length ? `${name} logo` : ''} aria-hidden={i >= CLIENTS.length || undefined} loading="lazy" />
          ))}
        </div>
      </div>
    </section>
  );
}

export function Brands({ headingLevel = 2 }) {
  const H = `h${headingLevel}`;
  return (
    <section className="section section--soft" id="brands">
      <div className="container">
        <div className="center reveal">
          <p className="eyebrow">The LandTrack group</p>
          <H className="h2">Our brands and what each one does</H>
          <p className="lead">LandTrack.pk is the parent company. Our PropTech solutions, events and training run under their own names, so you can go straight to the one you need.</p>
        </div>
        <div className="brands">
          {BRANDS.map((b) => {
            const inner = (
              <>
                <div className={`brand__logo${b.darkLogo ? ' brand__logo--dark' : ''}`}>
                  {b.logo ? <img src={`/images/${b.logo}`} alt="" loading="lazy" /> : <span>{b.name}</span>}
                </div>
                <h3>{b.name}</h3>
                <p>{b.text}</p>
                {b.href && <span className="read-more">Visit website <Icon name="arrow" /></span>}
              </>
            );
            return b.href ? (
              <a key={b.name} className="brand reveal" href={b.href} target="_blank" rel="noopener">{inner}</a>
            ) : (
              <div key={b.name} className="brand reveal">{inner}</div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function CtaBanner({ title, text, cta = ['Get in touch', '/contact/'] }) {
  return (
    <section className="cta-banner">
      <div className="container">
        <div style={{ maxWidth: 680 }}>
          <h2>{title}</h2>
          <p style={{ margin: 0 }}>{text}</p>
        </div>
        <div className="btn-row" style={{ margin: 0 }}>
          <Link className="btn btn--orange" href={cta[1]}>{cta[0]} ›</Link>
          <a className="btn btn--outline-white" href={SITE.phoneHref}>Call now</a>
        </div>
      </div>
    </section>
  );
}

export function ConventionBand({ heading = 'PropTech & SmarTech Convention', text, list, stats, children }) {
  return (
    <section className="band">
      <div className="container">
        <div className="reveal">
          <img src="/images/al-knowledge-6.webp" alt="PropTech Convention logo" style={{ height: 44, width: 'auto', marginBottom: 18 }} loading="lazy" />
          <h2>{heading}</h2>
          <div className="band__rule" />
          <p>{text}</p>
          {list && (
            <>
              <p style={{ fontWeight: 600, marginBottom: 4 }}>People come to:</p>
              <Checklist items={list} variant="green" twoCol />
            </>
          )}
          <div className="btn-row">
            {children || <a className="btn btn--outline-green" href={LINKS.convention} target="_blank" rel="noopener">Read more ›</a>}
          </div>
        </div>
        <dl className="stats reveal">
          {stats.map(([n, l]) => <div key={l}><dt>{l}</dt><dd>{n}</dd></div>)}
        </dl>
      </div>
    </section>
  );
}
