import { teamsContent } from '@/content/pages';
import { OG_CONTENT_TYPE, OG_SIZE, renderMendlyOgImage } from '@/lib/og-image';

export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const alt = teamsContent.seo.title;

export default function OpenGraphImage() {
  return renderMendlyOgImage({
    eyebrow: teamsContent.eyebrow,
    title: teamsContent.heading,
    subtitle: 'Lead rotation, deals, roles, and reports on the Team plan.',
  });
}
