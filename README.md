# ThiepCuoiPro — Nền Tảng SaaS Cho Thuê Website Tạo Thiệp Cưới Online

Dự án full-stack SaaS tạo thiệp cưới online xây dựng theo kế hoạch thi công (`ke_hoach_thi_cong_saas_thiep_cuoi_online_node_js.md`), tối ưu hiển thị trên mobile/Zalo WebView, tự động nén ảnh WebP và thanh toán VietQR tự động qua SePay/PayOS.

## Kiến trúc dự án

- **`wedding-saas-api/`** — Backend API: Node.js + Express + TypeScript + Prisma ORM + Zod + Sharp (WebP) + Cloudflare R2 (tự động fallback lưu disk cục bộ khi chạy dev) + ExcelJS + SePay Webhook.
- **`wedding-saas-web/`** — Frontend: Next.js App Router + Tailwind CSS v4 + Framer Motion + Lucide Icons.
- **`docker-compose.yml`** — Đóng gói triển khai Production với MySQL 8 + API + Next.js Web.

## 17 Mẫu Thiệp Cưới & Concept Độc Lạ 2026 Tích Hợp Sẵn

1. **Wax Seal Red (`wax-seal-red`)** — Hiệu ứng chạm dấu sáp đỏ mở phong bì + phát nhạc tự động.
2. **Song Hỷ Khai Màn (`song-hy-curtain`)** — Đôi cánh cửa nhung đỏ Song Hỷ ánh kim trượt mở sang hai bên.
3. **Triện Son Giấy Dó (`traditional-heritage`)** — Phong cách truyền thống Việt Nam, lịch âm dương rõ ràng.
4. **Cơi Trầu Song Hỷ Xanh Ngọc (`jade-song-hy`)** — Tân cổ điển Xanh Ngọc Hoàng Gia phối ánh kim + mở ấn Ngọc Song Hỷ.
5. **Cổ Phục Nhật Bình Hoàng Cung (`nhat-binh-royal`)** — Cảm hứng dải Ngũ Sắc áo Nhật Bình Triều Nguyễn, khai ấn Phụng Thư Hoàng Cung.
6. **Korean Soft Tone (`korean-minimalist`)** — Tối giản kiểu tạp chí cưới Hàn Quốc.
7. **Greenery Botanical (`greenery-watercolor`)** — Tông xanh ô-liu & pastel cho tiệc cưới sân vườn.
8. **Wedding Boarding Pass (`boarding-pass`)** — Concept vé máy bay du lịch độc lạ.
9. **Hộ Chiếu Tình Yêu (`love-passport`)** — Bìa hộ chiếu xanh navy dập nhũ vàng, mã MRZ và trang đóng dấu Visa lễ cưới.
10. **The Wedding Times (`vietnam-newspaper`)** — Concept trang nhất Báo Hỷ cổ điển công bố tin chấn động.
11. **Vintage Cinema (`vintage-cinema`)** — Concept Poster phim điện ảnh & xé vé vào rạp công chiếu.
12. **Love Fest Concert / Festival (`concert-festival`)** — Thẻ VIP Backstage Neon, quét vé vào show ca nhạc.
13. **Spotify Playlist Tình Yêu (`spotify-playlist`)** — Giao diện Spotify Dark Mode bấm Play phát nhạc, duyệt Tracklist & Lyrics.
14. **Wedstagram Social Feed (`social-feed`)** — Giao diện bài đăng Instagram / Story gắn thẻ tên khách mời & thả tim tương tác.
15. **Concept IT: Git Merge Forever (`it-git-merge`)** — Giao diện VS Code & Terminal chạy lệnh `git merge --forever`, xem git log chuyện tình.
16. **Concept Y Tế: Đơn Thuốc Hạnh Phúc (`happy-prescription`)** — Đơn thuốc `Rx` kê liều yêu thương kèm dấu mộc đỏ "ĐÃ DUYỆT HẠNH PHÚC".
17. **Concept Văn Phòng: Task Chung Thân (`lifetime-task`)** — Giao diện Notion/Jira giao Task P0 "Dự án Về Chung Một Nhà".

