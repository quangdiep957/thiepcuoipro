import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          borderRadius: '42px',
          background: 'radial-gradient(circle at 35% 28%, #C82834 0%, #8F1620 55%, #4F0910 100%)',
          border: '6px solid #EBC66E',
          position: 'relative',
        }}
      >
        <div
          style={{
            width: '142px',
            height: '142px',
            borderRadius: '999px',
            border: '2.5px solid rgba(244,211,125,0.85)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            background: 'rgba(79,9,16,0.45)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div
              style={{
                width: '58px',
                height: '58px',
                borderRadius: '999px',
                border: '8px solid #F4D37D',
                marginRight: '-18px',
              }}
            />
            <div
              style={{
                width: '58px',
                height: '58px',
                borderRadius: '999px',
                border: '8px solid #FFF2BE',
                marginLeft: '-18px',
              }}
            />
          </div>
          <div
            style={{
              marginTop: '6px',
              fontSize: '18px',
              fontWeight: 800,
              letterSpacing: '0.18em',
              color: '#FCE3A1',
              fontFamily: 'serif',
            }}
          >
            THIỆP HỶ
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
