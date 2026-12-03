import type { Metadata, Viewport } from 'next';
import { fontMono, fontSans, fontSerif } from '@/lib/fonts';
import { siteConfig } from '@/config/site';
import { Loader } from '@/components/layout/Loader';
import { Cursor } from '@/components/ui/Cursor';
import { INTRO_SESSION_KEY } from '@/constants/storage';
import { CartDrawer } from '@/features/cart/cart-drawer';
import { CartProvider } from '@/features/cart/cart-provider';
import '@/styles/globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: `${siteConfig.name} — Contemporary clothing`, template: `%s — ${siteConfig.name}` },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  alternates: { canonical: '/' },
  openGraph: { type: 'website', siteName: siteConfig.name, title: `${siteConfig.name} — Contemporary clothing`, description: siteConfig.description, url: '/', locale: 'en' },
  twitter: { card: 'summary_large_image', title: `${siteConfig.name} — Contemporary clothing`, description: siteConfig.description },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = { themeColor: '#edeae4', width: 'device-width', initialScale: 1 };

// Runs before first paint: plays the intro once per session.
const bootScript = `try{var d=document.documentElement;if(!sessionStorage.getItem('${INTRO_SESSION_KEY}')){sessionStorage.setItem('${INTRO_SESSION_KEY}','1');d.dataset.intro='play'}}catch(e){}`;

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'Organization', name: siteConfig.name, alternateName: [siteConfig.spokenName, siteConfig.garmentLabel], url: siteConfig.url, sameAs: [siteConfig.instagram.url] },
    { '@type': 'WebSite', name: siteConfig.name, url: siteConfig.url },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${fontSans.variable} ${fontMono.variable} ${fontSerif.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>
        <CartProvider>
          <a href="#main" className="skip-link label">Skip to content</a>
          <Loader />
          <Cursor />
          {children}
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
