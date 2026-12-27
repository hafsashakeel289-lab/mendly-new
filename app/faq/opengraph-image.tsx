import { faqPageContent } from '@/content/pages';
import { OG_CONTENT_TYPE, OG_SIZE, renderMendlyOgImage } from '@/lib/og-image';

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = faqPageContent.seo.title;

export default function OpenGraphImage() {
  return renderMendlyOgImage({
    eyebrow: faqPageContent.eyebrow,
    title: faqPageContent.heading,
    subtitle: 'Product, computer access, pricing, data, and compliance.',
  });
}
