'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  CalendarPlus,
  CheckCircle2,
  CreditCard,
  ExternalLink,
  Heart,
  Layers,
  ShieldCheck,
  Users,
  XCircle,
} from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { apiFetch } from '@/lib/api';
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

    loadAll().finally(() => setLoading(false));
  }, [authLoading, user, router]);

  const approveOrder = async (id: number) => {
    await apiFetch(`/api/admin/orders/${id}/approve`, { method: 'POST' });
    await loadAll();
  };

  const cancelOrder = async (id: number) => {
    await apiFetch(`/api/admin/orders/${id}/cancel`, { method: 'POST' });
    await loadAll();
  };

  const extendWedding = async (id: number, months: number) => {
    await apiFetch(`/api/admin/weddings/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ extendMonths: months }),
    });
    await loadAll();
  };

  const toggleTemplate = async (tpl: TemplateItem) => {
    await apiFetch(`/api/admin/templates/${tpl.id}`, {
      method: 'PATCH',
      body: JSON.stringify({ isActive: !tpl.isActive }),
    });
    await loadAll();
  };

  const changeTemplateTier = async (tpl: TemplateItem, tier: string) => {
    await apiFetch(`/api/admin/templates/${tpl.id}`, {
      method: 'PATCH',
      body: JSON.stringify({ tier }),
    });
    await loadAll();
  };

  return (
    <div className="min-h-dvh-safe bg-[#faf7f5]">
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-100 text-amber-900">
            <ShieldCheck className="h-5 w-5" />
          </span>
          <div>
            <h1 className="font-serif-luxury text-2xl font-bold text-stone-900">
              Bảng Điều Khiển Quản Trị (Admin SaaS)
            </h1>
            <p className="text-xs text-stone-500">
              Duyệt đơn thanh toán VietQR, gia hạn thiệp cưới và bật/tắt kho mẫu.
            </p>
          </div>
        </div>

        {/* KPI Grid */}
        {stats && (
          <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
            <div className="rounded-2xl border border-stone-200 bg-white p-5">
              <div className="flex items-center justify-between text-emerald-700">
                <span className="text-xs font-semibold">Tổng Doanh Thu</span>
                <CreditCard className="h-4 w-4" />
              </div>
              <p className="mt-2 font-serif-luxury text-2xl font-bold text-stone-900">
                {formatVnd(stats.totalRevenue)}
              </p>
              <p className="text-[11px] text-stone-500">
                {stats.paidOrdersCount} đơn thành công • {stats.pendingOrders} đơn chờ
              </p>
            </div>

            <div className="rounded-2xl border border-stone-200 bg-white p-5">
              <div className="flex items-center justify-between text-[#8B1E24]">
                <span className="text-xs font-semibold">Thiệp Đã Tạo</span>
                <Heart className="h-4 w-4" />
              </div>
              <p className="mt-2 font-serif-luxury text-2xl font-bold text-stone-900">
                {stats.totalWeddings}
              </p>
              <p className="text-[11px] text-stone-500">
                {stats.paidWeddings} thiệp trả phí (Basic/Pro)
              </p>
            </div>

            <div className="rounded-2xl border border-stone-200 bg-white p-5">
              <div className="flex items-center justify-between text-sky-700">
                <span className="text-xs font-semibold">Khách Hàng / Studio</span>
                <Users className="h-4 w-4" />
              </div>
              <p className="mt-2 font-serif-luxury text-2xl font-bold text-stone-900">
                {stats.totalUsers}
              </p>
              <p className="text-[11px] text-stone-500">Tài khoản đăng ký</p>
            </div>

            <div className="rounded-2xl border border-stone-200 bg-white p-5">
              <div className="flex items-center justify-between text-amber-700">
                <span className="text-xs font-semibold">Lượt RSVP Toàn Sàn</span>
                <Layers className="h-4 w-4" />
              </div>
              <p className="mt-2 font-serif-luxury text-2xl font-bold text-stone-900">
                {stats.totalRsvps}
              </p>
              <p className="text-[11px] text-stone-500">Phản hồi & lời chúc cưới</p>
            </div>
          </div>
        )}

        {/* Section Tabs */}
        <div className="mt-8 flex gap-2 border-b border-stone-200 pb-3">
          {[
            { key: 'orders', label: `Đơn hàng (${orders.length})` },
            { key: 'weddings', label: `Thiệp cưới (${weddings.length})` },
            { key: 'templates', label: `Kho mẫu (${templates.length})` },
          ].map((t) => (
            <button
              key={t.key}
              type="button"
              onClick={() => setTab(t.key as 'orders' | 'weddings' | 'templates')}
              className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
                tab === t.key
                  ? 'bg-stone-900 text-white'
                  : 'bg-white text-stone-600 hover:bg-stone-100'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {loading ? (
          <p className="py-12 text-center text-sm text-stone-500">Đang tải dữ liệu quản trị...</p>
        ) : (
          <div className="mt-5 overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-xs">
            {/* ORDERS TAB */}
            {tab === 'orders' && (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-stone-100 bg-stone-50 text-xs uppercase text-stone-500">
                    <tr>
                      <th className="px-5 py-3.5">Mã đơn (VietQR)</th>
                      <th className="px-5 py-3.5">Khách hàng</th>
                      <th className="px-5 py-3.5">Thiệp</th>
                      <th className="px-5 py-3.5">Gói & Số tiền</th>
                      <th className="px-5 py-3.5">Trạng thái</th>
                      <th className="px-5 py-3.5 text-right">Hành động</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-100">
                    {orders.map((o) => (
                      <tr key={o.id} className="hover:bg-stone-50/70">
                        <td className="px-5 py-4 font-mono font-bold text-stone-900">
                          {o.orderCode}
                        </td>
                        <td className="px-5 py-4">
                          <p className="font-semibold text-stone-900">{o.user?.fullName || '—'}</p>
                          <p className="text-xs text-stone-400">{o.user?.email}</p>
                        </td>
                        <td className="px-5 py-4 font-mono text-xs text-stone-600">
                          /{o.wedding?.slug}
                        </td>
                        <td className="px-5 py-4">
                          <span className="rounded bg-stone-100 px-2 py-0.5 text-[11px] font-bold uppercase">
                            {o.planType}
                          </span>
                          <p className="mt-0.5 font-semibold text-[#8B1E24]">{formatVnd(o.amount)}</p>
                        </td>
                        <td className="px-5 py-4">
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                              o.status === 'paid'
                                ? 'bg-emerald-100 text-emerald-800'
                                : o.status === 'cancelled'
                                ? 'bg-stone-200 text-stone-600'
                                : 'bg-amber-100 text-amber-800'
                            }`}
                          >
                            {o.status}
                          </span>
                        </td>
                        <td className="px-5 py-4 text-right">
                          {o.status === 'pending' && (
                            <div className="inline-flex gap-2">
                              <button
                                type="button"
                                onClick={() => approveOrder(o.id)}
                                className="inline-flex items-center gap-1 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700"
                              >
                                <CheckCircle2 className="h-3.5 w-3.5" />
                                Duyệt Paid
                              </button>
                              <button
                                type="button"
                                onClick={() => cancelOrder(o.id)}
                                className="inline-flex items-center gap-1 rounded-lg border border-stone-200 px-2.5 py-1.5 text-xs font-semibold text-stone-600 hover:bg-stone-100"
                              >
                                <XCircle className="h-3.5 w-3.5" />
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
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-stone-100 bg-stone-50 text-xs uppercase text-stone-500">
                    <tr>
                      <th className="px-5 py-3.5">Đường dẫn</th>
                      <th className="px-5 py-3.5">Chủ sở hữu</th>
                      <th className="px-5 py-3.5">Gói</th>
                      <th className="px-5 py-3.5">Hết hạn</th>
                      <th className="px-5 py-3.5">Lượt xem / RSVP</th>
                      <th className="px-5 py-3.5 text-right">Gia hạn nhanh</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-100">
                    {weddings.map((w) => (
                      <tr key={w.id} className="hover:bg-stone-50/70">
                        <td className="px-5 py-4">
                          <Link
                            href={`/${w.slug}`}
                            target="_blank"
                            className="inline-flex items-center gap-1 font-mono text-xs font-bold text-[#8B1E24] hover:underline"
                          >
                            /{w.slug}
                            <ExternalLink className="h-3 w-3" />
                          </Link>
                          <p className="text-[11px] text-stone-400">{w.template.name}</p>
                        </td>
                        <td className="px-5 py-4 text-xs text-stone-600">{w.user.email}</td>
                        <td className="px-5 py-4">
                          <span className="rounded-full bg-stone-100 px-2.5 py-0.5 text-xs font-bold uppercase text-stone-700">
                            {w.planType}
                          </span>
                        </td>
                        <td className="px-5 py-4 text-xs text-stone-600">
                          {w.expiresAt ? new Date(w.expiresAt).toLocaleDateString('vi-VN') : 'Chưa kích hoạt'}
                        </td>
                        <td className="px-5 py-4 text-xs text-stone-600">
                          {w.viewCount} views • {w._count.rsvps} RSVP
                        </td>
                        <td className="px-5 py-4 text-right">
                          <button
                            type="button"
                            onClick={() => extendWedding(w.id, 6)}
                            className="inline-flex items-center gap-1 rounded-lg border border-stone-200 px-3 py-1.5 text-xs font-semibold text-stone-700 hover:bg-stone-100"
                          >
                            <CalendarPlus className="h-3.5 w-3.5" />
                            +6 tháng
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* TEMPLATES TAB */}
            {tab === 'templates' && (
              <div className="divide-y divide-stone-100">
                {templates.map((tpl) => (
                  <div
                    key={tpl.id}
                    className="flex flex-wrap items-center justify-between gap-4 px-5 py-4"
                  >
                    <div className="flex items-center gap-3.5">
                      {tpl.thumbnailUrl && (
                        <img
                          src={tpl.thumbnailUrl}
                          alt={tpl.name}
                          className="h-14 w-20 rounded-xl object-cover"
                        />
                      )}
                      <div>
                        <p className="font-semibold text-stone-900">{tpl.name}</p>
                        <p className="font-mono text-xs text-stone-400">
                          {tpl.code} • {tpl._count?.weddings ?? 0} thiệp đang dùng
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <select
                        value={tpl.tier}
                        onChange={(e) => changeTemplateTier(tpl, e.target.value)}
                        className="rounded-xl border border-stone-300 bg-white px-3 py-1.5 text-xs font-semibold uppercase"
                      >
                        <option value="free">FREE</option>
                        <option value="basic">BASIC</option>
                        <option value="pro">PRO</option>
                      </select>

                      <button
                        type="button"
                        onClick={() => toggleTemplate(tpl)}
                        className={`rounded-xl px-4 py-1.5 text-xs font-bold transition ${
                          tpl.isActive
                            ? 'bg-emerald-100 text-emerald-800 hover:bg-emerald-200'
                            : 'bg-stone-200 text-stone-600 hover:bg-stone-300'
                        }`}
                      >
                        {tpl.isActive ? 'Đang bật' : 'Đang ẩn'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
