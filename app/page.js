import Link from 'next/link';
import HeroSlider from '@/components/HeroSlider';
import { HelpLink } from '@/components/Interactive';
import { Icon } from '@/components/Icons';
import {
  Checklist, PostCard, ContactSection, Testimonials, Achievements, Clients, JsonLd,
} from '@/components/Sections';
import { SITE, CONVENTION, HOME, HOME_BLOG_CARDS } from '@/lib/site';
import { getAllPosts } from '@/lib/blog';

// Copy: "LandTrack.pk Home Page Content.pdf" (24 Dec 2026), stored in HOME in lib/site.js.
export const metadata = {
  title: { absolute: SITE.title },
  description: SITE.description,
  alternates: { canonical: '/' },
};

const isExt = (h) => /^https?:/.test(h);

const faqLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: HOME.faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
};

function ServiceCard({ item }) {
  const [name, text, href, icon, help] = item;
  const inner = (
    <>
      <span className="svc-card__icon"><Icon name={icon} /></span>
      <h3>{name}</h3>
      <p>{text}</p>
      <span className="read-more">{href === '#contact' ? 'Ask us about it' : 'Learn more'} <Icon name="arrow" /></span>
    </>
  );
  if (href === '#contact') return <HelpLink help={help} className="svc-card reveal">{inner}</HelpLink>;
  return <Link className="svc-card reveal" href={href}>{inner}</Link>;
}

