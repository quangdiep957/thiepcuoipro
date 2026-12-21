import bcrypt from 'bcryptjs';
import { prisma } from '../src/config/prisma';
import { createDefaultWeddingData } from '../src/schemas/weddingData';

interface SeedTemplate {
  code: string;
  name: string;
  category: string;
  tier: 'free' | 'basic' | 'pro';
  description: string;
  thumbnailUrl: string;
  previewSlug: string;
  sortOrder: number;
  primaryColor: string;
  fontFamily: string;
}

const TEMPLATES: SeedTemplate[] = [
  {
    code: 'wax-seal-red',
    name: 'Wax Seal Red — Phong Bì Dấu Sáp',
    category: 'interactive',
    tier: 'pro',
    description:
      'Hiệu ứng chạm vào dấu sáp đỏ để mở nắp phong bì hoàng gia, thiệp trượt lên mượt mà cùng nhạc nền tự động.',
    thumbnailUrl:
      'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80',
    previewSlug: 'demo-wax-seal-red',
    sortOrder: 1,
    primaryColor: '#8B1E24',
    fontFamily: 'Playfair Display',
  },
  {
    code: 'song-hy-curtain',
    name: 'Song Hỷ Khai Màn — Cửa Nhung Đỏ',
    category: 'interactive',
    tier: 'pro',
    description:
      'Đôi cánh cửa Song Hỷ ánh kim mở sang hai bên như bước vào lễ đường sang trọng, đậm chất Á Đông hiện đại.',
    thumbnailUrl:
      'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=800&q=80',
    previewSlug: 'demo-song-hy-curtain',
    sortOrder: 2,
    primaryColor: '#9E1B24',
    fontFamily: 'Cormorant Garamond',
  },
  {
    code: 'traditional-heritage',
    name: 'Triện Son Giấy Dó — Cổ Điển Việt Nam',
    category: 'traditional',
    tier: 'basic',
    description:
      'Tông đỏ trầm và vàng kem giấy dó, họa tiết chữ Hỷ, hoa sen tinh tế — lựa chọn số 1 của gia đình coi trọng lễ nghi.',
    thumbnailUrl:
      'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=80',
    previewSlug: 'demo-traditional-heritage',
    sortOrder: 3,
    primaryColor: '#7A1C1C',
    fontFamily: 'Cormorant Garamond',
  },
  {
    code: 'korean-minimalist',
    name: 'Korean Soft Tone — Tối Giản Tạp Chí',
    category: 'modern',
    tier: 'free',
    description:
      'Phong cách tạp chí cưới Hàn Quốc: nền trắng kem tinh khôi, font serif mảnh, ảnh pre-wedding tràn màn hình.',
    thumbnailUrl:
      'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=800&q=80',
    previewSlug: 'demo-korean-minimalist',
    sortOrder: 4,
    primaryColor: '#5C4B43',
    fontFamily: 'Playfair Display',
  },
  {
    code: 'greenery-watercolor',
    name: 'Greenery Botanical — Hoa Lá Màu Nước',
    category: 'modern',
    tier: 'basic',
    description:
      'Tông xanh ô-liu & pastel nhẹ nhàng kết hợp họa tiết lá vẽ tay, hoàn hảo cho tiệc cưới ngoài trời & sân vườn.',
    thumbnailUrl:
      'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=800&q=80',
    previewSlug: 'demo-greenery-watercolor',
    sortOrder: 5,
    primaryColor: '#3E5C46',
    fontFamily: 'Playfair Display',
  },
  {
    code: 'boarding-pass',
    name: 'Wedding Boarding Pass — Vé Máy Bay Tình Yêu',
    category: 'concept',
    tier: 'pro',
    description:
      'Ý tưởng vé máy bay độc lạ đưa khách mời bay đến điểm đến hạnh phúc — cực kỳ ấn tượng với cặp đôi Gen Z mê xê dịch.',
    thumbnailUrl:
      'https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=800&q=80',
    previewSlug: 'demo-boarding-pass',
    sortOrder: 6,
    primaryColor: '#1E3A5F',
    fontFamily: 'Be Vietnam Pro',
  },
  {
    code: 'jade-song-hy',
    name: 'Cơi Trầu Song Hỷ Xanh Ngọc — Tân Cổ Điển',
    category: 'traditional',
    tier: 'pro',
    description:
      'Cách tân nét truyền thống Việt với tông Xanh Ngọc Hoàng Gia phối ánh kim sang trọng, hiệu ứng mở ấn Ngọc Song Hỷ.',
    thumbnailUrl:
      'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=800&q=80',
    previewSlug: 'demo-jade-song-hy',
    sortOrder: 7,
    primaryColor: '#0D4A3E',
    fontFamily: 'Cormorant Garamond',
  },
  {
    code: 'vietnam-newspaper',
    name: 'The Wedding Times — Báo Hỷ Số Đặc Biệt',
    category: 'concept',
    tier: 'pro',
    description:
      'Hot trend 2026: Thiệp cưới thiết kế như trang nhất tờ báo cổ điển công bố tin chấn động "Chính thức về chung một nhà!".',
    thumbnailUrl:
      'https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=800&q=80',
    previewSlug: 'demo-vietnam-newspaper',
    sortOrder: 8,
    primaryColor: '#1C1917',
    fontFamily: 'Playfair Display',
  },
  {
    code: 'vintage-cinema',
    name: 'Vintage Cinema — Poster Phim & Vé Công Chiếu',
    category: 'concept',
    tier: 'pro',
    description:
      'Tông phim nhựa cổ điển đầy điện ảnh: xé vé vào rạp công chiếu bộ phim tình yêu đẹp nhất đời của hai bạn.',
    thumbnailUrl:
      'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=800&q=80',
    previewSlug: 'demo-vintage-cinema',
    sortOrder: 9,
    primaryColor: '#D4A359',
    fontFamily: 'Playfair Display',
  },
  {
    code: 'it-git-merge',
    name: 'Concept IT: Git Merge Forever — IDE & Terminal',
    category: 'concept',
    tier: 'pro',
    description:
      'Dành riêng cho cặp đôi dân IT / Tech: chạy lệnh "git merge --forever" trên Terminal để mở thiệp, xem git log chuyện tình.',
    thumbnailUrl:
      'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=800&q=80',
    previewSlug: 'demo-it-git-merge',
    sortOrder: 10,
    primaryColor: '#2EA043',
    fontFamily: 'Be Vietnam Pro',
  },
  {
    code: 'happy-prescription',
    name: 'Concept Y Tế: Đơn Thuốc Hạnh Phúc (Rx)',
    category: 'concept',
    tier: 'pro',
    description:
      'Dành cho bác sĩ, dược sĩ, ngành y: Đơn thuốc kê liều yêu thương 1000mg mỗi ngày kèm dấu mộc đỏ "ĐÃ DUYỆT HẠNH PHÚC".',
    thumbnailUrl:
      'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=80',
    previewSlug: 'demo-happy-prescription',
    sortOrder: 11,
    primaryColor: '#0F766E',
    fontFamily: 'Be Vietnam Pro',
  },
  {
    code: 'lifetime-task',
    name: 'Concept Văn Phòng: Task Chung Thân (Notion/Jira)',
    category: 'concept',
    tier: 'basic',
    description:
      'Ý tưởng dân công sở cực duyên: Giao Task Priority P0 "Dự án Về Chung Một Nhà — No Cancel, No Rollback" gửi tới khách mời.',
    thumbnailUrl:
      'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=800&q=80',
    previewSlug: 'demo-lifetime-task',
    sortOrder: 12,
    primaryColor: '#4F46E5',
    fontFamily: 'Be Vietnam Pro',
  },
  {
    code: 'concert-festival',
    name: 'Love Fest — Vé Concert / Music Festival VIP Pass',
    category: 'concept',
    tier: 'pro',
    description:
      'Thẻ VIP Backstage Neon rực rỡ: quét vé vào show ca nhạc lớn nhất đời của hai Headliner Cô Dâu & Chú Rể.',
    thumbnailUrl:
      'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=800&q=80',
    previewSlug: 'demo-concert-festival',
    sortOrder: 13,
    primaryColor: '#EC4899',
    fontFamily: 'Be Vietnam Pro',
  },
  {
    code: 'spotify-playlist',
    name: 'Spotify Playlist Tình Yêu — Our Forever Mix',
    category: 'concept',
    tier: 'pro',
    description:
      'Giao diện Spotify Dark Mode cực chất: bấm nút Play mở thiệp & phát nhạc, duyệt Tracklist chuyện tình và thẻ Lyrics lời mời.',
    thumbnailUrl:
      'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=800&q=80',
    previewSlug: 'demo-spotify-playlist',
    sortOrder: 14,
    primaryColor: '#1DB954',
    fontFamily: 'Be Vietnam Pro',
  },
  {
    code: 'love-passport',
    name: 'Hộ Chiếu Tình Yêu — Official Marriage Passport',
    category: 'concept',
    tier: 'pro',
    description:
      'Bìa hộ chiếu xanh navy dập nhũ vàng mở sang trang nhân thân chuẩn mã MRZ và trang đóng dấu Visa cho từng sự kiện cưới.',
    thumbnailUrl:
      'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=800&q=80',
    previewSlug: 'demo-love-passport',
    sortOrder: 15,
    primaryColor: '#13294B',
    fontFamily: 'Playfair Display',
  },
  {
    code: 'social-feed',
    name: 'Wedstagram — Mạng Xã Hội Instagram / Feed',
    category: 'concept',
    tier: 'basic',
    description:
      'Phong cách bài đăng Instagram & Story cực cuốn cho Gen Z: thả tim tương tác, gắn thẻ tên khách mời và bình luận chúc phúc.',
    thumbnailUrl:
      'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80',
    previewSlug: 'demo-social-feed',
    sortOrder: 16,
    primaryColor: '#DD2A7B',
    fontFamily: 'Be Vietnam Pro',
  },
  {
    code: 'nhat-binh-royal',
    name: 'Cổ Phục Nhật Bình — Áo Dài Hoàng Cung Huế',
    category: 'traditional',
    tier: 'pro',
    description:
      'Cảm hứng dải Ngũ Sắc áo Nhật Bình Triều Nguyễn: khai ấn Phụng Thư Hoàng Cung, phối son đỏ — vàng kim — lam cung đình uy nghi.',
    thumbnailUrl:
      'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=800&q=80',
    previewSlug: 'demo-nhat-binh-royal',
    sortOrder: 17,
    primaryColor: '#6B1117',
    fontFamily: 'Cormorant Garamond',
  },
  {
    code: 'crimson-envelope-luxury',
    name: 'Phong Bì Đỏ Trầm & Lịch Trái Tim — Boutique',
    category: 'interactive',
    tier: 'pro',
    description:
      'Phong bì rút thiệp kem đỏ trầm chuẩn gu boutique Việt Nam, tích hợp Lịch Tháng Trái Tim khoanh tròn đúng ngày cưới.',
    thumbnailUrl:
      'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80',
    previewSlug: 'demo-crimson-envelope-luxury',
    sortOrder: 18,
    primaryColor: '#7E1920',
    fontFamily: 'Playfair Display',
  },
  {
    code: 'mocha-brown-editorial',
    name: 'Nâu Trầm Cổ Điển — Mocha Retro Editorial',
    category: 'modern',
    tier: 'pro',
    description:
      'Tông Nâu Espresso & Kem Latte ấm áp cực thịnh hành, tích hợp Lịch Trái Tim và khung ảnh nghệ thuật đậm chất Đà Lạt.',
    thumbnailUrl:
      'https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=800&q=80',
    previewSlug: 'demo-mocha-brown-editorial',
    sortOrder: 19,
    primaryColor: '#5E4032',
    fontFamily: 'Lora',
  },
  {
    code: 'ocean-blue-elegance',
    name: 'Xanh Dương Thanh Lịch — Serenity Dusty Blue',
    category: 'modern',
    tier: 'basic',
    description:
      'Tông Xanh Dương pastel thanh thoát chuẩn Something Blue, có Lịch Tháng Trái Tim và khung ảnh vòm nhẹ nhàng.',
    thumbnailUrl:
      'https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=800&q=80',
    previewSlug: 'demo-ocean-blue-elegance',
    sortOrder: 20,
    primaryColor: '#2B4C6F',
    fontFamily: 'Playfair Display',
  },
  {
    code: 'golden-marble-luxury',
    name: 'Vàng Cẩm Thạch Hoàng Gia — Royal Gold Marble',
    category: 'traditional',
    tier: 'pro',
    description:
      'Nền cẩm thạch trắng phối viền đôi vàng champagne đẳng cấp khách sạn 5 sao, kèm Lịch Trái Tim sang trọng.',
    thumbnailUrl:
      'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=800&q=80',
    previewSlug: 'demo-golden-marble-luxury',
    sortOrder: 21,
    primaryColor: '#B68D40',
    fontFamily: 'Cormorant Garamond',
  },
  {
    code: 'blush-pink-romance',
    name: 'Hồng Phấn Ngọt Ngào — Blush Rose Romance',
    category: 'modern',
    tier: 'basic',
    description:
      'Sắc hồng phấn pastel ngọt ngào chuẩn công chúa hiện đại, khung vòm lãng mạn kèm Lịch Trái Tim và trái tim bay.',
    thumbnailUrl:
      'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=800&q=80',
    previewSlug: 'demo-blush-pink-romance',
    sortOrder: 22,
    primaryColor: '#BE4B6A',
    fontFamily: 'Playfair Display',
  },
  {
    code: 'bilingual-vi-en',
    name: 'Song Ngữ Việt – Anh Cao Cấp (VI | EN 1 Chạm)',
    category: 'modern',
    tier: 'pro',
    description:
      'Chuyển đổi ngôn ngữ Tiếng Việt / English tức thì ngay trên thiệp — lựa chọn hoàn hảo khi có khách mời quốc tế & Việt kiều.',
    thumbnailUrl:
      'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=800&q=80',
    previewSlug: 'demo-bilingual-vi-en',
    sortOrder: 23,
    primaryColor: '#2C3E50',
    fontFamily: 'Playfair Display',
  },
];

