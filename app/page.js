import Link from 'next/link';
import HeroSlider from '@/components/HeroSlider';
import { Tabs, HelpLink } from '@/components/Interactive';
import { Icon } from '@/components/Icons';
import {
  Checklist, PostCard, ContactSection, Testimonials, Achievements, Clients, Brands, ConventionBand,
} from '@/components/Sections';
import {
  SITE, LINKS, FEATURE_CARDS, WHO_WE_ARE, DIGITAL_SERVICES, B2C_CARDS, CONVENTION, DIFFERENT, HOME_BLOG_CARDS,
} from '@/lib/site';
import { SERVICES, servicePath } from '@/lib/services';
import { getAllPosts } from '@/lib/blog';

export const metadata = {
  title: { absolute: SITE.title },
  description: SITE.description,
  alternates: { canonical: '/' },
};

const isExt = (h) => /^https?:/.test(h);

// Card button: contact-form buttons pre-select the matching "I need help with" option.
function CardButton({ cta, help, className }) {
  const [label, href] = cta;
  if (href === '#contact') return <HelpLink help={help} className={className}>{label} ›</HelpLink>;
  if (isExt(href)) return <a className={className} href={href} target="_blank" rel="noopener">{label} ›</a>;
  return <Link className={className} href={href}>{label} ›</Link>;
}

function ServiceRow({ s }) {
  return (
    <article className="svc-row reveal">
      <div>
        <h3 className="svc-row__title"><Link href={servicePath(s)}>{s.name}</Link></h3>
        {s.poweredBy ? (
          <div className="svc-row__by">powered by <img src={`/images/${s.poweredBy.logo}`} alt={s.poweredBy.name} /></div>
        ) : <div style={{ height: 22 }} />}
        <p>{s.card}</p>
        <CardButton cta={s.cardCta} help={s.help} className={`btn ${s.poweredBy ? 'btn--navy' : 'btn--orange'}`} />
      </div>
      <div className="svc-row__media"><img src={`/images/${s.img}`} alt={s.alt} loading="lazy" /></div>
    </article>
  );
}

