'use client';

import { useState } from 'react';
import { CheckCircle2, MessageCircle, PhoneCall, Send } from 'lucide-react';

const OWNER_PHONE_RAW = '0911067145';
const OWNER_PHONE_DISPLAY = '0911 067 145';

export function BrandContactForm() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [weddingDate, setWeddingDate] = useState('');
  const [need, setNeed] = useState('Tư vấn chọn mẫu & tạo thiệp trọn gói');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSubmitted(true);
  };

  const zaloUrl = `https://zalo.me/${OWNER_PHONE_RAW}`;

  if (submitted) {
    return (
      <div className="rounded-3xl border border-emerald-200 bg-emerald-50/70 p-6 text-center">
        <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" />
        <h4 className="mt-3 font-serif-luxury text-xl font-bold text-stone-900">
          Đã ghi nhận thông tin tư vấn!
        </h4>
        <p className="mt-2 text-xs leading-relaxed text-stone-600">
          Cảm ơn <strong>{name}</strong>. Chủ sở hữu <strong>Bùi Quang Điệp</strong> sẽ liên hệ số{' '}
          <strong>{phone}</strong> sớm nhất. Để được hỗ trợ ngay lập tức, bạn có thể nhắn Zalo hoặc
          gọi trực tiếp bên dưới:
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-2.5">
          <a
            href={zaloUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#0068FF] px-5 py-2.5 text-xs font-bold text-white shadow-sm hover:opacity-95"
          >
            <MessageCircle className="h-4 w-4" />
            Nhắn Zalo {OWNER_PHONE_DISPLAY}
          </a>
          <a
            href={`tel:${OWNER_PHONE_RAW}`}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#8B1E24] px-5 py-2.5 text-xs font-bold text-white shadow-sm hover:bg-[#70161b]"
          >
            <PhoneCall className="h-4 w-4" />
            Gọi ngay {OWNER_PHONE_DISPLAY}
          </a>
        </div>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-4 text-[11px] font-semibold text-stone-500 underline"
        >
          Gửi yêu cầu khác
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3.5">
      <div>
        <label className="block text-xs font-semibold text-stone-700">
          Họ tên Cô Dâu / Chú Rể (hoặc Studio) *
        </label>
        <input
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="VD: Nguyễn Minh Tuấn & Thu Hà"
          className="mt-1 w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900 focus:border-[#8B1E24] focus:outline-none"
        />
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-semibold text-stone-700">
            Số điện thoại / Zalo *
          </label>
          <input
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="09xx xxx xxx"
            className="mt-1 w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900 focus:border-[#8B1E24] focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold text-stone-700">Ngày cưới dự kiến</label>
          <input
            type="date"
            value={weddingDate}
            onChange={(e) => setWeddingDate(e.target.value)}
            className="mt-1 w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900 focus:border-[#8B1E24] focus:outline-none"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold text-stone-700">Nhu cầu hỗ trợ</label>
        <select
          value={need}
          onChange={(e) => setNeed(e.target.value)}
          className="mt-1 w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900 focus:border-[#8B1E24] focus:outline-none"
        >
          <option>Tư vấn chọn mẫu &amp; tạo thiệp trọn gói</option>
          <option>Hỗ trợ nhập liệu &amp; chỉnh ảnh cưới giúp tôi</option>
          <option>Thiết kế concept thiệp cưới riêng theo yêu cầu</option>
          <option>Hợp tác Đại lý / Studio ảnh cưới (chiết khấu 30%)</option>
        </select>
      </div>

      <button
        type="submit"
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#8B1E24] px-5 py-3 text-sm font-bold text-white shadow-md shadow-[#8B1E24]/20 hover:bg-[#70161b] transition"
      >
        <Send className="h-4 w-4" />
        Đăng Ký Tư Vấn Miễn Phí
      </button>

      <p className="text-center text-[11px] text-stone-500">
        Hoặc gọi trực tiếp Hotline / Zalo{' '}
        <a href={`tel:${OWNER_PHONE_RAW}`} className="font-bold text-[#8B1E24] hover:underline">
          {OWNER_PHONE_DISPLAY}
        </a>{' '}
        (Bùi Quang Điệp)
      </p>
    </form>
  );
}
