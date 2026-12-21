# Kế Hoạch Thi Công Nền Tảng Cho Thuê Website Tạo Thiệp Cưới Online (SaaS)

> **Mục tiêu:** Xây dựng nền tảng SaaS cho thuê web tạo thiệp cưới online (mô hình Freemium), sử dụng **Node.js (TypeScript)** + **Next.js**, tối ưu tốc độ tải trên mobile/Zalo WebView và tự động hóa thanh toán VietQR.
> **Thời gian thi công MVP:** 6 tuần (sẵn sàng thương mại hóa ngay).

---

## 1. Định Vị Mô Hình & Bảng Giá Đề Xuất

| Gói dịch vụ | Mức giá đề xuất | Tính năng nổi bật |
| :--- | :--- | :--- |
| **Miễn phí (Trial)** | 0đ | Xem trước toàn bộ mẫu, lưu nháp, có watermark nền tảng. |
| **Cơ bản (Basic)** | 149.000đ – 199.000đ | Mở khóa 1 mẫu phổ thông, bỏ watermark, RSVP, VietQR mừng cưới, lưu trữ 6 tháng. |
| **Nâng cao (Pro)** | 299.000đ – 399.000đ | Mở khóa toàn bộ mẫu Hot Trend & hiệu ứng mở phong bì, cá nhân hóa tên khách (`?g=`), nhạc nền riêng, không giới hạn ảnh, lưu trữ 1 năm. |
| **Đại lý / Studio** | Thuê bao / Chiết khấu 20–30% | Cho phép studio ảnh cưới, wedding planner tạo thiệp cho khách dưới thương hiệu riêng (White-label). |

---

## 2. Các Mẫu Thiệp Cưới Hot Trend 2026 Cần Ưu Tiên

Tập trung hoàn thiện **6–8 mẫu thật xuất sắc** chia đúng 4 nhóm thị hiếu:

1. **Hiệu ứng mở thiệp (Interactive Reveal):**
   - *Wax Seal Red (Phong bì dấu sáp):* Bấm vào dấu sáp, nắp phong bì mở ra và thiệp trượt lên.
   - *Rèm kéo / Cửa mở Song Hỷ:* Hiệu ứng mở đôi cánh cửa hoặc kéo màn nhung bước vào lễ cưới.
2. **Truyền thống & Cổ điển Việt Nam (Tỷ lệ chốt đơn cao):**
   - *Triện son / Giấy dó / Cổ phục:* Tông đỏ trầm, vàng kem, họa tiết chữ Hỷ, hoa sen, phù hợp gia đình coi trọng lễ nghi.
   - *Cơi trầu / Song Hỷ xanh ngọc:* Cách tân nét truyền thống, phối màu hiện đại.
3. **Hiện đại, Tối giản & Hàn Quốc (Được Gen Z ưa chuộng):**
   - *Minimalism Typography:* Nền trắng/kem/be, font serif mảnh, khoảng trắng rộng giống tạp chí.
   - *Korean Soft Tone:* Ảnh pre-wedding full-screen, chuyển cảnh mượt.
   - *Greenery / Hoa màu nước:* Tông xanh ô-liu, pastel nhẹ nhàng cho tiệc ngoài trời.
4. **Cá nhân hóa & Độc lạ (Tạo điểm nhấn khác biệt):**
   - *Vintage / Cinematic:* Tông nâu ấm/đen trắng như poster phim.
   - *Passport / Boarding Pass (Vé máy bay):* Cho cặp đôi thích du lịch.
   - *Concept nghề nghiệp:* IDE/Git log (IT), Đơn thuốc hạnh phúc (Y tế), Task chung thân (Văn phòng).

---

## 3. Kiến Trúc Kỹ Thuật & Stack Công Nghệ

