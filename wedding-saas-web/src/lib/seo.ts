import { BRAND_DOMAIN, BRAND_NAME, SITE_URL } from './api';
import { ALL_100_TEMPLATES } from './templateCatalog100';

export interface TemplateSeoMeta {
  code: string;
  name: string;
  shortTitle: string;
  category: 'interactive' | 'traditional' | 'modern' | 'concept';
  categoryLabel: string;
  tier: 'free' | 'basic' | 'pro';
  priceVnd: number;
  previewSlug: string;
  thumbnailUrl: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  highlights: string[];
  idealFor: string;
}

export const TEMPLATE_SEO_CATALOG: TemplateSeoMeta[] = [
  {
    code: 'wax-seal-red',
    name: 'Wax Seal Red — Phong Bì Dấu Sáp Đỏ',
    shortTitle: 'Thiệp Cưới Phong Bì Dấu Sáp',
    category: 'interactive',
    categoryLabel: 'Hiệu ứng mở thiệp',
    tier: 'pro',
    priceVnd: 349000,
    previewSlug: 'demo-wax-seal-red',
    thumbnailUrl: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80',
    seoTitle: 'Mẫu Thiệp Cưới Online Phong Bì Dấu Sáp Đỏ (Wax Seal Red) 2026',
    seoDescription:
      'Tạo thiệp cưới online hiệu ứng chạm dấu sáp đỏ mở phong bì hoàng gia, tự động phát nhạc nền iOS/Zalo, cá nhân hóa tên khách mời và mã VietQR mừng cưới.',
    keywords: ['thiệp cưới dấu sáp online', 'mẫu thiệp cưới mở phong bì', 'thiệp cưới đỏ hoàng gia 2026'],
    highlights: [
      'Hiệu ứng chạm dấu sáp 囍 mở nắp phong bì mượt mà trên mobile',
      'Tự động phát nhạc nền hợp chuẩn Apple iOS Safari & Zalo WebView',
      'Tông đỏ rượu vang kết hợp vàng ánh kim sang trọng',
    ],
    idealFor: 'Cặp đôi yêu thích sự sang trọng, lãng mạn cổ điển và muốn tạo bất ngờ ngay từ giây đầu tiên khách mở link.',
  },
  {
    code: 'song-hy-curtain',
    name: 'Song Hỷ Khai Màn — Cửa Nhung Đỏ Ánh Kim',
    shortTitle: 'Thiệp Cưới Mở Cửa Song Hỷ',
    category: 'interactive',
    categoryLabel: 'Hiệu ứng mở thiệp',
    tier: 'pro',
    priceVnd: 349000,
    previewSlug: 'demo-song-hy-curtain',
    thumbnailUrl: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1200&q=80',
    seoTitle: 'Mẫu Thiệp Cưới Online Cửa Mở Song Hỷ Nhung Đỏ Sang Trọng 2026',
    seoDescription:
      'Mẫu thiệp cưới điện tử hiệu ứng đôi cánh cửa Song Hỷ ánh kim trượt mở bước vào lễ đường. Tối ưu hiển thị Zalo, tích hợp RSVP và VietQR.',
    keywords: ['thiệp cưới mở cửa song hỷ', 'thiệp cưới rèm kéo online', 'thiệp cưới đỏ ánh kim'],
    highlights: [
      'Chuyển động mở đôi cánh cửa Song Hỷ mượt mà chuẩn 60fps',
      'Khung viền ánh kim cao cấp phù hợp tiệc khách sạn & trung tâm tiệc cưới',
      'Hiển thị tên khách mời riêng ngay trên màn hình khai màn',
    ],
    idealFor: 'Tiệc cưới quy mô lớn, khách sạn 4–5 sao và cặp đôi chuộng phong cách Á Đông quyền quý.',
  },
  {
    code: 'traditional-heritage',
    name: 'Triện Son Giấy Dó — Cổ Điển Việt Nam',
    shortTitle: 'Thiệp Cưới Truyền Thống Giấy Dó',
    category: 'traditional',
    categoryLabel: 'Truyền thống VN',
    tier: 'basic',
    priceVnd: 199000,
    previewSlug: 'demo-traditional-heritage',
    thumbnailUrl: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=80',
    seoTitle: 'Mẫu Thiệp Cưới Online Truyền Thống Triện Son Giấy Dó Việt Nam',
    seoDescription:
      'Mẫu thiệp cưới online truyền thống tông đỏ trầm & giấy dó trang nhã, trình bày đầy đủ Song Thân Nhà Trai – Nhà Gái và ngày âm lịch rõ ràng.',
    keywords: ['thiệp cưới online truyền thống', 'thiệp cưới giấy dó', 'mẫu thiệp cưới cổ điển việt nam'],
    highlights: [
      'Nền giấy dó ấm áp kết hợp dấu triện son 囍 trang trọng',
      'Bố cục lễ nghi chuẩn mực: đầy đủ thông tin Nhà Trai, Nhà Gái & lịch âm dương',
      'Dễ đọc trên điện thoại cho cả ông bà, cô chú lớn tuổi',
    ],
    idealFor: 'Gia đình coi trọng lễ nghi truyền thống Việt Nam, gửi mời họ hàng và người lớn tuổi qua Zalo.',
  },
  {
    code: 'jade-song-hy',
    name: 'Cơi Trầu Song Hỷ Xanh Ngọc — Tân Cổ Điển',
    shortTitle: 'Thiệp Cưới Song Hỷ Xanh Ngọc',
    category: 'traditional',
    categoryLabel: 'Truyền thống VN',
    tier: 'pro',
    priceVnd: 349000,
    previewSlug: 'demo-jade-song-hy',
    thumbnailUrl: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1200&q=80',
    seoTitle: 'Mẫu Thiệp Cưới Online Song Hỷ Xanh Ngọc Hoàng Gia 2026',
    seoDescription:
      'Thiệp cưới tân cổ điển tông Xanh Ngọc Hoàng Gia phối vàng champagne tinh tế, hiệu ứng chạm mở Ấn Ngọc Song Hỷ sang trọng và khác biệt.',
    keywords: ['thiệp cưới xanh ngọc online', 'thiệp cưới cơi trầu tân cổ điển', 'thiệp cưới song hỷ hiện đại'],
    highlights: [
      'Bảng màu Xanh Ngọc Lục Bảo & Vàng Champagne cực kỳ nổi bật',
      'Hiệu ứng chạm mở Ấn Ngọc Song Hỷ tinh xảo',
      'Dung hòa hoàn hảo giữa nét truyền thống và gu thẩm mỹ hiện đại',
    ],
    idealFor: 'Cặp đôi muốn giữ chất truyền thống Việt nhưng tìm màu sắc mới lạ thay vì đỏ thuần.',
  },
  {
    code: 'nhat-binh-royal',
    name: 'Cổ Phục Nhật Bình — Áo Dài Hoàng Cung Huế',
    shortTitle: 'Thiệp Cưới Cổ Phục Nhật Bình',
    category: 'traditional',
    categoryLabel: 'Truyền thống VN',
    tier: 'pro',
    priceVnd: 349000,
    previewSlug: 'demo-nhat-binh-royal',
    thumbnailUrl: 'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1200&q=80',
    seoTitle: 'Mẫu Thiệp Cưới Online Cổ Phục Nhật Bình Hoàng Cung Huế 2026',
    seoDescription:
      'Tạo thiệp cưới online concept Cổ Phục Nhật Bình Triều Nguyễn với dải màu Ngũ Sắc đặc trưng, màn Khai Ấn Phụng Thư uy nghi và lịch âm dương.',
    keywords: ['thiệp cưới cổ phục nhật bình', 'thiệp cưới áo dài hoàng cung', 'thiệp cưới cổ phục việt nam'],
    highlights: [
      'Dải Ngũ Sắc lấy cảm hứng trực tiếp từ cổ phục Nhật Bình Triều Nguyễn',
      'Màn mở Khai Ấn Phụng Thư Hoàng Cung sang trọng',
      'Phù hợp hoàn hảo cho album ảnh cưới mặc áo Nhật Bình / Áo Tấc / Việt phục',
    ],
    idealFor: 'Cặp đôi chụp ảnh cưới cổ phục Việt Nam, áo dài cưới truyền thống hoặc yêu văn hóa cố đô Huế.',
  },
  {
    code: 'korean-minimalist',
    name: 'Korean Soft Tone — Tối Giản Tạp Chí Hàn Quốc',
    shortTitle: 'Thiệp Cưới Tối Giản Hàn Quốc',
    category: 'modern',
    categoryLabel: 'Hiện đại / Hàn Quốc',
    tier: 'free',
    priceVnd: 0,
    previewSlug: 'demo-korean-minimalist',
    thumbnailUrl: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1200&q=80',
    seoTitle: 'Mẫu Thiệp Cưới Online Tối Giản Hàn Quốc (Korean Minimalist) Miễn Phí',
    seoDescription:
      'Mẫu thiệp cưới online phong cách tạp chí cưới Hàn Quốc tối giản, nền trắng kem tinh khôi, font serif thanh lịch tôn trọn ảnh pre-wedding.',
    keywords: ['thiệp cưới online hàn quốc', 'thiệp cưới minimalist miễn phí', 'mẫu thiệp cưới tối giản 2026'],
    highlights: [
      'Thiết kế chuẩn tạp chí cưới Hàn Quốc với khoảng trắng tinh tế',
      'Ảnh bìa pre-wedding toàn màn hình sắc nét nén WebP siêu nhẹ',
      'Hỗ trợ trải nghiệm miễn phí ngay không cần thẻ thanh toán',
    ],
    idealFor: 'Cặp đôi chụp ảnh studio phong cách Hàn Quốc, tối giản, thanh lịch và nhẹ nhàng.',
  },
  {
    code: 'greenery-watercolor',
    name: 'Greenery Botanical — Hoa Lá Màu Nước Sân Vườn',
    shortTitle: 'Thiệp Cưới Greenery Sân Vườn',
    category: 'modern',
    categoryLabel: 'Hiện đại / Hàn Quốc',
    tier: 'basic',
    priceVnd: 199000,
    previewSlug: 'demo-greenery-watercolor',
    thumbnailUrl: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=1200&q=80',
    seoTitle: 'Mẫu Thiệp Cưới Online Greenery Xanh Ô-Liu Tiệc Ngoài Trời',
    seoDescription:
      'Mẫu thiệp cưới điện tử tông xanh ô-liu & hoa lá màu nước dịu mát, khung vòm lãng mạn cho tiệc cưới sân vườn, Đà Lạt và bãi biển.',
    keywords: ['thiệp cưới greenery online', 'thiệp cưới tiệc ngoài trời', 'thiệp cưới màu xanh ô liu'],
    highlights: [
      'Tông xanh lá ô-liu & pastel dịu mắt mang cảm giác thiên nhiên trong lành',
      'Khung ảnh vòm lãng mạn tôn nét ngọt ngào của ảnh ngoại cảnh',
      'Tích hợp chỉ đường Google Maps 1 chạm tới địa điểm tổ chức tiệc',
    ],
    idealFor: 'Đám cưới sân vườn (garden wedding), tiệc thân mật Đà Lạt, resort hoặc bãi biển.',
  },
  {
    code: 'boarding-pass',
    name: 'Wedding Boarding Pass — Vé Máy Bay Tình Yêu',
    shortTitle: 'Thiệp Cưới Vé Máy Bay',
    category: 'concept',
    categoryLabel: 'Concept độc lạ',
    tier: 'pro',
    priceVnd: 349000,
    previewSlug: 'demo-boarding-pass',
    thumbnailUrl: 'https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=1200&q=80',
    seoTitle: 'Mẫu Thiệp Cưới Online Vé Máy Bay (Wedding Boarding Pass) Độc Lạ',
    seoDescription:
      'Tạo thiệp cưới online concept vé máy bay Flight LOVE2026: chặng bay Single → Married, in tên từng khách mời làm hành khách VIP hạng First Class.',
    keywords: ['thiệp cưới vé máy bay online', 'wedding boarding pass', 'thiệp cưới độc lạ gen z'],
    highlights: [
      'Màn check-in nhận vé chuyến bay LOVE2026 đầy phấn khích',
      'Đường bay SGL (Single Life) → MRD (Happily Married) sáng tạo',
      'Tên từng khách mời tự động hiện ở mục Passenger trên cuống vé',
    ],
    idealFor: 'Cặp đôi mê du lịch, yêu xa, làm ngành hàng không hoặc tổ chức destination wedding.',
  },
  {
    code: 'love-passport',
    name: 'Hộ Chiếu Tình Yêu — Official Marriage Passport',
    shortTitle: 'Thiệp Cưới Hộ Chiếu Passport',
    category: 'concept',
    categoryLabel: 'Concept độc lạ',
    tier: 'pro',
    priceVnd: 349000,
    previewSlug: 'demo-love-passport',
    thumbnailUrl: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1200&q=80',
    seoTitle: 'Mẫu Thiệp Cưới Online Hộ Chiếu Tình Yêu (Marriage Passport) 2026',
    seoDescription:
      'Thiệp cưới điện tử thiết kế như cuốn Hộ Chiếu xanh navy dập nhũ vàng: có mã MRZ nhân thân, trang đóng dấu Visa từng buổi lễ cưới cực chất.',
    keywords: ['thiệp cưới hộ chiếu online', 'mẫu thiệp cưới passport', 'thiệp cưới du lịch độc lạ'],
    highlights: [
      'Bìa hộ chiếu xanh navy dập nhũ vàng kèm biểu tượng chip sinh trắc học',
      'Trang nhân thân chuẩn bố cục hộ chiếu kèm dãy ký tự MRZ độc đáo',
      'Mỗi sự kiện cưới được trình bày như một dấu mộc Visa nhập cảnh',
    ],
    idealFor: 'Cặp đôi thích xê dịch, Việt kiều, hoặc muốn thiệp cưới thật sang và khác biệt.',
  },
  {
    code: 'vietnam-newspaper',
    name: 'The Wedding Times — Báo Hỷ Số Đặc Biệt',
    shortTitle: 'Thiệp Cưới Báo Hỷ Newspaper',
    category: 'concept',
    categoryLabel: 'Concept độc lạ',
    tier: 'pro',
    priceVnd: 349000,
    previewSlug: 'demo-vietnam-newspaper',
    thumbnailUrl: 'https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=1200&q=80',
    seoTitle: 'Mẫu Thiệp Cưới Online Tờ Báo Hỷ (The Wedding Times) Hot Trend 2026',
    seoDescription:
      'Thiệp cưới online hot trend 2026 phong cách trang nhất tờ báo cổ điển công bố tin chấn động "Chính thức về chung một nhà!", phóng sự ảnh & rao vặt lịch cưới.',
    keywords: ['thiệp cưới tờ báo online', 'the wedding times', 'mẫu thiệp cưới báo hỷ 2026'],
    highlights: [
      'Layout trang nhất báo giấy cổ điển đậm chất biên tập nghệ thuật',
      'Giật tít Breaking News tên Cô Dâu & Chú Rể gây ấn tượng mạnh khi gửi Zalo',
      'Khung rao vặt lịch cưới & phóng sự ảnh cực nghệ',
    ],
    idealFor: 'Cặp đôi Gen Z cá tính, chụp ảnh pre-wedding đen trắng hoặc street style cổ điển.',
  },
  {
    code: 'vintage-cinema',
    name: 'Vintage Cinema — Poster Phim & Vé Công Chiếu',
    shortTitle: 'Thiệp Cưới Poster Phim Rạp',
    category: 'concept',
    categoryLabel: 'Concept độc lạ',
    tier: 'pro',
    priceVnd: 349000,
    previewSlug: 'demo-vintage-cinema',
    thumbnailUrl: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=1200&q=80',
    seoTitle: 'Mẫu Thiệp Cưới Online Poster Phim Điện Ảnh (Vintage Cinema)',
    seoDescription:
      'Mẫu thiệp cưới điện tử phong cách Poster phim nhựa cổ điển: xé vé ADMIT ONE vào rạp, credit Starring tên hai bạn và lịch công chiếu Showtimes.',
    keywords: ['thiệp cưới poster phim', 'thiệp cưới vintage cinema', 'thiệp cưới điện ảnh online'],
    highlights: [
      'Màn xé vé ADMIT ONE vào rạp công chiếu bộ phim tình yêu của hai bạn',
      'Tông màu phim nhựa sepia ấm áp & ánh vàng điện ảnh',
      'Kể chuyện tình theo từng phân cảnh Scene 01, Scene 02 đầy cảm xúc',
    ],
    idealFor: 'Cặp đôi mê điện ảnh, chụp ảnh cưới concept Hong Kong / Vintage / Retro.',
  },
  {
    code: 'concert-festival',
    name: 'Love Fest — Vé Concert / Music Festival VIP Pass',
    shortTitle: 'Thiệp Cưới Vé Concert VIP',
    category: 'concept',
    categoryLabel: 'Concept độc lạ',
    tier: 'pro',
    priceVnd: 349000,
    previewSlug: 'demo-concert-festival',
    thumbnailUrl: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=80',
    seoTitle: 'Mẫu Thiệp Cưới Online Vé Concert / Music Festival VIP Pass',
    seoDescription:
      'Thiệp cưới online phong cách thẻ đeo Backstage VIP Pass neon rực rỡ: quét vé vào show ca nhạc của hai Headliner, xem Set Times & check-in sân khấu.',
    keywords: ['thiệp cưới vé concert', 'thiệp cưới festival vip pass', 'thiệp cưới năng động gen z'],
    highlights: [
      'Thẻ VIP Backstage Neon với tên khách mời ở hàng ghế Front Row',
      'Hiệu ứng ánh sáng sân khấu bùng nổ năng lượng tiệc cưới',
      'Lịch trình trình bày như Main Stage Set Times cực cuốn',
    ],
    idealFor: 'Cặp đôi trẻ yêu âm nhạc, tiệc cưới có ban nhạc live / DJ hoặc after-party sôi động.',
  },
  {
    code: 'spotify-playlist',
    name: 'Spotify Playlist Tình Yêu — Our Forever Mix',
    shortTitle: 'Thiệp Cưới Spotify Playlist',
    category: 'concept',
    categoryLabel: 'Concept độc lạ',
    tier: 'pro',
    priceVnd: 349000,
    previewSlug: 'demo-spotify-playlist',
    thumbnailUrl: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1200&q=80',
    seoTitle: 'Mẫu Thiệp Cưới Online Spotify Playlist Tình Yêu Độc Đáo 2026',
    seoDescription:
      'Tạo thiệp cưới online giao diện Spotify Dark Mode: bấm nút Play phát nhạc nền đám cưới, đọc thẻ Lyrics lời mời và duyệt Tracklist chuyện tình yêu.',
    keywords: ['thiệp cưới spotify online', 'thiệp cưới playlist nhạc', 'mẫu thiệp cưới độc lạ 2026'],
    highlights: [
      'Màn hình Now Playing với nút Play xanh mở thiệp kiêm phát nhạc cực tự nhiên',
      'Thẻ Lyrics hiển thị lời mời cưới đậm chất nghệ sĩ',
      'Tracklist chuyện tình yêu có nút thả tim tương tác từng mốc kỷ niệm',
    ],
    idealFor: 'Cặp đôi yêu âm nhạc, thích phong cách Dark Mode tối giản nhưng cực kỳ trendy.',
  },
  {
    code: 'social-feed',
    name: 'Wedstagram — Mạng Xã Hội Instagram / Feed',
    shortTitle: 'Thiệp Cưới Instagram Feed',
    category: 'concept',
    categoryLabel: 'Concept độc lạ',
    tier: 'basic',
    priceVnd: 199000,
    previewSlug: 'demo-social-feed',
    thumbnailUrl: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80',
    seoTitle: 'Mẫu Thiệp Cưới Online Giao Diện Instagram / Mạng Xã Hội',
    seoDescription:
      'Mẫu thiệp cưới online phong cách bài đăng Instagram & Story có tích xanh, gắn thẻ tên khách mời trên ảnh, thả tim tương tác & bình luận chúc phúc.',
    keywords: ['thiệp cưới giao diện instagram', 'thiệp cưới mạng xã hội', 'thiệp cưới gen z 2026'],
    highlights: [
      'Giao diện bài đăng & vòng Story cầu vồng ai nhìn cũng mê ngay',
      'Gắn thẻ (tag) tên từng khách mời ngay trên ảnh chính',
      'Tương tác double-tap thả tim tăng lượt thích và lưu bài viết',
    ],
    idealFor: 'Cặp đôi Gen Z năng động, thích chia sẻ thiệp cưới viral trên Facebook, Instagram, Zalo.',
  },
  {
    code: 'it-git-merge',
    name: 'Concept IT: Git Merge Forever — IDE & Terminal',
    shortTitle: 'Thiệp Cưới Dân IT (Git Merge)',
    category: 'concept',
    categoryLabel: 'Concept độc lạ',
    tier: 'pro',
    priceVnd: 349000,
    previewSlug: 'demo-it-git-merge',
    thumbnailUrl: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=1200&q=80',
    seoTitle: 'Mẫu Thiệp Cưới Online Cho Dân IT — Git Merge & Code IDE',
    seoDescription:
      'Mẫu thiệp cưới độc quyền cho lập trình viên & dân Tech: chạy lệnh git merge --forever trên Terminal để mở thiệp, xem git log chuyện tình yêu.',
    keywords: ['thiệp cưới dân it', 'thiệp cưới lập trình viên', 'thiệp cưới git merge online'],
    highlights: [
      'Màn hình Terminal macOS bấm chạy $ git merge --forever không conflict',
      'Lời mời cưới trình bày dưới dạng object TypeScript có tô màu cú pháp',
      'Chuyện tình yêu kiểu git log commit và địa điểm kiểu Production Endpoints',
    ],
    idealFor: 'Lập trình viên, kỹ sư phần mềm, cặp đôi ngành công nghệ muốn bạn bè đồng nghiệp cười tít mắt.',
  },
  {
    code: 'happy-prescription',
    name: 'Concept Y Tế: Đơn Thuốc Hạnh Phúc (Rx)',
    shortTitle: 'Thiệp Cưới Ngành Y (Đơn Thuốc)',
    category: 'concept',
    categoryLabel: 'Concept độc lạ',
    tier: 'pro',
    priceVnd: 349000,
    previewSlug: 'demo-happy-prescription',
    thumbnailUrl: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=80',
    seoTitle: 'Mẫu Thiệp Cưới Online Ngành Y — Đơn Thuốc Hạnh Phúc (Rx)',
    seoDescription:
      'Thiệp cưới sáng tạo cho bác sĩ, dược sĩ, điều dưỡng: Đơn Thuốc Hạnh Phúc kê liều yêu thương 1000mg mỗi ngày kèm dấu mộc đỏ "ĐÃ DUYỆT HẠNH PHÚC".',
    keywords: ['thiệp cưới ngành y', 'thiệp cưới bác sĩ', 'đơn thuốc hạnh phúc thiệp cưới'],
    highlights: [
      'Trình bày tinh tế như đơn thuốc Rx của Bệnh Viện Tình Yêu',
      'Dấu mộc đỏ nghiêng "ĐÃ DUYỆT HẠNH PHÚC — Vĩnh Viễn Không Hết Hạn"',
      'Lịch cưới biến hóa duyên dáng thành Lịch Hẹn Tái Khám',
    ],
    idealFor: 'Bác sĩ, dược sĩ, điều dưỡng và các cặp đôi làm việc trong lĩnh vực y tế – chăm sóc sức khỏe.',
  },
  {
    code: 'lifetime-task',
    name: 'Concept Văn Phòng: Task Chung Thân (Notion/Jira)',
    shortTitle: 'Thiệp Cưới Văn Phòng (Task Chung Thân)',
    category: 'concept',
    categoryLabel: 'Concept độc lạ',
    tier: 'basic',
    priceVnd: 199000,
    previewSlug: 'demo-lifetime-task',
    thumbnailUrl: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1200&q=80',
    seoTitle: 'Mẫu Thiệp Cưới Online Văn Phòng — Task Chung Thân Notion/Jira',
    seoDescription:
      'Mẫu thiệp cưới online cực duyên cho dân công sở: giao Task Priority P0 "Dự Án Về Chung Một Nhà — No Cancel, No Rollback" gửi tới VIP Stakeholder.',
    keywords: ['thiệp cưới dân văn phòng', 'thiệp cưới task chung thân', 'thiệp cưới notion jira'],
    highlights: [
      'Thông báo khẩn Priority P0 khiến đồng nghiệp bấm Accept ngay lập tức',
      'Checklist bắt buộc siêu hài hước cho khách mời tham dự',
      'Tối giản, sạch sẽ đúng chuẩn giao diện Notion / Jira',
    ],
    idealFor: 'Dân văn phòng, PM, Marketing, BA, HR và các cặp đôi yêu thích phong cách hài hước hiện đại.',
  },
  {
    code: 'crimson-envelope-luxury',
    name: 'Phong Bì Đỏ Trầm & Lịch Trái Tim — Boutique Luxury',
    shortTitle: 'Thiệp Cưới Phong Bì Đỏ Trầm',
    category: 'interactive',
    categoryLabel: 'Hiệu ứng mở thiệp',
    tier: 'pro',
    priceVnd: 349000,
    previewSlug: 'demo-crimson-envelope-luxury',
    thumbnailUrl: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80',
    seoTitle: 'Mẫu Thiệp Cưới Online Phong Bì Đỏ Trầm & Lịch Trái Tim 2026',
    seoDescription:
      'Mẫu thiệp cưới phong bì rút kem đỏ trầm cao cấp chuẩn phong cách boutique Việt Nam, tích hợp Lịch Trái Tim đánh dấu ngày cưới, cá nhân hóa tên khách và VietQR.',
    keywords: ['thiệp cưới phong bì đỏ trầm', 'thiệp cưới lịch trái tim', 'mẫu thiệp cưới giống chungdoi'],
    highlights: [
      'Phong bì đỏ rượu vang rút thiệp kem sang trọng đúng gu tiệc cưới Việt',
      'Tích hợp Lịch Tháng Trái Tim tự động khoanh tròn đúng ngày cưới',
      'Khung ảnh vòm tinh tế và đầy đủ thông tin Song Thân hai họ',
    ],
    idealFor: 'Mọi cặp đôi yêu phong cách thiệp cưới boutique Việt Nam thanh lịch, dễ chốt đơn nhất.',
  },
  {
    code: 'mocha-brown-editorial',
    name: 'Nâu Trầm Cổ Điển — Mocha Retro Editorial',
    shortTitle: 'Thiệp Cưới Nâu Trầm Mocha',
    category: 'modern',
    categoryLabel: 'Hiện đại / Hàn Quốc',
    tier: 'pro',
    priceVnd: 349000,
    previewSlug: 'demo-mocha-brown-editorial',
    thumbnailUrl: 'https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=1200&q=80',
    seoTitle: 'Mẫu Thiệp Cưới Online Tông Nâu Trầm Cổ Điển (Mocha Retro) 2026',
    seoDescription:
      'Mẫu thiệp cưới online tông nâu espresso & latte ấm áp cực thịnh hành 2026, kết hợp lịch tháng trái tim, font serif editorial và album ảnh nghệ thuật.',
    keywords: ['thiệp cưới màu nâu trầm', 'thiệp cưới mocha retro', 'thiệp cưới vintage nâu kem'],
    highlights: [
      'Bảng màu Nâu Espresso – Kem Latte ấm áp, sang trọng vượt thời gian',
      'Tích hợp Lịch Trái Tim tự động & đếm ngược ngày chung đôi',
      'Hoàn hảo khi phối cùng ảnh cưới phong cách Đà Lạt, vintage hoặc studio Hàn Quốc',
    ],
    idealFor: 'Cặp đôi chuộng gu thẩm mỹ ấm áp, tinh tế kiểu châu Âu & Đà Lạt.',
  },
  {
    code: 'ocean-blue-elegance',
    name: 'Xanh Dương Thanh Lịch — Serenity Dusty Blue',
    shortTitle: 'Thiệp Cưới Xanh Dương Thanh Lịch',
    category: 'modern',
    categoryLabel: 'Hiện đại / Hàn Quốc',
    tier: 'basic',
    priceVnd: 199000,
    previewSlug: 'demo-ocean-blue-elegance',
    thumbnailUrl: 'https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=1200&q=80',
    seoTitle: 'Mẫu Thiệp Cưới Online Tông Xanh Dương Thanh Lịch (Dusty Blue)',
    seoDescription:
      'Thiệp cưới điện tử tông xanh dương pastel thanh thoát & sang trọng, có Lịch Trái Tim, khung ảnh vòm, chỉ đường Maps và hộp mừng cưới VietQR.',
    keywords: ['thiệp cưới màu xanh dương', 'thiệp cưới dusty blue', 'thiệp cưới online hiện đại'],
    highlights: [
      'Tông xanh Dusty Blue nhẹ nhàng, tinh khiết kiểu Something Blue',
      'Tích hợp Lịch Tháng Trái Tim và hiệu ứng tuyết rơi mềm mại',
      'Hiển thị siêu rõ nét, tối ưu 100% cho mobile và Zalo',
    ],
    idealFor: 'Đám cưới hiện đại, tiệc bãi biển, resort hoặc cặp đôi thích gam màu xanh dịu mát.',
  },
  {
    code: 'golden-marble-luxury',
    name: 'Vàng Cẩm Thạch Hoàng Gia — Royal Gold Marble',
    shortTitle: 'Thiệp Cưới Vàng Cẩm Thạch',
    category: 'traditional',
    categoryLabel: 'Truyền thống VN',
    tier: 'pro',
    priceVnd: 349000,
    previewSlug: 'demo-golden-marble-luxury',
    thumbnailUrl: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1200&q=80',
    seoTitle: 'Mẫu Thiệp Cưới Online Vàng Cẩm Thạch Hoàng Gia (Gold Marble)',
    seoDescription:
      'Mẫu thiệp cưới online nền vân cẩm thạch trắng phối viền vàng ánh kim đẳng cấp khách sạn 5 sao, kèm Lịch Trái Tim và mã VietQR mừng cưới.',
    keywords: ['thiệp cưới vàng cẩm thạch', 'thiệp cưới gold marble', 'thiệp cưới sang trọng 5 sao'],
    highlights: [
      'Khung viền đôi ánh kim kết hợp vân đá cẩm thạch sang trọng',
      'Tích hợp Lịch Tháng Trái Tim màu vàng champagne quý phái',
      'Phù hợp tiệc cưới khách sạn, trung tâm hội nghị cao cấp',
    ],
    idealFor: 'Tiệc cưới sang trọng tại khách sạn, trung tâm tiệc cưới lớn cần sự đẳng cấp.',
  },
  {
    code: 'blush-pink-romance',
    name: 'Hồng Phấn Ngọt Ngào — Blush Rose Romance',
    shortTitle: 'Thiệp Cưới Hồng Phấn Ngọt Ngào',
    category: 'modern',
    categoryLabel: 'Hiện đại / Hàn Quốc',
    tier: 'basic',
    priceVnd: 199000,
    previewSlug: 'demo-blush-pink-romance',
    thumbnailUrl: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1200&q=80',
    seoTitle: 'Mẫu Thiệp Cưới Online Màu Hồng Phấn Ngọt Ngào (Blush Rose)',
    seoDescription:
      'Mẫu thiệp cưới online tông hồng phấn hoa hồng lãng mạn, khung vòm cổ tích, Lịch Trái Tim, trái tim bay dịu nhẹ và RSVP xuất Excel.',
    keywords: ['thiệp cưới màu hồng phấn', 'thiệp cưới ngọt ngào lãng mạn', 'mẫu thiệp cưới hoa hồng'],
    highlights: [
      'Sắc hồng phấn pastel ngọt ngào chuẩn phong cách công chúa hiện đại',
      'Khung ảnh vòm mềm mại cùng Lịch Trái Tim nổi bật',
      'Giá gói Basic siêu tiết kiệm chỉ 199.000đ',
    ],
    idealFor: 'Cô dâu yêu thích sự dịu dàng, nữ tính, ngọt ngào và lãng mạn.',
  },
  {
    code: 'bilingual-vi-en',
    name: 'Song Ngữ Việt – Anh Cao Cấp (VI | EN 1 Chạm)',
    shortTitle: 'Thiệp Cưới Song Ngữ Việt Anh',
    category: 'modern',
    categoryLabel: 'Hiện đại / Hàn Quốc',
    tier: 'pro',
    priceVnd: 349000,
    previewSlug: 'demo-bilingual-vi-en',
    thumbnailUrl: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=1200&q=80',
    seoTitle: 'Mẫu Thiệp Cưới Online Song Ngữ Việt – Anh (Bilingual VI/EN) 2026',
    seoDescription:
      'Mẫu thiệp cưới online song ngữ Việt – Anh chuyển ngôn ngữ VI/EN chỉ với 1 chạm, dành cho cặp đôi có bạn bè quốc tế, đồng nghiệp nước ngoài hoặc Việt kiều.',
    keywords: ['thiệp cưới online song ngữ', 'thiệp cưới việt anh', 'bilingual wedding invitation vietnam'],
    highlights: [
      'Nút chuyển đổi ngôn ngữ Tiếng Việt / English (VI | EN) tức thì ngay trên thiệp',
      'Lịch Tháng Trái Tim tự động đổi ngôn ngữ theo VI/EN',
      'Phong cách tối giản thanh lịch quốc tế, dễ gửi cho khách mời toàn cầu',
    ],
    idealFor: 'Cặp đôi có khách mời nước ngoài, đồng nghiệp công ty đa quốc gia hoặc Việt kiều.',
  },
];

