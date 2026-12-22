import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Icon } from '@/components/Icons';
import { CopyLink } from '@/components/Interactive';
import { PostCard, CtaBanner, JsonLd, breadcrumbLd } from '@/components/Sections';
import { SITE } from '@/lib/site';
import { getAllPosts, getPost, formatDate } from '@/lib/blog';

export const dynamicParams = false;

export async function generateStaticParams() {
  return (await getAllPosts()).map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const p = await getPost(slug);
  if (!p) return {};
  const description = p.excerpt.length > 158 ? p.excerpt.slice(0, 155).replace(/\s+\S*$/, '') + '…' : p.excerpt;
  return {
    title: p.title,
    description,
    alternates: { canonical: `/blog/${p.slug}/` },
    openGraph: {
      type: 'article',
      url: `/blog/${p.slug}/`,
      title: p.title,
      description,
      publishedTime: p.date,
      modifiedTime: p.modified,
      images: p.image ? [{ url: p.image, alt: p.imageAlt }] : undefined,
    },
  };
}

export default async function PostPage({ params }) {
  const { slug } = await params;
  const posts = await getAllPosts();
  const i = posts.findIndex((p) => p.slug === slug);
  if (i === -1) notFound();
  const p = posts[i];
  const newer = posts[i - 1];
  const older = posts[i + 1];
  const sameCat = posts.filter((x) => x.slug !== p.slug && x.categories.some((c) => p.categories.includes(c)));
  const related = [...sameCat, ...posts.filter((x) => x.slug !== p.slug && !sameCat.includes(x))].slice(0, 3);
  const recent = posts.filter((x) => x.slug !== p.slug).slice(0, 4);
  const url = `${SITE.url}/blog/${p.slug}/`;
  const share = encodeURIComponent(url);

  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          headline: p.title,
          description: p.excerpt,
          image: p.image || undefined,
          datePublished: p.date,
          dateModified: p.modified,
          author: { '@type': 'Organization', name: 'LandTrack.pk', url: SITE.url },
          publisher: { '@id': `${SITE.url}/#organization` },
          mainEntityOfPage: url,
          articleSection: p.categories[0],
        }}
      />
      <JsonLd data={breadcrumbLd([['Home', '/'], ['Blog', '/blog/'], [p.title, `/blog/${p.slug}/`]])} />

      <section className="page-hero post-hero">
        <div className="container" style={{ maxWidth: 960 }}>
          <ol className="crumbs" aria-label="Breadcrumb">
            <li><Link href="/">Home</Link></li>
            <li><Link href="/blog/">Blog</Link></li>
            <li aria-current="page">{p.categories[0]}</li>
          </ol>
          <h1 className="post-title">{p.title}</h1>
          <div className="post-meta">
            <span><Icon name="calendar" size={14} /> <time dateTime={p.date}>{formatDate(p.date)}</time></span>
            <span><Icon name="clock" size={14} /> {p.readMinutes} min read</span>
            <span>{p.categories.join(', ')}</span>
          </div>
        </div>
      </section>

      {p.image && (
        <div className="container post-cover" style={{ maxWidth: 1100 }}>
          <img src={p.image} alt={p.imageAlt} width={p.width} height={p.height} fetchPriority="high" />
        </div>
      )}

      <div className="container post-layout">
        <article>
          <div className="prose" dangerouslySetInnerHTML={{ __html: p.html }} />
          <div className="share">
            Share this article:
            <a href={`https://www.facebook.com/sharer/sharer.php?u=${share}`} target="_blank" rel="noopener" aria-label="Share on Facebook"><Icon name="facebook" /></a>
            <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${share}`} target="_blank" rel="noopener" aria-label="Share on LinkedIn"><Icon name="linkedin" /></a>
            <a href={`https://x.com/intent/tweet?url=${share}&text=${encodeURIComponent(p.title)}`} target="_blank" rel="noopener" aria-label="Share on X"><Icon name="x" /></a>
            <a href={`https://wa.me/?text=${encodeURIComponent(`${p.title} ${url}`)}`} target="_blank" rel="noopener" aria-label="Share on WhatsApp"><Icon name="whatsapp" /></a>
            <CopyLink />
          </div>
          <nav className="post-nav" aria-label="More articles">
            {older ? <Link href={`/blog/${older.slug}/`}><small>‹ Previous article</small>{older.title}</Link> : <span />}
            {newer ? <Link href={`/blog/${newer.slug}/`}><small>Next article ›</small>{newer.title}</Link> : <span />}
          </nav>
        </article>

        <aside className="sidebar">
          {p.toc.length > 2 && (
            <nav className="widget" aria-label="In this article">
              <h2 className="widget__title">In this article</h2>
              <ol className="toc">
                {p.toc.slice(0, 12).map((t) => (
                  <li key={t.id} className={t.level === 3 ? 'toc--sub' : ''}><a href={`#${t.id}`}>{t.text}</a></li>
                ))}
              </ol>
            </nav>
          )}
          <div className="widget widget--cta">
            <h2 className="widget__title">Planning a project?</h2>
            <p>Feasibility studies, real estate marketing and WhatsApp CRM for developers and brokerages.</p>
            <Link className="btn btn--orange btn--block" href="/contact/">Talk to our team ›</Link>
          </div>
          <div className="widget">
            <h2 className="widget__title">Recent articles</h2>
            {recent.map((x) => (
              <Link className="mini-post" href={`/blog/${x.slug}/`} key={x.slug}>
                {x.thumb ? <img src={x.thumb} alt="" loading="lazy" /> : <span />}
                <span>{x.title}</span>
              </Link>
            ))}
          </div>
        </aside>
      </div>

      <section className="section section--soft">
        <div className="container">
          <div className="center reveal" style={{ marginBottom: 40 }}>
            <p className="eyebrow">Keep reading</p>
            <h2>Related articles</h2>
          </div>
          <div className="cards">{related.map((x) => <PostCard key={x.slug} post={x} />)}</div>
        </div>
      </section>

      <CtaBanner title="Tell us about your project" text="Launching a project, selling the last few units or looking for a good investment? We will suggest where to start." />
    </>
  );
}
