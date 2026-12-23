import Link from 'next/link';
import { Icon } from '@/components/Icons';
import {
  PageHero, Checklist, Testimonials, Achievements, Clients, Brands, ConventionBand, CtaBanner, JsonLd, breadcrumbLd,
} from '@/components/Sections';
import { WHO_WE_ARE, DIFFERENT, CONVENTION, LINKS } from '@/lib/site';
import { SERVICES_WITH_PAGES } from '@/lib/services';
import { SERVICE_PAGES } from '@/lib/service-pages';

export const metadata = {
  title: 'About Us: PropTech Company in Pakistan Since 2018',
  description:
    "LandTrack.pk started in Karachi in 2018 as Pakistan's first PropTech facilitation platform. Today we combine real estate marketing, CRM, AI and market data under one team.",
  alternates: { canonical: '/about-us/' },
  openGraph: { url: '/about-us/' },
};

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbLd([['Home', '/'], ['About us', '/about-us/']])} />
      <PageHero
        title="About LandTrack.pk"
        text="A PropTech company in Pakistan, based in Karachi since 2018. We help developers and brokerages sell projects, and help buyers check the facts before they pay."
        crumbs={[['About us']]}
        img="/images/experience.webp"
      >
        <div className="btn-row">
          <Link className="btn btn--orange" href="/contact/">Talk to our team</Link>
          <Link className="btn btn--outline-white" href="/services/">Our services</Link>
        </div>
      </PageHero>

      <section className="section">
        <div className="container split">
          <div className="reveal">
            <p className="eyebrow">Who we are</p>
            <h2>Better data for property decisions</h2>
            <p className="lead">{WHO_WE_ARE.text}</p>
            <Checklist items={WHO_WE_ARE.points} />
          </div>
          <img className="reveal" src="/images/diagram-1.webp" alt="How LandTrack.pk connects buyers, agents, developers, lenders and legal services" loading="lazy" />
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <div className="center reveal" style={{ marginBottom: 48 }}>
            <p className="eyebrow">What we do</p>
            <h2>One team for marketing, sales and data</h2>
            <p className="lead">Instead of hiring a separate agency, CRM consultant and research firm, developers work with one team that shares the same numbers.</p>
          </div>
          <div className="mv">
            <div className="feature reveal">
              <div className="feature__icon"><Icon name="megaphone" /></div>
              <h3 className="feature__title">Real estate marketing agency</h3>
              <p>Launch plans, creatives, landing pages and ads that reach buyers who can afford the project.</p>
            </div>
            <div className="feature reveal">
              <div className="feature__icon"><Icon name="layers" /></div>
              <h3 className="feature__title">CRM and AI team</h3>
              <p>WhatsApp CRM, RealtorBot and automatic follow-ups, so every enquiry is answered and tracked.</p>
            </div>
            <div className="feature reveal">
              <div className="feature__icon"><Icon name="chart" /></div>
              <h3 className="feature__title">Data and research</h3>
              <p>Feasibility studies and market intelligence that show demand, prices and likely returns.</p>
            </div>
          </div>
          <div className="center" style={{ marginTop: 36 }}>
            <Link className="btn btn--outline-navy" href="/services/">See all {SERVICES_WITH_PAGES.length + SERVICE_PAGES.length} services ›</Link>
          </div>
        </div>
      </section>

      <section className="section" id="why-us">
        <div className="container">
          <div className="center reveal">
            <p className="eyebrow">Why LandTrack.pk</p>
            <h2>What makes us different</h2>
          </div>
          <div className="cards" style={{ marginTop: 48 }}>
            {DIFFERENT.slice(0, 3).map((u) => (
              <div className="card reveal" key={u.title}>
                <div className="card__img card__img--accent"><img src={`/images/${u.img}`} alt="" loading="lazy" /></div>
                <div className="card__body"><h3>{u.title}</h3><p>{u.text}</p></div>
              </div>
            ))}
          </div>
          <div className="cards cards--2" style={{ margin: '36px auto 0', maxWidth: 820 }}>
            {DIFFERENT.slice(3).map((u) => (
              <div className="card reveal" key={u.title}>
                <div className="card__img card__img--accent"><img src={`/images/${u.img}`} alt="" loading="lazy" /></div>
                <div className="card__body"><h3>{u.title}</h3><p>{u.text}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Brands />

      <ConventionBand heading="The PropTech Convention" text={CONVENTION.text} stats={CONVENTION.stats}>
        <a className="btn btn--outline-green" href={LINKS.convention} target="_blank" rel="noopener">Visit proptech-convention.com ›</a>
      </ConventionBand>

      <Achievements />

      <section className="section">
        <div className="container">
          <div className="center reveal" style={{ marginBottom: 40 }}>
            <p className="eyebrow">Where we work</p>
            <h2>Karachi, and the Gulf</h2>
            <p className="lead">Our office is in Karachi. We also work with partners and investors in Saudi Arabia, the UAE and Turkey.</p>
          </div>
          <div className="regions regions--4">
            <div className="region reveal"><span className="region__pk">PK</span><div><strong>Pakistan</strong><span>Head office, Karachi</span></div></div>
            <div className="region reveal"><img src="/images/ksa.webp" alt="" /><div><strong>Saudi Arabia</strong><span>Partners and investors</span></div></div>
            <div className="region reveal"><img src="/images/uae.webp" alt="" /><div><strong>UAE</strong><span>Partners and investors</span></div></div>
            <div className="region reveal"><img src="/images/trk.webp" alt="" /><div><strong>Turkey</strong><span>Partners and investors</span></div></div>
          </div>
        </div>
      </section>

      <Testimonials />
      <Clients />
      <CtaBanner title="Tell us about your project" text="Launching a project, selling the last few units or looking for a good investment? We will suggest where to start." />
    </>
  );
}
