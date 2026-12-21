# Hướng Dẫn Triển Khai Host (Tenten.vn) & Lộ Trình SEO Lên Trang Nhất Google

---

## 1. Tenten.vn gói Basic có chạy được dự án này không?

Trên Tenten.vn có **2 loại dịch vụ khác nhau** đều có tên gọi gói Basic — bạn cần phân biệt rõ trước khi mua để tránh mất tiền oan:

| Loại dịch vụ trên Tenten.vn | Có chạy được không? | Lý do kỹ thuật & Khuyến nghị |
| :--- | :---: | :--- |
| **Shared Hosting / SSD Hosting Basic** (~25k–50k/tháng, cPanel/DirectAdmin) | ❌ **KHÔNG NÊN** | Shared Hosting thiết kế chủ yếu cho PHP/WordPress, RAM thấp (512MB–1GB), không có Docker, không chạy ổn định đồng thời 2 tiến trình Node.js (Next.js SSR + Express API + `sharp` nén ảnh WebP) — rất dễ bị lỗi 503 và TTFB chậm làm tụt hạng SEO. |
| **Cloud VPS Tenten** (từ 2 vCPU / 4GB RAM, ~150k–250k/tháng) | ✅ **KHUYẾN NGHỊ SỐ 1** | Toàn quyền cài Docker Compose chạy 1 lệnh gồm **Caddy (tự động SSL HTTPS) + MySQL 8 + Express API + Next.js**. Tốc độ tại Việt Nam < 50ms, cực tốt cho Core Web Vitals & SEO Google. |
| **Phương án siêu tiết kiệm:** Mua **Tên miền trên Tenten** + **Frontend Vercel (0đ)** + **Backend VPS mini / Railway** | ✅ **RẤT TỐT** | Nếu muốn chi phí thấp nhất khi mới bắt đầu: Next.js chạy trên Vercel miễn phí đạt 95–100 điểm Google PageSpeed, chỉ cần 1 VPS mini (hoặc Railway/Render) chạy API + Database. |

---

## 2. Hướng dẫn trỏ tên miền `thiepcuoipro.vn` tại Tenten.vn

Vào trang quản trị tên miền tại **Tenten.vn** (hoặc dùng **Cloudflare DNS miễn phí** để tăng tốc CDN + chống DDoS):

### Nếu triển khai trọn bộ trên Cloud VPS (IP ví dụ `103.x.x.x`):
| Loại Record | Host / Name | Giá trị (Value) |
| :--- | :--- | :--- |
| `A` | `@` | `IP_VPS_CUA_BAN` |
| `A` | `www` | `IP_VPS_CUA_BAN` |
| `A` | `api` | `IP_VPS_CUA_BAN` |

