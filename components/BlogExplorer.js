'use client';
import { useMemo, useState } from 'react';
import { Icon } from './Icons';

// Category filter, search and "load more" for the blog listing.
// Every post card is rendered server-side; this only shows/hides them.
export default function BlogExplorer({ categories, meta, children, pageSize = 12 }) {
  const [cat, setCat] = useState('all');
  const [q, setQ] = useState('');
  const [limit, setLimit] = useState(pageSize);
  const cards = Array.isArray(children) ? children : [children];

  // meta[i] = { cats, text } for children[i]; returns the indexes that match, in order.
  const visible = useMemo(() => {
    const query = q.trim().toLowerCase();
    return meta.map((m, i) => ((cat === 'all' || m.cats.includes(cat)) && (!query || m.text.includes(query)) ? i : -1)).filter((i) => i > -1);
  }, [meta, cat, q]);

  return (
    <>
      <div className="blog-toolbar">
        <div className="chips" role="group" aria-label="Filter by category">
          {['all', ...categories].map((c) => (
            <button key={c} type="button" className="chip" aria-pressed={cat === c} onClick={() => { setCat(c); setLimit(pageSize); }}>
              {c === 'all' ? 'All' : c}
            </button>
          ))}
        </div>
        <label className="search">
          <Icon name="search" />
          <span className="visually-hidden">Search articles</span>
          <input type="search" placeholder="Search articles…" value={q} onChange={(e) => { setQ(e.target.value); setLimit(pageSize); }} />
        </label>
      </div>
      <div className="cards">
        {cards.map((c, i) => {
          const idx = visible.indexOf(i);
          return (
            <div key={i} className="cards__cell" hidden={idx === -1 || idx >= limit}>
              {c}
            </div>
          );
        })}
      </div>
      {visible.length === 0 && <p className="empty">No articles match your search.</p>}
      {visible.length > limit && (
        <div className="center" style={{ marginTop: 40 }}>
          <button type="button" className="btn btn--outline-navy" onClick={() => setLimit((l) => l + pageSize)}>Load more articles</button>
        </div>
      )}
    </>
  );
}
