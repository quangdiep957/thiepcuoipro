import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  ExternalLink,
  ShieldCheck,
  Sparkles,
  Star,
} from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { BRAND_NAME, SITE_URL } from '@/lib/api';
import { getTemplateSeo, ALL_100_SEO_CATALOG } from '@/lib/seo';
import { formatVnd } from '@/lib/vietqr';

export function generateStaticParams() {
  return ALL_100_SEO_CATALOG.map((t) => ({ code: t.code }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ code: string }>;
}): Promise<Metadata> {
  const { code } = await params;
  const tpl = getTemplateSeo(code);
  if (!tpl) {
    return { title: `Mẫu thiệp không tồn tại | ${BRAND_NAME}` };
  }

  const canonicalUrl = `${SITE_URL}/mau-thiep/${tpl.code}`;
  return {
    title: `${tpl.seoTitle} | ${BRAND_NAME}`,
    description: tpl.seoDescription,
    keywords: [
      ...tpl.keywords,
      'tạo thiệp cưới online',
      'thiệp cưới điện tử',
      'thiệp cưới online zalo',
    ],
    alternates: { canonical: canonicalUrl },
    openGraph: {
      title: tpl.seoTitle,
      description: tpl.seoDescription,
      url: canonicalUrl,
      type: 'website',
      locale: 'vi_VN',
      images: [{ url: tpl.thumbnailUrl, width: 1200, height: 800, alt: tpl.name }],
    },
    twitter: {
      card: 'summary_large_image',
      title: tpl.seoTitle,
      description: tpl.seoDescription,
      images: [tpl.thumbnailUrl],
    },
  };
}

