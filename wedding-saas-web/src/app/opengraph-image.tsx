import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'Thiệp Hỷ — Nền Tảng Tạo Thiệp Cưới Online Cao Cấp 2026';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px',
          background: 'linear-gradient(135deg, #4B080E 0%, #8B1E24 52%, #2A0508 100%)',
          color: '#FFF6E8',
          fontFamily: 'serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div
              style={{
                width: '62px',
                height: '62px',
                borderRadius: '999px',
                border: '3px solid #F4D37D',
                background: 'radial-gradient(circle at 35% 30%, #C82834, #590B12)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center' }}>
                <div
                  style={{
                    width: '22px',
                    height: '22px',
                    borderRadius: '999px',
                    border: '3.5px solid #F4D37D',
                    marginRight: '-6px',
                  }}
                />
                <div
                  style={{
                    width: '22px',
                    height: '22px',
                    borderRadius: '999px',
                    border: '3.5px solid #FFF4C7',
                    marginLeft: '-6px',
                  }}
                />
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span
                style={{
                  fontSize: '34px',
                  fontWeight: 800,
                  letterSpacing: '0.04em',
                  color: '#FCE3A1',
                }}
              >
                THIỆP HỶ
              </span>
              <span
                style={{
                  fontSize: '15px',
                  letterSpacing: '0.24em',
                  color: '#F3D7B3',
                  fontFamily: 'sans-serif',
                }}
              >
                THIEPHY.VN • LUXURY WEDDING
              </span>
            </div>
          </div>
          <div
            style={{
              border: '2px solid rgba(244,213,141,0.55)',
              borderRadius: '999px',
              padding: '10px 24px',
              fontSize: '20px',
              color: '#F4D58D',
              fontFamily: 'sans-serif',
            }}
          >
            100+ Mẫu Thiệp Cưới 3D Hot Trend 2026
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{ fontSize: '66px', fontWeight: 800, lineHeight: 1.12 }}>
            Tạo Thiệp Cưới Online Đẳng Cấp Trong 3 Phút
          </div>
          <div
            style={{
              fontSize: '27px',
              color: '#F7DFC2',
              fontFamily: 'sans-serif',
              lineHeight: 1.4,
            }}
          >
            Dấu sáp hoàng gia • Sơn Lâm 3D • Lễ Đường 3D • Cổ phục Nhật Bình • Nhạc MP3 tức thì • Cá nhân hóa Zalo &amp; VietQR
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            gap: '24px',
            fontSize: '22px',
            fontFamily: 'sans-serif',
            color: '#F4D58D',
          }}
        >
          <span>✓ Dùng thử miễn phí 0đ</span>
          <span>✓ Nhạc cưới MP3 bản quyền</span>
          <span>✓ Kích hoạt VietQR 24/7</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