* **Frontend (Landing Page + Builder + Trang thiệp):** `Next.js` (App Router) + `Tailwind CSS` + `Framer Motion`
* **Backend API:** `Node.js` + `Express` (hoặc `NestJS`) + `TypeScript`
* **Database & ORM:** `MySQL` + `Prisma ORM` (tối ưu query cột JSON)
* **Validation:** `zod` (dùng chung schema giữa Frontend Builder & Backend API)
* **Lưu trữ Media:** `Cloudflare R2` (miễn phí egress) + `sharp` (tự động nén ảnh cưới sang `.webp`)
* **Thanh toán tự động:** Webhook từ `SePay` hoặc `PayOS` (nhận diện chuyển khoản VietQR, tự động kích hoạt gói)
* **Triển khai:** Docker Compose trên VPS (2 vCPU, 4GB RAM) + Cloudflare DNS/SSL

### Cấu trúc thư mục Backend (`wedding-saas-api/`)
```text
wedding-saas-api/
├── src/
│   ├── config/             # Kết nối DB, Cloudflare R2, env
│   ├── middlewares/        # Auth JWT, check quyền sở hữu thiệp, rate-limit
│   ├── modules/
│   │   ├── auth/           # Đăng ký, đăng nhập, Google OAuth
│   │   ├── templates/      # Lấy danh sách kho mẫu, lọc theo tier/category
│   │   ├── weddings/       # CRUD thiệp, xuất bản, public API GET /:slug
│   │   ├── guests/         # Quản lý khách mời, tạo mã link cá nhân hóa
│   │   ├── rsvps/          # Gửi xác nhận tham dự, lời chúc, xuất Excel
│   │   ├── orders/         # Tạo đơn thuê, sinh mã VietQR, webhook SePay/PayOS
│   │   └── media/          # Upload ảnh -> nén sharp (.webp) -> R2
│   ├── schemas/
│   │   └── weddingData.ts  # Zod schema chuẩn cho wedding_data_json
│   └── app.ts
├── prisma/
│   └── schema.prisma
├── package.json
└── tsconfig.json
```

---

## 4. Thiết Kế Database (MySQL Schema)

```sql
-- 1. Người dùng (Cô dâu/Chú rể, Studio, Admin)
CREATE TABLE users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(150) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    full_name VARCHAR(100),
    phone VARCHAR(20),
    role ENUM('user', 'studio', 'admin') DEFAULT 'user',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- 2. Kho mẫu thiệp (Templates)
CREATE TABLE templates (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    code VARCHAR(50) UNIQUE NOT NULL, -- vd: 'wax-seal-red', 'korean-soft'
    name VARCHAR(150) NOT NULL,
    category VARCHAR(50),             -- 'interactive', 'traditional', 'modern', 'concept'
    tier ENUM('free', 'basic', 'pro') DEFAULT 'basic',
    thumbnail_url VARCHAR(255),
    preview_slug VARCHAR(100),
    default_config_json JSON,
    is_active BOOLEAN DEFAULT TRUE
);

-- 3. Thiệp cưới của khách hàng (Weddings)
CREATE TABLE weddings (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    template_id BIGINT NOT NULL,
    slug VARCHAR(120) UNIQUE NOT NULL, -- tenmien.vn/anh-tuan-chi-hoa
    plan_type ENUM('trial', 'basic', 'pro') DEFAULT 'trial',
    status ENUM('draft', 'published', 'expired') DEFAULT 'draft',
    expires_at DATETIME NULL,
    wedding_data_json JSON NOT NULL,
    custom_theme_json JSON,
    view_count INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (template_id) REFERENCES templates(id)
);

-- 4. Danh sách khách mời cá nhân hóa
CREATE TABLE guests (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    wedding_id BIGINT NOT NULL,
    guest_name VARCHAR(150) NOT NULL,
    guest_group VARCHAR(100),
    guest_code VARCHAR(50) NOT NULL,   -- Mã dùng cho URL ?g=ma-khach
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE KEY uk_wedding_guest (wedding_id, guest_code),
    FOREIGN KEY (wedding_id) REFERENCES weddings(id) ON DELETE CASCADE
);

-- 5. Xác nhận tham dự (RSVP) & Lời chúc
CREATE TABLE rsvps (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    wedding_id BIGINT NOT NULL,
    guest_name VARCHAR(150) NOT NULL,
    phone VARCHAR(20),
    attend_status ENUM('yes', 'no', 'maybe') DEFAULT 'yes',
    guest_count INT DEFAULT 1,
    wish_message TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (wedding_id) REFERENCES weddings(id) ON DELETE CASCADE
);

-- 6. Đơn hàng / Lịch sử thuê gói
CREATE TABLE orders (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    order_code VARCHAR(50) UNIQUE NOT NULL, -- Nội dung chuyển khoản VietQR
    user_id BIGINT NOT NULL,
    wedding_id BIGINT NOT NULL,
    plan_type ENUM('basic', 'pro') NOT NULL,
    amount INT NOT NULL,
    status ENUM('pending', 'paid', 'cancelled') DEFAULT 'pending',
    paid_at DATETIME NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (wedding_id) REFERENCES weddings(id)
);
```

