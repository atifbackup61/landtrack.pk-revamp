import Link from 'next/link';
import { PageHero, ContactSection, JsonLd, breadcrumbLd } from '@/components/Sections';
import { SITE } from '@/lib/site';
import { SERVICE_PAGES } from '@/lib/service-pages';

// Turns "text with [a link](/path/)" into React nodes. Internal paths use <Link>,
// "#contact" stays a same-page anchor and full URLs open in a new tab.
function Rich({ text }) {
  const parts = [];
  const re = /\[([^\]]+)\]\(([^)]+)\)/g;
  let last = 0;
  let m;
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    const [, label, href] = m;
    const key = `${m.index}-${href}`;
    if (href.startsWith('#')) parts.push(<a key={key} href={href}>{label}</a>);
    else if (/^https?:/.test(href)) parts.push(<a key={key} href={href} target="_blank" rel="noopener">{label}</a>);
    else parts.push(<Link key={key} href={href}>{label}</Link>);
    last = re.lastIndex;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

const plain = (text) => text.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1');

function Block({ item }) {
  if (typeof item === 'string') return <p><Rich text={item} /></p>;
  if (item.h3) return <h3>{item.h3}</h3>;
  if (item.ul) return <ul>{item.ul.map((li) => <li key={li}><Rich text={li} /></li>)}</ul>;
  if (item.table) {
    const [head, ...rows] = item.table;
    return (
      <div className="table-wrap">
        <table>
          <thead><tr>{head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
          <tbody>{rows.map((r) => <tr key={r[0]}>{r.map((c, i) => <td key={i}><Rich text={c} /></td>)}</tr>)}</tbody>
        </table>
      </div>
    );
  }
  return null;
}

export default function ServiceArticle({ p }) {
  const url = `/services/${p.slug}/`;
  const others = SERVICE_PAGES.filter((x) => x.slug !== p.slug).slice(0, 3);

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: p.name,
          serviceType: p.serviceType,
          description: p.description,
          url: `${SITE.url}${url}`,
          image: `${SITE.url}/images/${p.hero[0]}`,
          areaServed: { '@type': 'Country', name: 'Pakistan' },
          provider: { '@id': `${SITE.url}/#organization` },
        }}
      />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: p.faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: plain(a) } })),
        }}
      />
      <JsonLd data={breadcrumbLd([['Home', '/'], ['Services', '/services/'], [p.name, url]])} />

      <PageHero title={p.h1} text={p.intro} crumbs={[['Services', '/services/'], [p.name]]} img={`/images/${p.hero[0]}`} photo>
        <div className="btn-row">
          <a className="btn btn--orange" href="#contact">{p.cta}</a>
          <a className="btn btn--outline-white" href={SITE.phoneHref}>Call now</a>
        </div>
      </PageHero>

      <section className="section">
        <div className="container svc-article">
          {p.blocks.map((b, i) => {
            const body = (
              <>
                <h2>{b.h2}</h2>
                {b.content.map((item, j) => <Block key={j} item={item} />)}
              </>
            );
            // The first section sits beside photo, the section named in photo2 beside photo2;
            // the rest run as normal text.
            const pic = i === 0 ? p.photo : b.h2 === p.photo2[2] ? p.photo2 : null;
            if (!pic) return <section key={b.h2} className="prose svc-article__text reveal">{body}</section>;
            return (
              <section key={b.h2} className={`svc-split reveal${i === 0 ? '' : ' svc-split--rev'}`}>
                <div className="prose">{body}</div>
                <figure className="svc-split__photo">
                  <img src={`/images/${pic[0]}`} alt={pic[1]} width="900" height="680" loading={i === 0 ? 'eager' : 'lazy'} />
                </figure>
              </section>
            );
          })}
        </div>
      </section>

      <section className="section section--soft">
        <div className="container">
          <div className="center reveal" style={{ marginBottom: 40 }}>
            <p className="eyebrow">Questions</p>
            <h2>Frequently asked questions</h2>
          </div>
          <div className="faq">
            {p.faqs.map(([q, a], i) => (
              <details className="reveal" key={q} open={i === 0}>
                <summary>{q}</summary>
                <p><Rich text={a} /></p>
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
                <div className="card__img"><img src={`/images/${o.photo[0]}`} alt={o.photo[1]} loading="lazy" /></div>
                <div className="card__body">
                  <h3>{o.name}</h3>
                  <p>{o.description}</p>
                  <Link className="btn btn--orange btn--sm" href={`/services/${o.slug}/`}>Learn more ›</Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ContactSection
        source={`Service page: ${p.name}`}
        defaultHelp={p.help}
        eyebrow="Talk to our team"
        title={p.closing.h2}
        text={plain(p.closing.text)}
      />
    </>
  );
}
