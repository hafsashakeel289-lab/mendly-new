import { trustContent } from '@/content/trust';
import { OG_CONTENT_TYPE, OG_SIZE, renderMendlyOgImage } from '@/lib/og-image';

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = trustContent.seo.title;

export default function OpenGraphImage() {
  return renderMendlyOgImage({
    eyebrow: trustContent.eyebrow,
    title: trustContent.heading,
    subtitle: trustContent.subheading,
  });
}