export default async function Home() {
  const posts = await getAllPosts();
  const blogCards = HOME_BLOG_CARDS.map((c) => ({ ...c, post: posts.find((p) => p.slug === c.slug) })).filter((c) => c.post);

  return (
    <>
      {/* 2. Hero slider */}
      <HeroSlider />

      {/* 3. Four feature cards */}
      <section className="tiles" aria-label="Core services">
        <div className="container">
          <div className="tiles__grid">
            {FEATURE_CARDS.map((t) => {
              const inner = (
                <>
                  <span className="tile__bg" style={{ backgroundImage: `url('/images/${t.bg}')` }} aria-hidden="true" />
                  <img src={`/images/${t.img}`} alt="" loading="lazy" />
                  <h3>{t.title}</h3>
                  <p>{t.text}</p>
                </>
              );
              return isExt(t.href)
                ? <a key={t.title} className="tile" href={t.href} target="_blank" rel="noopener">{inner}</a>
                : <Link key={t.title} className="tile" href={t.href}>{inner}</Link>;
            })}
          </div>
        </div>
      </section>

      {/* 4. Who we are */}
      <section className="section" id="who-we-are">
        <div className="container split">
          <img className="reveal" src="/images/diagram-1.webp" alt="LandTrack.pk team helping property developers and buyers in Karachi" loading="lazy" />
          <div className="reveal">
            <h2>Who we are</h2>
            <p className="lead">{WHO_WE_ARE.text}</p>
            <Checklist items={WHO_WE_ARE.points} />
            <div className="btn-row"><Link className="btn btn--orange" href="/about-us/">More about LandTrack.pk ›</Link></div>
          </div>
        </div>
      </section>

      {/* 5. Services (B2B, Digital services and B2C tabs) */}
      <section className="section section--soft" id="services">
        <div className="container">
          <div className="reveal">
            <h2>PropTech solutions for every stage of your project</h2>
          </div>
          <Tabs
            tabs={[
              {
                id: 'b2b',
                label: 'B2B',
                content: (
                  <>
                    <p className="tab-intro">For builders, developers and brokerages: marketing, sales and real estate technology solutions from one team.</p>
                    <div className="svc-rows">{SERVICES.filter((s) => !s.hideOnHome).map((s) => <ServiceRow key={s.slug} s={s} />)}</div>
                  </>
                ),
              },
              {
                id: 'digital',
                label: 'Digital services',
                content: (
                  <>
                    <p className="tab-intro">Marketing, websites and apps for real estate businesses. Take one service or hand us all of it.</p>
                    <div className="svc-rows">
                      {DIGITAL_SERVICES.map((d) => (
                        <article className="svc-row" id={d.id} key={d.id}>
                          <div>
                            <h3 className="svc-row__title"><Link href={d.page}>{d.title}</Link></h3>
                            <div style={{ height: 22 }} />
                            <p>{d.text}</p>
                            {d.bullets && <ul className="svc-row__list">{d.bullets.map((b) => <li key={b}>{b}</li>)}</ul>}
                            <div className="btn-row">
                              <CardButton cta={d.cta} help={d.help} className="btn btn--orange" />
                              <Link className="btn btn--outline-navy" href={d.page}>Learn more ›</Link>
                            </div>
                          </div>
                          <div className="svc-row__media"><img src={`/images/${d.img}`} alt={d.alt} loading="lazy" /></div>
                        </article>
                      ))}
                    </div>
                  </>
                ),
              },
              {
                id: 'b2c',
                label: 'B2C',
                content: (
                  <>
                    <p className="tab-intro">For first-time buyers and investors who want to check the facts before they pay.</p>
                    <div className="svc-rows">
                      {B2C_CARDS.map((c) => (
                        <article className="svc-row" key={c.title}>
                          <div>
                            <h3>{c.title}</h3>
                            {c.by ? <div className="svc-row__by">by {c.by}</div> : <div style={{ height: 22 }} />}
                            <p>{c.text}</p>
                            <CardButton cta={c.cta} help={c.service} className="btn btn--orange" />
                          </div>
                          <div className="svc-row__media"><img src={`/images/${c.img}`} alt={c.alt} loading="lazy" /></div>
                        </article>
                      ))}
                    </div>
                  </>
                ),
              },
            ]}
          />
          <div className="center" style={{ marginTop: 36 }}><Link className="btn btn--outline-navy" href="/services/">View all services ›</Link></div>
        </div>
      </section>

      {/* 6. Sub-brands */}
      <Brands />

      {/* 7. PropTech Convention */}
      <ConventionBand text={CONVENTION.text} list={CONVENTION.list} stats={CONVENTION.stats} />

      {/* 8. PropTech Club */}
      <section className="section section--panel">
        <div className="container split split--wide-text">
          <div className="reveal">
            <img src="/images/untitled-design.webp" alt="PropTech Club logo" style={{ height: 84, width: 'auto', marginBottom: 22 }} loading="lazy" />
            <p className="eyebrow">Join the PropTech Club</p>
            <h2>A community for people in real estate</h2>
            <p>Ask a question, get an answer from someone who has done it, or meet a developer you would like to work with. The Club is open to developers, investors, agents and people looking for property.</p>
            <Checklist items={['Networking', 'Expert advice', 'Live Q&As', 'Industry updates']} variant="navy" twoCol />
            <p style={{ marginTop: 26, color: 'var(--navy)', fontWeight: 600 }}>Members share market news and opportunities in the WhatsApp group.</p>
            <a className="btn btn--navy" href={LINKS.clubWhatsapp} target="_blank" rel="noopener">Join the WhatsApp group ›</a>
          </div>
          <img className="reveal" src="/images/untitled-design-2.webp" alt="PropTech Club WhatsApp group on a phone" style={{ maxWidth: 340, justifySelf: 'center' }} loading="lazy" />
        </div>
      </section>

      {/* 9. What makes us different */}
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

      {/* 10. Testimonials */}
      <Testimonials />

      {/* 11. Blogs */}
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

      {/* 12 & 13. Achievements and clients */}
      <Achievements />
      <Clients />

      {/* 14. Affiliate program */}
      <section className="affiliate">
        <div className="container split">
          <div className="reveal">
            <p className="eyebrow">Become a LandTrack.pk affiliate</p>
            <h2>Join our affiliate program</h2>
            <p style={{ marginTop: 24 }}>Do you know developers or brokers who need our services? Introduce them to us and earn a commission.</p>
            <p style={{ marginTop: 18 }}><b>Fill in a short registration form to get started.</b></p>
            <a className="btn btn--outline-white" href={LINKS.affiliate} target="_blank" rel="noopener">Register here ›</a>
          </div>
          <ul className="affiliate__perks reveal">
            {[['calendar', 'Flexible schedule'], ['grad', 'Support and training'], ['coins', 'Commission on referrals'], ['users', 'A wider professional network']].map(([ic, t]) => (
              <li key={t}><span><Icon name={ic} /></span>{t}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* 15. Contact form */}
      <ContactSection source="Home page" />
    </>
  );
}
