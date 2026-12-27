import { soloAgentsContent } from '@/content/pages';
import { OG_CONTENT_TYPE, OG_SIZE, renderMendlyOgImage } from '@/lib/og-image';

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = soloAgentsContent.seo.title;

export default function OpenGraphImage() {
  return renderMendlyOgImage({
    eyebrow: soloAgentsContent.eyebrow,
    title: soloAgentsContent.heading,
    subtitle: 'Assistant and Growth plans for solo real estate agents.',
  });
}
