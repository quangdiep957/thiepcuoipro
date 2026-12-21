# Triển Khai Siêu Tiết Kiệm: Tên Miền Tenten + Vercel (0đ) + Railway / VPS Nhỏ

Kiến trúc chuẩn giúp **chi phí khởi điểm thấp nhất (~100k–150k/tháng)** nhưng đạt **tốc độ tải 95–100 điểm Google PageSpeed & Core Web Vitals** để kéo SEO lên trang nhất Google.

```text
Người dùng / Googlebot
   ├── https://thiepcuoipro.vn      ──▶ Vercel Edge Singapore (Next.js SSR — Miễn phí)
   ├── https://api.thiepcuoipro.vn  ──▶ Railway hoặc VPS nhỏ 1-2GB (Express API + MySQL)
   └── https://cdn.thiepcuoipro.vn  ──▶ Cloudflare R2 (Ảnh cưới .webp — Miễn phí 10GB + 0đ băng thông)
```

---

## Bước 1: Đẩy mã nguồn lên GitHub (2 phút)

Tạo 1 repository mới (Private hoặc Public) trên GitHub (ví dụ: `thiepcuoipro`), sau đó chạy trong thư mục `/home/bui/Documents/happy`:

```bash
git init
git add .
git commit -m "Initial ThiepCuoiPro SaaS with 17 templates & Google SEO"
git branch -M main
git remote add origin https://github.com/<TEN_GITHUB_CUA_BAN>/thiepcuoipro.git
git push -u origin main
```

---

## Bước 2: Triển khai Backend API + MySQL (chọn 1 trong 2 cách)

