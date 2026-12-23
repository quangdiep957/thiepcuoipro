'use client';

import { useState } from 'react';
import { CheckCircle2, Heart, MessageCircleHeart, Send } from 'lucide-react';
import { apiFetch } from '@/lib/api';
import { RsvpItem } from '@/lib/types';

interface Props {
  slug?: string;
  initialGuestName?: string;
  initialWishes?: RsvpItem[];
  showRsvp?: boolean;
  showWishes?: boolean;
  accentColor?: string;
  previewMode?: boolean;
}

export function RsvpAndWishesSection({
  slug,
  initialGuestName = '',
  initialWishes = [],
  showRsvp = true,
  showWishes = true,
  accentColor = '#8B1E24',
  previewMode = false,
}: Props) {
  const [guestName, setGuestName] = useState(initialGuestName);
  const [phone, setPhone] = useState('');
  const [attendStatus, setAttendStatus] = useState<'yes' | 'maybe' | 'no'>('yes');
  const [guestCount, setGuestCount] = useState(1);
  const [wishMessage, setWishMessage] = useState('');
  const [wishes, setWishes] = useState<RsvpItem[]>(initialWishes);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  if (!showRsvp && !showWishes) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim()) {
      setError('Vui lòng nhập tên của bạn');
      return;
    }

    setError('');
    setSubmitting(true);

    try {
      if (previewMode || !slug) {
        const fake: RsvpItem = {
          id: Date.now(),
          guestName: guestName.trim(),
          attendStatus,
          guestCount,
          wishMessage: wishMessage.trim(),
          createdAt: new Date().toISOString(),
        };
        if (fake.wishMessage) setWishes((prev) => [fake, ...prev]);
        setSubmitted(true);
      } else {
        const res = await apiFetch<{ rsvp: RsvpItem }>(`/api/public/weddings/${slug}/rsvps`, {
          method: 'POST',
          token: null,
          body: JSON.stringify({
            guestName: guestName.trim(),
            phone: phone.trim(),
            attendStatus,
            guestCount: attendStatus === 'no' ? 0 : guestCount,
            wishMessage: wishMessage.trim(),
          }),
        });
        if (res.rsvp.wishMessage) {
          setWishes((prev) => [res.rsvp, ...prev]);
        }
        setSubmitted(true);
      }
      setWishMessage('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Không thể gửi xác nhận, vui lòng thử lại');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="mx-auto max-w-xl px-4 py-12">
      {showRsvp && (
        <div className="rounded-3xl border border-stone-200/80 bg-white/95 p-6 shadow-sm sm:p-8">
          <div className="text-center">
            <span
              className="inline-flex h-11 w-11 items-center justify-center rounded-full text-white"
              style={{ backgroundColor: accentColor }}
            >
              <MessageCircleHeart className="h-5 w-5" />
            </span>
            <h3 className="mt-3 font-serif-luxury text-2xl font-bold text-stone-900">
              Xác Nhận Tham Dự & Sổ Lưu Bút
            </h3>
            <p className="mt-1 text-sm text-stone-500">
              Cho hai gia đình biết sự hiện diện của bạn và gửi lời chúc tốt đẹp nhất
            </p>
          </div>

          {submitted ? (
            <div className="mt-6 rounded-2xl bg-emerald-50 p-5 text-center text-emerald-900">
              <CheckCircle2 className="mx-auto h-9 w-9 text-emerald-600" />
              <p className="mt-2 font-semibold">Cảm ơn {guestName} rất nhiều!</p>
              <p className="mt-1 text-xs text-emerald-700">
                Xác nhận và lời chúc của bạn đã được gửi tới Cô Dâu & Chú Rể.
              </p>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-3 text-xs font-semibold underline"
              >
                Gửi thêm lời chúc khác
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="rsvp-guest-name"
                  className="block text-xs font-semibold uppercase tracking-wider text-stone-700"
                >
                  Tên của bạn *
                </label>
                <input
                  id="rsvp-guest-name"
                  type="text"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="Ví dụ: Anh Hoàng Nam"
                  className="mt-1.5 w-full rounded-xl border border-stone-300 px-4 py-2.5 text-sm text-stone-900 focus:border-stone-500"
                  required
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="rsvp-phone"
                    className="block text-xs font-semibold uppercase tracking-wider text-stone-700"
                  >
                    Số điện thoại
                  </label>
                  <input
                    id="rsvp-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Không bắt buộc"
                    className="mt-1.5 w-full rounded-xl border border-stone-300 px-4 py-2.5 text-sm text-stone-900 focus:border-stone-500"
                  />
                </div>

                <div>
                  <label
                    htmlFor="rsvp-guest-count"
                    className="block text-xs font-semibold uppercase tracking-wider text-stone-700"
                  >
                    Số người đi cùng
                  </label>
                  <select
                    id="rsvp-guest-count"
                    value={guestCount}
                    onChange={(e) => setGuestCount(Number(e.target.value))}
                    disabled={attendStatus === 'no'}
                    className="mt-1.5 w-full rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-sm text-stone-900 focus:border-stone-500 disabled:opacity-50"
                  >
                    {[1, 2, 3, 4, 5, 6].map((n) => (
                      <option key={n} value={n}>
                        {n} người
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <fieldset>
                <legend className="block text-xs font-semibold uppercase tracking-wider text-stone-700">
                  Bạn sẽ tham dự chứ?
                </legend>
                <div className="mt-1.5 grid grid-cols-3 gap-2">
                  {[
                    { value: 'yes', label: 'Sẽ tham dự' },
                    { value: 'maybe', label: 'Có thể' },
                    { value: 'no', label: 'Rất tiếc bận' },
                  ].map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      aria-pressed={attendStatus === opt.value}
                      onClick={() => setAttendStatus(opt.value as 'yes' | 'maybe' | 'no')}
                      className={`rounded-xl border px-3 py-2 text-xs font-semibold transition ${
                        attendStatus === opt.value
                          ? 'border-transparent text-white shadow-sm'
                          : 'border-stone-200 bg-stone-50 text-stone-700 hover:bg-stone-100'
                      }`}
                      style={attendStatus === opt.value ? { backgroundColor: accentColor } : undefined}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </fieldset>

              <div>
                <label
                  htmlFor="rsvp-wish-message"
                  className="block text-xs font-semibold uppercase tracking-wider text-stone-700"
                >
                  Lời chúc phúc
                </label>
                <textarea
                  id="rsvp-wish-message"
                  rows={3}
                  value={wishMessage}
                  onChange={(e) => setWishMessage(e.target.value)}
                  placeholder="Gửi lời chúc trăm năm hạnh phúc tới đôi uyên ương..."
                  className="mt-1.5 w-full rounded-xl border border-stone-300 px-4 py-2.5 text-sm text-stone-900 focus:border-stone-500"
                />
              </div>

              {error && <p className="text-xs font-medium text-red-600">{error}</p>}

              <button
                type="submit"
                disabled={submitting}
                className="flex w-full items-center justify-center gap-2 rounded-xl py-3 text-sm font-semibold text-white shadow-md transition hover:opacity-95 disabled:opacity-60"
                style={{ backgroundColor: accentColor }}
              >
                <Send className="h-4 w-4" />
                {submitting ? 'Đang gửi...' : 'Gửi Xác Nhận & Lời Chúc'}
              </button>
            </form>
          )}
        </div>
      )}

      {showWishes && wishes.length > 0 && (
        <div className="mt-8 space-y-3">
          <div className="flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-stone-500">
            <Heart className="h-3.5 w-3.5 fill-current" style={{ color: accentColor }} />
            <span>Lời chúc từ người thân ({wishes.length})</span>
          </div>
          <div className="max-h-96 space-y-3 overflow-y-auto pr-1">
            {wishes.map((w) => (
              <div
                key={w.id}
                className="rounded-2xl border border-stone-200/70 bg-white/90 p-4 shadow-xs"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-semibold text-sm text-stone-900">{w.guestName}</span>
                  <span className="text-[11px] text-stone-400" suppressHydrationWarning>
                    {(() => {
                      const d = new Date(w.createdAt);
                      if (Number.isNaN(d.getTime())) return '';
                      return `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}/${d.getFullYear()}`;
                    })()}
                  </span>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-stone-600">{w.wishMessage}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
