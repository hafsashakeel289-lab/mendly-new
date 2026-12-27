import { pricingContent } from '@/content/pricing';
import { OG_CONTENT_TYPE, OG_SIZE, renderMendlyOgImage } from '@/lib/og-image';

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = pricingContent.seo.title;

export default function OpenGraphImage() {
  return renderMendlyOgImage({
    eyebrow: pricingContent.eyebrow,
    title: pricingContent.heading,
    subtitle: 'Assistant $299 · Growth $399 · Team $499 per month.',
  });
}
