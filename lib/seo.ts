import type { Metadata } from 'next';
import { homeContent } from '@/content/home';
import { pricingContent } from '@/content/pricing';
import { siteContent } from '@/content/site';

export function getSiteUrl(): string | undefined {
  const candidate = process.env.NEXT_PUBLIC_SITE_URL || process.env.APP_URL;
  if (!candidate || candidate.includes('[') || !/^https?:\/\//.test(candidate)) {
    return undefined;
  }
  try {
    return new URL(candidate).origin;
  } catch {
    return undefined;
  }
}

export function buildPageMetadata({
  title,
  description,
  path,
  noindex = false,
}: {
  title: string;
  description: string;
  path: string;
  noindex?: boolean;
}): Metadata {
  const baseUrl = getSiteUrl();
  const canonicalPath = path === '/' ? '/' : path;
  const absoluteUrl = baseUrl ? `${baseUrl}${canonicalPath}` : undefined;

  return {
    title,
    description,
    alternates: baseUrl ? { canonical: canonicalPath } : undefined,
    openGraph: {
      type: 'website',
      locale: 'en_US',
      siteName: siteContent.brand.name,
      title,
      description,
      url: absoluteUrl,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
    },
    robots: noindex
      ? { index: false, follow: false }
      : { index: true, follow: true },
  };
}

function parseOfferPrice(priceText: string): string {
  return priceText.replace(/[^0-9.]/g, '') || '0';
}

export function buildOrganizationJsonLd() {
  const baseUrl = getSiteUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: siteContent.brand.name,
    legalName: siteContent.brand.legalName,
    ...(baseUrl ? { url: baseUrl } : {}),
    email: siteContent.brand.supportEmail,
  };
}

export function buildWebSiteJsonLd() {
  const baseUrl = getSiteUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: siteContent.brand.name,
    description: siteContent.seo.description,
    ...(baseUrl ? { url: baseUrl } : {}),
  };
}

export function buildSoftwareApplicationJsonLd() {
  const baseUrl = getSiteUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: siteContent.brand.name,
    applicationCategory: siteContent.seo.applicationCategory,
    operatingSystem: siteContent.seo.operatingSystem,
    description: siteContent.seo.description,
    areaServed: {
      '@type': 'Country',
      name: 'United States',
    },
    ...(baseUrl ? { url: baseUrl } : {}),
    offers: pricingContent.plans.map((plan) => ({
      '@type': 'Offer',
      name: plan.name,
      price: parseOfferPrice(plan.price),
      priceCurrency: 'USD',
      description: `${plan.tagline} — ${plan.setup}, ${plan.users}.`,
      ...(baseUrl ? { url: `${baseUrl}/pricing` } : {}),
    })),
  };
}

export function buildBreadcrumbJsonLd(items: { name: string; path: string }[]) {
  const baseUrl = getSiteUrl() ?? 'https://example.com';
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${baseUrl}${item.path === '/' ? '' : item.path}`,
    })),
  };
}

export function buildFaqJsonLd(items: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

export function buildStructuredData() {
  return [
    buildOrganizationJsonLd(),
    buildWebSiteJsonLd(),
    buildSoftwareApplicationJsonLd(),
    buildFaqJsonLd(homeContent.faq.items),
  ];
}
