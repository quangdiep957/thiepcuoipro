'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  AlertCircle,
  Check,
  Copy,
  Crown,
  ExternalLink,
  Eye,
  HeartHandshake,
  MessageSquareHeart,
  Pencil,
  Plus,
  Sparkles,
  Trash2,
  Unlock,
  Users,
  X,
} from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { apiFetch } from '@/lib/api';
import { useAuth } from '@/lib/auth';
import { TemplateItem, WeddingItem } from '@/lib/types';

export default function DashboardPage() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const [weddings, setWeddings] = useState<WeddingItem[]>([]);
  const [templates, setTemplates] = useState<TemplateItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [pendingDelete, setPendingDelete] = useState<WeddingItem | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [selectedTpl, setSelectedTpl] = useState('wax-seal-red');
  const [groomName, setGroomName] = useState('');
  const [brideName, setBrideName] = useState('');
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ type: 'error' | 'success'; text: string } | null>(
    null
  );

  useEffect(() => {
    if (!authLoading && !user) {
      router.replace('/login');
      return;
    }
    if (!user) return;

    Promise.all([
      apiFetch<{ weddings: WeddingItem[] }>('/api/weddings'),
      apiFetch<{ templates: TemplateItem[] }>(
        user.role === 'admin' ? '/api/templates?includeInactive=true' : '/api/templates'
      ),
    ])
      .then(([wRes, tRes]) => {
        setWeddings(wRes.weddings);
        setTemplates(tRes.templates);
        if (tRes.templates[0]) setSelectedTpl(tRes.templates[0].code);
      })
      .catch((err) => {
        setFeedback({
          type: 'error',
          text: err instanceof Error ? err.message : 'Không thể tải danh sách thiệp cưới.',
        });
      })
      .finally(() => setLoading(false));
  }, [authLoading, user, router]);

  useEffect(() => {
    if (!showCreateModal && !pendingDelete) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setShowCreateModal(false);
        setPendingDelete(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [showCreateModal, pendingDelete]);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setCreating(true);
    setFeedback(null);
    try {
      const res = await apiFetch<{ wedding: WeddingItem }>('/api/weddings', {
        method: 'POST',
        body: JSON.stringify({
          templateCode: selectedTpl,
          groomName: groomName.trim() || undefined,
          brideName: brideName.trim() || undefined,
        }),
      });
      setShowCreateModal(false);
      router.push(`/builder/${res.wedding.id}`);
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Không thể tạo thiệp mới.',
      });
    } finally {
      setCreating(false);
    }
  };

  const confirmDelete = async () => {
    if (!pendingDelete) return;
    setDeleting(true);
    setFeedback(null);
    try {
      await apiFetch(`/api/weddings/${pendingDelete.id}`, { method: 'DELETE' });
      setWeddings((prev) => prev.filter((w) => w.id !== pendingDelete.id));
      setFeedback({ type: 'success', text: `Đã xóa thiệp /${pendingDelete.slug}.` });
      setPendingDelete(null);
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Xóa thiệp thất bại.',
      });
    } finally {
      setDeleting(false);
    }
  };

  const handleAdminUnlock = async (id: number) => {
    setFeedback(null);
    try {
      const res = await apiFetch<{ wedding: WeddingItem }>(`/api/weddings/${id}`, {
        method: 'PATCH',
        body: JSON.stringify({ unlockFull: true }),
      });
      setWeddings((prev) => prev.map((w) => (w.id === id ? res.wedding : w)));
      setFeedback({ type: 'success', text: 'Đã mở khóa gói Pro vĩnh viễn.' });
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Không thể mở khóa thiệp.',
      });
    }
  };

  const copyLink = (slug: string) => {
    const url = `${window.location.origin}/${slug}`;
    navigator.clipboard?.writeText(url);
    setCopiedSlug(slug);
    setTimeout(() => setCopiedSlug(null), 2000);
  };

  const planBadge = (plan: string) => {
    if (plan === 'pro') {
      return {
        label: 'Gói PRO',
        cls: 'border-amber-300 bg-amber-100 text-amber-950',
        icon: <Crown className="h-3 w-3 shrink-0" aria-hidden="true" />,
      };
    }
    if (plan === 'basic') {
      return {
        label: 'Gói BASIC',
        cls: 'border-emerald-300 bg-emerald-100 text-emerald-950',
        icon: <Check className="h-3 w-3 shrink-0" aria-hidden="true" />,
      };
    }
    return {
      label: 'Dùng thử',
      cls: 'border-[#D4C8BC] bg-white/95 text-[#44403C]',
      icon: <Sparkles className="h-3 w-3 shrink-0" aria-hidden="true" />,
    };
  };

  const totalViews = weddings.reduce((acc, w) => acc + (w.viewCount ?? 0), 0);
  const totalGuests = weddings.reduce((acc, w) => acc + (w.counts?.guests ?? 0), 0);
  const totalRsvps = weddings.reduce((acc, w) => acc + (w.counts?.rsvps ?? 0), 0);

  return (
    <div className="min-h-dvh-safe bg-[#FAF7F3] text-[#141110]">
      <Navbar />
      <main id="main-content" className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
        {/* Workspace Header */}
        <header className="flex flex-wrap items-end justify-between gap-4 border-b border-[#E5DDD4] pb-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#8B1E24]">
              Không Gian Quản Lý Thiệp
            </span>
            <h1 className="mt-1 font-serif-luxury text-3xl font-bold text-[#141110]">
              Thiệp Cưới Của Tôi
            </h1>
            <p className="mt-1 text-sm text-[#57534E]">
              Xin chào <strong className="text-[#141110]">{user?.fullName || user?.email}</strong>{' '}
              — chỉnh sửa nội dung, tạo link cá nhân hóa và theo dõi RSVP tại đây.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowCreateModal(true)}
            className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#8B1E24] px-6 py-2.5 text-sm font-semibold text-white shadow-[0_10px_24px_-10px_rgba(139,30,36,0.55)] transition-colors duration-200 hover:bg-[#6E151B]"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            Tạo thiệp cưới mới
          </button>
        </header>

        {/* Feedback Banner */}
        {feedback && (
          <div
            role={feedback.type === 'error' ? 'alert' : 'status'}
            className={`mt-5 flex items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-xs font-medium ${
              feedback.type === 'error'
                ? 'border-red-200 bg-red-50 text-red-900'
                : 'border-emerald-200 bg-emerald-50 text-emerald-900'
            }`}
          >
            <span className="flex items-center gap-2">
              {feedback.type === 'error' ? (
                <AlertCircle className="h-4 w-4 shrink-0 text-red-700" aria-hidden="true" />
              ) : (
                <Check className="h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />
              )}
              {feedback.text}
            </span>
            <button
              type="button"
              onClick={() => setFeedback(null)}
              aria-label="Đóng thông báo"
              className="rounded-lg p-1 hover:bg-black/5"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        )}

        {/* Quick Workspace KPI Summary */}
        {!loading && weddings.length > 0 && (
          <section aria-label="Tổng quan nhanh" className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {[
              { label: 'Tổng số thiệp', value: weddings.length, icon: <HeartHandshake className="h-4 w-4 text-[#8B1E24]" aria-hidden="true" /> },
              { label: 'Tổng lượt xem', value: totalViews, icon: <Eye className="h-4 w-4 text-[#57534E]" aria-hidden="true" /> },
              { label: 'Khách mời (?g=)', value: totalGuests, icon: <Users className="h-4 w-4 text-sky-700" aria-hidden="true" /> },
              { label: 'Lượt RSVP & chúc', value: totalRsvps, icon: <MessageSquareHeart className="h-4 w-4 text-[#047857]" aria-hidden="true" /> },
            ].map((kpi) => (
              <div key={kpi.label} className="atelier-card rounded-2xl p-4 sm:p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#57534E]">{kpi.label}</span>
                  {kpi.icon}
                </div>
                <p className="tabular-nums mt-2 font-serif-luxury text-2xl font-bold text-[#141110] sm:text-3xl">
                  {kpi.value}
                </p>
              </div>
            ))}
          </section>
        )}

        {/* Content Grid */}
        {loading ? (
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="h-80 animate-pulse rounded-3xl border border-[#E5DDD4] bg-white/70"
              />
            ))}
          </div>
        ) : weddings.length === 0 ? (
          <div className="atelier-card mt-10 rounded-3xl border-dashed p-12 text-center">
            <span className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FDF6F6] text-[#8B1E24]">
              <HeartHandshake className="h-7 w-7" aria-hidden="true" />
            </span>
            <h2 className="mt-4 font-serif-luxury text-2xl font-bold text-[#141110]">
              Bạn chưa có thiệp cưới nào
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm text-[#57534E]">
              Chọn ngay 1 trong 100 mẫu thiệp &amp; concept độc lạ 2026 và trải nghiệm trình thiết kế
              miễn phí trong 3 phút.
            </p>
            <button
              type="button"
              onClick={() => setShowCreateModal(true)}
              className="mt-6 inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#8B1E24] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#6E151B]"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              Tạo thiệp đầu tiên
            </button>
          </div>
        ) : (
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {weddings.map((w) => {
              const badge = planBadge(w.planType);
              return (
                <article
                  key={w.id}
                  className="atelier-card atelier-card-hover flex flex-col overflow-hidden rounded-3xl"
                >
                  <div className="relative h-48 bg-[#EFE8E0]">
                    <img
                      src={w.weddingData.media.coverImage}
                      alt={`Ảnh bìa thiệp ${w.weddingData.couple.groom.shortName} & ${w.weddingData.couple.bride.shortName}`}
                      className="h-full w-full object-cover"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-black/25"
                      aria-hidden="true"
                    />
                    <span
                      className={`absolute left-3.5 top-3.5 inline-flex items-center gap-1 rounded-full border px-3 py-1 text-[11px] font-bold ${badge.cls}`}
                    >
                      {badge.icon}
                      {badge.label}
                    </span>
                    <div className="absolute bottom-3.5 left-4 right-4 text-white">
                      <h2 className="font-serif-luxury text-lg font-bold">
                        {w.weddingData.couple.groom.shortName} &amp;{' '}
                        {w.weddingData.couple.bride.shortName}
                      </h2>
                      <p className="truncate text-xs text-white/85">{w.template.name}</p>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    {/* Slug & Copy */}
                    <div className="flex items-center justify-between gap-2 rounded-xl border border-[#EFE8E0] bg-[#FAF7F3] px-3 py-1.5 text-xs">
                      <span className="min-w-0 truncate font-mono text-[#44403C]">/{w.slug}</span>
                      <div className="flex shrink-0 items-center gap-1">
                        <button
                          type="button"
                          onClick={() => copyLink(w.slug)}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[#57534E] transition-colors hover:bg-white hover:text-[#141110]"
                          title="Sao chép đường dẫn thiệp"
                          aria-label={`Sao chép link /${w.slug}`}
                        >
                          {copiedSlug === w.slug ? (
                            <Check className="h-3.5 w-3.5 text-[#047857]" aria-hidden="true" />
                          ) : (
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          )}
                        </button>
                        <Link
                          href={`/${w.slug}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[#57534E] transition-colors hover:bg-white hover:text-[#141110]"
                          title="Mở xem thiệp thực tế"
                          aria-label={`Mở thiệp /${w.slug} ở tab mới`}
                        >
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      </div>
                    </div>

                    {/* Stats */}
                    <div className="mt-4 grid grid-cols-3 gap-2 text-center">
                      <div className="rounded-xl bg-[#FAF7F3] py-2.5">
                        <p className="tabular-nums flex items-center justify-center gap-1 text-xs font-bold text-[#141110]">
                          <Eye className="h-3.5 w-3.5 text-[#57534E]" aria-hidden="true" />
                          {w.viewCount}
                        </p>
                        <p className="mt-0.5 text-[10px] text-[#57534E]">Lượt xem</p>
                      </div>
                      <div className="rounded-xl bg-[#FAF7F3] py-2.5">
                        <p className="tabular-nums flex items-center justify-center gap-1 text-xs font-bold text-[#141110]">
                          <Users className="h-3.5 w-3.5 text-[#57534E]" aria-hidden="true" />
                          {w.counts?.guests ?? 0}
                        </p>
                        <p className="mt-0.5 text-[10px] text-[#57534E]">Khách mời</p>
                      </div>
                      <div className="rounded-xl bg-[#FAF7F3] py-2.5">
                        <p className="tabular-nums flex items-center justify-center gap-1 text-xs font-bold text-[#141110]">
                          <MessageSquareHeart
                            className="h-3.5 w-3.5 text-[#57534E]"
                            aria-hidden="true"
                          />
                          {w.counts?.rsvps ?? 0}
                        </p>
                        <p className="mt-0.5 text-[10px] text-[#57534E]">RSVP</p>
                      </div>
                    </div>

                    {w.expiresAt && (
                      <p className="mt-3 text-[11px] text-[#57534E]">
                        Hạn lưu trữ đến:{' '}
                        <strong className="tabular-nums text-[#141110]">
                          {new Date(w.expiresAt).toLocaleDateString('vi-VN')}
                        </strong>
                      </p>
                    )}

                    {/* Actions */}
                    <div className="mt-5 grid grid-cols-2 gap-2 pt-1">
                      <Link
                        href={`/builder/${w.id}`}
                        className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl bg-[#1C1917] px-3 py-2 text-xs font-semibold text-white transition-colors duration-200 hover:bg-[#2E2926]"
                      >
                        <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                        Chỉnh sửa
                      </Link>
                      <Link
                        href={`/weddings/${w.id}/guests`}
                        className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl border border-[#D4C8BC] bg-white px-3 py-2 text-xs font-semibold text-[#141110] transition-colors duration-200 hover:bg-[#F4EFE9]"
                      >
                        <Users className="h-3.5 w-3.5" aria-hidden="true" />
                        Khách (?g=)
                      </Link>
                      <Link
                        href={`/weddings/${w.id}/rsvps`}
                        className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl border border-[#D4C8BC] bg-white px-3 py-2 text-xs font-semibold text-[#141110] transition-colors duration-200 hover:bg-[#F4EFE9]"
                      >
                        <MessageSquareHeart className="h-3.5 w-3.5" aria-hidden="true" />
                        RSVP &amp; Excel
                      </Link>
                      {w.planType === 'trial' ? (
                        user?.role === 'admin' ? (
                          <button
                            type="button"
                            onClick={() => handleAdminUnlock(w.id)}
                            className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl bg-amber-400 px-3 py-2 text-xs font-bold text-[#1C1917] transition-colors hover:bg-amber-300"
                          >
                            <Unlock className="h-3.5 w-3.5" aria-hidden="true" />
                            Mở khóa Pro
                          </button>
                        ) : (
                          <Link
                            href={`/checkout/${w.id}`}
                            className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl bg-[#8B1E24] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#6E151B]"
                          >
                            <Crown className="h-3.5 w-3.5" aria-hidden="true" />
                            Nâng cấp
                          </Link>
                        )
                      ) : (
                        <button
                          type="button"
                          onClick={() => setPendingDelete(w)}
                          className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-semibold text-red-800 transition-colors hover:bg-red-100"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          Xóa thiệp
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </main>

      {/* Accessible Create Wedding Modal */}
      {showCreateModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
          onClick={() => setShowCreateModal(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="create-wedding-title"
            className="max-h-[90dvh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-[#E5DDD4] bg-white p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2
                  id="create-wedding-title"
                  className="font-serif-luxury text-2xl font-bold text-[#141110]"
                >
                  Tạo Thiệp Cưới Mới
                </h2>
                <p className="mt-1 text-sm text-[#57534E]">
                  Chọn mẫu yêu thích — bạn vẫn có thể đổi mẫu bất cứ lúc nào trong trình chỉnh sửa.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowCreateModal(false)}
                aria-label="Đóng hộp thoại tạo thiệp"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-[#57534E] hover:bg-[#F4EFE9] hover:text-[#141110]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <form onSubmit={handleCreate} className="mt-6 space-y-5">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="create-groom" className="block text-xs font-semibold text-[#141110]">
                    Tên Chú Rể
                  </label>
                  <input
                    id="create-groom"
                    type="text"
                    value={groomName}
                    onChange={(e) => setGroomName(e.target.value)}
                    placeholder="Nguyễn Minh Tuấn"
                    className="atelier-input mt-1.5 px-3.5 py-2.5"
                  />
                </div>
                <div>
                  <label htmlFor="create-bride" className="block text-xs font-semibold text-[#141110]">
                    Tên Cô Dâu
                  </label>
                  <input
                    id="create-bride"
                    type="text"
                    value={brideName}
                    onChange={(e) => setBrideName(e.target.value)}
                    placeholder="Trần Thu Hà"
                    className="atelier-input mt-1.5 px-3.5 py-2.5"
                  />
                </div>
              </div>

              <fieldset>
                <legend className="block text-xs font-semibold text-[#141110]">
                  Chọn mẫu thiệp khởi đầu
                </legend>
                <div className="mt-2 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {templates.map((t) => {
                    const selected = selectedTpl === t.code;
                    return (
                      <button
                        key={t.code}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => setSelectedTpl(t.code)}
                        className={`overflow-hidden rounded-2xl border-2 text-left transition-colors ${
                          selected
                            ? 'border-[#8B1E24] ring-2 ring-[#8B1E24]/20'
                            : 'border-[#E5DDD4] hover:border-[#D4C8BC]'
                        }`}
                      >
                        <div className="h-24 bg-[#EFE8E0]">
                          {t.thumbnailUrl && (
                            <img
                              src={t.thumbnailUrl}
                              alt={t.name}
                              className="h-full w-full object-cover"
                            />
                          )}
                        </div>
                        <div className="p-2.5">
                          <span className="inline-block rounded bg-[#F4EFE9] px-1.5 py-0.5 text-[10px] font-bold uppercase text-[#57534E]">
                            {t.tier}
                          </span>
                          <p className="mt-1 line-clamp-2 text-xs font-semibold text-[#141110]">
                            {t.name}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </fieldset>

              <div className="flex justify-end gap-3 border-t border-[#EFE8E0] pt-4">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="min-h-[44px] rounded-xl border border-[#D4C8BC] bg-white px-5 py-2.5 text-sm font-medium text-[#44403C] hover:bg-[#F4EFE9]"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  disabled={creating}
                  className="min-h-[44px] rounded-xl bg-[#8B1E24] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#6E151B] disabled:opacity-60"
                >
                  {creating ? 'Đang khởi tạo...' : 'Mở trình thiết kế'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Accessible Delete Confirmation Dialog */}
      {pendingDelete && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
          onClick={() => setPendingDelete(null)}
        >
          <div
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="delete-wedding-title"
            aria-describedby="delete-wedding-desc"
            className="w-full max-w-md rounded-3xl border border-[#E5DDD4] bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 id="delete-wedding-title" className="font-serif-luxury text-xl font-bold text-[#141110]">
              Xác nhận xóa thiệp cưới?
            </h2>
            <p id="delete-wedding-desc" className="mt-2 text-sm leading-relaxed text-[#57534E]">
              Thiệp <strong className="font-mono text-[#141110]">/{pendingDelete.slug}</strong> cùng
              toàn bộ danh sách khách mời và dữ liệu RSVP sẽ bị xóa vĩnh viễn.
            </p>
            <div className="mt-6 flex justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setPendingDelete(null)}
                className="min-h-[42px] rounded-xl border border-[#D4C8BC] bg-white px-4 py-2 text-xs font-semibold text-[#44403C] hover:bg-[#F4EFE9]"
              >
                Giữ lại thiệp
              </button>
              <button
                type="button"
                disabled={deleting}
                onClick={confirmDelete}
                className="min-h-[42px] rounded-xl bg-[#B91C1C] px-4 py-2 text-xs font-semibold text-white hover:bg-red-800 disabled:opacity-60"
              >
                {deleting ? 'Đang xóa...' : 'Xác nhận xóa'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
