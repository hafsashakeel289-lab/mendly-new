import { aboutPageContent } from '@/content/pages';
import { OG_CONTENT_TYPE, OG_SIZE, renderMendlyOgImage } from '@/lib/og-image';

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = aboutPageContent.seo.title;

export default function OpenGraphImage() {
  return renderMendlyOgImage({
    eyebrow: aboutPageContent.eyebrow,
    title: aboutPageContent.heading,
    subtitle: 'Built for US real estate agents.',
  });
}
