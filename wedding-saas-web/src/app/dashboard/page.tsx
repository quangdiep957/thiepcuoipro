'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Check,
  Copy,
  Crown,
  ExternalLink,
  Eye,
  HeartHandshake,
  MessageSquareHeart,
  Pencil,
  Plus,
  Trash2,
  Unlock,
  Users,
} from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { apiFetch, SITE_URL } from '@/lib/api';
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
  const [selectedTpl, setSelectedTpl] = useState('wax-seal-red');
  const [groomName, setGroomName] = useState('');
  const [brideName, setBrideName] = useState('');
  const [copiedSlug, setCopiedSlug] = useState<string | null>(null);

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
      .finally(() => setLoading(false));
  }, [authLoading, user, router]);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    setCreating(true);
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
      alert(err instanceof Error ? err.message : 'Không thể tạo thiệp');
    } finally {
      setCreating(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm('Bạn có chắc chắn muốn xóa thiệp cưới này? Dữ liệu khách mời & RSVP sẽ bị xóa.')) {
      return;
    }
    await apiFetch(`/api/weddings/${id}`, { method: 'DELETE' });
    setWeddings((prev) => prev.filter((w) => w.id !== id));
  };

  const handleAdminUnlock = async (id: number) => {
    try {
      const res = await apiFetch<{ wedding: WeddingItem }>(`/api/weddings/${id}`, {
        method: 'PATCH',
        body: JSON.stringify({ unlockFull: true }),
      });
      setWeddings((prev) => prev.map((w) => (w.id === id ? res.wedding : w)));
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Không thể mở khóa thiệp');
    }
  };

  const copyLink = (slug: string) => {
    const url = `${window.location.origin}/${slug}`;
    navigator.clipboard?.writeText(url);
    setCopiedSlug(slug);
    setTimeout(() => setCopiedSlug(null), 2000);
  };

  const planBadge = (plan: string) => {
    if (plan === 'pro')
      return 'bg-amber-100 text-amber-900 border-amber-300';
    if (plan === 'basic')
      return 'bg-emerald-100 text-emerald-900 border-emerald-300';
    return 'bg-stone-100 text-stone-700 border-stone-300';
  };

  return (
    <div className="min-h-dvh-safe bg-[#faf7f5]">
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-serif-luxury text-3xl font-bold text-stone-900">
              Thiệp Cưới Của Tôi
            </h1>
            <p className="mt-1 text-sm text-stone-500">
              Xin chào <strong>{user?.fullName || user?.email}</strong> — tạo, chỉnh sửa thiệp và
              theo dõi khách mời xác nhận tham dự.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setShowCreateModal(true)}
            className="inline-flex items-center gap-2 rounded-full bg-[#8B1E24] px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#70161b] transition"
          >
            <Plus className="h-4 w-4" />
            Tạo thiệp cưới mới
          </button>
        </div>

        {loading ? (
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-72 animate-pulse rounded-3xl bg-stone-200/70" />
            ))}
          </div>
        ) : weddings.length === 0 ? (
          <div className="mt-12 rounded-3xl border border-dashed border-stone-300 bg-white p-12 text-center">
            <HeartHandshake className="mx-auto h-12 w-12 text-[#8B1E24]/70" />
            <h2 className="mt-4 font-serif-luxury text-2xl font-bold text-stone-900">
              Bạn chưa có thiệp cưới nào
            </h2>
            <p className="mt-2 text-sm text-stone-500">
              Chọn ngay 1 trong 100 mẫu thiệp & concept độc lạ 2026 và dùng thử miễn phí trong 3 phút.
            </p>
            <button
              type="button"
              onClick={() => setShowCreateModal(true)}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#8B1E24] px-6 py-3 text-sm font-semibold text-white hover:bg-[#70161b]"
            >
              <Plus className="h-4 w-4" />
              Tạo thiệp đầu tiên
            </button>
          </div>
        ) : (
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {weddings.map((w) => (
              <div
                key={w.id}
                className="flex flex-col overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-xs transition hover:shadow-md"
              >
                <div className="relative h-44 bg-stone-200">
                  <img
                    src={w.weddingData.media.coverImage}
                    alt={w.slug}
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-black/20" />
                  <span
                    className={`absolute left-3.5 top-3.5 rounded-full border px-3 py-0.5 text-[11px] font-bold uppercase ${planBadge(
                      w.planType
                    )}`}
                  >
                    {w.planType === 'trial' ? 'Dùng thử (Watermark)' : `Gói ${w.planType.toUpperCase()}`}
                  </span>
                  <div className="absolute bottom-3.5 left-4 right-4 text-white">
                    <p className="font-serif-luxury text-lg font-bold">
                      {w.weddingData.couple.groom.shortName} & {w.weddingData.couple.bride.shortName}
                    </p>
                    <p className="text-xs text-white/80">{w.template.name}</p>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  {/* Slug & Copy */}
                  <div className="flex items-center justify-between gap-2 rounded-xl bg-stone-50 px-3 py-2 text-xs">
                    <span className="truncate font-mono text-stone-600">/{w.slug}</span>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => copyLink(w.slug)}
                        className="rounded-lg p-1.5 text-stone-500 hover:bg-stone-200 hover:text-stone-900"
                        title="Sao chép link"
                      >
                        {copiedSlug === w.slug ? (
                          <Check className="h-3.5 w-3.5 text-emerald-600" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" />
                        )}
                      </button>
                      <Link
                        href={`/${w.slug}`}
                        target="_blank"
                        className="rounded-lg p-1.5 text-stone-500 hover:bg-stone-200 hover:text-stone-900"
                        title="Mở thiệp"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                      </Link>
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="mt-4 grid grid-cols-3 gap-2 text-center">
                    <div className="rounded-xl bg-stone-50 py-2">
                      <p className="flex items-center justify-center gap-1 text-xs font-bold text-stone-900">
                        <Eye className="h-3.5 w-3.5 text-stone-400" />
                        {w.viewCount}
                      </p>
                      <p className="text-[10px] text-stone-500">Lượt xem</p>
                    </div>
                    <div className="rounded-xl bg-stone-50 py-2">
                      <p className="flex items-center justify-center gap-1 text-xs font-bold text-stone-900">
                        <Users className="h-3.5 w-3.5 text-stone-400" />
                        {w.counts?.guests ?? 0}
                      </p>
                      <p className="text-[10px] text-stone-500">Khách mời</p>
                    </div>
                    <div className="rounded-xl bg-stone-50 py-2">
                      <p className="flex items-center justify-center gap-1 text-xs font-bold text-stone-900">
                        <MessageSquareHeart className="h-3.5 w-3.5 text-stone-400" />
                        {w.counts?.rsvps ?? 0}
                      </p>
                      <p className="text-[10px] text-stone-500">RSVP</p>
                    </div>
                  </div>

                  {w.expiresAt && (
                    <p className="mt-3 text-[11px] text-stone-500">
                      Hạn lưu trữ đến:{' '}
                      <strong>{new Date(w.expiresAt).toLocaleDateString('vi-VN')}</strong>
                    </p>
                  )}

                  {/* Actions */}
                  <div className="mt-5 grid grid-cols-2 gap-2 pt-2">
                    <Link
                      href={`/builder/${w.id}`}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-stone-900 px-3 py-2 text-xs font-semibold text-white hover:bg-stone-800 transition"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                      Chỉnh sửa
                    </Link>
                    <Link
                      href={`/weddings/${w.id}/guests`}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-stone-200 bg-white px-3 py-2 text-xs font-semibold text-stone-700 hover:bg-stone-50 transition"
                    >
                      <Users className="h-3.5 w-3.5" />
                      Khách (?g=)
                    </Link>
                    <Link
                      href={`/weddings/${w.id}/rsvps`}
                      className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-stone-200 bg-white px-3 py-2 text-xs font-semibold text-stone-700 hover:bg-stone-50 transition"
                    >
                      <MessageSquareHeart className="h-3.5 w-3.5" />
                      RSVP & Excel
                    </Link>
                    {w.planType === 'trial' ? (
                      user?.role === 'admin' ? (
                        <button
                          type="button"
                          onClick={() => handleAdminUnlock(w.id)}
                          className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-amber-500 px-3 py-2 text-xs font-bold text-stone-950 hover:bg-amber-400 transition"
                        >
                          <Unlock className="h-3.5 w-3.5" />
                          Mở khóa Pro
                        </button>
                      ) : (
                        <Link
                          href={`/checkout/${w.id}`}
                          className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#8B1E24] to-[#b8323a] px-3 py-2 text-xs font-semibold text-white hover:opacity-95 transition"
                        >
                          <Crown className="h-3.5 w-3.5" />
                          Nâng cấp
                        </Link>
                      )
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleDelete(w.id)}
                        className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-semibold text-red-700 hover:bg-red-100 transition"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        Xóa thiệp
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Create Wedding Modal */}
      {showCreateModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
          onClick={() => setShowCreateModal(false)}
        >
          <div
            className="max-h-[90dvh] w-full max-w-2xl overflow-y-auto rounded-3xl bg-white p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="font-serif-luxury text-2xl font-bold text-stone-900">
              Tạo Thiệp Cưới Mới
            </h2>
            <p className="mt-1 text-sm text-stone-500">
              Chọn mẫu yêu thích — bạn vẫn có thể đổi mẫu bất cứ lúc nào trong trình chỉnh sửa.
            </p>

            <form onSubmit={handleCreate} className="mt-6 space-y-5">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-semibold text-stone-700">Tên Chú Rể</label>
                  <input
                    type="text"
                    value={groomName}
                    onChange={(e) => setGroomName(e.target.value)}
                    placeholder="Nguyễn Minh Tuấn"
                    className="mt-1 w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm focus:border-[#8B1E24] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-700">Tên Cô Dâu</label>
                  <input
                    type="text"
                    value={brideName}
                    onChange={(e) => setBrideName(e.target.value)}
                    placeholder="Trần Thu Hà"
                    className="mt-1 w-full rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm focus:border-[#8B1E24] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700">Chọn mẫu thiệp</label>
                <div className="mt-2 grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {templates.map((t) => (
                    <button
                      key={t.code}
                      type="button"
                      onClick={() => setSelectedTpl(t.code)}
                      className={`overflow-hidden rounded-2xl border-2 text-left transition ${
                        selectedTpl === t.code
                          ? 'border-[#8B1E24] ring-2 ring-[#8B1E24]/20'
                          : 'border-stone-200 hover:border-stone-300'
                      }`}
                    >
                      <div className="h-24 bg-stone-200">
                        {t.thumbnailUrl && (
                          <img
                            src={t.thumbnailUrl}
                            alt={t.name}
                            className="h-full w-full object-cover"
                          />
                        )}
                      </div>
                      <div className="p-2.5">
                        <span className="inline-block rounded bg-stone-100 px-1.5 py-0.5 text-[10px] font-bold uppercase text-stone-600">
                          {t.tier}
                        </span>
                        <p className="mt-1 line-clamp-2 text-xs font-semibold text-stone-900">
                          {t.name}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="rounded-xl border border-stone-300 px-5 py-2.5 text-sm font-medium text-stone-700 hover:bg-stone-50"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  disabled={creating}
                  className="rounded-xl bg-[#8B1E24] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#70161b] disabled:opacity-60"
                >
                  {creating ? 'Đang khởi tạo...' : 'Mở trình thiết kế →'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
