import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  ExternalLink,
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

  const related = ALL_100_SEO_CATALOG.filter((t) => t.code !== tpl.code && t.category === tpl.category).slice(0, 4);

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
      { '@type': 'ListItem', position: 2, name: 'Kho mẫu thiệp cưới', item: `${SITE_URL}/templates` },
      {
        '@type': 'ListItem',
        position: 3,
        name: tpl.shortTitle,
        item: `${SITE_URL}/mau-thiep/${tpl.code}`,
      },
    ],
  };

  return (
    <div className="min-h-dvh-safe bg-[#faf7f5]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <Navbar />

      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-stone-500">
          <Link href="/" className="hover:text-stone-900">
            Trang chủ
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <Link href="/templates" className="hover:text-stone-900">
            Kho mẫu thiệp 2026
          </Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="font-semibold text-stone-900">{tpl.shortTitle}</span>
        </nav>

        {/* Hero Detail Card */}
        <article className="mt-6 grid gap-8 rounded-3xl border border-stone-200 bg-white p-6 shadow-xs lg:grid-cols-12 sm:p-10">
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-stone-200 bg-stone-100">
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
                <span className="rounded-full bg-[#8B1E24]/10 px-3 py-1 text-xs font-bold text-[#8B1E24]">
                  {tpl.categoryLabel}
                </span>
                <span className="rounded-full bg-stone-900 px-3 py-1 text-[11px] font-bold uppercase text-white">
                  Gói {tpl.tier}
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-amber-600">
                  <Star className="h-3.5 w-3.5 fill-current" /> 4.9/5 (186 đánh giá)
                </span>
              </div>

              <h1 className="mt-4 font-serif-luxury text-3xl font-bold leading-tight text-stone-950 sm:text-4xl">
                {tpl.seoTitle}
              </h1>

              <p className="mt-4 text-sm leading-relaxed text-stone-600 sm:text-base">
                {tpl.seoDescription}
              </p>

              <div className="mt-6 rounded-2xl bg-[#faf7f5] p-5">
                <h2 className="text-xs font-bold uppercase tracking-wider text-stone-500">
                  Điểm nổi bật của mẫu {tpl.shortTitle}
                </h2>
                <ul className="mt-3 space-y-2.5 text-sm text-stone-700">
                  {tpl.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 text-sm text-stone-600">
                <strong className="text-stone-900">Phù hợp nhất cho:</strong> {tpl.idealFor}
              </div>
            </div>

            <div className="mt-8 border-t border-stone-100 pt-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <span className="text-xs text-stone-500">Dùng thử miễn phí • Kích hoạt chính thức:</span>
                  <p className="font-serif-luxury text-2xl font-bold text-[#8B1E24]">
                    {tpl.priceVnd === 0 ? 'Miễn phí (0đ)' : formatVnd(tpl.priceVnd)}
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <Link
                    href={`/${tpl.previewSlug}?g=anh-hoang-nam`}
                    target="_blank"
                    className="inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white px-5 py-3 text-sm font-semibold text-stone-800 hover:bg-stone-50"
                  >
                    <ExternalLink className="h-4 w-4" />
                    Xem Demo Thực Tế
                  </Link>
                  <Link
                    href="/dashboard"
                    className="inline-flex items-center gap-2 rounded-full bg-[#8B1E24] px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#70161b]"
                  >
                    <Sparkles className="h-4 w-4" />
                    Tạo Thiệp Với Mẫu Này
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </article>

        {/* Related Templates for Strong Internal Linking */}
        <section className="mt-14">
          <div className="flex items-center justify-between">
            <h2 className="font-serif-luxury text-2xl font-bold text-stone-900">
              Khám Phá Thêm Các Mẫu Thiệp Cưới Khác
            </h2>
            <Link
              href="/templates"
              className="inline-flex items-center gap-1 text-xs font-bold text-[#8B1E24] hover:underline"
            >
              Xem đủ 100 mẫu <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((r) => (
              <Link
                key={r.code}
                href={`/mau-thiep/${r.code}`}
                className="group overflow-hidden rounded-2xl border border-stone-200 bg-white transition hover:shadow-md"
              >
                <div className="aspect-[4/3] overflow-hidden bg-stone-100">
                  <img
                    src={r.thumbnailUrl}
                    alt={r.name}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-4">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#8B1E24]">
                    {r.categoryLabel}
                  </span>
                  <h3 className="mt-1 line-clamp-2 font-serif-luxury text-sm font-bold text-stone-900 group-hover:text-[#8B1E24]">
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
