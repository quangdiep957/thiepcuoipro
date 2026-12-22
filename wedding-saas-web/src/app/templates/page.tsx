'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ExternalLink, Search, Sparkles } from 'lucide-react';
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

const PAGE_SIZE = 24;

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

  const resetPaging = () => setVisibleCount(PAGE_SIZE);

  const handleUseTemplate = async (code: string) => {
    if (!user) {
      router.push('/login?mode=register');
      return;
    }
    setCreatingCode(code);
    try {
      const res = await apiFetch<{ wedding: WeddingItem }>('/api/weddings', {
        method: 'POST',
        body: JSON.stringify({ templateCode: code }),
      });
      router.push(`/builder/${res.wedding.id}`);
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Không thể tạo thiệp');
    } finally {
      setCreatingCode(null);
    }
  };

  return (
    <div className="min-h-dvh-safe bg-[#faf7f5]">
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#8B1E24]">
            Bộ Sưu Tập 100 Mẫu Thiệp Cưới 2026
          </span>
          <h1 className="mt-2 font-serif-luxury text-3xl font-bold text-stone-950 sm:text-5xl">
            Chọn Phong Cách Đám Cưới Của Riêng Bạn
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-stone-600">
            Lọc nhanh theo tông màu, phong cách truyền thống, tối giản Hàn Quốc, sân vườn Đà Lạt hay
            concept độc lạ — mọi mẫu đều hỗ trợ Lịch Trái Tim, nhạc cưới, hiệu ứng rơi &amp; VietQR.
          </p>
        </div>

        {/* Rich ChungDoi-style Filter Panel */}
        <div className="mt-8 space-y-4 rounded-3xl border border-stone-200 bg-white p-4 shadow-xs sm:p-5">
          {/* Search + Category + Tier */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="relative w-full sm:w-72">
              <Search className="absolute left-3.5 top-2.5 h-4 w-4 text-stone-500" aria-hidden="true" />
              <input
                type="search"
                aria-label="Tìm kiếm mẫu thiệp cưới"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  resetPaging();
                }}
                placeholder="Tìm mẫu (VD: Đà Lạt, Nhật Bình, Spotify...)"
                className="w-full rounded-xl border border-stone-300 py-2 pl-10 pr-3 text-xs text-stone-900 focus:border-[#8B1E24] focus-visible:ring-2 focus-visible:ring-[#8B1E24]/30"
              />
            </div>

            <div className="flex flex-wrap gap-1.5">
              {CATEGORIES.map((c) => (
                <button
                  key={c.key}
                  type="button"
                  onClick={() => {
                    setCategory(c.key);
                    resetPaging();
                  }}
                  className={`rounded-xl px-3 py-2 text-xs font-semibold transition ${
                    category === c.key
                      ? 'bg-[#8B1E24] text-white'
                      : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>

            <div className="flex gap-1.5">
              {TIERS.map((t) => (
                <button
                  key={t.key}
                  type="button"
                  onClick={() => {
                    setTier(t.key);
                    resetPaging();
                  }}
                  className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                    tier === t.key
                      ? 'bg-stone-900 text-white'
                      : 'border border-stone-200 bg-white text-stone-600 hover:bg-stone-50'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>

          {/* Architectural Style Filter Bar (9 Distinct Page Layouts) */}
          <div className="flex flex-wrap items-center gap-1.5 border-t border-stone-100 pt-3.5">
            <span className="text-[11px] font-bold uppercase tracking-wider text-stone-600 mr-1">
              Bố cục trang:
            </span>
            {STYLE_FILTER_LABELS.map((s) => {
              const active = styleGroup === s.key;
              return (
                <button
                  key={s.key}
                  type="button"
                  onClick={() => {
                    setStyleGroup(s.key);
                    resetPaging();
                  }}
                  className={`rounded-full border px-3 py-1 text-xs font-semibold transition ${
                    active
                      ? 'border-[#8B1E24] bg-[#8B1E24] text-white'
                      : 'border-stone-200 bg-white text-stone-700 hover:bg-stone-50'
                  }`}
                >
                  {s.label}
                </button>
              );
            })}
          </div>

          {/* Color Swatch Filter Bar */}
          <div className="flex flex-wrap items-center gap-2 border-t border-stone-100 pt-3.5">
            <span className="text-[11px] font-bold uppercase tracking-wider text-stone-600">
              Lọc theo màu:
            </span>
            {COLOR_FILTER_OPTIONS.map((c) => {
              const active = color === c.key;
              return (
                <button
                  key={c.key}
                  type="button"
                  onClick={() => {
                    setColor(c.key);
                    resetPaging();
                  }}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold transition ${
                    active
                      ? 'border-stone-900 bg-stone-900 text-white'
                      : 'border-stone-200 bg-stone-50 text-stone-700 hover:bg-stone-100'
                  }`}
                >
                  <span
                    className="h-3 w-3 rounded-full border border-black/15"
                    style={{ background: c.swatch }}
                  />
                  {c.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Result Count */}
        <div className="mt-6 flex items-center justify-between text-xs text-stone-600">
          <span>
            Đang hiển thị <strong>{displayed.length}</strong> / <strong>{filtered.length}</strong> mẫu
            phù hợp (tổng kho 100 mẫu)
          </span>
          {(search || category !== 'all' || styleGroup !== 'all' || color !== 'all' || tier !== 'all') && (
            <button
              type="button"
              onClick={() => {
                setSearch('');
                setCategory('all');
                setStyleGroup('all');
                setColor('all');
                setTier('all');
                resetPaging();
              }}
              className="font-semibold text-[#8B1E24] hover:underline"
            >
              Xóa bộ lọc
            </button>
          )}
        </div>

        {filtered.length === 0 ? (
          <div className="mt-10 rounded-3xl border border-dashed border-stone-300 bg-white p-12 text-center">
            <p className="text-sm text-stone-500">
              Không tìm thấy mẫu phù hợp với bộ lọc hiện tại. Thử chọn màu hoặc từ khóa khác nhé!
            </p>
          </div>
        ) : (
          <>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {displayed.map((tpl) => (
                <div
                  key={tpl.code}
                  className="group flex flex-col overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-xs transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-stone-200">
                    <TemplateMiniPreview
                      code={tpl.code}
                      name={tpl.name}
                      thumbnailUrl={tpl.thumbnailUrl}
                      theme={tpl.theme}
                    />
                    <div className="absolute left-3 top-3 z-20 flex items-center gap-1.5">
                      <span className="rounded-full bg-white/90 px-2.5 py-0.5 text-[10px] font-bold text-stone-800 backdrop-blur-xs shadow-xs">
                        #{String(tpl.id).padStart(2, '0')} • {tpl.categoryLabel}
                      </span>
                    </div>
                    <span
                      className={`absolute right-3 top-3 z-20 rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase shadow-xs ${
                        tpl.isLimited
                          ? 'bg-gradient-to-r from-amber-300 to-yellow-500 text-stone-950 ring-2 ring-white/80'
                          : tpl.tier === 'pro'
                          ? 'bg-amber-400 text-stone-950'
                          : tpl.tier === 'free'
                          ? 'bg-emerald-700 text-white'
                          : 'bg-stone-900 text-white'
                      }`}
                    >
                      {tpl.isLimited ? '★ LIMITED' : tpl.tier}
                    </span>
                    {tpl.theme && (
                      <span
                        className="absolute bottom-2.5 left-3 h-4 w-4 rounded-full border-2 border-white shadow-sm"
                        style={{ backgroundColor: tpl.theme.primaryColor }}
                        title="Màu chủ đạo"
                      />
                    )}
                  </div>

                  <div className="flex flex-1 flex-col p-4">
                    <Link href={`/mau-thiep/${tpl.code}`}>
                      <h2 className="line-clamp-2 font-serif-luxury text-base font-bold text-stone-900 group-hover:text-[#8B1E24] transition">
                        {tpl.name}
                      </h2>
                    </Link>
                    <p className="mt-1.5 flex-1 line-clamp-2 text-xs leading-relaxed text-stone-600">
                      {tpl.description}
                    </p>
                    <div className="mt-4 grid grid-cols-2 gap-2">
                      <Link
                        href={`/${tpl.previewSlug}?g=hoang-nam`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1 rounded-xl border border-stone-300 px-2.5 py-2 text-xs font-semibold text-stone-800 hover:bg-stone-50"
                      >
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        Xem Demo
                      </Link>
                      <button
                        type="button"
                        disabled={creatingCode === tpl.code}
                        onClick={() => handleUseTemplate(tpl.code)}
                        className="inline-flex items-center justify-center gap-1 rounded-xl bg-[#8B1E24] px-2.5 py-2 text-xs font-semibold text-white hover:bg-[#70161b] disabled:opacity-60"
                      >
                        <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                        {creatingCode === tpl.code ? 'Đang tạo...' : 'Dùng mẫu'}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {visibleCount < filtered.length && (
              <div className="mt-10 text-center">
                <button
                  type="button"
                  onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                  className="inline-flex items-center gap-2 rounded-full border border-stone-300 bg-white px-8 py-3 text-sm font-bold text-stone-900 shadow-xs hover:bg-stone-50 transition"
                >
                  Xem thêm mẫu ({filtered.length - visibleCount} mẫu còn lại)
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
