import type { Metadata } from 'next';
import Link from 'next/link';
import { API_URL, BRAND_NAME } from '@/lib/api';
import { resolveDefaultMusicForTemplate } from '@/lib/musicLibrary';
import {
  TEMPLATE_BY_PREVIEW_SLUG,
  VERIFIED_WEDDING_PHOTOS,
} from '@/lib/templateCatalog100';
import { PublicWeddingResponse } from '@/lib/types';
import { InvitationClientPage } from './InvitationClientPage';

function buildDemoFallback(slug: string, guestCode?: string): PublicWeddingResponse | null {
  const tpl = TEMPLATE_BY_PREVIEW_SLUG[slug];
  if (!tpl) return null;

  const prettyGuest = guestCode
    ? decodeURIComponent(guestCode)
        .replace(/[-_+]+/g, ' ')
        .replace(/\b\w/g, (c) => c.toUpperCase())
    : null;

  const persona = tpl.demoPersona;
  const baseIdx = tpl.id % VERIFIED_WEDDING_PHOTOS.length;
  const demoGallery = Array.from({ length: 8 }, (_, i) => {
    return VERIFIED_WEDDING_PHOTOS[(baseIdx + i * 3) % VERIFIED_WEDDING_PHOTOS.length];
  });

  return {
    wedding: {
      id: 0,
      slug,
      planType: 'pro',
      status: 'published',
      expiresAt: null,
      viewCount: 256,
      showWatermark: false,
      template: {
        id: 0,
        code: tpl.code,
        name: tpl.name,
        category: tpl.category,
        tier: tpl.tier,
      },
      weddingData: {
        couple: {
          groom: {
            fullName: persona.groomFull,
            shortName: persona.groomShort,
            parentTitle: 'Con ông Nguyễn Văn Hùng & Bà Trần Thị Lan',
            avatarUrl:
              'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&q=80',
            bank: { bankId: 'VCB', accountNo: '1029384756', accountName: 'NGUYEN MINH TUAN' },
          },
          bride: {
            fullName: persona.brideFull,
            shortName: persona.brideShort,
            parentTitle: 'Con ông Trần Văn Dũng & Bà Lê Thị Mai',
            avatarUrl:
              'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
            bank: { bankId: 'MB', accountNo: '0987654321', accountName: 'TRAN THU HA' },
          },
        },
        events: [
          {
            id: 'vu-quy',
            title: 'Lễ Vu Quy',
            dateTime: persona.isoDate.replace(/T\d\d:\d\d/, 'T09:00'),
            lunarDate: 'Ngày 20 tháng 11 năm Bính Ngọ',
            venueName: 'Tư Gia Nhà Gái',
            address: '123 Cầu Giấy, Quận Cầu Giấy, Hà Nội',
            mapUrl: 'https://maps.google.com/?q=Cau+Giay+Ha+Noi',
          },
          {
            id: 'tiec-cuoi',
            title: 'Tiệc Cưới Thân Mật',
            dateTime: persona.isoDate,
            lunarDate: 'Ngày 20 tháng 11 năm Bính Ngọ',
            venueName: 'Trung Tâm Tiệc Cưới Trống Đồng Palace',
            address: '456 Nguyễn Trãi, Quận Thanh Xuân, Hà Nội',
            mapUrl: 'https://maps.google.com/?q=Nguyen+Trai+Ha+Noi',
          },
        ],
        media: {
          coverImage: tpl.thumbnailUrl,
          gallery: demoGallery,
          musicUrl: resolveDefaultMusicForTemplate(tpl.code),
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
              description: 'Một chiều thu Hà Nội dưới tán cây hoàng lan, ánh mắt giao nhau và câu chuyện kéo dài đến tận khuya.',
            },
            {
              year: '2026',
              title: 'Về chung một nhà',
              description: 'Khoảnh khắc chiếc nhẫn được trao đi, đánh dấu khởi đầu cho chương mới tràn đầy yêu thương.',
            },
          ],
        },
        settings: {
          showCountdown: true,
          showRsvp: true,
          showWishes: true,
          showGiftQr: true,
          primaryColor: tpl.theme?.primaryColor || '#8B1E24',
          fontFamily: tpl.theme?.fontFamily || 'Playfair Display',
          effectType: tpl.theme?.effect || 'auto',
        },
      },
    },
    guest: prettyGuest ? { guestName: prettyGuest, guestGroup: null, guestCode: guestCode! } : null,
    wishes: [],
  };
}