export default async function Home() {
  const posts = await getAllPosts();
  const blogCards = HOME_BLOG_CARDS.map((c) => ({ ...c, post: posts.find((p) => p.slug === c.slug) })).filter((c) => c.post);
  const { who, services, why, how, whoWith, ecosystem, events, faqs, cta } = HOME;

  return (
    <>
      <JsonLd data={faqLd} />

      {/* Hero (slide 1 holds the H1, subheading, buttons and trust line) */}
      <HeroSlider />

      {/* Who we are */}
      <section className="section" id="who-we-are">
        <div className="container split">
          <img className="reveal" src="/images/diagram-1.webp" alt="LandTrack.pk real estate marketing team in Karachi" loading="lazy" />
          <div className="reveal">
            <p className="eyebrow">Who we are</p>
            <h2>{who.title}</h2>
            {who.paras.map((p) => <p className="lead" key={p.slice(0, 20)}>{p}</p>)}
            <div className="btn-row"><Link className="btn btn--orange" href="/about-us/">More about LandTrack.pk ›</Link></div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="section section--soft" id="services">
        <div className="container">
          <div className="center reveal">
            <p className="eyebrow">Services</p>
            <h2>{services.title}</h2>
            <p className="lead" style={{ margin: '16px auto 0' }}>{services.text}</p>
          </div>
          <div className="svc-grid">
            {services.items.map((s) => <ServiceCard key={s[0]} item={s} />)}
          </div>
          <div className="center" style={{ marginTop: 40 }}><Link className="btn btn--outline-navy" href="/services/">View all services ›</Link></div>
        </div>
      </section>

      {/* Why LandTrack.pk */}
      <section className="section" id="why-us">
        <div className="container">
          <div className="center reveal">
            <p className="eyebrow">Why LandTrack.pk</p>
            <h2>{why.title}</h2>
          </div>
          <div className="why-grid">
            {why.items.map(([t, d, ic]) => (
              <div className="why-item reveal" key={t}>
                <span className="svc-card__icon"><Icon name={ic} /></span>
                <p><b>{t}</b> {d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How we work */}
      <section className="section section--soft" id="how-we-work">
        <div className="container">
          <div className="center reveal"><h2>{how.title}</h2></div>
          <ol className="steps" style={{ marginTop: 48, padding: 0, listStyle: 'none' }}>
            {how.steps.map(([t, d]) => (
              <li className="step reveal" key={t}><h3 className="h4">{t}</h3><p>{d}</p></li>
            ))}
          </ol>
        </div>
      </section>

      {/* Who we work with */}
      <section className="section">
        <div className="container split split--wide-text">
          <div className="reveal">
            <h2>{whoWith.title}</h2>
            <Checklist items={whoWith.items} />
            <div className="btn-row"><a className="btn btn--orange" href="#contact">Book a free consultation ›</a></div>
          </div>
          <img className="reveal" src="/images/consulting-rafiki-3.webp" alt="Real estate developers and agencies planning a marketing campaign" loading="lazy" style={{ maxWidth: 'min(420px, 100%)', justifySelf: 'center' }} />
        </div>
      </section>

      <Clients />

      {/* Our ecosystem */}
      <section className="section section--soft" id="ecosystem">
        <div className="container">
          <div className="center reveal">
            <p className="eyebrow">Our ecosystem</p>
            <h2>{ecosystem.title}</h2>
            <p className="lead" style={{ margin: '16px auto 0' }}>{ecosystem.text}</p>
          </div>
          <div className="eco-grid">
            {ecosystem.items.map(([name, text, href]) => (
              <a key={name} className="eco-card reveal" href={href} target="_blank" rel="noopener">
                <h3>{name}</h3>
                <p>{text.charAt(0).toUpperCase() + text.slice(1)}.</p>
                <span className="read-more">Visit website <Icon name="arrow" /></span>
              </a>
            ))}
          </div>
          <div className="center" style={{ marginTop: 40 }}><Link className="btn btn--outline-navy" href={ecosystem.cta[1]}>{ecosystem.cta[0]} ›</Link></div>
        </div>
      </section>

      {/* Events and exhibitions */}
      <section className="band" id="events">
        <div className="container">
          <div className="reveal">
            <p className="eyebrow" style={{ color: 'inherit' }}>Events and exhibitions</p>
            <h2>{events.title}</h2>
            <div className="band__rule" />
            <p>{events.text}</p>
            <ul className="checklist checklist--green">
              {events.items.map(([t, d]) => <li key={t}><span><b>{t}:</b> {d}</span></li>)}
            </ul>
            <div className="btn-row">
              <a className="btn btn--outline-green" href={events.cta[1]} target={isExt(events.cta[1]) ? '_blank' : undefined} rel="noopener">{events.cta[0]} ›</a>
            </div>
          </div>
          <dl className="stats reveal">
            {CONVENTION.stats.map(([n, l]) => <div key={l}><dt>{l}</dt><dd>{n}</dd></div>)}
          </dl>
        </div>
      </section>

      <Testimonials />
      <Achievements />

      {/* Blog */}
      {blogCards.length > 0 && (
        <section className="section">
          <div className="container">
            <div className="center reveal">
              <p className="eyebrow">From our blog</p>
              <h2>Real estate and PropTech news</h2>
            </div>
            <div className="cards" style={{ marginTop: 48 }}>
              {blogCards.map((c) => <PostCard key={c.slug} post={c.post} title={c.title} text={c.text} />)}
            </div>
            <div className="center" style={{ marginTop: 40 }}><Link className="btn btn--outline-navy" href="/blog/">Read all blogs ›</Link></div>
          </div>
        </section>
      )}

      {/* FAQs */}
      <section className="section section--soft" id="faqs">
        <div className="container">
          <div className="center reveal" style={{ marginBottom: 40 }}><h2>FAQs</h2></div>
          <div className="faq">
            {faqs.map(([q, a], i) => (
              <details key={q} open={i === 0}>
                <summary><h3 className="faq__q">{q}</h3></summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA with the contact form */}
      <ContactSection source="Home page" eyebrow="Get started" title={cta.title} text={cta.text} submitLabel="Book a free consultation">
        <div className="btn-row">
          <a className="btn btn--outline-navy" href={SITE.whatsapp} target="_blank" rel="noopener"><Icon name="whatsapp" /> Chat on WhatsApp</a>
        </div>
      </ContactSection>
    </>
  );
}
