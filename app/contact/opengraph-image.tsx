import { contactPageContent } from '@/content/pages';
import { OG_CONTENT_TYPE, OG_SIZE, renderMendlyOgImage } from '@/lib/og-image';

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = contactPageContent.seo.title;

export default function OpenGraphImage() {
  return renderMendlyOgImage({
    eyebrow: contactPageContent.eyebrow,
    title: contactPageContent.heading,
    subtitle: 'Solo plans, teams, brokerages, and security questions.',
  });
}
