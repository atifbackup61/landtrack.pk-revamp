import Link from 'next/link';
import { PageHero, ContactSection, Clients, JsonLd, breadcrumbLd } from '@/components/Sections';
import { SITE, B2C_CARDS, DIGITAL_SERVICES } from '@/lib/site';
import { SERVICES_WITH_PAGES as SERVICES } from '@/lib/services';
import { SERVICE_PAGES } from '@/lib/service-pages';

export const metadata = {
  title: 'PropTech Solutions & Real Estate Services in Pakistan',
  description:
    'Real estate marketing, lead generation, WhatsApp CRM, RealtorBot, feasibility studies, legal help and REIT advisory from LandTrack.pk.',
  alternates: { canonical: '/services/' },
  openGraph: { url: '/services/' },
};

const isExt = (h) => /^https?:/.test(h);

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([['Home', '/'], ['Services', '/services/']])} />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'ItemList',
          name: 'LandTrack.pk services',
          itemListElement: [...SERVICES, ...SERVICE_PAGES].map((s, i) => ({ '@type': 'ListItem', position: i + 1, name: s.name, url: `${SITE.url}/services/${s.slug}/` })),
        }}
      />
      <PageHero
        title="PropTech solutions for every stage of your project"
        text="For builders, developers and brokerages: marketing, sales and real estate technology solutions from one team."
        crumbs={[['Services']]}
        img="/images/cta-img.webp"
      >
        <div className="btn-row"><a className="btn btn--orange" href="#contact">Tell us about your project</a></div>
      </PageHero>

      <section className="section section--soft">
        <div className="container">
          <div className="reveal" style={{ marginBottom: 36 }}>
            <p className="eyebrow">For developers, builders and brokerages</p>
            <h2>Our services</h2>
          </div>
          <div className="svc-rows">
            {SERVICES.map((s) => (
              <article className="svc-row reveal" key={s.slug}>
                <div>
                  <h3 className="svc-row__title"><Link href={`/services/${s.slug}/`}>{s.name}</Link></h3>
                  {s.poweredBy ? (
                    <div className="svc-row__by">powered by <img src={`/images/${s.poweredBy.logo}`} alt={s.poweredBy.name} /></div>
                  ) : <div style={{ height: 22 }} />}
                  <p>{s.card}</p>
                  <Link className={`btn ${s.poweredBy ? 'btn--navy' : 'btn--orange'}`} href={`/services/${s.slug}/`}>Learn more ›</Link>
                </div>
                <div className="svc-row__media"><img src={`/images/${s.img}`} alt={s.alt} loading="lazy" /></div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="reveal" style={{ marginBottom: 36 }}>
            <p className="eyebrow">Marketing, websites and apps</p>
            <h2>Digital services</h2>
            <p className="lead">Marketing, websites and apps for real estate businesses. Take one service or hand us all of it.</p>
          </div>
          <div className="cards">
            {DIGITAL_SERVICES.map((d) => (
              <div className="card reveal" key={d.id}>
                <div className="card__img" style={{ background: 'var(--panel)' }}><img src={`/images/${d.img}`} alt={d.alt} style={{ objectFit: 'contain', padding: 18 }} loading="lazy" /></div>
                <div className="card__body">
                  <h3><Link href={d.page}>{d.title}</Link></h3>
                  <p>{d.text}</p>
                  <Link className="btn btn--orange btn--sm" href={d.page}>Learn more ›</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <div className="center reveal" style={{ marginBottom: 40 }}>
            <p className="eyebrow">For buyers and investors</p>
            <h2>Check the facts before you pay</h2>
            <p className="lead">For first-time buyers and investors who want to check the facts before they pay.</p>
          </div>
          <div className="cards">
            {B2C_CARDS.map((c) => (
              <div className="card reveal" key={c.title}>
                <div className="card__img" style={{ background: 'var(--panel)' }}><img src={`/images/${c.img}`} alt={c.alt} style={{ objectFit: 'contain', padding: 18 }} loading="lazy" /></div>
                <div className="card__body">
                  <h3>{c.title}</h3>
                  <p>{c.text}</p>
                  {isExt(c.cta[1])
                    ? <a className="btn btn--orange btn--sm" href={c.cta[1]} target="_blank" rel="noopener">{c.cta[0]} ›</a>
                    : <a className="btn btn--orange btn--sm" href="#contact">{c.cta[0]} ›</a>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="center reveal" style={{ marginBottom: 48 }}>
            <p className="eyebrow">How we work</p>
            <h2>From the first call to results</h2>
          </div>
          <div className="steps">
            <div className="step reveal"><h3 className="step__title">Tell us the project</h3><p>Send us the project name, the area and what you need help with.</p></div>
            <div className="step reveal"><h3 className="step__title">Get a plan</h3><p>We come back with a clear scope, timeline and price.</p></div>
            <div className="step reveal"><h3 className="step__title">We do the work</h3><p>Our team runs the work and keeps you updated.</p></div>
            <div className="step reveal"><h3 className="step__title">See the results</h3><p>Regular reports show what is working and what we will change.</p></div>
          </div>
        </div>
      </section>

      <Clients />
      <ContactSection source="Services page" />
    </>
  );
}
