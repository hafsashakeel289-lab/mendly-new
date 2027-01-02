import type { Metadata, Viewport } from 'next';
import { Inter, Poppins } from 'next/font/google';
import Script from 'next/script';
import './globals.css';
import { DepthMotionLayer } from '@/components/motion/kendal/depth-motion-layer';
import { FooterKendalAnimations } from '@/components/motion/kendal/footer-kendal-animations';
import { Preloader } from '@/components/motion/preloader';
import { SmoothScroll } from '@/components/motion/smooth-scroll';
import { ConsentBanner } from '@/components/ui/consent-banner';
import { Toaster } from '@/components/ui/sonner';
import { TooltipProvider } from '@/components/ui/tooltip';
import { siteContent } from '@/content/site';
import { getSiteUrl } from '@/lib/seo';

const poppins = Poppins({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-poppins',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-inter',
  display: 'swap',
});

const siteUrl = getSiteUrl();
const metadataBase = siteUrl ? new URL(siteUrl) : undefined;
const analyticsDomain = process.env.NEXT_PUBLIC_ANALYTICS_DOMAIN?.trim();

export const viewport: Viewport = {
  themeColor: '#0E2A20',
  width: 'device-width',
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase,
  title: siteContent.seo.title,
  description: siteContent.seo.description,
  alternates: metadataBase ? { canonical: '/' } : undefined,
  openGraph: {
    type: 'website',
    locale: 'en_US',
    siteName: siteContent.brand.name,
    title: siteContent.seo.title,
    description: siteContent.seo.description,
    url: metadataBase ? '/' : undefined,
  },
  twitter: {
    card: 'summary_large_image',
    title: siteContent.seo.title,
    description: siteContent.seo.description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${poppins.variable} ${inter.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen antialiased" suppressHydrationWarning>
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-[#EFB748] focus:px-5 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-[#0E2A20] focus:shadow-[var(--shadow-soft-md)] focus:outline-2 focus:outline-offset-2 focus:outline-[#F9F4EE]"
        >
          {siteContent.skipLink}
        </a>
        <Preloader />
        <TooltipProvider delayDuration={180}>
          <SmoothScroll>{children}</SmoothScroll>
          <Toaster />
          <ConsentBanner />
          <DepthMotionLayer />
          <FooterKendalAnimations />
        </TooltipProvider>
        {analyticsDomain && !analyticsDomain.includes('[') ? (
          <Script
            defer
            data-domain={analyticsDomain}
            src="https://plausible.io/js/script.js"
            strategy="afterInteractive"
          />
        ) : null}
      </body>
    </html>
  );
}