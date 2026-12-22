// Pulls the latest posts from the LandTrack WordPress blog into _build/data/posts.json
// and downloads each featured image into assets/img/blog/.
// Usage: node _build/fetch-posts.mjs [count]
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const COUNT = Number(process.argv[2] || 9);
const API = `https://blog.landtrack.pk/wp-json/wp/v2/posts?per_page=${COUNT}&_embed=1`;
const IMG_DIR = path.join(ROOT, 'assets/img/blog');
fs.mkdirSync(IMG_DIR, { recursive: true });
fs.mkdirSync(path.join(ROOT, '_build/data'), { recursive: true });

const decode = (s = '') => s
  .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(+n))
  .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCharCode(parseInt(n, 16)))
  .replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#039;/g, "'")
  .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ');

const stripTags = (h) => decode(h.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();

// Keep the article's structure but drop WordPress/builder markup.
function clean(html) {
  return html
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<(script|style|noscript|iframe|form)[\s\S]*?<\/\1>/gi, '')
    .replace(/<\/?(div|span|section|font|center)[^>]*>/gi, '')
    .replace(/\s(class|style|id|data-[\w-]+|width|height|sizes|srcset|decoding|fetchpriority|loading|aria-[\w-]+|role|dir)="[^"]*"/gi, '')
    .replace(/<img\s/gi, '<img loading="lazy" ')
    .replace(/<a\s+href="https?:\/\/blog\.landtrack\.pk\/(\d{4}\/\d{2}\/\d{2}\/)?([^"/]+)\/?"/gi, '<a href="$2.html"')
    .replace(/<p>\s*(&nbsp;)?\s*<\/p>/gi, '')
    .replace(/<h1>/gi, '<h2>').replace(/<\/h1>/gi, '</h2>')
    .replace(/\n{2,}/g, '\n')
    .trim();
}

const res = await fetch(API, { headers: { 'User-Agent': 'Mozilla/5.0' } });
if (!res.ok) throw new Error(`Blog API returned ${res.status}`);
const raw = await res.json();

const posts = [];
for (const p of raw) {
  const media = p._embedded?.['wp:featuredmedia']?.[0];
  const cats = (p._embedded?.['wp:term']?.[0] || []).map((c) => decode(c.name)).filter((c) => c !== 'Uncategorized');
  let image = '';
  if (media?.source_url) {
    const ext = (path.extname(new URL(media.source_url).pathname) || '.jpg').toLowerCase();
    const file = `${p.slug.slice(0, 80)}${ext}`;
    const dest = path.join(IMG_DIR, file);
    if (!fs.existsSync(dest)) {
      const r = await fetch(media.source_url, { headers: { 'User-Agent': 'Mozilla/5.0' } });
      if (r.ok) fs.writeFileSync(dest, Buffer.from(await r.arrayBuffer()));
    }
    if (fs.existsSync(dest)) image = `assets/img/blog/${file}`;
  }
  const content = clean(p.content.rendered);
  const words = stripTags(content).split(' ').length;
  posts.push({
    slug: p.slug.slice(0, 80),
    title: decode(p.title.rendered),
    date: p.date,
    modified: p.modified,
    categories: cats.length ? cats : ['Real Estate News'],
    excerpt: stripTags(p.excerpt.rendered).replace(/\s*\[…\]|\s*\[&hellip;\]|\.\.\.$/, '').slice(0, 220),
    image,
    imageAlt: decode(media?.alt_text || p.title.rendered),
    readMinutes: Math.max(1, Math.round(words / 220)),
    source: p.link,
    content,
  });
  console.log('✓', p.slug);
}
fs.writeFileSync(path.join(ROOT, '_build/data/posts.json'), JSON.stringify(posts, null, 2));
console.log(`Saved ${posts.length} posts.`);
