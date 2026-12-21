'use client';

import { use, useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ArrowLeft,
  Check,
  Copy,
  ExternalLink,
  Plus,
  Send,
  Trash2,
  Users,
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
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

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
      .finally(() => setLoading(false));
  }, [authLoading, user, id, router]);

  const handleAddSingle = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim()) return;
    const res = await apiFetch<{ guest: GuestItem }>(`/api/weddings/${id}/guests`, {
      method: 'POST',
      body: JSON.stringify({ guestName: guestName.trim(), guestGroup }),
    });
    setGuests((prev) => [res.guest, ...prev]);
    setGuestName('');
  };

  const handleAddBulk = async () => {
    const lines = bulkText
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean);
    if (lines.length === 0) return;

    const res = await apiFetch<{ guests: GuestItem[] }>(`/api/weddings/${id}/guests`, {
      method: 'POST',
      body: JSON.stringify({
        guests: lines.map((name) => ({ guestName: name, guestGroup })),
      }),
    });
    setGuests((prev) => [...res.guests, ...prev]);
    setBulkText('');
    setShowBulk(false);
  };

  const handleDelete = async (guestId: number) => {
    await apiFetch(`/api/weddings/${id}/guests/${guestId}`, { method: 'DELETE' });
    setGuests((prev) => prev.filter((g) => g.id !== guestId));
  };

  const buildGuestUrl = (code: string) =>
    `${typeof window !== 'undefined' ? window.location.origin : ''}/${slug}?g=${encodeURIComponent(code)}`;

  const copyText = (text: string, key: string) => {
    navigator.clipboard?.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  return (
    <div className="min-h-dvh-safe bg-[#faf7f5]">
      <Navbar />
      <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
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
                Danh Sách Khách Mời Cá Nhân Hóa (?g=)
              </h1>
              <p className="text-xs text-stone-500">
                Mỗi khách mời có đường dẫn riêng tự động hiển thị tên trên thiệp khi gửi qua Zalo / Messenger.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setShowBulk((v) => !v)}
            className="rounded-xl border border-stone-300 bg-white px-4 py-2 text-xs font-semibold text-stone-700 hover:bg-stone-50"
          >
            {showBulk ? 'Thêm từng khách' : 'Nhập nhanh nhiều khách'}
          </button>
        </div>

        {/* Add Guest Form */}
        <div className="mt-6 rounded-3xl border border-stone-200 bg-white p-5 shadow-xs">
          {showBulk ? (
            <div className="space-y-3">
              <label className="block text-xs font-bold text-stone-700">
                Dán danh sách tên khách mời (mỗi dòng 1 tên)
              </label>
              <textarea
                rows={4}
                value={bulkText}
                onChange={(e) => setBulkText(e.target.value)}
                placeholder={'Anh Hoàng Nam & Gia Đình\nChị Ngọc Lan\nBạn Minh Khôi'}
                className="w-full rounded-xl border border-stone-300 p-3 text-sm focus:border-[#8B1E24] focus:outline-none"
              />
              <div className="flex flex-wrap items-center justify-between gap-3">
                <input
                  type="text"
                  value={guestGroup}
                  onChange={(e) => setGuestGroup(e.target.value)}
                  placeholder="Nhóm khách (VD: Đồng nghiệp)"
                  className="rounded-xl border border-stone-300 px-3 py-2 text-xs"
                />
                <button
                  type="button"
                  onClick={handleAddBulk}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#8B1E24] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#70161b]"
                >
                  <Plus className="h-4 w-4" />
                  Tạo hàng loạt link cá nhân hóa
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleAddSingle} className="grid gap-3 sm:grid-cols-12">
              <input
                type="text"
                required
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                placeholder="Tên hiển thị trên thiệp (VD: Anh Hoàng Nam & Gia Đình)"
                className="sm:col-span-6 rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm focus:border-[#8B1E24] focus:outline-none"
              />
              <input
                type="text"
                value={guestGroup}
                onChange={(e) => setGuestGroup(e.target.value)}
                placeholder="Nhóm khách (VD: Bạn Đại Học)"
                className="sm:col-span-3 rounded-xl border border-stone-300 px-3.5 py-2.5 text-sm focus:border-[#8B1E24] focus:outline-none"
              />
              <button
                type="submit"
                className="sm:col-span-3 inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#8B1E24] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#70161b]"
              >
                <Plus className="h-4 w-4" />
                Thêm khách mời
              </button>
            </form>
          )}
        </div>

        {/* Guests Table */}
        <div className="mt-6 overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-xs">
          <div className="flex items-center justify-between border-b border-stone-100 px-5 py-3.5">
            <span className="inline-flex items-center gap-2 text-sm font-bold text-stone-900">
              <Users className="h-4 w-4 text-[#8B1E24]" />
              Tổng số khách mời: {guests.length}
            </span>
          </div>

          {loading ? (
            <p className="p-8 text-center text-sm text-stone-500">Đang tải danh sách...</p>
          ) : guests.length === 0 ? (
            <p className="p-10 text-center text-sm text-stone-500">
              Chưa có khách mời nào. Thêm tên khách ở trên để tạo link cá nhân hóa gửi Zalo nhé!
            </p>
          ) : (
            <div className="divide-y divide-stone-100">
              {guests.map((g) => {
                const url = buildGuestUrl(g.guestCode);
                const zaloMsg = `Trân trọng kính mời ${g.guestName} đến chung vui trong ngày trọng đại của gia đình chúng mình! Xem thiệp cưới online tại đây: ${url}`;
                return (
                  <div
                    key={g.id}
                    className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 hover:bg-stone-50/70"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="font-semibold text-stone-900">{g.guestName}</p>
                        {g.guestGroup && (
                          <span className="rounded-full bg-stone-100 px-2.5 py-0.5 text-[11px] font-medium text-stone-600">
                            {g.guestGroup}
                          </span>
                        )}
                      </div>
                      <p className="mt-0.5 font-mono text-xs text-stone-400">
                        /{slug}?g={g.guestCode}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => copyText(url, `url-${g.id}`)}
                        className="inline-flex items-center gap-1 rounded-xl border border-stone-200 bg-white px-3 py-1.5 text-xs font-semibold text-stone-700 hover:bg-stone-100"
                      >
                        {copiedKey === `url-${g.id}` ? (
                          <Check className="h-3.5 w-3.5 text-emerald-600" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" />
                        )}
                        Copy Link
                      </button>
                      <button
                        type="button"
                        onClick={() => copyText(zaloMsg, `zalo-${g.id}`)}
                        className="inline-flex items-center gap-1 rounded-xl bg-sky-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-sky-700"
                      >
                        {copiedKey === `zalo-${g.id}` ? (
                          <Check className="h-3.5 w-3.5" />
                        ) : (
                          <Send className="h-3.5 w-3.5" />
                        )}
                        Copy tin nhắn Zalo
                      </button>
                      <Link
                        href={`/${slug}?g=${encodeURIComponent(g.guestCode)}`}
                        target="_blank"
                        className="rounded-xl border border-stone-200 p-1.5 text-stone-500 hover:bg-stone-100 hover:text-stone-900"
                        title="Xem thử thiệp của khách này"
                      >
                        <ExternalLink className="h-4 w-4" />
                      </Link>
                      <button
                        type="button"
                        onClick={() => handleDelete(g.id)}
                        className="rounded-xl p-1.5 text-stone-400 hover:bg-red-50 hover:text-red-600"
                        title="Xóa khách"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