---

## 5. Cấu Trúc JSON Chuẩn (`wedding_data_json`)

Mọi template đều đọc chung cấu trúc JSON này để thêm mẫu mới không cần sửa DB hay API:

```json
{
  "couple": {
    "groom": {
      "fullName": "Nguyễn Minh Tuấn",
      "shortName": "Minh Tuấn",
      "parentTitle": "Con ông Nguyễn Văn A & Bà Trần Thị B",
      "avatarUrl": "https://cdn.tenmien.vn/weddings/1/groom.webp",
      "bank": {
        "bankId": "VCB",
        "accountNo": "1234567890",
        "accountName": "NGUYEN MINH TUAN"
      }
    },
    "bride": {
      "fullName": "Trần Thu Hà",
      "shortName": "Thu Hà",
      "parentTitle": "Con ông Trần Văn C & Bà Lê Thị D",
      "avatarUrl": "https://cdn.tenmien.vn/weddings/1/bride.webp",
      "bank": {
        "bankId": "MB",
        "accountNo": "0987654321",
        "accountName": "TRAN THU HA"
      }
    }
  },
  "events": [
    {
      "id": "vu-quy",
      "title": "Lễ Vu Quy",
      "dateTime": "2026-12-28T09:00:00+07:00",
      "lunarDate": "Ngày 20 tháng 11 năm Bính Ngọ",
      "venueName": "Tư gia nhà gái",
      "address": "123 Cầu Giấy, Hà Nội",
      "mapUrl": "https://maps.google.com/?q=..."
    },
    {
      "id": "tiec-cuoi",
      "title": "Tiệc Cưới Nhà Trai",
      "dateTime": "2026-12-28T17:30:00+07:00",
      "lunarDate": "Ngày 20 tháng 11 năm Bính Ngọ",
      "venueName": "Trung tâm tiệc cưới ABC",
      "address": "456 Nguyễn Trãi, Hà Nội",
      "mapUrl": "https://maps.google.com/?q=..."
    }
  ],
  "media": {
    "coverImage": "https://cdn.tenmien.vn/weddings/1/cover.webp",
    "gallery": [
      "https://cdn.tenmien.vn/weddings/1/photo-1.webp",
      "https://cdn.tenmien.vn/weddings/1/photo-2.webp"
    ],
    "musicUrl": "https://cdn.tenmien.vn/music/beautiful-in-white.mp3"
  },
  "content": {
    "greetingTitle": "Trân trọng kính mời",
    "invitationMessage": "Sự hiện diện của quý khách là niềm vinh hạnh cho gia đình chúng tôi.",
    "loveStory": [
      { "year": "2023", "title": "Lần đầu gặp gỡ", "description": "Một chiều mưa Hà Nội..." }
    ]
  },
  "settings": {
    "showCountdown": true,
    "showRsvp": true,
    "showWishes": true,
    "showGiftQr": true,
    "primaryColor": "#8B1E24",
    "fontFamily": "Playfair Display"
  }
}
```