export const HOME_FAQS = [
  {
    q: 'Tạo thiệp cưới online tại ThiepCuoiPro có miễn phí không?',
    a: 'Có. Bạn hoàn toàn được tạo tài khoản miễn phí, dùng thử toàn bộ 100 mẫu thiệp cưới & concept độc lạ 2026, xem trước live trên khung điện thoại và chia sẻ link nháp. Khi ưng ý mới cần thanh toán 1 lần (từ 199.000đ) để gỡ watermark và mở khóa đầy đủ tính năng.',
  },
  {
    q: 'Gửi link thiệp cưới online qua Zalo, Messenger có hiện tên từng khách mời không?',
    a: 'Có! ThiepCuoiPro hỗ trợ tạo danh sách khách mời cá nhân hóa theo mã ?g=ten-khach và nút copy sẵn lời mời gửi Zalo. Khi mỗi vị khách bấm vào link của riêng mình, tên của họ sẽ hiện trang trọng ngay trên bìa thiệp và cả ảnh preview chia sẻ.',
  },
  {
    q: 'Thiệp cưới online có phát nhạc nền trên iPhone và Zalo WebView không?',
    a: 'Có. Tất cả 100 mẫu đều được thiết kế màn hình mở thiệp tương tác (chạm dấu sáp, mở cửa Song Hỷ, bấm Play Spotify, xé vé rạp phim...) giúp kích hoạt phát nhạc nền hợp lệ 100% theo chính sách của iOS Safari và Zalo/Facebook WebView.',
  },
  {
    q: 'Thiệp cưới online có tích hợp mã QR mừng cưới và xác nhận tham dự (RSVP) không?',
    a: 'Có. Cô Dâu và Chú Rể có thể thêm tài khoản ngân hàng riêng để tự động sinh Hộp Mừng Cưới VietQR. Khách mời có thể xác nhận tham dự (đi mấy người), gửi lời chúc ngay trên thiệp và bạn có thể xuất toàn bộ danh sách RSVP ra file Excel (.xlsx) chỉ với 1 chạm.',
  },
  {
    q: 'Thời hạn lưu trữ thiệp cưới online bao lâu và kích hoạt thanh toán mất mấy phút?',
    a: 'Gói Basic lưu trữ 6 tháng (199.000đ) và gói Pro lưu trữ 12 tháng (349.000đ). Hệ thống thanh toán VietQR tự động 24/7 qua SePay giúp kích hoạt gói và gỡ watermark chỉ sau 5–15 giây kể từ khi chuyển khoản.',
  },
];

