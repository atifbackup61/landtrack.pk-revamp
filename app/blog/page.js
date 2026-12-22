import Link from 'next/link';
import BlogExplorer from '@/components/BlogExplorer';
import { PageHero, PostCard, CtaBanner, JsonLd, breadcrumbLd } from '@/components/Sections';
import { SITE } from '@/lib/site';
import { getAllPosts, formatDate } from '@/lib/blog';

export const metadata = {
  title: 'Real Estate & PropTech Blog: News and Guides for Pakistan',
  description:
    "Real estate news, investment guides and PropTech insights for Pakistan's property market, from the LandTrack.pk team in Karachi.",
  alternates: { canonical: '/blog/' },
  openGraph: { url: '/blog/' },
};

export default async function BlogPage() {
  const posts = await getAllPosts();
  const [featured, ...rest] = posts;
  // Categories with at least two posts become filter chips.
  const counts = {};
  rest.forEach((p) => p.categories.forEach((c) => (counts[c] = (counts[c] || 0) + 1)));
  const categories = Object.keys(counts).filter((c) => counts[c] > 1).sort((a, b) => counts[b] - counts[a]);

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Blog',
          name: 'LandTrack.pk Blog',
          url: `${SITE.url}/blog/`,
          publisher: { '@id': `${SITE.url}/#organization` },
          blogPost: posts.slice(0, 20).map((p) => ({ '@type': 'BlogPosting', headline: p.title, url: `${SITE.url}/blog/${p.slug}/`, datePublished: p.date })),
        }}
      />
      <JsonLd data={breadcrumbLd([['Home', '/'], ['Blog', '/blog/']])} />
      <PageHero
        title="Real estate and PropTech news"
        text="News, guides and analysis on Pakistan's property market, investment and real estate technology."
        crumbs={[['Blog']]}
        img={featured?.image}
      />

      <section className="section">
        <div className="container">
          {featured && (
            <article className="featured-post reveal">
              <Link className="card__img" href={`/blog/${featured.slug}/`} tabIndex={-1} aria-hidden="true">
                <span className="post-cat">Latest</span>
                <img src={featured.image} alt={featured.imageAlt} />
              </Link>
              <div className="featured-post__body">
                <div className="post-meta">
                  <span>{featured.categories[0]}</span>
                  <time dateTime={featured.date}>{formatDate(featured.date)}</time>
                  <span>{featured.readMinutes} min read</span>
                </div>
                <h2><Link href={`/blog/${featured.slug}/`}>{featured.title}</Link></h2>
                <p>{featured.excerpt}</p>
                <div><Link className="btn btn--orange" href={`/blog/${featured.slug}/`}>Read more ›</Link></div>
              </div>
            </article>
          )}

          <h2 className="visually-hidden">All articles</h2>
          <BlogExplorer categories={categories} meta={rest.map((p) => ({ cats: p.categories, text: `${p.title} ${p.excerpt} ${p.categories.join(' ')}`.toLowerCase() }))}>
            {rest.map((p) => <PostCard key={p.slug} post={p} />)}
          </BlogExplorer>
        </div>
      </section>

      <CtaBanner
        title="Want this kind of research for your project?"
        text="Our feasibility studies show local demand, competing prices and the return you could expect."
        cta={['Request a feasibility study', '/services/feasibility-studies-market-intelligence/']}
      />
    </>
  );
}