---

## 6. Code Mẫu API Lõi (Node.js + TypeScript)

### 6.1. Zod Validation (`src/schemas/weddingData.ts`)
```ts
import { z } from 'zod';

export const weddingDataSchema = z.object({
  couple: z.object({
    groom: z.object({
      fullName: z.string().min(1),
      shortName: z.string().min(1),
      parentTitle: z.string().optional(),
      avatarUrl: z.string().url().optional(),
      bank: z.object({
        bankId: z.string(),
        accountNo: z.string(),
        accountName: z.string(),
      }).optional(),
    }),
    bride: z.object({
      fullName: z.string().min(1),
      shortName: z.string().min(1),
      parentTitle: z.string().optional(),
      avatarUrl: z.string().url().optional(),
      bank: z.object({
        bankId: z.string(),
        accountNo: z.string(),
        accountName: z.string(),
      }).optional(),
    }),
  }),
  events: z.array(z.object({
    id: z.string(),
    title: z.string(),
    dateTime: z.string(),
    lunarDate: z.string().optional(),
    venueName: z.string(),
    address: z.string(),
    mapUrl: z.string().url().optional(),
  })).min(1),
  media: z.object({
    coverImage: z.string().url(),
    gallery: z.array(z.string().url()).default([]),
    musicUrl: z.string().url().optional(),
  }),
  content: z.object({
    greetingTitle: z.string().default('Trân trọng kính mời'),
    invitationMessage: z.string().default(''),
    loveStory: z.array(z.object({
      year: z.string(),
      title: z.string(),
      description: z.string(),
    })).default([]),
  }),
  settings: z.object({
    showCountdown: z.boolean().default(true),
    showRsvp: z.boolean().default(true),
    showWishes: z.boolean().default(true),
    showGiftQr: z.boolean().default(true),
    primaryColor: z.string().default('#8B1E24'),
    fontFamily: z.string().default('Playfair Display'),
  }),
});
```

### 6.2. Upload & nén ảnh WebP lên Cloudflare R2 (`src/modules/media/upload.ts`)
```ts
import sharp from 'sharp';
import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3';
import crypto from 'crypto';

const r2 = new S3Client({
  region: 'auto',
  endpoint: `https://${process.env.R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
  credentials: {
    accessKeyId: process.env.R2_ACCESS_KEY_ID!,
    secretAccessKey: process.env.R2_SECRET_ACCESS_KEY!,
  },
});

export async function uploadWeddingImage(fileBuffer: Buffer, weddingId: number) {
  const optimizedBuffer = await sharp(fileBuffer)
    .rotate() // Giữ đúng chiều ảnh chụp từ iPhone
    .resize({ width: 1600, withoutEnlargement: true })
    .webp({ quality: 82 })
    .toBuffer();

  const fileName = `weddings/${weddingId}/${crypto.randomUUID()}.webp`;

  await r2.send(
    new PutObjectCommand({
      Bucket: process.env.R2_BUCKET_NAME!,
      Key: fileName,
      Body: optimizedBuffer,
      ContentType: 'image/webp',
    })
  );

  return `${process.env.R2_PUBLIC_DOMAIN}/${fileName}`;
}
```

### 6.3. Webhook thanh toán tự động (`src/modules/orders/webhook.ts`)
```ts
import { Request, Response } from 'express';
import { prisma } from '../../config/prisma';

