import { ImageResponse } from 'next/og';

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = 'image/png';

export function renderMendlyOgImage({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
}) {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#0E2A20',
          color: '#F9F4EE',
          padding: '64px 72px',
          fontFamily: 'system-ui, sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            fontSize: '36px',
            fontWeight: 700,
            letterSpacing: '-0.03em',
          }}
        >
          <span>mendly</span>
          <span
            style={{
              width: '12px',
              height: '12px',
              borderRadius: '9999px',
              backgroundColor: '#EFB748',
              marginTop: '14px',
            }}
          />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', maxWidth: '940px' }}>
          <div
            style={{
              fontSize: '20px',
              color: '#EFB748',
              fontWeight: 600,
              marginBottom: '20px',
            }}
          >
            {eyebrow}
          </div>
          <div
            style={{
              fontSize: '62px',
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: '-0.025em',
              color: '#F9F4EE',
            }}
          >
            {title}
          </div>
          <div
            style={{
              marginTop: '24px',
              fontSize: '26px',
              lineHeight: 1.4,
              color: '#DCE5DA',
            }}
          >
            {subtitle}
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            fontSize: '18px',
            color: '#DCE5DA',
            opacity: 0.78,
          }}
        >
          You approve before anything is sent.
        </div>
      </div>
    ),
    { ...OG_SIZE },
  );
}