async function fetchPublicWedding(slug: string, guestCode?: string): Promise<PublicWeddingResponse | null> {
  const baseUrl = (process.env.API_URL || API_URL).replace(/\/+$/, '');
  const query = guestCode ? `?g=${encodeURIComponent(guestCode)}` : '';
  const url = `${baseUrl}/api/public/weddings/${encodeURIComponent(slug)}${query}`;

  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const res = await fetch(url, { cache: 'no-store' });
      if (res.ok) {
        const live = (await res.json()) as PublicWeddingResponse;
        // Enrich demo-* showcases ONLY for fields still matching untouched seed defaults,
        // so Admin edits & uploaded replacement images are always preserved.
        const demoOverride = slug.startsWith('demo-') ? buildDemoFallback(slug, guestCode) : null;
        if (demoOverride) {
          const liveData = live.wedding.weddingData;
          const isSeedCouple =
            liveData.couple.groom.fullName === 'Nguyễn Minh Tuấn' &&
            liveData.couple.bride.fullName === 'Trần Thu Hà';
          const isSeedEvents =
            liveData.events.length === 2 &&
            liveData.events[0]?.dateTime === '2026-12-28T09:00:00+07:00';
          const isSeedGallery =
            liveData.media.gallery.length === 8 &&
            liveData.media.gallery[0] ===
              'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1000&q=80' &&
            liveData.media.gallery[7] ===
              'https://images.unsplash.com/photo-1507504031003-b417219a0fde?auto=format&fit=crop&w=1000&q=80';

          return {
            ...live,
            wedding: {
              ...live.wedding,
              weddingData: {
                ...liveData,
                couple: isSeedCouple ? demoOverride.wedding.weddingData.couple : liveData.couple,
                events: isSeedEvents ? demoOverride.wedding.weddingData.events : liveData.events,
                media: {
                  ...liveData.media,
                  coverImage: liveData.media.coverImage || demoOverride.wedding.weddingData.media.coverImage,
                  gallery: isSeedGallery ? demoOverride.wedding.weddingData.media.gallery : liveData.media.gallery,
                  musicUrl:
                    !liveData.media.musicUrl || liveData.media.musicUrl.includes('youtube.com/watch?v=rIXhXaQ8tiM')
                      ? demoOverride.wedding.weddingData.media.musicUrl
                      : liveData.media.musicUrl,
                },
              },
            },
          };
        }
        return live;
      }
      if (res.status === 404) break;
    } catch {
      // retry once in case Render Free API is waking up
    }
  }

  return buildDemoFallback(slug, guestCode);
}

export async function generateMetadata({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ g?: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const { g } = await searchParams;
  const payload = await fetchPublicWedding(slug, g);

  if (!payload) {
    return {
      title: `Không tìm thấy thiệp cưới | ${BRAND_NAME}`,
    };
  }

  const { groom, bride } = payload.wedding.weddingData.couple;
  const guestPrefix = payload.guest ? `Kính mời ${payload.guest.guestName} — ` : '';
  const title = `Thiệp cưới ${groom.shortName} & ${bride.shortName}`;
  const description = `${guestPrefix}${payload.wedding.weddingData.content.invitationMessage}`;
  const cover = payload.wedding.weddingData.media.coverImage;

  const isDemo = slug.startsWith('demo-');

  return {
    title,
    description,
    alternates: {
      canonical: `/${slug}`,
    },
    robots: isDemo ? { index: true, follow: true } : { index: false, follow: false },
    openGraph: {
      title,
      description,
      type: 'website',
      locale: 'vi_VN',
      images: cover ? [{ url: cover, width: 1200, height: 630, alt: title }] : [],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: cover ? [cover] : [],
    },
  };
}

export default async function PublicInvitationPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ g?: string }>;
}) {
  const { slug } = await params;
  const { g } = await searchParams;
  const payload = await fetchPublicWedding(slug, g);

  if (!payload) {
    return (
      <div className="flex min-h-dvh-safe items-center justify-center bg-[#faf7f5] px-4 text-center">
        <div className="max-w-md rounded-3xl border border-stone-200 bg-white p-8 shadow-sm">
          <h1 className="font-serif-luxury text-2xl font-bold text-stone-900">
            Không tìm thấy thiệp cưới
          </h1>
          <p className="mt-2 text-sm text-stone-600">
            Đường dẫn thiệp cưới <span className="font-mono font-semibold">/{slug}</span> không tồn tại hoặc đã bị thay đổi.
          </p>
          <Link
            href="/"
            className="mt-6 inline-block rounded-full bg-[#8B1E24] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#70161b]"
          >
            Về trang chủ {BRAND_NAME}
          </Link>
        </div>
      </div>
    );
  }

  return <InvitationClientPage payload={payload} />;
}
