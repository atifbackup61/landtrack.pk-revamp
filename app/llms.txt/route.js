import { SITE, DIGITAL_SERVICES } from '@/lib/site';
import { SERVICES_WITH_PAGES } from '@/lib/services';
import { SERVICE_PAGES } from '@/lib/service-pages';

// /llms.txt: a Markdown summary of the site for AI tools (llmstxt.org proposal).
// Built from the same data as the pages, so new services appear here automatically.
export const dynamic = 'force-static';

const u = (path) => `${SITE.url}${path}`;

export function GET() {
  const digital = DIGITAL_SERVICES.map((d) => {
    const p = SERVICE_PAGES.find((x) => `/services/${x.slug}/` === d.page);
    return `- [${d.menu}](${u(d.page)}): ${p ? p.description : d.text}`;
  });
  const other = SERVICES_WITH_PAGES.map((s) => `- [${s.name}](${u(`/services/${s.slug}/`)}): ${s.card}`);

  const body = `# ${SITE.name}

> LandTrack.pk is a real estate digital marketing agency and PropTech company in Karachi, Pakistan, working with developers, builders and agencies since 2018. It offers digital marketing, social media, content and influencer marketing, Meta and Google ads, SEO, websites and apps, CRM and WhatsApp CRM, and real estate lead generation.

LandTrack.pk works only in real estate. It is the parent brand of LandTrack Global, PropTech Convention, PropTech Club, PropTech Academy and MENA PropTech.

Contact: ${SITE.phone}, ${SITE.email}, ${SITE.address}.

## Main pages

- [Home](${u('/')}): Real estate marketing services in Pakistan, how LandTrack.pk works and FAQs
- [About us](${u('/about-us/')}): Company history, team and the LandTrack group of brands
- [All services](${u('/services/')}): Every LandTrack.pk service in one place
- [Contact](${u('/contact/')}): Phone, email, office address and enquiry form

## Digital marketing services

${digital.join('\n')}

## Real estate services

${other.join('\n')}

## Optional

- [Blog](${u('/blog/')}): Real estate and PropTech news and guides for Pakistan
- [Home Finance](${u('/home-finance/')}): Home finance enquiries and partnerships
`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
