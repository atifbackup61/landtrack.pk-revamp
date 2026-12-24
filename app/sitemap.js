import { SITE } from '@/lib/site';
import { SERVICES_WITH_PAGES } from '@/lib/services';
import { SERVICE_PAGES } from '@/lib/service-pages';
import { getAllPosts } from '@/lib/blog';

export const dynamic = 'force-static';

export default async function sitemap() {
  const now = new Date();
  const posts = await getAllPosts();
  return [
    { url: `${SITE.url}/`, lastModified: now, changeFrequency: 'weekly', priority: 1 },
    { url: `${SITE.url}/about-us/`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE.url}/services/`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    ...[...SERVICES_WITH_PAGES, ...SERVICE_PAGES].map((s) => ({ url: `${SITE.url}/services/${s.slug}/`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 })),
    { url: `${SITE.url}/home-finance/`, lastModified: now, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${SITE.url}/contact/`, lastModified: now, changeFrequency: 'yearly', priority: 0.7 },
    { url: `${SITE.url}/blog/`, lastModified: posts[0] ? new Date(posts[0].modified) : now, changeFrequency: 'daily', priority: 0.8 },
    ...posts.map((p) => ({ url: `${SITE.url}/blog/${p.slug}/`, lastModified: new Date(p.modified), changeFrequency: 'monthly', priority: 0.6 })),
  ];
}
