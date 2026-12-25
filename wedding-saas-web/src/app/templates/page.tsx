'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  AlertCircle,
  Crown,
  ExternalLink,
  RotateCcw,
  Search,
  SlidersHorizontal,
  Sparkles,
  X,
} from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import {
  resolveVisualStyleGroup,
  STYLE_FILTER_LABELS,
  TemplateMiniPreview,
  VisualStyleGroup,
} from '@/components/templates/TemplateMiniCard';
import { apiFetch } from '@/lib/api';
import { useAuth } from '@/lib/auth';
import {
  ALL_100_TEMPLATES,
  COLOR_FILTER_OPTIONS,
  TemplateColorTag,
} from '@/lib/templateCatalog100';
import { TemplateItem, WeddingItem } from '@/lib/types';

const CATEGORIES = [
  { key: 'all', label: 'Tất cả (100)' },
  { key: 'interactive', label: 'Hiệu ứng mở thiệp' },
  { key: 'traditional', label: 'Truyền thống VN' },
  { key: 'modern', label: 'Hiện đại / Hàn Quốc' },
  { key: 'concept', label: 'Concept độc lạ' },
];

const TIERS = [
  { key: 'all', label: 'Mọi gói' },
  { key: 'free', label: 'Miễn phí' },
  { key: 'basic', label: 'Basic' },
  { key: 'pro', label: 'Pro' },
];

const PAGE_SIZE = 12;

