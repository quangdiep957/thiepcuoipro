import { z } from 'zod';

const optionalUrl = z
  .string()
  .trim()
  .optional()
  .transform((v) => (v === '' ? undefined : v))
  .refine((v) => !v || /^https?:\/\//i.test(v) || v.startsWith('/'), {
    message: 'URL không hợp lệ',
  });

export const bankInfoSchema = z
  .object({
    bankId: z.string().trim().default('VCB'),
    accountNo: z.string().trim().default(''),
    accountName: z.string().trim().default(''),
  })
  .transform((val) => {
    if (!val.accountNo && !val.accountName) return undefined;
    return val;
  });

export const personSchema = z.object({
  fullName: z.string().trim().min(1, 'Vui lòng nhập họ tên'),
  shortName: z.string().trim().min(1, 'Vui lòng nhập tên gọi'),
  parentTitle: z.string().trim().optional().default(''),
  avatarUrl: optionalUrl,
  bank: bankInfoSchema.optional(),
});

export const weddingEventSchema = z.object({
  id: z.string().trim().min(1),
  title: z.string().trim().min(1, 'Nhập tên sự kiện'),
  dateTime: z.string().trim().min(1, 'Nhập ngày giờ'),
  lunarDate: z.string().trim().optional().default(''),
  venueName: z.string().trim().default(''),
  address: z.string().trim().default(''),
  mapUrl: optionalUrl,
});

export const loveStoryItemSchema = z.object({
  year: z.string().trim().default(''),
  title: z.string().trim().default(''),
  description: z.string().trim().default(''),
  imageUrl: optionalUrl,
});

export const weddingDataSchema = z.object({
  couple: z.object({
    groom: personSchema,
    bride: personSchema,
  }),
  events: z.array(weddingEventSchema).min(1, 'Cần ít nhất 1 sự kiện cưới'),
  media: z.object({
    coverImage: z.string().trim().min(1, 'Vui lòng chọn ảnh bìa'),
    gallery: z.array(z.string().trim().min(1)).default([]),
    musicUrl: optionalUrl,
  }),
  content: z.object({
    greetingTitle: z.string().trim().default('Trân trọng kính mời'),
    invitationMessage: z
      .string()
      .trim()
      .default('Sự hiện diện của quý khách là niềm vinh hạnh cho gia đình chúng tôi.'),
    loveStory: z.array(loveStoryItemSchema).default([]),
    quote: z
      .string()
      .trim()
      .optional()
      .default('Trăm năm tình viên mãn, bạc đầu nghĩa phu thê.'),
  }),
  settings: z.object({
    showCountdown: z.boolean().default(true),
    showRsvp: z.boolean().default(true),
    showWishes: z.boolean().default(true),
    showGiftQr: z.boolean().default(true),
    primaryColor: z.string().trim().default('#8B1E24'),
    fontFamily: z.string().trim().default('Playfair Display'),
    effectType: z
      .enum(['auto', 'hoa-dao', 'hoa-mai', 'tuyet-roi', 'trai-tim', 'kim-tuyen', 'la-thu', 'none'])
      .optional(),
    albumMode: z
      .enum([
        'auto',
        'coverflow',
        'flipbook',
        'marquee',
        'accordion',
        'heart-mosaic',
        'polaroid',
        'editorial',
        'slideshow',
      ])
      .optional(),
    limitedScene: z.string().trim().optional(),
    limitedDisplayMode: z.string().trim().optional(),
    limitedEffectMode: z.string().trim().optional(),
  }),
});

export type WeddingData = z.infer<typeof weddingDataSchema>;

export function createDefaultWeddingData(overrides?: Partial<WeddingData>): WeddingData {
  const base: WeddingData = {
    couple: {
      groom: {
        fullName: 'Nguyễn Minh Tuấn',
        shortName: 'Minh Tuấn',
        parentTitle: 'Con ông Nguyễn Văn Hùng & Bà Trần Thị Lan',
        avatarUrl:
          'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80',
        bank: {
          bankId: 'VCB',
          accountNo: '1029384756',
          accountName: 'NGUYEN MINH TUAN',
        },
      },
      bride: {
        fullName: 'Trần Thu Hà',
        shortName: 'Thu Hà',
        parentTitle: 'Con ông Trần Văn Dũng & Bà Lê Thị Mai',
        avatarUrl:
          'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
        bank: {
          bankId: 'MB',
          accountNo: '0987654321',
          accountName: 'TRAN THU HA',
        },
      },
    },
    events: [
      {
        id: 'vu-quy',
        title: 'Lễ Vu Quy',
        dateTime: '2026-12-28T09:00:00+07:00',
        lunarDate: 'Ngày 20 tháng 11 năm Bính Ngọ',
        venueName: 'Tư Gia Nhà Gái',
        address: '123 Cầu Giấy, Quận Cầu Giấy, Hà Nội',
        mapUrl: 'https://maps.google.com/?q=Cau+Giay+Ha+Noi',
      },
      {
        id: 'tiec-cuoi',
        title: 'Tiệc Cưới Thân Mật',
        dateTime: '2026-12-28T17:30:00+07:00',
        lunarDate: 'Ngày 20 tháng 11 năm Bính Ngọ',
        venueName: 'Trung Tâm Tiệc Cưới Trống Đồng Palace',
        address: '456 Nguyễn Trãi, Quận Thanh Xuân, Hà Nội',
        mapUrl: 'https://maps.google.com/?q=Nguyen+Trai+Ha+Noi',
      },
    ],
    media: {
      coverImage:
        'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1400&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1529636798458-92182e662485?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&w=1000&q=80',
        'https://images.unsplash.com/photo-1507504031003-b417219a0fde?auto=format&fit=crop&w=1000&q=80',
      ],
      musicUrl: 'https://www.youtube.com/watch?v=rIXhXaQ8tiM',
    },
    content: {
      greetingTitle: 'Trân trọng kính mời',
      invitationMessage:
        'Sự hiện diện và lời chúc phúc của quý khách là món quà vô giá, góp phần làm trọn vẹn ngày vui của hai gia đình chúng tôi.',
      quote: 'Hạnh phúc không phải là điểm đến, mà là hành trình ta nắm tay nhau đi suốt cuộc đời.',
      loveStory: [
        {
          year: '2022',
          title: 'Lần đầu gặp gỡ',
          description:
            'Một chiều thu Hà Nội dưới tán cây hoàng lan, ánh mắt giao nhau và câu chuyện đầu tiên kéo dài đến tận khuya.',
        },
        {
          year: '2024',
          title: 'Chuyến đi Đà Lạt đáng nhớ',
          description:
            'Giữa biển mây sớm tinh mơ, chúng mình nhận ra bình yên thực sự chính là được ở bên cạnh nhau mỗi ngày.',
        },
        {
          year: '2026',
          title: 'Lời cầu hôn & Về chung một nhà',
          description:
            'Khoảnh khắc chiếc nhẫn được trao đi, đánh dấu khởi đầu cho một chương mới rực rỡ và tràn đầy yêu thương.',
        },
      ],
    },
    settings: {
      showCountdown: true,
      showRsvp: true,
      showWishes: true,
      showGiftQr: true,
      primaryColor: '#8B1E24',
      fontFamily: 'Playfair Display',
      effectType: 'auto',
    },
  };

  return {
    ...base,
    ...overrides,
    settings: {
      ...base.settings,
      ...(overrides?.settings ?? {}),
    },
  };
}

export function parseJsonSafe<T>(raw: string | null | undefined, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}
