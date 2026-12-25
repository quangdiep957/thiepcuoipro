'use client';

import { use, useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  AlertCircle,
  ArrowLeft,
  Check,
  Copy,
  ExternalLink,
  Plus,
  Search,
  Send,
  Trash2,
  Users,
  X,
} from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { apiFetch } from '@/lib/api';
import { useAuth } from '@/lib/auth';
import { GuestItem } from '@/lib/types';

export default function GuestsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();

  const [guests, setGuests] = useState<GuestItem[]>([]);
  const [slug, setSlug] = useState('');
  const [loading, setLoading] = useState(true);
  const [guestName, setGuestName] = useState('');
  const [guestGroup, setGuestGroup] = useState('Bạn Thân');
  const [bulkText, setBulkText] = useState('');
  const [showBulk, setShowBulk] = useState(false);
  const [search, setSearch] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!authLoading && !user) {
      router.replace('/login');
      return;
    }
    if (!user) return;

    apiFetch<{ guests: GuestItem[]; slug: string }>(`/api/weddings/${id}/guests`)
      .then((res) => {
        setGuests(res.guests);
        setSlug(res.slug);
      })
      .catch((err) => setError(err instanceof Error ? err.message : 'Không tải được danh sách khách mời.'))
      .finally(() => setLoading(false));
  }, [authLoading, user, id, router]);

  const handleAddSingle = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim()) return;
    setSubmitting(true);
    setError('');
    try {
      const res = await apiFetch<{ guest: GuestItem }>(`/api/weddings/${id}/guests`, {
        method: 'POST',
        body: JSON.stringify({ guestName: guestName.trim(), guestGroup: guestGroup.trim() }),
      });
      setGuests((prev) => [res.guest, ...prev]);
      setGuestName('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Thêm khách mời thất bại.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleAddBulk = async () => {
    const lines = bulkText
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean);
    if (lines.length === 0) return;

    setSubmitting(true);
    setError('');
    try {
      const res = await apiFetch<{ guests: GuestItem[] }>(`/api/weddings/${id}/guests`, {
        method: 'POST',
        body: JSON.stringify({
          guests: lines.map((name) => ({ guestName: name, guestGroup: guestGroup.trim() })),
        }),
      });
      setGuests((prev) => [...res.guests, ...prev]);
      setBulkText('');
      setShowBulk(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Tạo danh sách khách hàng loạt thất bại.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (guestId: number) => {
    setError('');
    try {
      await apiFetch(`/api/weddings/${id}/guests/${guestId}`, { method: 'DELETE' });
      setGuests((prev) => prev.filter((g) => g.id !== guestId));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Không thể xóa khách mời.');
    }
  };

  const filteredGuests = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return guests;
    return guests.filter((g) =>
      `${g.guestName} ${g.guestGroup || ''} ${g.guestCode}`.toLowerCase().includes(q)
    );
  }, [guests, search]);

  const buildGuestUrl = (code: string) =>
    `${typeof window !== 'undefined' ? window.location.origin : ''}/${slug}?g=${encodeURIComponent(code)}`;

  const copyText = (text: string, key: string) => {
    navigator.clipboard?.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  return (
    <div className="min-h-dvh-safe bg-[#FAF7F3] text-[#141110]">
      <Navbar />
      <main id="main-content" className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:py-10">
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
                Danh Sách Khách Mời Cá Nhân Hóa (?g=)
              </h1>
              <p className="mt-0.5 text-xs text-[#57534E]">
                Mỗi khách mời có đường dẫn riêng tự động hiển thị tên trên thiệp khi gửi qua Zalo /
                Messenger.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setShowBulk((v) => !v)}
            className="min-h-[42px] rounded-xl border border-[#D4C8BC] bg-white px-4 py-2 text-xs font-semibold text-[#141110] transition-colors hover:bg-[#F4EFE9]"
          >
            {showBulk ? 'Chuyển sang thêm từng khách' : 'Nhập nhanh nhiều khách'}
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

        {/* Add Guest Form */}
        <section aria-label="Thêm khách mời mới" className="atelier-card mt-6 rounded-3xl p-5 sm:p-6">
          {showBulk ? (
            <div className="space-y-3.5">
              <div>
                <label htmlFor="bulk-guests" className="block text-xs font-bold text-[#141110]">
                  Dán danh sách tên khách mời (mỗi dòng 1 tên)
                </label>
                <textarea
                  id="bulk-guests"
                  rows={4}
                  value={bulkText}
                  onChange={(e) => setBulkText(e.target.value)}
                  placeholder={'Anh Hoàng Nam & Gia Đình\nChị Ngọc Lan\nBạn Minh Khôi'}
                  className="atelier-input mt-1.5 p-3"
                />
              </div>
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div className="w-full sm:w-64">
                  <label htmlFor="bulk-group" className="block text-xs font-semibold text-[#57534E]">
                    Nhóm khách mặc định
                  </label>
                  <input
                    id="bulk-group"
                    type="text"
                    value={guestGroup}
                    onChange={(e) => setGuestGroup(e.target.value)}
                    placeholder="VD: Đồng nghiệp"
                    className="atelier-input mt-1 px-3 py-2 text-sm"
                  />
                </div>
                <button
                  type="button"
                  disabled={submitting}
                  onClick={handleAddBulk}
                  className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl bg-[#8B1E24] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#6E151B] disabled:opacity-60"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  {submitting ? 'Đang tạo...' : 'Tạo hàng loạt link cá nhân hóa'}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleAddSingle} className="grid items-end gap-3.5 sm:grid-cols-12">
              <div className="sm:col-span-6">
                <label htmlFor="single-guest-name" className="block text-xs font-semibold text-[#141110]">
                  Tên hiển thị trên thiệp <span className="text-[#8B1E24]">*</span>
                </label>
                <input
                  id="single-guest-name"
                  type="text"
                  required
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="VD: Anh Hoàng Nam & Gia Đình"
                  className="atelier-input mt-1.5 px-3.5 py-2.5"
                />
              </div>
              <div className="sm:col-span-3">
                <label htmlFor="single-guest-group" className="block text-xs font-semibold text-[#141110]">
                  Nhóm khách
                </label>
                <input
                  id="single-guest-group"
                  type="text"
                  value={guestGroup}
                  onChange={(e) => setGuestGroup(e.target.value)}
                  placeholder="VD: Bạn Đại Học"
                  className="atelier-input mt-1.5 px-3.5 py-2.5"
                />
              </div>
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-[#8B1E24] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#6E151B] disabled:opacity-60 sm:col-span-3"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                {submitting ? 'Đang thêm...' : 'Thêm khách mời'}
              </button>
            </form>
          )}
        </section>

        {/* Guests List */}
        <section aria-label="Danh sách khách mời" className="atelier-card mt-6 overflow-hidden rounded-3xl">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#EFE8E0] bg-[#FAF7F3]/70 px-5 py-3.5">
            <span className="tabular-nums inline-flex items-center gap-2 text-sm font-bold text-[#141110]">
              <Users className="h-4 w-4 text-[#8B1E24]" aria-hidden="true" />
              Tổng số khách mời: {guests.length}
            </span>
            <div className="relative w-full sm:w-64">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#57534E]"
                aria-hidden="true"
              />
              <input
                type="search"
                aria-label="Tìm khách mời"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Tìm theo tên hoặc nhóm..."
                className="atelier-input min-h-[38px] py-1.5 pl-9 pr-3 text-xs"
              />
            </div>
          </div>

          <div aria-live="polite" className="sr-only">
            {copiedKey ? 'Đã sao chép vào bộ nhớ tạm' : ''}
          </div>

          {loading ? (
            <div className="space-y-3 p-5">
              {[1, 2, 3].map((i) => (
                <div key={i} className="h-14 animate-pulse rounded-xl bg-[#F4EFE9]" />
              ))}
            </div>
          ) : filteredGuests.length === 0 ? (
            <div className="p-10 text-center text-sm text-[#57534E]">
              {guests.length === 0
                ? 'Chưa có khách mời nào. Thêm tên khách ở trên để tạo link cá nhân hóa gửi Zalo nhé.'
                : 'Không tìm thấy khách mời khớp với từ khóa tìm kiếm.'}
            </div>
          ) : (
            <div className="divide-y divide-[#EFE8E0]">
              {filteredGuests.map((g) => {
                const url = buildGuestUrl(g.guestCode);
                const zaloMsg = `Trân trọng kính mời ${g.guestName} đến chung vui trong ngày trọng đại của gia đình chúng mình! Xem thiệp cưới online tại đây: ${url}`;
                return (
                  <div
                    key={g.id}
                    className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 transition-colors hover:bg-[#FAF7F3]/70"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="font-semibold text-[#141110]">{g.guestName}</p>
                        {g.guestGroup && (
                          <span className="rounded-full bg-[#F4EFE9] px-2.5 py-0.5 text-[11px] font-medium text-[#44403C]">
                            {g.guestGroup}
                          </span>
                        )}
                      </div>
                      <p className="mt-0.5 truncate font-mono text-xs text-[#57534E]">
                        /{slug}?g={g.guestCode}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => copyText(url, `url-${g.id}`)}
                        className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-[#D4C8BC] bg-white px-3 py-1.5 text-xs font-semibold text-[#141110] transition-colors hover:bg-[#F4EFE9]"
                      >
                        {copiedKey === `url-${g.id}` ? (
                          <Check className="h-3.5 w-3.5 text-[#047857]" aria-hidden="true" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                        {copiedKey === `url-${g.id}` ? 'Đã chép' : 'Copy Link'}
                      </button>
                      <button
                        type="button"
                        onClick={() => copyText(zaloMsg, `zalo-${g.id}`)}
                        className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl bg-[#0057D9] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#0046B3]"
                      >
                        {copiedKey === `zalo-${g.id}` ? (
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        ) : (
                          <Send className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                        {copiedKey === `zalo-${g.id}` ? 'Đã chép tin' : 'Copy tin nhắn Zalo'}
                      </button>
                      <Link
                        href={`/${slug}?g=${encodeURIComponent(g.guestCode)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#E5DDD4] text-[#57534E] transition-colors hover:bg-[#F4EFE9] hover:text-[#141110]"
                        title="Xem thử thiệp của khách này"
                        aria-label={`Xem thử thiệp của ${g.guestName}`}
                      >
                        <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      </Link>
                      <button
                        type="button"
                        onClick={() => handleDelete(g.id)}
                        className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-[#57534E] transition-colors hover:bg-red-50 hover:text-red-700"
                        title="Xóa khách mời"
                        aria-label={`Xóa khách mời ${g.guestName}`}
                      >
                        <Trash2 className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