const CUSTOM_SEO_MAP = new Map(TEMPLATE_SEO_CATALOG.map((t) => [t.code, t]));

export const ALL_100_SEO_CATALOG: TemplateSeoMeta[] = ALL_100_TEMPLATES.map((t) => {
  const existing = CUSTOM_SEO_MAP.get(t.code);
  if (existing) return existing;
  return {
    code: t.code,
    name: t.name,
    shortTitle: t.shortTitle,
    category: t.category,
    categoryLabel: t.categoryLabel,
    tier: t.tier,
    priceVnd: t.priceVnd,
    previewSlug: t.previewSlug,
    thumbnailUrl: t.thumbnailUrl,
    seoTitle: `Mẫu Thiệp Cưới Online ${t.shortTitle} (${t.categoryLabel}) 2026`,
    seoDescription: `${t.description} Tích hợp Lịch Trái Tim, nhạc nền cưới, cá nhân hóa tên khách mời Zalo (?g=), RSVP xuất Excel và VietQR mừng cưới.`,
    keywords: [
      `thiệp cưới ${t.shortTitle.toLowerCase()}`,
      `mẫu thiệp cưới ${t.categoryLabel.toLowerCase()}`,
      'thiệp cưới online 2026',
    ],
    highlights: [
      t.description,
      'Tích hợp Lịch Tháng Trái Tim, Album ảnh 3 chế độ và hiệu ứng rơi lãng mạn',
      'Tối ưu siêu mượt trên Zalo WebView, iPhone Safari và chia sẻ Open Graph sắc nét',
    ],
    idealFor: `Cặp đôi yêu thích phong cách ${t.categoryLabel.toLowerCase()} và muốn cá nhân hóa thiệp cưới ấn tượng chỉ trong 3 phút.`,
  };
});

