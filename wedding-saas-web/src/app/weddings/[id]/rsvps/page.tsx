'use client';

import { use, useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ArrowLeft,
  CheckCircle2,
  Download,
  HelpCircle,
  MessageSquareHeart,
  Trash2,
  Users,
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
      .finally(() => setLoading(false));
  }, [authLoading, user, id, router]);

  const handleExportExcel = async () => {
    setExporting(true);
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
      alert(err instanceof Error ? err.message : 'Xuất Excel thất bại');
    } finally {
      setExporting(false);
    }
  };

  const handleDelete = async (rsvpId: number) => {
    if (!confirm('Xóa phản hồi / lời chúc này?')) return;
    await apiFetch(`/api/weddings/${id}/rsvps/${rsvpId}`, { method: 'DELETE' });
    setRsvps((prev) => prev.filter((r) => r.id !== rsvpId));
  };

  const statusPill = (status: string) => {
    if (status === 'yes')
      return <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-emerald-800">Sẽ tham dự</span>;
    if (status === 'maybe')
      return <span className="rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-800">Có thể</span>;
    return <span className="rounded-full bg-stone-200 px-2.5 py-0.5 text-xs font-semibold text-stone-700">Không thể đến</span>;
  };

  return (
    <div className="min-h-dvh-safe bg-[#faf7f5]">
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Link
              href="/dashboard"
              className="rounded-xl border border-stone-200 bg-white p-2.5 text-stone-600 hover:bg-stone-50"
            >
              <ArrowLeft className="h-4 w-4" />
            </Link>
            <div>
              <h1 className="font-serif-luxury text-2xl font-bold text-stone-900">
                Xác Nhận Tham Dự (RSVP) & Sổ Lưu Bút
              </h1>
              <p className="text-xs text-stone-500">
                Thống kê số lượng mâm cỗ thực tế và quản lý lời chúc mừng cưới.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleExportExcel}
            disabled={exporting}
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-700 px-5 py-2.5 text-xs font-semibold text-white shadow-xs hover:bg-emerald-800 disabled:opacity-60"
          >
            <Download className="h-4 w-4" />
            {exporting ? 'Đang tạo file...' : 'Xuất File Excel (.xlsx)'}
          </button>
        </div>

        {/* Stats Cards */}
        {stats && (
          <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
            <div className="rounded-2xl border border-stone-200 bg-white p-5">
              <div className="flex items-center justify-between text-emerald-700">
                <span className="text-xs font-semibold">Tổng khách tham dự</span>
                <Users className="h-4 w-4" />
              </div>
              <p className="mt-2 font-serif-luxury text-3xl font-bold text-stone-900">
                {stats.totalAttendingGuests}
              </p>
              <p className="text-[11px] text-stone-500">
                Từ {stats.attendingResponses} lượt xác nhận &quot;Sẽ tham dự&quot;
              </p>
            </div>

            <div className="rounded-2xl border border-stone-200 bg-white p-5">
              <div className="flex items-center justify-between text-amber-600">
                <span className="text-xs font-semibold">Có thể tham dự</span>
                <HelpCircle className="h-4 w-4" />
              </div>
              <p className="mt-2 font-serif-luxury text-3xl font-bold text-stone-900">
                {stats.maybeResponses}
              </p>
              <p className="text-[11px] text-stone-500">Đang cân nhắc sắp xếp</p>
            </div>

            <div className="rounded-2xl border border-stone-200 bg-white p-5">
              <div className="flex items-center justify-between text-stone-500">
                <span className="text-xs font-semibold">Báo bận</span>
                <XCircle className="h-4 w-4" />
              </div>
              <p className="mt-2 font-serif-luxury text-3xl font-bold text-stone-900">
                {stats.declinedResponses}
              </p>
              <p className="text-[11px] text-stone-500">Không thể đến chung vui</p>
            </div>

            <div className="rounded-2xl border border-stone-200 bg-white p-5">
              <div className="flex items-center justify-between text-[#8B1E24]">
                <span className="text-xs font-semibold">Lời chúc phúc</span>
                <MessageSquareHeart className="h-4 w-4" />
              </div>
              <p className="mt-2 font-serif-luxury text-3xl font-bold text-stone-900">
                {stats.totalWishes}
              </p>
              <p className="text-[11px] text-stone-500">Hiển thị trên thiệp online</p>
            </div>
          </div>
        )}

        {/* RSVP Table */}
        <div className="mt-6 overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-xs">
          {loading ? (
            <p className="p-8 text-center text-sm text-stone-500">Đang tải dữ liệu RSVP...</p>
          ) : rsvps.length === 0 ? (
            <div className="p-12 text-center text-stone-500">
              <CheckCircle2 className="mx-auto h-10 w-10 text-stone-300" />
              <p className="mt-3 text-sm">Chưa có khách mời nào gửi xác nhận tham dự.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-stone-100 bg-stone-50 text-xs uppercase text-stone-500">
                  <tr>
                    <th className="px-5 py-3.5">Khách mời</th>
                    <th className="px-5 py-3.5">Trạng thái</th>
                    <th className="px-5 py-3.5">Số người</th>
                    <th className="px-5 py-3.5">Lời chúc</th>
                    <th className="px-5 py-3.5">Thời gian</th>
                    <th className="px-5 py-3.5 text-right">Thao tác</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100">
                  {rsvps.map((r) => (
                    <tr key={r.id} className="hover:bg-stone-50/70">
                      <td className="px-5 py-4">
                        <p className="font-semibold text-stone-900">{r.guestName}</p>
                        {r.phone && <p className="text-xs text-stone-400">{r.phone}</p>}
                      </td>
                      <td className="px-5 py-4">{statusPill(r.attendStatus)}</td>
                      <td className="px-5 py-4 font-semibold text-stone-700">{r.guestCount}</td>
                      <td className="max-w-sm px-5 py-4 text-xs leading-relaxed text-stone-600">
                        {r.wishMessage || <span className="italic text-stone-400">—</span>}
                      </td>
                      <td className="px-5 py-4 text-xs text-stone-400">
                        {new Date(r.createdAt).toLocaleString('vi-VN')}
                      </td>
                      <td className="px-5 py-4 text-right">
                        <button
                          type="button"
                          onClick={() => handleDelete(r.id)}
                          className="rounded-lg p-1.5 text-stone-400 hover:bg-red-50 hover:text-red-600"
                          title="Xóa"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
