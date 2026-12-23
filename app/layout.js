import Script from 'next/script';
import localFont from 'next/font/local';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { AppPopup, RevealObserver } from '@/components/Interactive';
import { Icon } from '@/components/Icons';
import { JsonLd } from '@/components/Sections';
import { SITE, SOCIAL, BRANDS } from '@/lib/site';

// Self-hosted fonts (Poppins for text, Raleway for headings), as on the live site.
const poppins = localFont({
  src: [
    { path: './fonts/poppins-300.woff2', weight: '300', style: 'normal' },
    { path: './fonts/poppins-400.woff2', weight: '400', style: 'normal' },
    { path: './fonts/poppins-500.woff2', weight: '500', style: 'normal' },
    { path: './fonts/poppins-600.woff2', weight: '600', style: 'normal' },
    { path: './fonts/poppins-700.woff2', weight: '700', style: 'normal' },
  ],
  variable: '--font-poppins',
  display: 'swap',
});
const raleway = localFont({ src: './fonts/raleway-variable.woff2', weight: '700 800', variable: '--font-raleway', display: 'swap' });

const ANALYTICS = process.env.NEXT_PUBLIC_ANALYTICS !== '0';

export const metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: SITE.title, template: '%s | LandTrack.pk' },
  description: SITE.description,
  alternates: { canonical: '/' },
  robots: { index: true, follow: true },
  icons: { icon: '/favicon.png', apple: '/favicon.png' },
  openGraph: {
    type: 'website',
    siteName: 'LandTrack.pk',
    title: SITE.ogTitle,
    description: SITE.ogDescription,
    url: '/',
    images: [{ url: '/og-image.jpg', width: 1200, height: 630, alt: 'LandTrack.pk, PropTech company in Pakistan' }],
  },
  twitter: { card: 'summary_large_image' },
};

export const viewport = { themeColor: '#083555' };

const orgLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${SITE.url}/#organization`,
  name: 'LandTrack.pk',
  url: SITE.url,
  logo: `${SITE.url}/images/landtrack-logo.webp`,
  description: 'LandTrack.pk is a PropTech company in Pakistan offering real estate marketing, lead generation, WhatsApp CRM, AI automation and feasibility studies.',
  foundingDate: SITE.foundingDate,
  email: SITE.email,
  telephone: SITE.phone,
  address: { '@type': 'PostalAddress', streetAddress: SITE.street, addressLocality: SITE.city, addressCountry: 'PK' },
  sameAs: SOCIAL.map(([, , href]) => href),
  subOrganization: BRANDS.map((b) => ({ '@type': 'Organization', name: b.name, ...(b.href ? { url: b.href } : {}) })),
};

const siteLd = { '@context': 'https://schema.org', '@type': 'WebSite', name: 'LandTrack.pk', url: SITE.url, publisher: { '@id': `${SITE.url}/#organization` } };

export default function RootLayout({ children }) {
  return (
    // suppressHydrationWarning: the inline script below adds the "js" class before React loads.
    <html lang="en" className={`${poppins.variable} ${raleway.variable}`} suppressHydrationWarning>
      <head>
        {/* Scroll animations only hide content when JavaScript is running. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <JsonLd data={orgLd} />
        <JsonLd data={siteLd} />
      </head>
      <body>
        <a className="skip-link" href="#main">Skip to content</a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <a className="wa-float" href={SITE.whatsapp} target="_blank" rel="noopener" aria-label="Chat with us on WhatsApp">
          <Icon name="whatsapp" />
        </a>
        <AppPopup />
        <RevealObserver />
        {ANALYTICS && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${SITE.gaId}`} strategy="afterInteractive" />
            <Script id="ga" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}window.gtag=gtag;gtag('js',new Date());gtag('config','${SITE.gaId}');`}
            </Script>
            <Script id="hotjar" strategy="lazyOnload">
              {`(function(h,o,t,j,a,r){h.hj=h.hj||function(){(h.hj.q=h.hj.q||[]).push(arguments)};h._hjSettings={hjid:${SITE.hotjarId},hjsv:6};a=o.getElementsByTagName('head')[0];r=o.createElement('script');r.async=1;r.src=t+h._hjSettings.hjid+j+h._hjSettings.hjsv;a.appendChild(r);})(window,document,'https://static.hotjar.com/c/hotjar-','.js?sv=');`}
            </Script>
          </>
        )}
      </body>
    </html>
  );
}
