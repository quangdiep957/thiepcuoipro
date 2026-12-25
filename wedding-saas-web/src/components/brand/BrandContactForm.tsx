'use client';

import { useRef, useState } from 'react';
import { AlertCircle, CheckCircle2, MessageCircle, PhoneCall, Send } from 'lucide-react';

const OWNER_PHONE_RAW = '0911067145';
const OWNER_PHONE_DISPLAY = '0911 067 145';

interface FieldErrors {
  name?: string;
  phone?: string;
}

export function BrandContactForm() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [weddingDate, setWeddingDate] = useState('');
  const [need, setNeed] = useState('Tư vấn chọn mẫu & tạo thiệp trọn gói');
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitted, setSubmitted] = useState(false);
  const errorSummaryRef = useRef<HTMLDivElement>(null);

  const validateField = (field: 'name' | 'phone', value: string): string | undefined => {
    const trimmed = value.trim();
    if (field === 'name') {
      if (!trimmed) return 'Vui lòng nhập họ tên Cô Dâu / Chú Rể hoặc tên Studio.';
      if (trimmed.length < 2) return 'Họ tên cần có ít nhất 2 ký tự.';
    }
    if (field === 'phone') {
      const digits = trimmed.replace(/[\s().-]/g, '');
      if (!digits) return 'Vui lòng nhập số điện thoại hoặc số Zalo liên hệ.';
      if (!/^(0|\+84)\d{8,10}$/.test(digits)) {
        return 'Nhập số điện thoại Việt Nam hợp lệ (VD: 0911 067 145).';
      }
    }
    return undefined;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: FieldErrors = {
      name: validateField('name', name),
      phone: validateField('phone', phone),
    };
    const hasError = Boolean(nextErrors.name || nextErrors.phone);
    setErrors(nextErrors);
    if (hasError) {
      requestAnimationFrame(() => errorSummaryRef.current?.focus());
      return;
    }
    setSubmitted(true);
  };

  const zaloUrl = `https://zalo.me/${OWNER_PHONE_RAW}`;
  const errorEntries = Object.entries(errors).filter(([, msg]) => Boolean(msg)) as Array<
    ['name' | 'phone', string]
  >;

  if (submitted) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-2xl border border-emerald-200 bg-emerald-50/75 p-6 text-center"
      >
        <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </span>
        <h3 className="mt-3 font-serif-luxury text-xl font-bold text-[#141110]">
          Đã ghi nhận thông tin tư vấn!
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-[#44403C]">
          Cảm ơn <strong>{name}</strong>. Chủ sở hữu <strong>Bùi Quang Điệp</strong> sẽ liên hệ số{' '}
          <strong className="tabular-nums">{phone}</strong> sớm nhất. Để được phản hồi ngay lập tức,
          bạn có thể nhắn Zalo hoặc gọi trực tiếp:
        </p>
        <div className="mt-5 flex flex-wrap justify-center gap-2.5">
          <a
            href={zaloUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#0057D9] px-5 py-2.5 text-xs font-bold text-white shadow-sm transition-colors hover:bg-[#0046B3]"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            Nhắn Zalo {OWNER_PHONE_DISPLAY}
          </a>
          <a
            href={`tel:${OWNER_PHONE_RAW}`}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#8B1E24] px-5 py-2.5 text-xs font-bold text-white shadow-sm transition-colors hover:bg-[#6E151B]"
          >
            <PhoneCall className="h-4 w-4" aria-hidden="true" />
            Gọi ngay {OWNER_PHONE_DISPLAY}
          </a>
        </div>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-4 inline-flex min-h-[36px] items-center text-xs font-semibold text-[#57534E] underline underline-offset-4 hover:text-[#141110]"
        >
          Gửi yêu cầu khác
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {errorEntries.length > 0 && (
        <div
          ref={errorSummaryRef}
          tabIndex={-1}
          role="alert"
          aria-labelledby="contact-error-summary"
          className="rounded-xl border border-red-200 bg-red-50/90 p-3.5 text-xs text-red-900"
        >
          <p id="contact-error-summary" className="flex items-center gap-1.5 font-bold">
            <AlertCircle className="h-4 w-4 shrink-0 text-red-700" aria-hidden="true" />
            Vui lòng kiểm tra lại thông tin trước khi gửi:
          </p>
          <ul className="mt-1.5 list-disc space-y-1 pl-5">
            {errorEntries.map(([field, msg]) => (
              <li key={field}>
                <a href={`#contact-${field}`} className="underline underline-offset-2">
                  {msg}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div>
        <label htmlFor="contact-name" className="block text-xs font-semibold text-[#141110]">
          Họ tên Cô Dâu / Chú Rể (hoặc Studio) <span className="text-[#8B1E24]">*</span>
        </label>
        <input
          id="contact-name"
          name="name"
          type="text"
          required
          autoComplete="name"
          value={name}
          aria-invalid={Boolean(errors.name)}
          aria-describedby={errors.name ? 'contact-name-error' : undefined}
          onChange={(e) => {
            const next = e.target.value;
            setName(next);
            if (errors.name) {
              setErrors((prev) => ({ ...prev, name: validateField('name', next) }));
            }
          }}
          onBlur={() => {
            if (name.trim()) {
              setErrors((prev) => ({ ...prev, name: validateField('name', name) }));
            }
          }}
          placeholder="VD: Nguyễn Minh Tuấn & Thu Hà"
          className={`atelier-input mt-1.5 px-3.5 py-2.5 ${
            errors.name ? 'border-red-500 focus:border-red-600' : ''
          }`}
        />
        {errors.name && (
          <p id="contact-name-error" className="mt-1.5 text-xs font-medium text-red-700">
            {errors.name}
          </p>
        )}
      </div>

      <div className="grid gap-3.5 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-phone" className="block text-xs font-semibold text-[#141110]">
            Số điện thoại / Zalo <span className="text-[#8B1E24]">*</span>
          </label>
          <input
            id="contact-phone"
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            value={phone}
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={errors.phone ? 'contact-phone-error' : undefined}
            onChange={(e) => {
              const next = e.target.value;
              setPhone(next);
              if (errors.phone) {
                setErrors((prev) => ({ ...prev, phone: validateField('phone', next) }));
              }
            }}
            onBlur={() => {
              if (phone.trim()) {
                setErrors((prev) => ({ ...prev, phone: validateField('phone', phone) }));
              }
            }}
            placeholder="09xx xxx xxx"
            className={`atelier-input mt-1.5 px-3.5 py-2.5 ${
              errors.phone ? 'border-red-500 focus:border-red-600' : ''
            }`}
          />
          {errors.phone && (
            <p id="contact-phone-error" className="mt-1.5 text-xs font-medium text-red-700">
              {errors.phone}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contact-date" className="block text-xs font-semibold text-[#141110]">
            Ngày cưới dự kiến
          </label>
          <input
            id="contact-date"
            name="weddingDate"
            type="date"
            value={weddingDate}
            onChange={(e) => setWeddingDate(e.target.value)}
            className="atelier-input mt-1.5 px-3.5 py-2.5"
          />
        </div>
      </div>

      <div>
        <label htmlFor="contact-need" className="block text-xs font-semibold text-[#141110]">
          Nhu cầu hỗ trợ
        </label>
        <select
          id="contact-need"
          name="need"
          value={need}
          onChange={(e) => setNeed(e.target.value)}
          className="atelier-input mt-1.5 px-3.5 py-2.5"
        >
          <option>Tư vấn chọn mẫu &amp; tạo thiệp trọn gói</option>
          <option>Hỗ trợ nhập liệu &amp; chỉnh ảnh cưới giúp tôi</option>
          <option>Thiết kế concept thiệp cưới riêng theo yêu cầu</option>
          <option>Hợp tác Đại lý / Studio ảnh cưới (chiết khấu 30%)</option>
        </select>
      </div>

      <button
        type="submit"
        className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#8B1E24] px-5 py-3 text-sm font-semibold text-white shadow-[0_8px_20px_-8px_rgba(139,30,36,0.55)] transition-colors duration-200 hover:bg-[#6E151B]"
      >
        <Send className="h-4 w-4" aria-hidden="true" />
        Đăng Ký Tư Vấn Miễn Phí
      </button>

      <p className="text-center text-xs text-[#57534E]">
        Hoặc gọi trực tiếp Hotline / Zalo{' '}
        <a
          href={`tel:${OWNER_PHONE_RAW}`}
          className="tabular-nums font-bold text-[#8B1E24] hover:underline"
        >
          {OWNER_PHONE_DISPLAY}
        </a>{' '}
        (Bùi Quang Điệp)
      </p>
    </form>
  );
}
