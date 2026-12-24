import { SITE } from '@/lib/site';

// robots.txt as a route (not app/robots.js) so it can carry a Content-Signal line,
// which Next's robots metadata has no field for. Content-Signal is a draft proposal
// (contentsignals.org): search and AI answers may use the site, AI training may not.
export const dynamic = 'force-static';

export function GET() {
  const body = [
    'User-Agent: *',
    'Content-Signal: search=yes, ai-input=yes, ai-train=no',
    'Allow: /',
    '',
    `Host: ${SITE.url}`,
    `Sitemap: ${SITE.url}/sitemap.xml`,
    '',
  ].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
