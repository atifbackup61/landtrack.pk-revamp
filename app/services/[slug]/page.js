import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Icon } from '@/components/Icons';
import { PageHero, ContactSection, Checklist, JsonLd, breadcrumbLd } from '@/components/Sections';
import { SITE } from '@/lib/site';
import { SERVICES_WITH_PAGES, getService } from '@/lib/services';
import { SERVICE_PAGES, getServicePage } from '@/lib/service-pages';
import ServiceArticle from '@/components/ServiceArticle';

export const dynamicParams = false;

export function generateStaticParams() {
  return [...SERVICES_WITH_PAGES, ...SERVICE_PAGES].map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = getServicePage(slug);
  if (p) {
    return {
      title: { absolute: p.title },
      description: p.description,
      alternates: { canonical: `/services/${p.slug}/` },
      openGraph: { url: `/services/${p.slug}/`, title: p.title, description: p.description, images: [{ url: `/images/${p.hero[0]}`, alt: p.hero[1] }] },
    };
  }
  const s = getService(slug);
  if (!s) return {};
  const description = s.heroText.length > 158 ? s.heroText.slice(0, 155).replace(/\s+\S*$/, '') + '…' : s.heroText;
  return {
    title: s.metaTitle,
    description,
    alternates: { canonical: `/services/${s.slug}/` },
    openGraph: { url: `/services/${s.slug}/`, title: `${s.metaTitle} | LandTrack.pk`, description, images: [{ url: `/images/${s.img}`, alt: s.alt }] },
  };
}

export default async function ServicePage({ params }) {
  const { slug } = await params;
  const p = getServicePage(slug);
  if (p) return <ServiceArticle p={p} />;
  const s = getService(slug);
  if (!s) notFound();
  const others = SERVICES_WITH_PAGES.filter((x) => x.slug !== s.slug).slice(0, 3);
  const url = `/services/${s.slug}/`;

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: s.name,
          serviceType: s.short,
          description: s.heroText,
          url: `${SITE.url}${url}`,
          areaServed: { '@type': 'Country', name: 'Pakistan' },
          provider: { '@id': `${SITE.url}/#organization` },
        }}
      />
      <JsonLd data={breadcrumbLd([['Home', '/'], ['Services', '/services/'], [s.short, url]])} />

      <PageHero title={s.heroTitle} text={s.heroText} crumbs={[['Services', '/services/'], [s.short]]} img={`/images/${s.img}`}>
        <div className="btn-row">
          <a className="btn btn--orange" href="#contact">{s.cardCta[1] === '#contact' ? s.cardCta[0] : 'Talk to our team'}</a>
          {s.poweredBy && <a className="btn btn--outline-white" href={s.poweredBy.href} target="_blank" rel="noopener">Visit {s.poweredBy.name} ›</a>}
          <a className="btn btn--outline-white" href={SITE.phoneHref}>Call now</a>
        </div>
      </PageHero>

      <section className="section">
        <div className="container split">
          <div className="reveal">
            <p className="eyebrow">{s.name}</p>
            <h2>{s.problemTitle}</h2>
            {s.problem.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
            {s.poweredBy && (
              <div className="svc-row__by" style={{ marginTop: 18 }}>
                powered by <a href={s.poweredBy.href} target="_blank" rel="noopener"><img src={`/images/${s.poweredBy.logo}`} alt={s.poweredBy.name} style={{ height: 18 }} /></a>
              </div>
            )}
          </div>
          <div className="reveal media-panel"><img src={`/images/${s.img}`} alt={s.alt} loading="lazy" /></div>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <div className="center reveal" style={{ marginBottom: 48 }}>
            <p className="eyebrow">What you get</p>
            <h2>What is included</h2>
          </div>
          <div className="cards">
            {s.features.map(([ic, t, d]) => (
              <div className="feature reveal" key={t}>
                <div className="feature__icon"><Icon name={ic} /></div>
                <h3 className="feature__title">{t}</h3>
                <p>{d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="center reveal" style={{ marginBottom: 48 }}>
            <p className="eyebrow">Our process</p>
            <h2>How it works</h2>
          </div>
          <div className="steps">
            {s.steps.map(([t, d]) => (
              <div className="step reveal" key={t}><h3 className="step__title">{t}</h3><p>{d}</p></div>
            ))}
          </div>
        </div>
      </section>

      <section className="band">
        <div className="container">
          <div className="reveal">
            <h2>Who it is for</h2>
            <div className="band__rule" />
            <Checklist items={s.audience} variant="green" twoCol />
          </div>
          <div className="reveal" style={{ textAlign: 'center' }}>
            <p style={{ fontSize: 17 }}>Not sure this is the right fit?</p>
            <a className="btn btn--outline-green" href="#contact">Ask our team ›</a>
          </div>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <div className="center reveal" style={{ marginBottom: 40 }}>
            <p className="eyebrow">Questions</p>
            <h2>Common questions</h2>
          </div>
          <div className="faq">
            {s.faqs.map(([q, a], i) => (
              <details className="reveal" key={q} open={i === 0}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="center reveal" style={{ marginBottom: 40 }}><h2>Other services</h2></div>
          <div className="cards">
            {others.map((o) => (
              <div className="card reveal" key={o.slug}>
                <div className="card__img" style={{ background: 'var(--panel)' }}><img src={`/images/${o.img}`} alt={o.alt} style={{ objectFit: 'contain', padding: 18 }} loading="lazy" /></div>
                <div className="card__body">
                  <h3>{o.name}</h3>
                  <p>{o.card.split('. ')[0]}.</p>
                  <Link className="btn btn--orange btn--sm" href={`/services/${o.slug}/`}>Learn more ›</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ContactSection source={`Service page: ${s.short}`} defaultHelp={s.help} />
    </>
  );
}