export default async function TemplateSeoDetailPage({
  params,
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = await params;
  const tpl = getTemplateSeo(code);
  if (!tpl) notFound();

  const related = ALL_100_SEO_CATALOG.filter(
    (t) => t.code !== tpl.code && t.category === tpl.category
  ).slice(0, 4);

  const productJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: tpl.name,
    description: tpl.seoDescription,
    image: tpl.thumbnailUrl,
    brand: { '@type': 'Brand', name: BRAND_NAME },
    category: `Thiệp cưới online — ${tpl.categoryLabel}`,
    offers: {
      '@type': 'Offer',
      url: `${SITE_URL}/mau-thiep/${tpl.code}`,
      priceCurrency: 'VND',
      price: tpl.priceVnd,
      availability: 'https://schema.org/InStock',
    },
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: '4.9',
      reviewCount: '186',
    },
  };

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Trang chủ', item: SITE_URL },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Kho mẫu thiệp cưới',
        item: `${SITE_URL}/templates`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: tpl.shortTitle,
        item: `${SITE_URL}/mau-thiep/${tpl.code}`,
      },
    ],
  };

  return (
    <div className="min-h-dvh-safe bg-[#FAF7F3] text-[#141110]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <Navbar />

      <main id="main-content" className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
        {/* Breadcrumb */}
        <nav
          aria-label="Điều hướng phân cấp"
          className="flex flex-wrap items-center gap-1.5 text-xs text-[#57534E]"
        >
          <Link href="/" className="transition-colors hover:text-[#141110]">
            Trang chủ
          </Link>
          <ChevronRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <Link href="/templates" className="transition-colors hover:text-[#141110]">
            Kho mẫu thiệp 2026
          </Link>
          <ChevronRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span aria-current="page" className="font-semibold text-[#141110]">
            {tpl.shortTitle}
          </span>
        </nav>

        {/* Hero Detail Card */}
        <article className="atelier-card mt-6 grid gap-8 rounded-[2rem] p-6 sm:p-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-[#E5DDD4] bg-[#EFE8E0] shadow-sm">
              <img
                src={tpl.thumbnailUrl}
                alt={tpl.seoTitle}
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
          </div>

          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-[#8B1E24]/20 bg-[#FDF6F6] px-3 py-1 text-xs font-bold text-[#8B1E24]">
                  {tpl.categoryLabel}
                </span>
                <span className="rounded-full bg-[#1C1917] px-3 py-1 text-[11px] font-bold uppercase text-white">
                  Gói {tpl.tier}
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-700">
                  <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" aria-hidden="true" />
                  <span className="tabular-nums">4.9/5 (186 đánh giá)</span>
                </span>
              </div>

              <h1 className="mt-4 font-serif-luxury text-3xl font-bold leading-tight text-[#141110] sm:text-4xl">
                {tpl.seoTitle}
              </h1>

              <p className="mt-4 text-sm leading-relaxed text-[#44403C] sm:text-base">
                {tpl.seoDescription}
              </p>

              <div className="mt-6 rounded-2xl border border-[#E5DDD4] bg-[#FAF7F3] p-5">
                <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-[#57534E]">
                  Điểm nổi bật của mẫu {tpl.shortTitle}
                </h2>
                <ul className="mt-3.5 space-y-2.5 text-sm text-[#44403C]">
                  {tpl.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#047857]"
                        aria-hidden="true"
                      />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-[#44403C]">
                <strong className="text-[#141110]">Phù hợp nhất cho:</strong> {tpl.idealFor}
              </p>
            </div>

            <div className="mt-8 border-t border-[#EFE8E0] pt-6">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <span className="text-xs text-[#57534E]">
                    Dùng thử miễn phí • Kích hoạt chính thức:
                  </span>
                  <p className="tabular-nums mt-0.5 font-serif-luxury text-3xl font-bold text-[#8B1E24]">
                    {tpl.priceVnd === 0 ? 'Miễn phí (0đ)' : formatVnd(tpl.priceVnd)}
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <Link
                    href={`/${tpl.previewSlug}?g=anh-hoang-nam`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[#D4C8BC] bg-white px-5 py-2.5 text-sm font-semibold text-[#141110] transition-colors duration-200 hover:bg-[#F4EFE9]"
                  >
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                    Xem Demo Thực Tế
                  </Link>
                  <Link
                    href="/dashboard"
                    className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#8B1E24] px-6 py-2.5 text-sm font-semibold text-white shadow-[0_10px_24px_-10px_rgba(139,30,36,0.55)] transition-colors duration-200 hover:bg-[#6E151B]"
                  >
                    <Sparkles className="h-4 w-4" aria-hidden="true" />
                    Tạo Thiệp Với Mẫu Này
                  </Link>
                </div>
              </div>

              <p className="mt-4 flex items-center gap-1.5 text-xs text-[#57534E]">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[#047857]" aria-hidden="true" />
                Đổi sang 99 mẫu khác bất kỳ lúc nào mà không mất ảnh hay thông tin đã nhập.
              </p>
            </div>
          </div>
        </article>

        {/* Related Templates */}
        <section className="mt-14">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#8B1E24]">
                Gợi Ý Cùng Phong Cách
              </span>
              <h2 className="mt-1 font-serif-luxury text-2xl font-bold text-[#141110]">
                Khám Phá Thêm Các Mẫu Thiệp Cưới Khác
              </h2>
            </div>
            <Link
              href="/templates"
              className="inline-flex items-center gap-1 text-xs font-bold text-[#8B1E24] hover:underline"
            >
              <span>Xem đủ 100 mẫu</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((r) => (
              <Link
                key={r.code}
                href={`/mau-thiep/${r.code}`}
                className="atelier-card atelier-card-hover group overflow-hidden rounded-2xl"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#EFE8E0]">
                  <img
                    src={r.thumbnailUrl}
                    alt={r.name}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-4">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#8B1E24]">
                    {r.categoryLabel}
                  </span>
                  <h3 className="mt-1 line-clamp-2 font-serif-luxury text-sm font-bold text-[#141110] transition-colors group-hover:text-[#8B1E24]">
                    {r.name}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
