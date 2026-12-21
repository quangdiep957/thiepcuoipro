# Hướng Dẫn Triển Khai Online 100% Miễn Phí (0đ — Không Cần Thẻ Tín Dụng)

Bộ 3 nền tảng miễn phí chạy mượt toàn bộ 17 mẫu thiệp cưới, Live Builder, RSVP xuất Excel & Admin:
- **Database MySQL (0đ)**: [TiDB Cloud Serverless](https://tidbcloud.com) — Miễn phí 5GB, tương thích MySQL 8, **không cần thẻ Visa**.
- **Backend API (0đ)**: [Render.com](https://render.com) — Gói Free Docker Singapore, tự chạy `prisma db push` + seed 17 mẫu.
- **Frontend Next.js (0đ)**: [Vercel.com](https://vercel.com) — Gói Hobby miễn phí, SSL HTTPS tự động, Region Singapore (`sin1`).

---

## Bước 1: Đẩy code lên GitHub (2 phút)

Mở terminal tại `/home/bui/Documents/happy` và chạy:
```bash
git init
git add .
git commit -m "ThiepCuoiPro SaaS - 17 templates & SEO"
git branch -M main
git remote add origin https://github.com/<USERNAME_GITHUB>/thiepcuoipro.git
git push -u origin main
```
*(Tạo trước 1 repo trống tên `thiepcuoipro` trên github.com.)*

---

## Bước 2: Tạo Database MySQL miễn phí trên TiDB Cloud (2 phút)

1. Vào [tidbcloud.com](https://tidbcloud.com) → Đăng ký miễn phí bằng GitHub hoặc Google.
2. Chọn **Create Cluster** → chọn gói **Serverless (Free)** → Region **Singapore (ap-southeast-1)** → bấm **Create**.
3. Sau ~30 giây cluster sẵn sàng → bấm nút **Connect**:
   - Chọn **Connect With: Prisma**.
   - Bấm **Generate Password** và lưu lại chuỗi `DATABASE_URL` có dạng:
     ```text
     mysql://xxxx.root:MAT_KHAU@gateway01.ap-southeast-1.prod.aws.tidbcloud.com:4000/test?sslaccept=strict
     ```

---

## Bước 3: Deploy Backend API miễn phí lên Render.com (3 phút)

1. Vào [render.com](https://render.com) → Đăng nhập bằng GitHub.
2. Bấm **New + → Blueprint** → chọn repo `thiepcuoipro` *(Render tự đọc sẵn file `render.yaml` với `plan: free` và Region Singapore!)*.
3. Điền các biến còn trống khi Render hỏi:
   - `DATABASE_URL`: dán chuỗi MySQL từ **Bước 2** (TiDB Cloud).
   - `FRONTEND_URL`: tạm điền `https://thiepcuoipro.vercel.app` *(sẽ cập nhật lại đúng link sau Bước 4 nếu khác)*.
   - `API_PUBLIC_URL`: tạm điền `https://thiepcuoipro-api.onrender.com` *(đổi đúng tên URL Render cấp sau khi tạo)*.
4. Bấm **Apply** và chờ ~3 phút để Docker build xong.
5. Mở link `https://<ten-service>.onrender.com/health` thấy `{"status":"ok","service":"ThiepCuoiPro"}` là **thành công!** (Toàn bộ 17 mẫu thiệp đã tự động được nạp vào TiDB Cloud).

---

## Bước 4: Deploy Frontend Next.js miễn phí lên Vercel (2 phút)

1. Vào [vercel.com](https://vercel.com) → Đăng nhập bằng GitHub → **Add New… → Project** → chọn repo `thiepcuoipro`.
2. Ở mục **Root Directory**, bấm **Edit** → chọn **`wedding-saas-web`**.
3. Mở mục **Environment Variables**, thêm 4 biến:
   ```env
   NEXT_PUBLIC_API_URL=https://<ten-service>.onrender.com
   NEXT_PUBLIC_SITE_URL=https://<ten-project>.vercel.app
   NEXT_PUBLIC_BRAND_NAME=ThiepCuoiPro
   NEXT_PUBLIC_BRAND_DOMAIN=thiepcuoipro.vn
   ```
4. Bấm **Deploy** (mất ~1 phút) → Nhận ngay link web online `https://<ten-project>.vercel.app` có SSL HTTPS xanh!
5. Quay lại **Render → Environment** cập nhật `FRONTEND_URL` thành đúng link `https://<ten-project>.vercel.app` rồi bấm **Save Changes**.

---

## Bước 5: Lưu ý quan trọng khi dùng gói 0đ & cách nâng cấp sau này

1. **Tài khoản đăng nhập trên bản online**:
   - Admin: `admin@thiepcuoipro.vn` / `Admin@123` *(nhớ đổi `SEED_ADMIN_PASSWORD` trên Render hoặc đổi mật khẩu khi mở bán thật)*.
   - Khách Demo: `demo@thiepcuoipro.vn` / `Demo@123`.
2. **Duyệt thanh toán 0đ**: Khi khách chuyển khoản VietQR, bạn vào `/admin` bấm nút **Duyệt Paid** là kích hoạt gói & bỏ watermark ngay không tốn phí webhook.
3. **Upload ảnh trên Render Free**: Disk cục bộ trên Render Free sẽ xóa sau khi container ngủ/redeploy — bạn có thể dán link ảnh online hoặc bật **Cloudflare R2 miễn phí 10GB** (điền 5 biến `R2_*` trên Render) để ảnh cưới lưu vĩnh viễn.
4. **Khi có khách thật & muốn gắn tên miền `thiepcuoipro.vn` để SEO Top 1 Google**:
   - Mua tên miền tại Tenten.vn → gắn vào **Vercel → Settings → Domains** (trỏ `A @ 76.76.21.21`).
   - Nâng cấp Backend sang **Railway ($5/tháng)** hoặc **VPS nhỏ (~70k–120k/tháng)** để API chạy 24/7 không bị ngủ.
