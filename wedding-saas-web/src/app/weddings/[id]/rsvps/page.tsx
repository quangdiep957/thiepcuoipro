'use client';

import { use, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Download,
  HelpCircle,
  MessageSquareHeart,
  Search,
  Trash2,
  Users,
  X,
  XCircle,
} from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { API_URL, apiFetch, getToken } from '@/lib/api';
import { useAuth } from '@/lib/auth';
import { RsvpItem } from '@/lib/types';

interface RsvpStats {
  totalResponses: number;
  attendingResponses: number;
  maybeResponses: number;
  declinedResponses: number;
  totalAttendingGuests: number;
  totalWishes: number;
}

export default function RsvpsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();

  const [rsvps, setRsvps] = useState<RsvpItem[]>([]);
  const [stats, setStats] = useState<RsvpStats | null>(null);
  const [slug, setSlug] = useState('');
  const [loading, setLoading] = useState(true);
  const [exporting, setExporting] = useState(false);
  const [statusFilter, setStatusFilter] = useState<'all' | 'yes' | 'maybe' | 'no'>('all');
  const [search, setSearch] = useState('');
  const [pendingDelete, setPendingDelete] = useState<RsvpItem | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!authLoading && !user) {
      router.replace('/login');
      return;
    }
    if (!user) return;

    apiFetch<{ rsvps: RsvpItem[]; stats: RsvpStats; slug: string }>(`/api/weddings/${id}/rsvps`)
      .then((res) => {
        setRsvps(res.rsvps);
        setStats(res.stats);
        setSlug(res.slug);
      })
      .catch((err) => setError(err instanceof Error ? err.message : 'Không tải được dữ liệu RSVP.'))
      .finally(() => setLoading(false));
  }, [authLoading, user, id, router]);

  useEffect(() => {
    if (!pendingDelete) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPendingDelete(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [pendingDelete]);

  const handleExportExcel = async () => {
    setExporting(true);
    setError('');
    try {
      const token = getToken();
      const res = await fetch(`${API_URL}/api/weddings/${id}/rsvps/export`, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
      if (!res.ok) throw new Error('Không thể xuất file Excel');
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `rsvp-${slug || id}.xlsx`;
      a.click();
      URL.revokeObjectURL(url);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Xuất Excel thất bại.');
    } finally {
      setExporting(false);
    }
  };

  const confirmDelete = async () => {
    if (!pendingDelete) return;
    setError('');
    try {
      await apiFetch(`/api/weddings/${id}/rsvps/${pendingDelete.id}`, { method: 'DELETE' });
      setRsvps((prev) => prev.filter((r) => r.id !== pendingDelete.id));
      setPendingDelete(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Không thể xóa phản hồi này.');
    }
  };

  const filteredRsvps = useMemo(() => {
    const q = search.trim().toLowerCase();
    return rsvps.filter((r) => {
      if (statusFilter !== 'all' && r.attendStatus !== statusFilter) return false;
      if (q) {
        const hay = `${r.guestName} ${r.phone || ''} ${r.wishMessage || ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [rsvps, statusFilter, search]);

  const statusPill = (status: string) => {
    if (status === 'yes') {
      return (
        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-semibold text-emerald-900">
          <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          Sẽ tham dự
        </span>
      );
    }
    if (status === 'maybe') {
      return (
        <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-1 text-xs font-semibold text-amber-950">
          <HelpCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          Có thể
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 rounded-full bg-[#EFE8E0] px-2.5 py-1 text-xs font-semibold text-[#44403C]">
        <XCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        Báo bận
      </span>
    );
  };

  return (
    <div className="min-h-dvh-safe bg-[#FAF7F3] text-[#141110]">
      <Navbar />
      <main id="main-content" className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:py-10">
        {/* Header */}
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E5DDD4] pb-6">
          <div className="flex items-center gap-3">
            <Link
              href="/dashboard"
              aria-label="Quay lại trang Thiệp của tôi"
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#E5DDD4] bg-white text-[#44403C] transition-colors hover:bg-[#F4EFE9] hover:text-[#141110]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </Link>
            <div>
              <h1 className="font-serif-luxury text-2xl font-bold text-[#141110]">
                Xác Nhận Tham Dự (RSVP) &amp; Sổ Lưu Bút
              </h1>
              <p className="mt-0.5 text-xs text-[#57534E]">
                Thống kê số lượng mâm cỗ thực tế và quản lý lời chúc mừng cưới.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleExportExcel}
            disabled={exporting}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#047857] px-5 py-2.5 text-xs font-semibold text-white shadow-xs transition-colors hover:bg-emerald-800 disabled:opacity-60"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            {exporting ? 'Đang tạo file...' : 'Xuất File Excel (.xlsx)'}
          </button>
        </header>

        {error && (
          <div
            role="alert"
            className="mt-5 flex items-center justify-between gap-3 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-900"
          >
            <span className="flex items-center gap-2">
              <AlertCircle className="h-4 w-4 shrink-0 text-red-700" aria-hidden="true" />
              {error}
            </span>
            <button
              type="button"
              onClick={() => setError('')}
              aria-label="Đóng thông báo lỗi"
              className="rounded-lg p-1 text-red-700 hover:bg-red-100"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        )}

        {/* Stats Cards */}
        {stats && (
          <section aria-label="Thống kê RSVP" className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
            <div className="atelier-card rounded-2xl p-5">
              <div className="flex items-center justify-between text-[#047857]">
                <span className="text-xs font-semibold">Tổng khách tham dự</span>
                <Users className="h-4 w-4" aria-hidden="true" />
              </div>
              <p className="tabular-nums mt-2 font-serif-luxury text-3xl font-bold text-[#141110]">
                {stats.totalAttendingGuests}
              </p>
              <p className="mt-0.5 text-[11px] text-[#57534E]">
                Từ {stats.attendingResponses} lượt xác nhận
              </p>
            </div>

            <div className="atelier-card rounded-2xl p-5">
              <div className="flex items-center justify-between text-amber-700">
                <span className="text-xs font-semibold">Có thể tham dự</span>
                <HelpCircle className="h-4 w-4" aria-hidden="true" />
              </div>
              <p className="tabular-nums mt-2 font-serif-luxury text-3xl font-bold text-[#141110]">
                {stats.maybeResponses}
              </p>
              <p className="mt-0.5 text-[11px] text-[#57534E]">Đang cân nhắc sắp xếp</p>
            </div>

            <div className="atelier-card rounded-2xl p-5">
              <div className="flex items-center justify-between text-[#57534E]">
                <span className="text-xs font-semibold">Báo bận</span>
                <XCircle className="h-4 w-4" aria-hidden="true" />
              </div>
              <p className="tabular-nums mt-2 font-serif-luxury text-3xl font-bold text-[#141110]">
                {stats.declinedResponses}
              </p>
              <p className="mt-0.5 text-[11px] text-[#57534E]">Không thể đến chung vui</p>
            </div>

            <div className="atelier-card rounded-2xl p-5">
              <div className="flex items-center justify-between text-[#8B1E24]">
                <span className="text-xs font-semibold">Lời chúc phúc</span>
                <MessageSquareHeart className="h-4 w-4" aria-hidden="true" />
              </div>
              <p className="tabular-nums mt-2 font-serif-luxury text-3xl font-bold text-[#141110]">
                {stats.totalWishes}
              </p>
              <p className="mt-0.5 text-[11px] text-[#57534E]">Hiển thị trên thiệp online</p>
            </div>
          </section>
        )}

        {/* Filter Bar & Table */}
        <section aria-label="Bảng phản hồi khách mời" className="atelier-card mt-6 overflow-hidden rounded-3xl">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EFE8E0] bg-[#FAF7F3]/70 px-5 py-3.5">
            <div className="flex flex-wrap gap-1.5" role="group" aria-label="Lọc theo trạng thái">
              {[
                { key: 'all', label: `Tất cả (${rsvps.length})` },
                { key: 'yes', label: 'Sẽ tham dự' },
                { key: 'maybe', label: 'Có thể' },
                { key: 'no', label: 'Báo bận' },
              ].map((f) => {
                const active = statusFilter === f.key;
                return (
                  <button
                    key={f.key}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setStatusFilter(f.key as 'all' | 'yes' | 'maybe' | 'no')}
                    className={`min-h-[36px] rounded-xl px-3 py-1.5 text-xs font-semibold transition-colors ${
                      active
                        ? 'bg-[#1C1917] text-white'
                        : 'border border-[#E5DDD4] bg-white text-[#44403C] hover:bg-[#F4EFE9]'
                    }`}
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full sm:w-64">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#57534E]"
                aria-hidden="true"
              />
              <input
                type="search"
                aria-label="Tìm trong danh sách RSVP"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Tìm tên khách hoặc lời chúc..."
                className="atelier-input min-h-[38px] py-1.5 pl-9 pr-3 text-xs"
              />
            </div>
          </div>

          {loading ? (
            <div className="space-y-3 p-6">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-14 animate-pulse rounded-xl bg-[#F4EFE9]" />
              ))}
            </div>
          ) : filteredRsvps.length === 0 ? (
            <div className="p-12 text-center text-[#57534E]">
              <CheckCircle2 className="mx-auto h-10 w-10 text-[#D4C8BC]" aria-hidden="true" />
              <p className="mt-3 text-sm">
                {rsvps.length === 0
                  ? 'Chưa có khách mời nào gửi xác nhận tham dự.'
                  : 'Không có phản hồi nào phù hợp với bộ lọc hiện tại.'}
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-[#EFE8E0] bg-[#FAF7F3] text-xs uppercase tracking-wider text-[#57534E]">
                  <tr>
                    <th className="px-5 py-3.5 font-semibold">Khách mời</th>
                    <th className="px-5 py-3.5 font-semibold">Trạng thái</th>
                    <th className="px-5 py-3.5 font-semibold">Số người</th>
                    <th className="px-5 py-3.5 font-semibold">Lời chúc</th>
                    <th className="px-5 py-3.5 font-semibold">Thời gian</th>
                    <th className="px-5 py-3.5 text-right font-semibold">Thao tác</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#EFE8E0]">
                  {filteredRsvps.map((r) => (
                    <tr key={r.id} className="transition-colors hover:bg-[#FAF7F3]/70">
                      <td className="px-5 py-4">
                        <p className="font-semibold text-[#141110]">{r.guestName}</p>
                        {r.phone && <p className="tabular-nums text-xs text-[#57534E]">{r.phone}</p>}
                      </td>
                      <td className="px-5 py-4">{statusPill(r.attendStatus)}</td>
                      <td className="tabular-nums px-5 py-4 font-semibold text-[#141110]">
                        {r.guestCount}
                      </td>
                      <td className="max-w-sm px-5 py-4 text-xs leading-relaxed text-[#44403C]">
                        {r.wishMessage || <span className="italic text-[#A89F96]">—</span>}
                      </td>
                      <td className="tabular-nums whitespace-nowrap px-5 py-4 text-xs text-[#57534E]">
                        {new Date(r.createdAt).toLocaleString('vi-VN')}
                      </td>
                      <td className="px-5 py-4 text-right">
                        <button
                          type="button"
                          onClick={() => setPendingDelete(r)}
                          className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#57534E] transition-colors hover:bg-red-50 hover:text-red-700"
                          title="Xóa phản hồi"
                          aria-label={`Xóa phản hồi của ${r.guestName}`}
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>

      {/* Accessible Delete Dialog */}
      {pendingDelete && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
          onClick={() => setPendingDelete(null)}
        >
          <div
            role="alertdialog"
            aria-modal="true"
            aria-labelledby="delete-rsvp-title"
            className="w-full max-w-md rounded-3xl border border-[#E5DDD4] bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 id="delete-rsvp-title" className="font-serif-luxury text-xl font-bold text-[#141110]">
              Xóa phản hồi / lời chúc?
            </h2>
            <p className="mt-2 text-sm text-[#57534E]">
              Bạn muốn xóa phản hồi của <strong className="text-[#141110]">{pendingDelete.guestName}</strong>{' '}
              khỏi sổ lưu bút và thống kê RSVP?
            </p>
            <div className="mt-6 flex justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setPendingDelete(null)}
                className="min-h-[42px] rounded-xl border border-[#D4C8BC] bg-white px-4 py-2 text-xs font-semibold text-[#44403C] hover:bg-[#F4EFE9]"
              >
                Hủy
              </button>
              <button
                type="button"
                onClick={confirmDelete}
                className="min-h-[42px] rounded-xl bg-[#B91C1C] px-4 py-2 text-xs font-semibold text-white hover:bg-red-800"
              >
                Xác nhận xóa
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