## Chạy nhanh môi trường phát triển (Local Dev — không cần cài MySQL/R2)

### 1. Khởi chạy Backend API (`http://localhost:4000`)
```bash
cd wedding-saas-api
npm install
npm run db:setup   # Tạo SQLite dev.db + seed tài khoản, 6 mẫu thiệp, dữ liệu mẫu
npm run dev
```

### 2. Khởi chạy Frontend Next.js (`http://localhost:3000`)
```bash
cd wedding-saas-web
npm install
npm run dev
```

## Tài khoản đăng nhập mẫu (đã seed sẵn)

| Vai trò | Email | Mật khẩu |
| :--- | :--- | :--- |
| **Quản trị Admin** | `admin@thiepcuoipro.vn` | `Admin@123` |
| **Khách hàng Demo** | `demo@thiepcuoipro.vn` | `Demo@123` |
| **Studio / Đại lý** | `studio@thiepcuoipro.vn` | `Studio@123` |

## Các đường dẫn Demo mở xem ngay

- Trang chủ Landing Page: `http://localhost:3000`
- Kho mẫu thiệp: `http://localhost:3000/templates`
- Demo Phong bì dấu sáp (cá nhân hóa khách mời): `http://localhost:3000/demo-wax-seal-red?g=hoang-nam`
- Demo Cửa mở Song Hỷ: `http://localhost:3000/demo-song-hy-curtain?g=ngoc-lan`
- Demo Truyền thống Triện Son: `http://localhost:3000/demo-traditional-heritage`
- Demo Hàn Quốc Tối Giản: `http://localhost:3000/demo-korean-minimalist`
- Demo Greenery Vườn Xanh: `http://localhost:3000/demo-greenery-watercolor`
- Demo Vé Máy Bay: `http://localhost:3000/demo-boarding-pass?g=thao-vy`
- Demo Song Hỷ Xanh Ngọc: `http://localhost:3000/demo-jade-song-hy?g=hoang-nam`
- Demo Báo Hỷ The Wedding Times: `http://localhost:3000/demo-vietnam-newspaper?g=hoang-nam`
- Demo Rạp Phim Vintage Cinema: `http://localhost:3000/demo-vintage-cinema?g=ngoc-lan`
- Demo Concept IT (Git Merge): `http://localhost:3000/demo-it-git-merge?g=hoang-nam`
- Demo Concept Y Tế (Đơn Thuốc): `http://localhost:3000/demo-happy-prescription?g=ngoc-lan`
- Demo Concept Văn Phòng (Task Chung Thân): `http://localhost:3000/demo-lifetime-task?g=thao-vy`
- Demo Concert / Festival VIP: `http://localhost:3000/demo-concert-festival?g=hoang-nam`
- Demo Spotify Playlist Tình Yêu: `http://localhost:3000/demo-spotify-playlist?g=ngoc-lan`
- Demo Hộ Chiếu Tình Yêu (Passport): `http://localhost:3000/demo-love-passport?g=hoang-nam`
- Demo Mạng Xã Hội Wedstagram: `http://localhost:3000/demo-social-feed?g=thao-vy`
- Demo Cổ Phục Nhật Bình Hoàng Cung: `http://localhost:3000/demo-nhat-binh-royal?g=hoang-nam`

## Triển khai Production với MySQL + Cloudflare R2 + SePay

1. Cấu hình biến môi trường (`.env`) với `DATABASE_URL` MySQL, `R2_*` Cloudflare R2, và `SEPAY_API_KEY`.
2. Trên VPS có Docker, chạy:
   ```bash
   docker compose up -d --build
   ```
3. Trỏ Webhook SePay tới: `POST https://api.thiepcuoipro.vn/api/orders/webhook/sepay` kèm header `Authorization: Apikey <SEPAY_API_KEY>`.
