/** @type {import('next').NextConfig} */
const nextConfig = {
  // Pre-render every page to static HTML in /out — fully crawlable, hostable anywhere.
  output: 'export',
  // /about-us/ -> out/about-us/index.html (works on Apache, Nginx, cPanel, Netlify, Vercel, S3).
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