### Cách A (Dễ nhất, không cần biết Linux): Dùng **Railway.app** (~$5/tháng)
1. Đăng nhập [railway.com](https://railway.com) bằng GitHub → bấm **New Project → Deploy from GitHub Repo** → chọn repo `thiepcuoipro`.
2. Trong Project đó, bấm **+ New → Database → Add MySQL**.
3. Chọn service GitHub vừa tạo → vào **Settings**:
   - **Root Directory**: `wedding-saas-api` (Railway tự nhận file `railway.json` & `Dockerfile`).
   - **Networking → Custom Domain**: thêm `api.thiepcuoipro.vn` (copy giá trị CNAME Railway cấp để gắn ở Bước 4).
4. Vào tab **Variables** của Backend API, thêm các biến môi trường:
   ```env
   NODE_ENV=production
   PORT=4000
   APP_NAME=ThiepCuoiPro
   APP_DOMAIN=thiepcuoipro.vn
   FRONTEND_URL=https://thiepcuoipro.vn
   API_PUBLIC_URL=https://api.thiepcuoipro.vn
   DATABASE_URL=${{MySQL.MYSQL_URL}}
   JWT_SECRET=<nhap-chuoi-ngau-nhien-64-ky-tu>
   SEED_ADMIN_PASSWORD=<mat-khau-admin-cua-ban>
   SEPAY_API_KEY=<key-webhook-sepay>
   PAYMENT_BANK_ID=MB
   PAYMENT_ACCOUNT_NO=<so-tai-khoan-nhan-tien>
   PAYMENT_ACCOUNT_NAME=<TEN CHU TAI KHOAN>
   R2_ACCOUNT_ID=<cloudflare-r2-account-id>
   R2_ACCESS_KEY_ID=<cloudflare-r2-access-key>
   R2_SECRET_ACCESS_KEY=<cloudflare-r2-secret-key>
   R2_BUCKET_NAME=thiepcuoipro-media
   R2_PUBLIC_DOMAIN=https://cdn.thiepcuoipro.vn
   ```
5. Bấm **Deploy**. Khi container khởi động lần đầu, Dockerfile tự chạy `prisma db push` + `node dist/scripts/seedProd.js` để nạp sẵn **17 mẫu thiệp cưới & demo** vào MySQL!

### Cách B (Tốc độ thấp nhất tại Việt Nam): Dùng **VPS nhỏ 1–2GB RAM** (~70k–120k/tháng)
1. Trỏ bản ghi `A` của `api.thiepcuoipro.vn` về IP VPS.
2. SSH vào VPS, clone repo về `/opt/thiepcuoipro`, điền `.env` rồi chạy đúng 1 lệnh:
   ```bash
   cp .env.production.example .env
   nano .env
   bash deploy/deploy-api-vps.sh
   ```
   *(Dùng sẵn `docker-compose.api-only.yml` đã tinh chỉnh MySQL chỉ ăn ~256MB RAM + Caddy tự động cấp SSL HTTPS cho `api.thiepcuoipro.vn`.)*

---

## Bước 3: Triển khai Frontend Next.js lên **Vercel (Miễn phí 0đ)**

1. Đăng nhập [vercel.com](https://vercel.com) bằng GitHub → bấm **Add New… → Project** → chọn repo `thiepcuoipro`.
2. Cấu hình:
   - **Framework Preset**: Next.js (tự động nhận diện)
   - **Root Directory**: `wedding-saas-web` *(bấm Edit để chọn thư mục này — file `vercel.json` đã cấu hình sẵn Region Singapore `sin1` siêu nhanh cho Việt Nam!)*
3. Thêm **Environment Variables**:
   ```env
   NEXT_PUBLIC_API_URL=https://api.thiepcuoipro.vn
   NEXT_PUBLIC_SITE_URL=https://thiepcuoipro.vn
   NEXT_PUBLIC_BRAND_NAME=ThiepCuoiPro
   NEXT_PUBLIC_BRAND_DOMAIN=thiepcuoipro.vn
   NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION=
   ```
4. Bấm **Deploy** (mất ~60 giây).
5. Sau khi deploy xong, vào **Settings → Domains** trên Vercel → thêm:
   - `thiepcuoipro.vn` (đặt làm Primary Domain)
   - `www.thiepcuoipro.vn` (đặt **Redirect 308/301** về `thiepcuoipro.vn` — cực tốt cho SEO Canonical!)

---

## Bước 4: Trỏ DNS trên **Tenten.vn** (cho tên miền `thiepcuoipro.vn`)

Vào trang quản trị DNS tên miền tại **Tenten.vn**, cấu hình đúng 3 bản ghi sau:

| Host / Tên | Loại | Giá trị (Value) | Mục đích |
| :--- | :---: | :--- | :--- |
| `@` | `A` | `76.76.21.21` | Trỏ tên miền chính `thiepcuoipro.vn` về Vercel |
| `www` | `CNAME` | `cname.vercel-dns.com` | Trỏ `www.thiepcuoipro.vn` về Vercel (tự redirect về non-www) |
| `api` | `CNAME` (Railway) hoặc `A` (VPS) | `<domain-cname-railway>` hoặc `<IP-VPS>` | Trỏ `api.thiepcuoipro.vn` về Backend API |

*(Chờ 5–15 phút để DNS cập nhật. Cả Vercel lẫn Railway/Caddy đều tự động cấp chứng chỉ SSL HTTPS miễn phí!)*

---

## Bước 5: Nối Thanh Toán Tự Động SePay & Lưu Ảnh Cloudflare R2

1. **Cloudflare R2 (Miễn phí 10GB + 0đ băng thông)**:
   - Vào Cloudflare Dashboard → **R2 Object Storage → Create Bucket** (`thiepcuoipro-media`) → bật Custom Domain `cdn.thiepcuoipro.vn` → tạo API Token lấy 3 key điền vào Backend.
2. **SePay Webhook VietQR tự động 24/7**:
   - Đăng nhập [my.sepay.vn](https://my.sepay.vn) → liên kết tài khoản ngân hàng nhận tiền.
   - Tạo Webhook trỏ về: `https://api.thiepcuoipro.vn/api/orders/webhook/sepay`
   - Kiểu xác thực: `API Key` với header `Authorization: Apikey <SEPAY_API_KEY>`.

---

## Bước 6: Kích Hoạt SEO Lên Trang Nhất Google Ngay Ngày Đầu Go-Live

1. Kiểm tra 3 đường dẫn sống sau khi tên miền xanh SSL:
   - `https://thiepcuoipro.vn/robots.txt`
   - `https://thiepcuoipro.vn/sitemap.xml` *(đủ 37 URL)*
   - `https://thiepcuoipro.vn/opengraph-image`
2. Vào **Google Search Console** (`https://search.google.com/search-console`):
   - Thêm thuộc tính `https://thiepcuoipro.vn` → copy mã xác minh thẻ HTML meta dán vào `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` trên Vercel → Redeploy 1 lần để xác minh.
   - Vào mục **Sitemaps** → gửi `https://thiepcuoipro.vn/sitemap.xml`.
   - Vào **Kiểm tra URL** → bấm **Yêu cầu lập chỉ mục** cho `/`, `/templates`, `/huong-dan`, `/mau-thiep/wax-seal-red`, `/mau-thiep/nhat-binh-royal`, `/mau-thiep/spotify-playlist`.
3. Kiểm tra Rich Results (đánh giá sao + FAQ) tại `https://search.google.com/test/rich-results` với URL `https://thiepcuoipro.vn`.