export default function TemplatesPage() {
  const router = useRouter();
  const { user } = useAuth();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('all');
  const [styleGroup, setStyleGroup] = useState<'all' | VisualStyleGroup>('all');
  const [color, setColor] = useState<'all' | TemplateColorTag>('all');
  const [tier, setTier] = useState('all');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [creatingCode, setCreatingCode] = useState<string | null>(null);
  const [actionError, setActionError] = useState('');
  const [dbTemplates, setDbTemplates] = useState<TemplateItem[] | null>(null);

  useEffect(() => {
    const query = user?.role === 'admin' ? '?includeInactive=true' : '';
    apiFetch<{ templates: TemplateItem[] }>(`/api/templates${query}`)
      .then((res) => setDbTemplates(res.templates))
      .catch(() => {
        // Fallback to static catalog when API is sleeping/offline
      });
  }, [user?.role]);

  const mergedTemplates = useMemo(() => {
    if (!dbTemplates || dbTemplates.length === 0) return ALL_100_TEMPLATES;
    const byCode = new Map(dbTemplates.map((t) => [t.code, t]));
    return ALL_100_TEMPLATES.filter((t) => {
      const live = byCode.get(t.code);
      if (!live) return true;
      return user?.role === 'admin' ? true : live.isActive;
    }).map((t) => {
      const live = byCode.get(t.code);
      if (!live) return t;
      return {
        ...t,
        name: live.name || t.name,
        description: live.description || t.description,
        tier: (live.tier as 'free' | 'basic' | 'pro') || t.tier,
        thumbnailUrl: live.thumbnailUrl || t.thumbnailUrl,
      };
    });
  }, [dbTemplates, user?.role]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return mergedTemplates.filter((t) => {
      if (category !== 'all' && t.category !== category) return false;
      if (styleGroup !== 'all' && resolveVisualStyleGroup(t) !== styleGroup) return false;
      if (color !== 'all' && t.colorTag !== color) return false;
      if (tier !== 'all' && t.tier !== tier) return false;
      if (q) {
        const hay = `${t.name} ${t.description} ${t.categoryLabel} ${t.code}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [mergedTemplates, search, category, styleGroup, color, tier]);

  const displayed = filtered.slice(0, visibleCount);
  const hasActiveFilters = Boolean(
    search.trim() || category !== 'all' || styleGroup !== 'all' || color !== 'all' || tier !== 'all'
  );

  const resetPaging = () => setVisibleCount(PAGE_SIZE);

  const resetAllFilters = () => {
    setSearch('');
    setCategory('all');
    setStyleGroup('all');
    setColor('all');
    setTier('all');
    resetPaging();
  };

  const handleUseTemplate = async (code: string) => {
    if (!user) {
      router.push('/login?mode=register');
      return;
    }
    setActionError('');
    setCreatingCode(code);
    try {
      const res = await apiFetch<{ wedding: WeddingItem }>('/api/weddings', {
        method: 'POST',
        body: JSON.stringify({ templateCode: code }),
      });
      router.push(`/builder/${res.wedding.id}`);
    } catch (err) {
      setActionError(err instanceof Error ? err.message : 'Không thể khởi tạo thiệp cưới, vui lòng thử lại.');
    } finally {
      setCreatingCode(null);
    }
  };

  return (
    <div className="min-h-dvh-safe bg-[#FAF7F3] text-[#141110]">
      <Navbar />
      <main id="main-content" className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        {/* Editorial Header */}
        <header className="mx-auto max-w-3xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#8B1E24]/20 bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-[0.2em] text-[#8B1E24]">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Bộ Sưu Tập 100 Mẫu Thiệp Cưới 2026
          </span>
          <h1 className="mt-4 font-serif-luxury text-3xl font-bold leading-tight text-[#141110] sm:text-5xl">
            Chọn Phong Cách Đám Cưới Của Riêng Bạn
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[#57534E] sm:text-base">
            Lọc nhanh theo tông màu, bố cục kiến trúc, truyền thống Á Đông hay concept độc lạ Gen Z
            — mọi mẫu đều hỗ trợ Lịch Trái Tim, nhạc cưới, hiệu ứng rơi &amp; VietQR.
          </p>
        </header>

        {/* Inline Action Error Alert */}
        {actionError && (
          <div
            role="alert"
            className="mt-6 flex items-center justify-between gap-3 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-900"
          >
            <span className="flex items-center gap-2">
              <AlertCircle className="h-4 w-4 shrink-0 text-red-700" aria-hidden="true" />
              {actionError}
            </span>
            <button
              type="button"
              onClick={() => setActionError('')}
              aria-label="Đóng thông báo lỗi"
              className="rounded-lg p-1 text-red-700 hover:bg-red-100"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        )}

        {/* Structured Filter Studio Panel */}
        <section
          aria-label="Bộ lọc kho mẫu thiệp"
          className="atelier-card mt-8 space-y-4 rounded-3xl p-4 sm:p-6"
        >
          {/* Row 1: Search + Category + Tier */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="relative w-full sm:w-80">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#57534E]"
                aria-hidden="true"
              />
              <input
                type="search"
                aria-label="Tìm kiếm mẫu thiệp cưới"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  resetPaging();
                }}
                placeholder="Tìm mẫu (VD: Đà Lạt, Nhật Bình, Spotify...)"
                className="atelier-input py-2 pl-10 pr-9 text-sm"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => {
                    setSearch('');
                    resetPaging();
                  }}
                  aria-label="Xóa từ khóa tìm kiếm"
                  className="absolute right-2.5 top-1/2 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-[#57534E] hover:bg-[#F4EFE9] hover:text-[#141110]"
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap gap-2" role="group" aria-label="Lọc theo danh mục">
              {CATEGORIES.map((c) => {
                const active = category === c.key;
                return (
                  <button
                    key={c.key}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      setCategory(c.key);
                      resetPaging();
                    }}
                    className={`min-h-[38px] whitespace-nowrap rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors duration-200 ${
                      active
                        ? 'bg-[#8B1E24] text-white shadow-xs'
                        : 'bg-[#F4EFE9] text-[#44403C] hover:bg-[#EAE1D8] hover:text-[#141110]'
                    }`}
                  >
                    {c.label}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap gap-1.5" role="group" aria-label="Lọc theo gói dịch vụ">
              {TIERS.map((t) => {
                const active = tier === t.key;
                return (
                  <button
                    key={t.key}
                    type="button"
                    aria-pressed={active}
                    onClick={() => {
                      setTier(t.key);
                      resetPaging();
                    }}
                    className={`min-h-[38px] whitespace-nowrap rounded-xl border px-3 py-1.5 text-xs font-semibold transition-colors duration-200 ${
                      active
                        ? 'border-[#1C1917] bg-[#1C1917] text-white'
                        : 'border-[#E5DDD4] bg-white text-[#44403C] hover:bg-[#F4EFE9]'
                    }`}
                  >
                    {t.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Row 2: 9 Distinct Layout Styles */}
          <div className="flex flex-wrap items-center gap-2 border-t border-[#EFE8E0] pt-4">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#57534E]">
              <SlidersHorizontal className="h-3.5 w-3.5 text-[#8B1E24]" aria-hidden="true" />
              Bố cục trang:
            </span>
            {STYLE_FILTER_LABELS.map((s) => {
              const active = styleGroup === s.key;
              return (
                <button
                  key={s.key}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setStyleGroup(s.key);
                    resetPaging();
                  }}
                  className={`min-h-[34px] whitespace-nowrap rounded-full border px-3 py-1 text-xs font-semibold transition-colors duration-200 ${
                    active
                      ? 'border-[#8B1E24] bg-[#8B1E24] text-white'
                      : 'border-[#E5DDD4] bg-white text-[#44403C] hover:bg-[#F4EFE9]'
                  }`}
                >
                  {s.label}
                </button>
              );
            })}
          </div>

          {/* Row 3: Color Swatch Filter Bar */}
          <div className="flex flex-wrap items-center gap-2 border-t border-[#EFE8E0] pt-4">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#57534E]">
              Tông màu:
            </span>
            {COLOR_FILTER_OPTIONS.map((c) => {
              const active = color === c.key;
              return (
                <button
                  key={c.key}
                  type="button"
                  aria-pressed={active}
                  onClick={() => {
                    setColor(c.key);
                    resetPaging();
                  }}
                  className={`inline-flex min-h-[34px] items-center gap-1.5 whitespace-nowrap rounded-full border px-3 py-1 text-xs font-semibold transition-colors duration-200 ${
                    active
                      ? 'border-[#1C1917] bg-[#1C1917] text-white'
                      : 'border-[#E5DDD4] bg-[#FAF7F3] text-[#44403C] hover:bg-[#F4EFE9]'
                  }`}
                >
                  <span
                    className="h-3 w-3 shrink-0 rounded-full border border-black/15"
                    style={{ background: c.swatch }}
                    aria-hidden="true"
                  />
                  {c.label}
                </button>
              );
            })}
          </div>
        </section>

        {/* Live Result Summary */}
        <div
          aria-live="polite"
          className="mt-6 flex flex-wrap items-center justify-between gap-3 text-xs text-[#57534E]"
        >
          <span className="tabular-nums">
            Đang hiển thị <strong className="text-[#141110]">{displayed.length}</strong> /{' '}
            <strong className="text-[#141110]">{filtered.length}</strong> mẫu phù hợp (tổng kho 100
            mẫu)
          </span>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetAllFilters}
              className="inline-flex items-center gap-1.5 rounded-full border border-[#8B1E24]/25 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#8B1E24] transition-colors hover:bg-[#FDF6F6]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Xóa toàn bộ bộ lọc
            </button>
          )}
        </div>

        {/* Empty State or Template Grid */}
        {filtered.length === 0 ? (
          <div className="atelier-card mt-8 rounded-3xl border-dashed p-12 text-center">
            <Search className="mx-auto h-10 w-10 text-[#A89F96]" aria-hidden="true" />
            <h2 className="mt-4 font-serif-luxury text-xl font-bold text-[#141110]">
              Chưa tìm thấy mẫu phù hợp
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-[#57534E]">
              Thử đổi tông màu, mở rộng danh mục hoặc xóa bớt bộ lọc để xem trọn bộ 100 mẫu thiệp
              cưới 2026 nhé.
            </p>
            <button
              type="button"
              onClick={resetAllFilters}
              className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#8B1E24] px-6 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#6E151B]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Xem lại tất cả 100 mẫu
            </button>
          </div>
        ) : (
          <>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {displayed.map((tpl) => (
                <article
                  key={tpl.code}
                  className="atelier-card atelier-card-hover group flex flex-col overflow-hidden rounded-3xl"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-[#EFE8E0]">
                    <TemplateMiniPreview
                      code={tpl.code}
                      name={tpl.name}
                      thumbnailUrl={tpl.thumbnailUrl}
                      theme={tpl.theme}
                    />
                    <div className="absolute left-3 top-3 z-20 flex items-center gap-1.5">
                      <span className="tabular-nums rounded-full border border-black/5 bg-white/95 px-2.5 py-0.5 text-[10px] font-bold text-[#141110] shadow-xs">
                        #{String(tpl.id).padStart(2, '0')} • {tpl.categoryLabel}
                      </span>
                    </div>
                    <span
                      className={`absolute right-3 top-3 z-20 inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase shadow-xs ${
                        tpl.isLimited
                          ? 'bg-gradient-to-r from-amber-300 to-yellow-500 text-[#1C1917] ring-2 ring-white/80'
                          : tpl.tier === 'pro'
                          ? 'bg-[#F5D79E] text-[#2A0B0E]'
                          : tpl.tier === 'free'
                          ? 'bg-[#047857] text-white'
                          : 'bg-[#1C1917] text-white'
                      }`}
                    >
                      {tpl.isLimited && <Crown className="h-3 w-3" aria-hidden="true" />}
                      {tpl.isLimited ? 'LIMITED' : tpl.tier}
                    </span>
                    {tpl.theme && (
                      <span
                        className="absolute bottom-2.5 left-3 z-20 h-4 w-4 rounded-full border-2 border-white shadow-sm"
                        style={{ backgroundColor: tpl.theme.primaryColor }}
                        title="Màu chủ đạo của mẫu"
                        aria-hidden="true"
                      />
                    )}
                  </div>

                  <div className="flex flex-1 flex-col p-4">
                    <Link href={`/mau-thiep/${tpl.code}`} className="group/title">
                      <h2 className="line-clamp-2 font-serif-luxury text-base font-bold text-[#141110] transition-colors duration-200 group-hover/title:text-[#8B1E24]">
                        {tpl.name}
                      </h2>
                    </Link>
                    <p className="mt-1.5 flex-1 line-clamp-2 text-xs leading-relaxed text-[#57534E]">
                      {tpl.description}
                    </p>
                    <div className="mt-4 grid grid-cols-2 gap-2">
                      <Link
                        href={`/${tpl.previewSlug}?g=hoang-nam`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center justify-center gap-1 rounded-xl border border-[#D4C8BC] bg-white px-2.5 py-2 text-xs font-semibold text-[#141110] transition-colors duration-200 hover:bg-[#F4EFE9]"
                      >
                        <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>Xem Demo</span>
                      </Link>
                      <button
                        type="button"
                        disabled={creatingCode === tpl.code}
                        onClick={() => handleUseTemplate(tpl.code)}
                        className="inline-flex min-h-[40px] items-center justify-center gap-1 rounded-xl bg-[#8B1E24] px-2.5 py-2 text-xs font-semibold text-white transition-colors duration-200 hover:bg-[#6E151B] disabled:opacity-60"
                      >
                        <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{creatingCode === tpl.code ? 'Đang tạo...' : 'Dùng mẫu'}</span>
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {visibleCount < filtered.length && (
              <div className="mt-10 text-center">
                <button
                  type="button"
                  onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                  className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#D4C8BC] bg-white px-8 py-3 text-sm font-semibold text-[#141110] shadow-xs transition-colors duration-200 hover:border-[#8B1E24] hover:text-[#8B1E24]"
                >
                  <span className="tabular-nums">
                    Xem thêm mẫu ({filtered.length - visibleCount} mẫu còn lại)
                  </span>
                </button>
              </div>
            )}
          </>
        )}
      </main>
      <Footer />
    </div>
  );
}
