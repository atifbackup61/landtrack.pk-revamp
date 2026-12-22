import { Icon } from '@/components/Icons';
import LeadForm from '@/components/LeadForm';
import { PageHero, JsonLd, breadcrumbLd } from '@/components/Sections';
import { SITE, SOCIAL, LINKS } from '@/lib/site';

export const metadata = {
  title: 'Contact Us',
  description: `Contact LandTrack.pk in Karachi. Call ${SITE.phone}, email ${SITE.email} or send us the details of your real estate project.`,
  alternates: { canonical: '/contact/' },
  openGraph: { url: '/contact/' },
};

const FAQS = [
  ['What can I contact you about?', 'Real estate marketing and lead generation, CRM and WhatsApp CRM, RealtorBot, feasibility studies, AR/VR tours, legal help, tech zone consultation and REIT advisory. You can also ask about the PropTech Convention or the PropTech Club.'],
  ['Do you work with home buyers, or only with businesses?', 'Most of our work is with developers, builders and brokerages, but we also help buyers and investors with area reports and one-to-one property advice.'],
  ['Can overseas Pakistanis work with you?', 'Yes. We work with clients abroad over WhatsApp, email and video calls.'],
  ['How do I start?', `Fill in the form or call ${SITE.phone}. We will ask about your project and come back with a plan.`],
];

export default function ContactPage() {
  return (
    <>
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'ContactPage', name: 'Contact LandTrack.pk', url: `${SITE.url}/contact/`, about: { '@id': `${SITE.url}/#organization` } }} />
      <JsonLd data={breadcrumbLd([['Home', '/'], ['Contact', '/contact/']])} />
      <PageHero
        title="Contact us"
        text="Launching a project, selling the last few units or looking for a good investment? Send us the details and we will suggest where to start."
        crumbs={[['Contact']]}
        img="/images/cta-img.webp"
      />

      <section className="contact-cards-wrap">
        <div className="container contact-cards">
          <div className="contact-card reveal">
            <Icon name="phone" />
            <h2 className="contact-card__title">Call or WhatsApp</h2>
            <p><a href={SITE.phoneHref}>{SITE.phone}</a></p>
            <p><a href={SITE.whatsapp} target="_blank" rel="noopener">Message us on WhatsApp ›</a></p>
          </div>
          <div className="contact-card reveal">
            <Icon name="mail" />
            <h2 className="contact-card__title">Email</h2>
            <p><a href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
            <p className="muted">Projects, partnerships and media</p>
          </div>
          <div className="contact-card reveal">
            <Icon name="pin" />
            <h2 className="contact-card__title">Visit our office</h2>
            <p>{SITE.address}</p>
          </div>
        </div>
      </section>

      <section className="section" id="contact" style={{ paddingTop: 64 }}>
        <div className="container form-split">
          <div className="reveal">
            <p className="eyebrow">Talk to our team</p>
            <h2>Tell us about your project</h2>
            <p className="lead">Tell us the project name, the area and what you need help with. The right person from our team will get back to you.</p>
            <ul className="checklist checklist--navy" style={{ marginTop: 20 }}>
              <li>A free first conversation</li>
              <li>A reply within one working day</li>
              <li>Developers, brokerages, investors and buyers</li>
            </ul>
            <div style={{ marginTop: 32 }}>
              <h3 className="feature__title">Follow us</h3>
              <div className="social social--dark">
                {SOCIAL.map(([key, label, href]) => (
                  <a key={key} href={href} target="_blank" rel="noopener" aria-label={label}><Icon name={key} /></a>
                ))}
              </div>
            </div>
          </div>
          <div className="reveal form-card">
            <LeadForm source="Contact page" />
          </div>
        </div>
      </section>

      <section aria-label="Office location">
        <iframe
          className="map"
          title="LandTrack.pk office on Google Maps"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          src={`https://maps.google.com/maps?q=${encodeURIComponent(SITE.mapQuery)}&z=16&output=embed`}
        />
      </section>

      <section className="section section--soft">
        <div className="container">
          <div className="center reveal" style={{ marginBottom: 40 }}>
            <p className="eyebrow">Before you get in touch</p>
            <h2>Questions people ask us</h2>
          </div>
          <div className="faq">
            {FAQS.map(([q, a], i) => (
              <details className="reveal" key={q} open={i === 0}><summary>{q}</summary><p>{a}</p></details>
            ))}
            <details className="reveal">
              <summary>How do I become an affiliate?</summary>
              <p>Fill in the <a href={LINKS.affiliate} target="_blank" rel="noopener" className="text-link">affiliate registration form</a>. Introduce developers or brokers who need our services and earn a commission.</p>
            </details>
          </div>
        </div>
      </section>
    </>
  );
}
