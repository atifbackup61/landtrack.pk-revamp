import Link from 'next/link';
import { Icon } from './Icons';
import { SITE, SOCIAL, BRANDS } from '@/lib/site';
import { SERVICES } from '@/lib/services';

// Footer "Services" column from the content file, mapped to service pages.
const FOOTER_SERVICES = [
  ['Real estate marketing', 'real-estate-marketing'],
  ['Lead generation', 'real-estate-lead-generation'],
  ['CRM and WhatsApp CRM', 'real-estate-crm-whatsapp-crm'],
  ['RealtorBot', 'realtorbot-ai-sales-assistant'],
  ['Feasibility studies', 'feasibility-studies-market-intelligence'],
  ['AR/VR tours', 'ar-vr-property-tours'],
  ['REIT advisory', 'reit-advisory'],
].filter(([, slug]) => SERVICES.some((s) => s.slug === slug));

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__grid">
          <div>
            <img className="footer__logo" src="/images/landtrack-logo.webp" alt="LandTrack.pk" width="150" height="30" loading="lazy" />
            <p>{SITE.footerAbout}</p>
            <div className="footer__links">
              <Link href="/about-us/">About us</Link>
              <Link href="/blog/">Blog</Link>
              <Link href="/contact/">Contact</Link>
            </div>
          </div>
          <div>
            <h2 className="footer__h">Services</h2>
            <ul>
              {FOOTER_SERVICES.map(([label, slug]) => (
                <li key={slug}><Link href={`/services/${slug}/`}>{label}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="footer__h">Our brands</h2>
            <ul>
              {BRANDS.map((b) => (
                <li key={b.name}>{b.href ? <a href={b.href} target="_blank" rel="noopener">{b.name}</a> : <span>{b.name}</span>}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="footer__h">Contact us</h2>
            <ul className="footer__contact">
              <li><Icon name="phone" /><a href={SITE.phoneHref}>{SITE.phone}</a></li>
              <li><Icon name="mail" /><a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
              <li><Icon name="pin" /><span>{SITE.address}</span></li>
            </ul>
            <h2 className="footer__h" style={{ marginTop: 26 }}>Follow us</h2>
            <div className="social">
              {SOCIAL.map(([key, label, href]) => (
                <a key={key} href={href} target="_blank" rel="noopener" aria-label={label}><Icon name={key} /></a>
              ))}
            </div>
          </div>
        </div>
        <div className="footer__bottom">
          <span>© {new Date().getFullYear()} LandTrack.pk. All rights reserved.</span>
          <span>PropTech company in Pakistan · Karachi since 2018</span>
        </div>
      </div>
    </footer>
  );
}