*(Caddy sẽ tự động cấp chứng chỉ SSL HTTPS miễn phí từ Let's Encrypt và tự chuyển hướng 301 `www.thiepcuoipro.vn` → `thiepcuoipro.vn` chuẩn SEO Canonical.)*

### Triển khai lên VPS Ubuntu chỉ với 3 bước:
```bash
# 1. Copy thư mục dự án lên VPS (từ máy của bạn)
scp -r /home/bui/Documents/happy root@IP_VPS_CUA_BAN:/opt/thiepcuoipro

# 2. SSH vào VPS và điền mật khẩu/key trong .env
ssh root@IP_VPS_CUA_BAN
cd /opt/thiepcuoipro
cp .env.production.example .env
nano .env   # Đổi APP_DOMAIN, MYSQL_PASSWORD, JWT_SECRET, SEPAY_API_KEY

# 3. Chạy 1 lệnh tự cài Docker, mở HTTPS, chạy MySQL + API + Web + Seed 17 mẫu
bash deploy/deploy-vps.sh
```

---

## 3. Những gì đã được tối ưu sẵn trong code để SEO lên Top 1 Google

1. **Technical SEO hoàn chỉnh:**
   - `/robots.txt`: Cho phép Googlebot quét toàn bộ trang bán hàng (`/`, `/templates`, `/mau-thiep/*`, `/huong-dan`, `/demo-*`) và chặn trang nội bộ (`/admin`, `/dashboard`, `/builder`, `/checkout`, `/login`) để không lãng phí Crawl Budget.
   - `/sitemap.xml`: Tự động sinh sitemap XML gồm trang chủ, kho mẫu, cẩm nang hướng dẫn, **17 trang SEO chi tiết mẫu thiệp (`/mau-thiep/[code]`)** và **17 trang demo**.
   - **Quyền riêng tư & chống trùng lặp nội dung**: Các thiệp cưới thật của khách hàng (`/[slug]`) tự gắn `noindex` để bảo vệ SĐT/VietQR khách hàng, trong khi vẫn giữ đầy đủ thẻ Open Graph để chia sẻ Zalo/Messenger hiển thị đẹp.
   - **Dynamic Open Graph (`/opengraph-image`)** + Canonical URL + Security Headers + Gzip/Brotli compression.
2. **Dữ liệu có cấu trúc (JSON-LD Schema.org) chuẩn Rich Snippets Google:**
   - `Organization` + `WebSite` (Sitelinks Searchbox)
   - `SoftwareApplication` (hiện sao đánh giá `4.9★` & khoảng giá `0đ – 349.000đ`)
   - `FAQPage` (hiện câu hỏi mở rộng ngay trên kết quả tìm kiếm Google)
   - `Product` + `BreadcrumbList` trên từng trang `/mau-thiep/[code]`
   - `HowTo` trên trang `/huong-dan`
3. **Kiến trúc Landing Page gom trọn bộ từ khóa tìm kiếm cao nhất tại Việt Nam:**
   - Trang chủ `/` → *"tạo thiệp cưới online"*, *"thiệp cưới online"*, *"thiệp cưới điện tử"*
   - Kho mẫu `/templates` → *"mẫu thiệp cưới online đẹp 2026"*
   - 17 trang `/mau-thiep/[code]` → từng từ khóa ngách chuyển đổi cực cao (*"thiệp cưới dấu sáp online"*, *"thiệp cưới cổ phục nhật bình"*, *"thiệp cưới spotify"*, *"thiệp cưới tờ báo"*, *"thiệp cưới dân it"*, *"thiệp cưới bác sĩ"*...)
   - Cẩm nang `/huong-dan` → *"cách tạo thiệp cưới online gửi zalo hiện tên khách"*

---

## 4. Checklist 5 việc bạn cần làm NGAY sau khi web lên host để đẩy Top 1 Google

1. **Xác minh Google Search Console (bắt buộc trong ngày đầu):**
   - Truy cập `https://search.google.com/search-console`, thêm thuộc tính `https://thiepcuoipro.vn`.
   - Lấy mã xác minh meta tag dán vào biến `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` trong `.env` và rebuild.
   - Vào mục **Sơ đồ trang web (Sitemaps)** → gửi `https://thiepcuoipro.vn/sitemap.xml`.
   - Dùng tính năng **Kiểm tra URL → Yêu cầu lập chỉ mục** cho `/`, `/templates`, `/huong-dan` và 5 mẫu chủ lực.
2. **Đăng ký Google Business Profile & Bing Webmaster Tools** (tăng tín hiệu thực thể thương hiệu *ThiepCuoiPro*).
3. **Đẩy tín hiệu Social & Traffic thật (cực kỳ hiệu quả cho từ khóa cưới hỏi):**
   - Quay video ngắn 15–30s hiệu ứng mở dấu sáp / mở cửa Song Hỷ / Spotify / Cổ phục Nhật Bình đăng **TikTok, Reels, Facebook Group Chuẩn Bị Đám Cưới** gắn link `thiepcuoipro.vn`.
4. **Chiến lược Backlink tự nhiên từ chính sản phẩm:**
   - Mỗi thiệp bản dùng thử (Trial) đều có thanh Watermark trỏ về `thiepcuoipro.vn` — càng nhiều cặp đôi dùng thử, brand search & referral traffic càng tăng mạnh.
5. **Viết thêm 1–2 bài blog/tuần** (nhắm các từ khóa dài như *"lời mời đám cưới hay gửi Zalo"*, *"cách ghi thiệp cưới cho nhà trai nhà gái chuẩn lễ nghi"*, *"mẫu lời chúc đám cưới ngắn gọn"*) và gắn nút kêu gọi hành động sang `/templates`.