export async function handlePaymentWebhook(req: Request, res: Response) {
  const authHeader = req.headers.authorization;
  if (authHeader !== `Apikey ${process.env.SEPAY_API_KEY}`) {
    return res.status(401).json({ message: 'Unauthorized' });
  }

  const { content, transferAmount, transferType } = req.body;
  if (transferType !== 'in') return res.json({ ok: true });

  const match = String(content).match(/WC\d+/i);
  if (!match) return res.json({ ok: true });

  const orderCode = match[0].toUpperCase();
  const order = await prisma.order.findUnique({ where: { orderCode } });

  if (!order || order.status === 'paid' || transferAmount < order.amount) {
    return res.json({ ok: true });
  }

  const months = order.planType === 'pro' ? 12 : 6;
  const expiresAt = new Date();
  expiresAt.setMonth(expiresAt.getMonth() + months);

  await prisma.$transaction([
    prisma.order.update({
      where: { id: order.id },
      data: { status: 'paid', paidAt: new Date() },
    }),
    prisma.wedding.update({
      where: { id: order.weddingId },
      data: {
        planType: order.planType,
        status: 'published',
        expiresAt,
      },
    }),
  ]);

  return res.json({ success: true });
}
```

---

## 7. Lộ Trình Thi Công 6 Tuần (Cho Antigravity)

| Tuần | Mục tiêu | Đầu việc cụ thể (Tasks) |
| :--- | :--- | :--- |
| **Tuần 1** | **Khởi tạo & Kiến trúc lõi** | - Dựng repo Frontend (Next.js) + Backend (Node.js/TS) + Docker MySQL.<br>- Thiết lập Prisma schema & chạy migration.<br>- Viết API Auth (JWT / Google Login) & CRUD `templates`, `weddings`. |
| **Tuần 2** | **Template Engine & 3 mẫu đầu tiên** | - Dựng dynamic route `/[slug]` render thiệp từ `wedding_data_json`.<br>- Hoàn thiện 3 mẫu chủ lực: *Wax Seal Red*, *Korean Minimalist*, *Traditional Heritage*.<br>- Module dùng chung: Countdown, Google Maps, VietQR mừng cưới, Audio player. |
| **Tuần 3** | **Trình tạo thiệp (Builder) & Media** | - Giao diện Builder 2 cột: Form nhập liệu theo Tab (trái) + Live Preview khung điện thoại real-time (phải).<br>- Tích hợp upload ảnh lên Cloudflare R2 có nén WebP tự động. |
| **Tuần 4** | **Khách mời, RSVP & Landing Page** | - Quản lý danh sách khách mời & copy nhanh link cá nhân hóa `?g=ten-khach`.<br>- Form RSVP & Sổ lưu bút + thống kê + xuất file Excel.<br>- Trang chủ Landing Page giới thiệu kho mẫu, bảng giá, nút dùng thử. |
| **Tuần 5** | **Thanh toán tự động & Admin** | - Tích hợp SePay/PayOS webhook tự động kích hoạt gói & bỏ watermark.<br>- Trang Admin quản lý đơn hàng, gia hạn thiệp, bật/tắt template. |
| **Tuần 6** | **Mở rộng mẫu, QA & Go-Live** | - Đổ thêm 3–5 mẫu hot trend (tổng 6–8 mẫu khi launch).<br>- Kiểm thử iOS Safari & Zalo/Messenger WebView.<br>- Cấu hình Open Graph (`generateMetadata`) động theo từng `slug`. |

---

## 8. Checklist Kỹ Thuật Quan Trọng Khi Go-Live
1. **Zalo / Facebook WebView:** Test kỹ font chữ tiếng Việt, dùng `100dvh` thay vì `100vh` để không bị che nút dưới thanh địa chỉ mobile.
2. **Chính sách Autoplay âm thanh:** Thiết kế màn hình chờ (**"Mở thiệp"** / **"Chạm vào dấu sáp"**) để gọi `audio.play()` hợp lệ trên iOS/Android.
3. **Open Graph (OG Tags động):** Đảm bảo khi gửi link qua Zalo/Messenger hiện đúng ảnh bìa, tiêu đề *"Thiệp cưới [Tên Cô Dâu] & [Tên Chú Rể]"*.