// Blog data, pulled from the WordPress REST API at build time.
// Every post becomes a pre-rendered page at /blog/<slug>/.
// A copy is saved to data/posts-cache.json and used if WordPress can't be reached.
import fs from 'node:fs';
import path from 'node:path';
import { SITE } from './site';

const CACHE = path.join(process.cwd(), 'data', 'posts-cache.json');

const decode = (s = '') =>
  s
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(+n))
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCharCode(parseInt(n, 16)))
    .replace(/&nbsp;/g, ' ')
    .replace(/&quot;/g, '"')
    .replace(/&#039;|&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&');

const stripTags = (h = '') => decode(h.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();

export const slugify = (t) =>
  t.toLowerCase().replace(/&[a-z]+;/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60);

// Keep the article's structure, drop WordPress/page-builder markup, point internal links at the new URLs.
function cleanContent(html) {
  const toc = [];
  const used = new Set();
  let out = html
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<(script|style|noscript|form|iframe)[\s\S]*?<\/\1>/gi, '')
    .replace(/<\/?(div|span|section|font|center)[^>]*>/gi, '')
    .replace(/\s(class|style|id|data-[\w-]+|width|height|sizes|srcset|decoding|fetchpriority|loading|aria-[\w-]+|role|dir|tabindex)="[^"]*"/gi, '')
    .replace(/<img\s/gi, '<img loading="lazy" decoding="async" ')
    .replace(/href="https?:\/\/(?:www\.)?blog\.landtrack\.pk\/(?:\d{4}\/\d{2}\/\d{2}\/)?([a-z0-9-]+)\/?"/gi, 'href="/blog/$1/"')
    .replace(/href="https?:\/\/(?:www\.)?landtrack\.pk\/?"/gi, 'href="/"')
    .replace(/<a href="(https?:[^"]+)"/gi, '<a href="$1" target="_blank" rel="noopener"')
    .replace(/<p>(\s|&nbsp;)*<\/p>/gi, '')
    .replace(/<h1>/gi, '<h2>')
    .replace(/<\/h1>/gi, '</h2>');

  out = out.replace(/<h([234])>([\s\S]*?)<\/h\1>/gi, (_, lvl, inner) => {
    const text = stripTags(inner);
    let id = slugify(text) || `section-${toc.length + 1}`;
    while (used.has(id)) id += '-2';
    used.add(id);
    if (lvl !== '4') toc.push({ id, text, level: +lvl });
    return `<h${lvl} id="${id}">${inner.replace(/<\/?(b|strong)>/gi, '')}</h${lvl}>`;
  });
  return { html: out.trim(), toc };
}

function pickImage(media) {
  if (!media?.source_url) return { image: '', thumb: '' };
  const s = media.media_details?.sizes || {};
  return {
    image: (s.large || s.full || {}).source_url || media.source_url,
    thumb: (s.medium_large || s.medium || s.large || {}).source_url || media.source_url,
    width: (s.large || s.full)?.width || media.media_details?.width,
    height: (s.large || s.full)?.height || media.media_details?.height,
  };
}

function normalise(p) {
  const media = p._embedded?.['wp:featuredmedia']?.[0];
  const cats = (p._embedded?.['wp:term']?.[0] || []).map((c) => decode(c.name)).filter((c) => c && c !== 'Uncategorized');
  const { html, toc } = cleanContent(p.content?.rendered || '');
  const words = stripTags(html).split(' ').length;
  const excerpt = stripTags(p.excerpt?.rendered || '').replace(/\s*(\[…\]|\[\.\.\.\]|…|\.\.\.)\s*$/, '');
  return {
    slug: p.slug,
    title: decode(p.title?.rendered || ''),
    date: p.date,
    modified: p.modified,
    categories: cats.length ? cats : ['Real Estate'],
    excerpt: excerpt.length > 200 ? excerpt.slice(0, 197).replace(/\s+\S*$/, '') + '…' : excerpt,
    ...pickImage(media),
    imageAlt: decode(media?.alt_text || '') || decode(p.title?.rendered || ''),
    readMinutes: Math.max(1, Math.round(words / 220)),
    html,
    toc,
  };
}

// Folder names on the server must be plain ASCII and short: a percent-encoded Urdu slug
// (about 200 characters) breaks unzipping on Windows and is not found by Apache.
const SLUG_OVERRIDES = {
  // پاکستان میں ڈیجیٹل ریئل اسٹیٹ کو اپنانا (Urdu version of embracing-digital-real-estate-in-pakistan)
  '%d9%be%d8%a7%da%a9%d8%b3%d8%aa%d8%a7%d9%86-%d9%85%db%8c%da%ba-%da%88%db%8c%d8%ac%db%8c%d9%b9%d9%84-%d8%b1%db%8c%d8%a6%d9%84-%d8%a7%d8%b3%d9%b9%db%8c%d9%b9-%da%a9%d9%88-%d8%a7%d9%be%d9%86%d8%a7%d9%86':
    'embracing-digital-real-estate-in-pakistan-urdu',
};
function safeSlug(slug) {
  let readable = slug;
  try { readable = decodeURIComponent(slug); } catch {}
  const hit = SLUG_OVERRIDES[slug.toLowerCase()] || SLUG_OVERRIDES[readable];
  if (hit) return hit;
  if (/^[a-z0-9-]+$/.test(slug)) return slug;
  return slugify(readable) || `post-${Math.abs([...slug].reduce((h, c) => (h * 31 + c.charCodeAt(0)) | 0, 7))}`;
}
const fixSlugs = (posts) => posts.map((p) => ({ ...p, slug: safeSlug(p.slug) }));

let memo;
export function getAllPosts() {
  if (memo) return memo;
  memo = (async () => {
    // Build workers share one download: reuse the cache if it is less than 15 minutes old.
    if (fs.existsSync(CACHE) && Date.now() - fs.statSync(CACHE).mtimeMs < 15 * 60 * 1000) {
      return JSON.parse(fs.readFileSync(CACHE, 'utf8'));
    }
    try {
      const all = [];
      for (let page = 1; page < 20; page++) {
        const res = await fetch(`${SITE.blogApi}/posts?per_page=100&page=${page}&_embed=1`, {
          headers: { 'User-Agent': 'LandTrack site build' },
          cache: 'no-store',
        });
        if (!res.ok) {
          if (page > 1 && res.status === 400) break;
          throw new Error(`WordPress API ${res.status}`);
        }
        const batch = await res.json();
        all.push(...batch);
        if (page >= Number(res.headers.get('x-wp-totalpages') || 1)) break;
      }
      const posts = all.map(normalise).sort((a, b) => new Date(b.date) - new Date(a.date));
      fs.mkdirSync(path.dirname(CACHE), { recursive: true });
      fs.writeFileSync(CACHE, JSON.stringify(posts));
      return posts;
    } catch (err) {
      if (fs.existsSync(CACHE)) {
        console.warn(`[blog] ${err.message} — using data/posts-cache.json`);
        return JSON.parse(fs.readFileSync(CACHE, 'utf8'));
      }
      throw err;
    }
  })().then(fixSlugs);
  return memo;
}

export async function getPost(slug) {
  return (await getAllPosts()).find((p) => p.slug === slug);
}

export const formatDate = (d) =>
  new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Karachi' });
