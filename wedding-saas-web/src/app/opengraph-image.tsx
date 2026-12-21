import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'ThiepCuoiPro — Nền Tảng Tạo Thiệp Cưới Online 2026';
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
          background: 'linear-gradient(135deg, #4B0C11 0%, #8B1E24 55%, #2D070A 100%)',
          color: '#FFF6E8',
          fontFamily: 'serif',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '14px',
              fontSize: '28px',
              fontWeight: 700,
              letterSpacing: '0.06em',
              color: '#F4D58D',
            }}
          >
            <span>♥ THIEPCUOIPRO.VN</span>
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
            100 Mẫu Thiệp Hot Trend 2026
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{ fontSize: '68px', fontWeight: 800, lineHeight: 1.12 }}>
            Tạo Thiệp Cưới Online Đẳng Cấp Trong 3 Phút
          </div>
          <div
            style={{
              fontSize: '28px',
              color: '#F7DFC2',
              fontFamily: 'sans-serif',
              lineHeight: 1.4,
            }}
          >
            Dấu sáp mở phong bì • Cổ phục Nhật Bình • Spotify • Báo Hỷ • Cá nhân hóa tên khách Zalo • VietQR &amp; RSVP
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            gap: '20px',
            fontSize: '22px',
            fontFamily: 'sans-serif',
            color: '#F4D58D',
          }}
        >
          <span>✓ Dùng thử miễn phí 0đ</span>
          <span>✓ Tối ưu Zalo / Mobile</span>
          <span>✓ Kích hoạt VietQR 24/7</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