async function main() {
  console.log('Seeding ThiepCuoiPro database...');

  const adminPassword = await bcrypt.hash('Admin@123', 10);
  const demoPassword = await bcrypt.hash('Demo@123', 10);
  const studioPassword = await bcrypt.hash('Studio@123', 10);

  const admin = await prisma.user.upsert({
    where: { email: 'admin@thiepcuoipro.vn' },
    update: {},
    create: {
      email: 'admin@thiepcuoipro.vn',
      passwordHash: adminPassword,
      fullName: 'Quản Trị Viên ThiepCuoiPro',
      phone: '0988000111',
      role: 'admin',
    },
  });

  const demoUser = await prisma.user.upsert({
    where: { email: 'demo@thiepcuoipro.vn' },
    update: {},
    create: {
      email: 'demo@thiepcuoipro.vn',
      passwordHash: demoPassword,
      fullName: 'Nguyễn Minh Tuấn',
      phone: '0912345678',
      role: 'user',
    },
  });

  await prisma.user.upsert({
    where: { email: 'studio@thiepcuoipro.vn' },
    update: {},
    create: {
      email: 'studio@thiepcuoipro.vn',
      passwordHash: studioPassword,
      fullName: 'Lamour Bridal Studio',
      phone: '0909888777',
      role: 'studio',
    },
  });

  const expiresNextYear = new Date();
  expiresNextYear.setFullYear(expiresNextYear.getFullYear() + 1);

  let firstDemoWeddingId: number | null = null;

  for (const tpl of TEMPLATES) {
    const defaultData = createDefaultWeddingData({
      settings: {
        showCountdown: true,
        showRsvp: true,
        showWishes: true,
        showGiftQr: true,
        primaryColor: tpl.primaryColor,
        fontFamily: tpl.fontFamily,
      },
    });

    const template = await prisma.template.upsert({
      where: { code: tpl.code },
      update: {
        name: tpl.name,
        category: tpl.category,
        tier: tpl.tier,
        description: tpl.description,
        thumbnailUrl: tpl.thumbnailUrl,
        previewSlug: tpl.previewSlug,
        defaultConfigJson: JSON.stringify(defaultData),
        sortOrder: tpl.sortOrder,
      },
      create: {
        code: tpl.code,
        name: tpl.name,
        category: tpl.category,
        tier: tpl.tier,
        description: tpl.description,
        thumbnailUrl: tpl.thumbnailUrl,
        previewSlug: tpl.previewSlug,
        defaultConfigJson: JSON.stringify(defaultData),
        isActive: true,
        sortOrder: tpl.sortOrder,
      },
    });

    const demoWedding = await prisma.wedding.upsert({
      where: { slug: tpl.previewSlug },
      update: {},
      create: {
        userId: tpl.code === 'wax-seal-red' ? demoUser.id : admin.id,
        templateId: template.id,
        slug: tpl.previewSlug,
        planType: 'pro',
        status: 'published',
        expiresAt: expiresNextYear,
        weddingDataJson: JSON.stringify(defaultData),
        viewCount: 128 + tpl.sortOrder * 37,
      },
    });

    if (tpl.code === 'wax-seal-red') {
      firstDemoWeddingId = demoWedding.id;
    }
  }

  // Also create a trial draft wedding for demoUser so they can test upgrading & watermark
  const koreanTemplate = await prisma.template.findUnique({ where: { code: 'korean-minimalist' } });
  if (koreanTemplate) {
    const trialWedding = await prisma.wedding.upsert({
      where: { slug: 'minh-tuan-thu-ha-draft' },
      update: {},
      create: {
        userId: demoUser.id,
        templateId: koreanTemplate.id,
        slug: 'minh-tuan-thu-ha-draft',
        planType: 'trial',
        status: 'published',
        weddingDataJson: JSON.stringify(
          createDefaultWeddingData({
            settings: {
              showCountdown: true,
              showRsvp: true,
              showWishes: true,
              showGiftQr: true,
              primaryColor: '#5C4B43',
              fontFamily: 'Playfair Display',
            },
          })
        ),
        viewCount: 24,
      },
    });

    // Sample pending order for Admin review demo
    await prisma.order.upsert({
      where: { orderCode: 'WC20260001' },
      update: {},
      create: {
        orderCode: 'WC20260001',
        userId: demoUser.id,
        weddingId: trialWedding.id,
        planType: 'pro',
        amount: 349000,
        status: 'pending',
      },
    });
  }

  // Seed personalized guests and RSVPs on the main demo wedding
  if (firstDemoWeddingId) {
    const sampleGuests = [
      { guestName: 'Anh Hoàng Nam & Gia Đình', guestGroup: 'Bạn Đại Học', guestCode: 'hoang-nam' },
      { guestName: 'Chị Ngọc Lan', guestGroup: 'Đồng Nghiệp', guestCode: 'ngoc-lan' },
      { guestName: 'Gia Đình Chú Minh', guestGroup: 'Họ Hàng Nhà Trai', guestCode: 'chu-minh' },
      { guestName: 'Bạn Thảo Vy', guestGroup: 'Hội Bạn Thân Cô Dâu', guestCode: 'thao-vy' },
    ];

    for (const g of sampleGuests) {
      await prisma.guest.upsert({
        where: {
          uk_wedding_guest: {
            weddingId: firstDemoWeddingId,
            guestCode: g.guestCode,
          },
        },
        update: {},
        create: {
          weddingId: firstDemoWeddingId,
          ...g,
        },
      });
    }

    const existingRsvps = await prisma.rsvp.count({ where: { weddingId: firstDemoWeddingId } });
    if (existingRsvps === 0) {
      await prisma.rsvp.createMany({
        data: [
          {
            weddingId: firstDemoWeddingId,
            guestName: 'Nguyễn Hoàng Nam',
            phone: '0987111222',
            attendStatus: 'yes',
            guestCount: 2,
            wishMessage: 'Chúc hai bạn trăm năm hạnh phúc, sớm đón thiên thần nhỏ nhé!',
          },
          {
            weddingId: firstDemoWeddingId,
            guestName: 'Lê Ngọc Lan',
            phone: '0912333444',
            attendStatus: 'yes',
            guestCount: 1,
            wishMessage: 'Thiệp cưới đẹp xuất sắc luôn! Chắc chắn chị sẽ có mặt chung vui.',
          },
          {
            weddingId: firstDemoWeddingId,
            guestName: 'Phạm Thảo Vy',
            phone: '0905666777',
            attendStatus: 'maybe',
            guestCount: 2,
            wishMessage: 'Chúc đôi uyên ương mãi mặn nồng như thuở mới yêu!',
          },
        ],
      });
    }
  }

  console.log('Seed completed successfully!');
  console.log('Admin login: admin@thiepcuoipro.vn / Admin@123');
  console.log('Demo login:  demo@thiepcuoipro.vn / Demo@123');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
