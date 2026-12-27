import { OG_CONTENT_TYPE, OG_SIZE, renderMendlyOgImage } from '@/lib/og-image';
import { siteContent } from '@/content/site';

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = siteContent.seo.title;

export default function OpenGraphImage() {
  return renderMendlyOgImage({
    eyebrow: 'AI assistant for US real estate agents',
    title: 'Run your real estate business by text or voice.',
    subtitle: siteContent.seo.description,
  });
}