export function getTemplateSeo(code: string): TemplateSeoMeta | undefined {
  return ALL_100_SEO_CATALOG.find((t) => t.code === code);
}

export function buildOrganizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: BRAND_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/opengraph-image`,
    founder: {
      '@type': 'Person',
      name: 'Bùi Quang Điệp',
    },
    sameAs: [`https://${BRAND_DOMAIN}`, 'https://zalo.me/0911067145'],
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer support',
      telephone: '+84-911-067-145',
      email: `support@${BRAND_DOMAIN}`,
      availableLanguage: ['Vietnamese'],
    },
  };
}

export function buildWebSiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: `${BRAND_NAME} — Nền Tảng Tạo Thiệp Cưới Online`,
    url: SITE_URL,
    inLanguage: 'vi-VN',
    potentialAction: {
      '@type': 'SearchAction',
      target: `${SITE_URL}/templates?q={search_term_string}`,
      'query-input': 'required name=search_term_string',
    },
  };
}

export function buildSoftwareAppJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: `${BRAND_NAME} — Web Tạo Thiệp Cưới Online`,
    applicationCategory: 'DesignApplication',
    operatingSystem: 'Web, iOS, Android, Zalo WebView',
    url: SITE_URL,
    offers: {
      '@type': 'AggregateOffer',
      priceCurrency: 'VND',
      lowPrice: 0,
      highPrice: 349000,
      offerCount: 3,
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.9',
      ratingCount: '1280',
      bestRating: '5',
    },
  };
}

export function buildFaqJsonLd(faqs = HOME_FAQS) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  };
}
