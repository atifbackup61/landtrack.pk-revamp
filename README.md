# LandTrack.pk website (Next.js)

React site built with Next.js using static export: every page is pre-rendered to plain HTML, so Google can crawl it without running JavaScript.

## Commands

```bash
npm install
npm run dev      # local dev server at http://localhost:3000
npm run build    # builds the static site into out/ (also pulls the latest blog posts)
npm start        # serves out/ at http://localhost:4321
```

Deploy by uploading the contents of `out/` to any static host (Hostinger, Netlify, Vercel, Cloudflare Pages, S3).

## Where content lives

- `lib/site.js` – home page copy, contact details, links, brands, testimonials, clients
- `lib/services.js` – the 9 service pages
- `lib/blog.js` – pulls posts from the WordPress REST API at build time (blog.landtrack.pk); fallback cache in `data/posts-cache.json`
- `app/` – page templates (home, about-us, services, contact, blog)

New blog posts appear after the next `npm run build` and redeploy.

## Settings

- Contact forms send leads to the Bitrix24 webhook set in `SITE.bitrixLeadUrl`.
- Google Analytics and Hotjar load by default. Build with `NEXT_PUBLIC_ANALYTICS=0` to turn them off (for staging).
