import Link from 'next/link';

export const metadata = { title: 'Page not found', robots: { index: false } };

export default function NotFound() {
  return (
    <section className="notfound">
      <div className="container">
        <img src="/images/background_1.webp" alt="" />
        <h1>Page not found</h1>
        <p>The page you were looking for has moved or no longer exists.</p>
        <div className="btn-row" style={{ justifyContent: 'center' }}>
          <Link className="btn btn--orange" href="/">Go to the home page</Link>
          <Link className="btn btn--outline-navy" href="/blog/">Read the blog</Link>
        </div>
      </div>
    </section>
  );
}
