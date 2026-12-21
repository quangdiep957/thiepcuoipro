import type { Metadata } from 'next';
import Link from 'next/link';
import { API_URL, BRAND_NAME } from '@/lib/api';
import { PublicWeddingResponse } from '@/lib/types';
import { InvitationClientPage } from './InvitationClientPage';

async function fetchPublicWedding(slug: string, guestCode?: string): Promise<PublicWeddingResponse | null> {
  try {
    const query = guestCode ? `?g=${encodeURIComponent(guestCode)}` : '';
    const res = await fetch(`${API_URL}/api/public/weddings/${encodeURIComponent(slug)}${query}`, {
      cache: 'no-store',
    });
    if (!res.ok) return null;
    return (await res.json()) as PublicWeddingResponse;
  } catch {
    return null;
  }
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
