'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  AlertCircle,
  CalendarPlus,
  Check,
  CheckCircle2,
  Clock,
  CreditCard,
  ExternalLink,
  Heart,
  Infinity as InfinityIcon,
  Layers,
  Loader2,
  Pencil,
  Search,
  ShieldCheck,
  Unlock,
  Upload,
  Users,
  X,
  XCircle,
} from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { apiFetch, uploadTemplateThumbnail } from '@/lib/api';
import { useAuth } from '@/lib/auth';
import { OrderItem, TemplateItem } from '@/lib/types';
import { formatVnd } from '@/lib/vietqr';

interface AdminStats {
  totalUsers: number;
  totalWeddings: number;
  paidWeddings: number;
  totalRsvps: number;
  pendingOrders: number;
  paidOrdersCount: number;
  totalRevenue: number;
}

interface AdminWeddingRow {
  id: number;
  slug: string;
  planType: string;
  status: string;
  expiresAt?: string | null;
  viewCount: number;
  user: { email: string; fullName?: string | null };
  template: { name: string };
  _count: { guests: number; rsvps: number };
}

export default function AdminPage() {
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();

  const [tab, setTab] = useState<'orders' | 'weddings' | 'templates'>('orders');
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [orders, setOrders] = useState<OrderItem[]>([]);
  const [weddings, setWeddings] = useState<AdminWeddingRow[]>([]);
  const [templates, setTemplates] = useState<TemplateItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [weddingSearch, setWeddingSearch] = useState('');
  const [templateSearch, setTemplateSearch] = useState('');
  const [uploadingTplId, setUploadingTplId] = useState<number | null>(null);
  const [busyWeddingId, setBusyWeddingId] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<{ type: 'error' | 'success'; text: string } | null>(
    null
  );

  const loadAll = async () => {
    const [sRes, oRes, wRes, tRes] = await Promise.all([
      apiFetch<{ stats: AdminStats }>('/api/admin/stats'),
      apiFetch<{ orders: OrderItem[] }>('/api/admin/orders'),
      apiFetch<{ weddings: AdminWeddingRow[] }>('/api/admin/weddings'),
      apiFetch<{ templates: TemplateItem[] }>('/api/admin/templates'),
    ]);
    setStats(sRes.stats);
    setOrders(oRes.orders);
    setWeddings(wRes.weddings);
    setTemplates(tRes.templates);
  };

  useEffect(() => {
    if (!authLoading && (!user || user.role !== 'admin')) {
      router.replace('/login');
      return;
    }
    if (!user || user.role !== 'admin') return;

    loadAll()
      .catch((err) =>
        setFeedback({
          type: 'error',
          text: err instanceof Error ? err.message : 'Không tải được dữ liệu quản trị.',
        })
      )
      .finally(() => setLoading(false));
  }, [authLoading, user, router]);

  const approveOrder = async (id: number) => {
    setFeedback(null);
    try {
      await apiFetch(`/api/admin/orders/${id}/approve`, { method: 'POST' });
      await loadAll();
      setFeedback({ type: 'success', text: 'Đã duyệt đơn thanh toán thành công.' });
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Duyệt đơn thất bại.',
      });
    }
  };

  const cancelOrder = async (id: number) => {
    setFeedback(null);
    try {
      await apiFetch(`/api/admin/orders/${id}/cancel`, { method: 'POST' });
      await loadAll();
      setFeedback({ type: 'success', text: 'Đã hủy đơn thanh toán.' });
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Hủy đơn thất bại.',
      });
    }
  };

  const updateWeddingAdmin = async (id: number, payload: Record<string, unknown>) => {
    setBusyWeddingId(id);
    setFeedback(null);
    try {
      await apiFetch(`/api/admin/weddings/${id}`, {
        method: 'PATCH',
        body: JSON.stringify(payload),
      });
      await loadAll();
      setFeedback({ type: 'success', text: 'Đã cập nhật thông tin thiệp.' });
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Cập nhật thiệp thất bại.',
      });
    } finally {
      setBusyWeddingId(null);
    }
  };

  const extendWedding = async (id: number, months: number) => {
    await updateWeddingAdmin(id, { extendMonths: months });
  };

  const unlockWeddingFull = async (id: number) => {
    await updateWeddingAdmin(id, { unlockFull: true });
  };

  const toggleTemplate = async (tpl: TemplateItem) => {
    setFeedback(null);
    try {
      await apiFetch(`/api/admin/templates/${tpl.id}`, {
        method: 'PATCH',
        body: JSON.stringify({ isActive: !tpl.isActive }),
      });
      await loadAll();
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Cập nhật trạng thái mẫu thất bại.',
      });
    }
  };

  const changeTemplateTier = async (tpl: TemplateItem, tier: string) => {
    setFeedback(null);
    try {
      await apiFetch(`/api/admin/templates/${tpl.id}`, {
        method: 'PATCH',
        body: JSON.stringify({ tier }),
      });
      await loadAll();
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Đổi gói mẫu thất bại.',
      });
    }
  };

  const handleReplaceTemplateThumbnail = async (tpl: TemplateItem, file: File | undefined) => {
    if (!file) return;
    setUploadingTplId(tpl.id);
    setFeedback(null);
    try {
      const url = await uploadTemplateThumbnail(file, tpl.id);
      await apiFetch(`/api/admin/templates/${tpl.id}`, {
        method: 'PATCH',
        body: JSON.stringify({ thumbnailUrl: url }),
      });
      await loadAll();
      setFeedback({ type: 'success', text: `Đã cập nhật ảnh đại diện mẫu ${tpl.name}.` });
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Upload ảnh thay thế thất bại.',
      });
    } finally {
      setUploadingTplId(null);
    }
  };

  const filteredWeddings = weddings.filter((w) => {
    const q = weddingSearch.trim().toLowerCase();
    if (!q) return true;
    return `${w.slug} ${w.user.email} ${w.template.name} ${w.planType} ${w.status}`
      .toLowerCase()
      .includes(q);
  });

  const filteredTemplates = templates.filter((tpl) => {
    const q = templateSearch.trim().toLowerCase();
    if (!q) return true;
    return `${tpl.name} ${tpl.code} ${tpl.tier}`.toLowerCase().includes(q);
  });

  const weddingBySlug = new Map(weddings.map((w) => [w.slug, w]));

  const orderStatusBadge = (status: string) => {
    if (status === 'paid') {
      return (
        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-900">
          <CheckCircle2 className="h-3 w-3 shrink-0" aria-hidden="true" />
          Đã thanh toán
        </span>
      );
    }
    if (status === 'cancelled') {
      return (
        <span className="inline-flex items-center gap-1 rounded-full bg-[#EFE8E0] px-2.5 py-0.5 text-xs font-bold text-[#57534E]">
          <XCircle className="h-3 w-3 shrink-0" aria-hidden="true" />
          Đã hủy
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-bold text-amber-950">
        <Clock className="h-3 w-3 shrink-0" aria-hidden="true" />
        Chờ thanh toán
      </span>
    );
  };

  return (
    <div className="min-h-dvh-safe bg-[#FAF7F3] text-[#141110]">
      <Navbar />
      <main id="main-content" className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
        {/* Console Header */}
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E5DDD4] pb-6">
          <div className="flex items-center gap-3.5">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-amber-300 bg-amber-100 text-amber-950">
              <ShieldCheck className="h-6 w-6" aria-hidden="true" />
            </span>
            <div>
              <h1 className="font-serif-luxury text-2xl font-bold text-[#141110]">
                Bảng Điều Khiển Quản Trị (Admin SaaS)
              </h1>
              <p className="mt-0.5 text-xs text-[#57534E]">
                Duyệt đơn thanh toán VietQR, gia hạn thiệp cưới và quản lý kho 100 mẫu.
              </p>
            </div>
          </div>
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

        {/* KPI Grid (Data-Dense Ops Dashboard) */}
        {stats && (
          <section aria-label="Chỉ số hệ thống" className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
            <div className="atelier-card rounded-2xl p-5">
              <div className="flex items-center justify-between text-[#047857]">
                <span className="text-xs font-semibold">Tổng Doanh Thu</span>
                <CreditCard className="h-4 w-4" aria-hidden="true" />
              </div>
              <p className="tabular-nums mt-2 font-serif-luxury text-2xl font-bold text-[#141110]">
                {formatVnd(stats.totalRevenue)}
              </p>
              <p className="tabular-nums mt-0.5 text-[11px] text-[#57534E]">
                {stats.paidOrdersCount} đơn thành công • {stats.pendingOrders} đơn chờ
              </p>
            </div>

            <div className="atelier-card rounded-2xl p-5">
              <div className="flex items-center justify-between text-[#8B1E24]">
                <span className="text-xs font-semibold">Thiệp Đã Tạo</span>
                <Heart className="h-4 w-4" aria-hidden="true" />
              </div>
              <p className="tabular-nums mt-2 font-serif-luxury text-2xl font-bold text-[#141110]">
                {stats.totalWeddings}
              </p>
              <p className="tabular-nums mt-0.5 text-[11px] text-[#57534E]">
                {stats.paidWeddings} thiệp trả phí (Basic/Pro)
              </p>
            </div>

            <div className="atelier-card rounded-2xl p-5">
              <div className="flex items-center justify-between text-sky-800">
                <span className="text-xs font-semibold">Khách Hàng / Studio</span>
                <Users className="h-4 w-4" aria-hidden="true" />
              </div>
              <p className="tabular-nums mt-2 font-serif-luxury text-2xl font-bold text-[#141110]">
                {stats.totalUsers}
              </p>
              <p className="mt-0.5 text-[11px] text-[#57534E]">Tài khoản đăng ký</p>
            </div>

            <div className="atelier-card rounded-2xl p-5">
              <div className="flex items-center justify-between text-amber-800">
                <span className="text-xs font-semibold">Lượt RSVP Toàn Sàn</span>
                <Layers className="h-4 w-4" aria-hidden="true" />
              </div>
              <p className="tabular-nums mt-2 font-serif-luxury text-2xl font-bold text-[#141110]">
                {stats.totalRsvps}
              </p>
              <p className="mt-0.5 text-[11px] text-[#57534E]">Phản hồi &amp; lời chúc cưới</p>
            </div>
          </section>
        )}

        {/* Section Tabs */}
        <div
          role="tablist"
          aria-label="Khu vực quản trị"
          className="mt-8 flex flex-wrap gap-2 border-b border-[#E5DDD4] pb-3.5"
        >
          {[
            { key: 'orders', label: `Đơn hàng (${orders.length})` },
            { key: 'weddings', label: `Thiệp cưới (${weddings.length})` },
            { key: 'templates', label: `Kho mẫu (${templates.length})` },
          ].map((t) => {
            const active = tab === t.key;
            return (
              <button
                key={t.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setTab(t.key as 'orders' | 'weddings' | 'templates')}
                className={`min-h-[40px] rounded-xl px-4 py-2 text-xs font-bold transition-colors ${
                  active
                    ? 'bg-[#1C1917] text-white shadow-xs'
                    : 'border border-[#E5DDD4] bg-white text-[#44403C] hover:bg-[#F4EFE9]'
                }`}
              >
                {t.label}
              </button>
            );
          })}
        </div>

        {loading ? (
          <div className="atelier-card mt-5 space-y-3 rounded-3xl p-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-12 animate-pulse rounded-xl bg-[#F4EFE9]" />
            ))}
          </div>
        ) : (
          <div className="atelier-card mt-5 overflow-hidden rounded-3xl">
            {/* ORDERS TAB */}
            {tab === 'orders' && (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-[#EFE8E0] bg-[#FAF7F3] text-xs uppercase tracking-wider text-[#57534E]">
                    <tr>
                      <th className="px-5 py-3.5 font-semibold">Mã đơn (VietQR)</th>
                      <th className="px-5 py-3.5 font-semibold">Khách hàng</th>
                      <th className="px-5 py-3.5 font-semibold">Thiệp</th>
                      <th className="px-5 py-3.5 font-semibold">Gói &amp; Số tiền</th>
                      <th className="px-5 py-3.5 font-semibold">Trạng thái</th>
                      <th className="px-5 py-3.5 text-right font-semibold">Hành động</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EFE8E0]">
                    {orders.map((o) => (
                      <tr key={o.id} className="transition-colors hover:bg-[#FAF7F3]/70">
                        <td className="tabular-nums px-5 py-4 font-mono font-bold text-[#141110]">
                          {o.orderCode}
                        </td>
                        <td className="px-5 py-4">
                          <p className="font-semibold text-[#141110]">{o.user?.fullName || '—'}</p>
                          <p className="text-xs text-[#57534E]">{o.user?.email}</p>
                        </td>
                        <td className="px-5 py-4 font-mono text-xs text-[#44403C]">
                          /{o.wedding?.slug}
                        </td>
                        <td className="px-5 py-4">
                          <span className="rounded bg-[#F4EFE9] px-2 py-0.5 text-[11px] font-bold uppercase text-[#44403C]">
                            {o.planType}
                          </span>
                          <p className="tabular-nums mt-0.5 font-semibold text-[#8B1E24]">
                            {formatVnd(o.amount)}
                          </p>
                        </td>
                        <td className="px-5 py-4">{orderStatusBadge(o.status)}</td>
                        <td className="px-5 py-4 text-right">
                          {o.status === 'pending' && (
                            <div className="inline-flex gap-2">
                              <button
                                type="button"
                                onClick={() => approveOrder(o.id)}
                                className="inline-flex min-h-[36px] items-center gap-1 rounded-lg bg-[#047857] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-emerald-800"
                              >
                                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                                Duyệt Paid
                              </button>
                              <button
                                type="button"
                                onClick={() => cancelOrder(o.id)}
                                className="inline-flex min-h-[36px] items-center gap-1 rounded-lg border border-[#D4C8BC] bg-white px-2.5 py-1.5 text-xs font-semibold text-[#44403C] transition-colors hover:bg-[#F4EFE9]"
                              >
                                <XCircle className="h-3.5 w-3.5" aria-hidden="true" />
                                Hủy
                              </button>
                            </div>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* WEDDINGS TAB */}
            {tab === 'weddings' && (
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EFE8E0] bg-[#FAF7F3]/70 px-5 py-3.5">
                  <div className="relative w-full sm:w-80">
                    <Search
                      className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#57534E]"
                      aria-hidden="true"
                    />
                    <input
                      type="search"
                      aria-label="Tìm thiệp cưới trong hệ thống"
                      value={weddingSearch}
                      onChange={(e) => setWeddingSearch(e.target.value)}
                      placeholder="Tìm theo đường dẫn, email, mẫu..."
                      className="atelier-input min-h-[38px] py-1.5 pl-9 pr-3 text-xs"
                    />
                  </div>
                  <span className="tabular-nums text-xs text-[#57534E]">
                    Hiển thị <strong className="text-[#141110]">{filteredWeddings.length}</strong> /{' '}
                    {weddings.length} thiệp
                  </span>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="border-b border-[#EFE8E0] bg-[#FAF7F3] text-xs uppercase tracking-wider text-[#57534E]">
                      <tr>
                        <th className="px-5 py-3.5 font-semibold">Đường dẫn</th>
                        <th className="px-5 py-3.5 font-semibold">Chủ sở hữu</th>
                        <th className="px-5 py-3.5 font-semibold">Gói &amp; Trạng thái</th>
                        <th className="px-5 py-3.5 font-semibold">Thời hạn</th>
                        <th className="px-5 py-3.5 font-semibold">Lượt xem / RSVP</th>
                        <th className="px-5 py-3.5 text-right font-semibold">Thao tác</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#EFE8E0]">
                      {filteredWeddings.map((w) => {
                        const isBusy = busyWeddingId === w.id;
                        const isFullUnlocked =
                          w.planType === 'pro' && w.status === 'published' && !w.expiresAt;
                        return (
                          <tr key={w.id} className="transition-colors hover:bg-[#FAF7F3]/70">
                            <td className="px-5 py-4">
                              <Link
                                href={`/${w.slug}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 font-mono text-xs font-bold text-[#8B1E24] hover:underline"
                              >
                                /{w.slug}
                                <ExternalLink className="h-3 w-3" aria-hidden="true" />
                              </Link>
                              <p className="text-[11px] text-[#57534E]">{w.template.name}</p>
                            </td>
                            <td className="px-5 py-4 text-xs text-[#44403C]">{w.user.email}</td>
                            <td className="px-5 py-4">
                              <div className="flex flex-wrap items-center gap-1.5">
                                <select
                                  aria-label={`Chọn gói cho thiệp ${w.slug}`}
                                  disabled={isBusy}
                                  value={w.planType}
                                  onChange={(e) =>
                                    updateWeddingAdmin(w.id, { planType: e.target.value })
                                  }
                                  className="min-h-[34px] rounded-lg border border-[#D4C8BC] bg-white px-2 py-1 text-[11px] font-bold uppercase text-[#141110]"
                                >
                                  <option value="trial">TRIAL (Watermark)</option>
                                  <option value="basic">BASIC</option>
                                  <option value="pro">PRO (Full)</option>
                                </select>
                                <select
                                  aria-label={`Chọn trạng thái cho thiệp ${w.slug}`}
                                  disabled={isBusy}
                                  value={w.status}
                                  onChange={(e) =>
                                    updateWeddingAdmin(w.id, { status: e.target.value })
                                  }
                                  className="min-h-[34px] rounded-lg border border-[#E5DDD4] bg-[#FAF7F3] px-2 py-1 text-[11px] font-semibold text-[#44403C]"
                                >
                                  <option value="published">Published</option>
                                  <option value="draft">Draft</option>
                                  <option value="expired">Expired</option>
                                </select>
                              </div>
                            </td>
                            <td className="tabular-nums px-5 py-4 text-xs text-[#44403C]">
                              {w.expiresAt ? (
                                new Date(w.expiresAt).toLocaleDateString('vi-VN')
                              ) : w.planType === 'trial' ? (
                                <span className="text-[#57534E]">Chưa kích hoạt</span>
                              ) : (
                                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-bold text-emerald-900">
                                  <InfinityIcon className="h-3 w-3" aria-hidden="true" />
                                  Vĩnh viễn
                                </span>
                              )}
                            </td>
                            <td className="tabular-nums px-5 py-4 text-xs text-[#44403C]">
                              {w.viewCount} views • {w._count.rsvps} RSVP
                            </td>
                            <td className="px-5 py-4 text-right">
                              <div className="inline-flex flex-wrap items-center justify-end gap-1.5">
                                <Link
                                  href={`/builder/${w.id}`}
                                  className="inline-flex min-h-[34px] items-center gap-1 rounded-lg bg-[#1C1917] px-2.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#2E2926]"
                                >
                                  <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                                  Sửa thiệp
                                </Link>
                                {!isFullUnlocked && (
                                  <button
                                    type="button"
                                    disabled={isBusy}
                                    onClick={() => unlockWeddingFull(w.id)}
                                    title="Nâng lên Pro, gỡ Watermark và bỏ giới hạn thời gian"
                                    className="inline-flex min-h-[34px] items-center gap-1 rounded-lg bg-amber-400 px-2.5 py-1.5 text-xs font-bold text-[#1C1917] transition-colors hover:bg-amber-300 disabled:opacity-50"
                                  >
                                    <Unlock className="h-3.5 w-3.5" aria-hidden="true" />
                                    Bỏ giới hạn
                                  </button>
                                )}
                                {w.expiresAt && (
                                  <button
                                    type="button"
                                    disabled={isBusy}
                                    onClick={() => updateWeddingAdmin(w.id, { removeExpiry: true })}
                                    title="Bỏ ngày hết hạn (lưu trữ vĩnh viễn)"
                                    className="inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1.5 text-xs font-semibold text-emerald-900 transition-colors hover:bg-emerald-100 disabled:opacity-50"
                                  >
                                    <InfinityIcon className="h-3.5 w-3.5" aria-hidden="true" />
                                    Vĩnh viễn
                                  </button>
                                )}
                                <button
                                  type="button"
                                  disabled={isBusy}
                                  onClick={() => extendWedding(w.id, 6)}
                                  className="inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-[#D4C8BC] bg-white px-2.5 py-1.5 text-xs font-semibold text-[#44403C] transition-colors hover:bg-[#F4EFE9] disabled:opacity-50"
                                >
                                  <CalendarPlus className="h-3.5 w-3.5" aria-hidden="true" />
                                  +6T
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* TEMPLATES TAB */}
            {tab === 'templates' && (
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EFE8E0] bg-[#FAF7F3]/70 px-5 py-3.5">
                  <div className="relative w-full sm:w-80">
                    <Search
                      className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#57534E]"
                      aria-hidden="true"
                    />
                    <input
                      type="search"
                      aria-label="Tìm mẫu thiệp theo tên hoặc mã"
                      value={templateSearch}
                      onChange={(e) => setTemplateSearch(e.target.value)}
                      placeholder="Tìm mẫu thiệp theo tên, mã code..."
                      className="atelier-input min-h-[38px] py-1.5 pl-9 pr-3 text-xs"
                    />
                  </div>
                  <span className="tabular-nums text-xs text-[#57534E]">
                    Hiển thị <strong className="text-[#141110]">{filteredTemplates.length}</strong> /{' '}
                    {templates.length} mẫu
                  </span>
                </div>
                <div className="divide-y divide-[#EFE8E0]">
                  {filteredTemplates.map((tpl) => {
                    const demoWedding = tpl.previewSlug
                      ? weddingBySlug.get(tpl.previewSlug)
                      : undefined;
                    const isUploading = uploadingTplId === tpl.id;
                    return (
                      <div
                        key={tpl.id}
                        className="flex flex-wrap items-center justify-between gap-4 px-5 py-4 transition-colors hover:bg-[#FAF7F3]/70"
                      >
                        <div className="flex items-center gap-3.5">
                          <div className="relative h-16 w-24 shrink-0 overflow-hidden rounded-xl border border-[#E5DDD4] bg-[#EFE8E0]">
                            {tpl.thumbnailUrl && (
                              <img
                                src={tpl.thumbnailUrl}
                                alt={tpl.name}
                                className="h-full w-full object-cover"
                              />
                            )}
                            {isUploading && (
                              <div className="absolute inset-0 flex items-center justify-center bg-black/55 text-white">
                                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                              </div>
                            )}
                          </div>
                          <div>
                            <p className="font-semibold text-[#141110]">{tpl.name}</p>
                            <p className="tabular-nums font-mono text-xs text-[#57534E]">
                              {tpl.code} • {tpl._count?.weddings ?? 0} thiệp đang dùng
                            </p>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                          <label className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-xl bg-[#1C1917] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#8B1E24]">
                            <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                            {isUploading ? 'Đang tải...' : 'Upload ảnh thay thế'}
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={(e) => {
                                const file = e.target.files?.[0];
                                e.target.value = '';
                                handleReplaceTemplateThumbnail(tpl, file);
                              }}
                            />
                          </label>

                          {demoWedding && (
                            <Link
                              href={`/builder/${demoWedding.id}`}
                              className="inline-flex min-h-[36px] items-center gap-1 rounded-xl border border-[#D4C8BC] bg-white px-3 py-1.5 text-xs font-semibold text-[#141110] transition-colors hover:bg-[#F4EFE9]"
                            >
                              <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                              Sửa Demo
                            </Link>
                          )}

                          <select
                            aria-label={`Chọn gói của mẫu ${tpl.name}`}
                            value={tpl.tier}
                            onChange={(e) => changeTemplateTier(tpl, e.target.value)}
                            className="min-h-[36px] rounded-xl border border-[#D4C8BC] bg-white px-3 py-1.5 text-xs font-semibold uppercase text-[#141110]"
                          >
                            <option value="free">FREE</option>
                            <option value="basic">BASIC</option>
                            <option value="pro">PRO</option>
                          </select>

                          <button
                            type="button"
                            onClick={() => toggleTemplate(tpl)}
                            className={`min-h-[36px] rounded-xl px-4 py-1.5 text-xs font-bold transition-colors ${
                              tpl.isActive
                                ? 'bg-emerald-100 text-emerald-900 hover:bg-emerald-200'
                                : 'bg-[#EFE8E0] text-[#57534E] hover:bg-[#E5DDD4]'
                            }`}
                          >
                            {tpl.isActive ? 'Đang bật' : 'Đang ẩn'}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
