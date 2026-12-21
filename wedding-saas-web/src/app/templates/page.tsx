'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ExternalLink, Sparkles } from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { apiFetch } from '@/lib/api';
import { useAuth } from '@/lib/auth';
import { TemplateItem, WeddingItem } from '@/lib/types';

const CATEGORIES = [
  { key: 'all', label: 'Tất cả mẫu' },
  { key: 'interactive', label: 'Hiệu ứng mở thiệp' },
  { key: 'traditional', label: 'Truyền thống VN' },
  { key: 'modern', label: 'Hiện đại / Hàn Quốc' },
  { key: 'concept', label: 'Concept độc lạ' },
];

const TIERS = [
  { key: 'all', label: 'Mọi gói' },
  { key: 'free', label: 'Free' },
  { key: 'basic', label: 'Basic' },
  { key: 'pro', label: 'Pro' },
];

export default function TemplatesPage() {
  const router = useRouter();
  const { user } = useAuth();
  const [templates, setTemplates] = useState<TemplateItem[]>([]);
  const [category, setCategory] = useState('all');
  const [tier, setTier] = useState('all');
  const [loading, setLoading] = useState(true);
  const [creatingCode, setCreatingCode] = useState<string | null>(null);

  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams();
    if (category !== 'all') params.set('category', category);
    if (tier !== 'all') params.set('tier', tier);
    apiFetch<{ templates: TemplateItem[] }>(`/api/templates?${params.toString()}`, { token: null })
      .then((res) => setTemplates(res.templates))
      .finally(() => setLoading(false));
  }, [category, tier]);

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
      <main className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="text-center">
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#8B1E24]">
            Kho Mẫu Thiệp Cưới 2026
          </span>
          <h1 className="mt-2 font-serif-luxury text-3xl font-bold text-stone-950 sm:text-4xl">
            Chọn Phong Cách Đám Cưới Của Riêng Bạn
          </h1>
        </div>

        {/* Filters */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-stone-200 bg-white p-3.5">
          <div className="flex flex-wrap gap-1.5">
            {CATEGORIES.map((c) => (
              <button
                key={c.key}
                type="button"
                onClick={() => setCategory(c.key)}
                className={`rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                  category === c.key
                    ? 'bg-[#8B1E24] text-white'
                    : 'text-stone-600 hover:bg-stone-100'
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
                onClick={() => setTier(t.key)}
                className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                  tier === t.key
                    ? 'bg-stone-900 text-white'
                    : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-80 animate-pulse rounded-3xl bg-stone-200/70" />
            ))}
          </div>
        ) : (
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {templates.map((tpl) => (
              <div
                key={tpl.code}
                className="flex flex-col overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-xs transition hover:shadow-lg"
              >
                <div className="relative aspect-[4/3] bg-stone-200">
                  {tpl.thumbnailUrl && (
                    <img
                      src={tpl.thumbnailUrl}
                      alt={tpl.name}
                      className="h-full w-full object-cover"
                    />
                  )}
                  <span
                    className={`absolute right-3.5 top-3.5 rounded-full px-3 py-1 text-[10px] font-bold uppercase ${
                      tpl.tier === 'pro'
                        ? 'bg-amber-400 text-stone-950'
                        : tpl.tier === 'free'
                        ? 'bg-emerald-500 text-white'
                        : 'bg-stone-900 text-white'
                    }`}
                  >
                    {tpl.tier}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <h2 className="font-serif-luxury text-lg font-bold text-stone-900">{tpl.name}</h2>
                  <p className="mt-1.5 flex-1 text-xs leading-relaxed text-stone-500">
                    {tpl.description}
                  </p>
                  <div className="mt-5 grid grid-cols-2 gap-2.5">
                    <Link
                      href={`/${tpl.previewSlug || 'demo-wax-seal-red'}?g=hoang-nam`}
                      target="_blank"
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-stone-300 px-3 py-2.5 text-xs font-semibold text-stone-800 hover:bg-stone-50"
                    >
                      <ExternalLink className="h-3.5 w-3.5" />
                      Xem Demo
                    </Link>
                    <button
                      type="button"
                      disabled={creatingCode === tpl.code}
                      onClick={() => handleUseTemplate(tpl.code)}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#8B1E24] px-3 py-2.5 text-xs font-semibold text-white hover:bg-[#70161b] disabled:opacity-60"
                    >
                      <Sparkles className="h-3.5 w-3.5" />
                      {creatingCode === tpl.code ? 'Đang tạo...' : 'Tạo thiệp ngay'}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
