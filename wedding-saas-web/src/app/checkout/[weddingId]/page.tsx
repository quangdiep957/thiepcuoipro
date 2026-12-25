'use client';

import { use, useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  AlertCircle,
  ArrowLeft,
  Check,
  CheckCircle2,
  Copy,
  Crown,
  Loader2,
  ShieldCheck,
  Sparkles,
  X,
  Zap,
} from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { apiFetch } from '@/lib/api';
import { useAuth } from '@/lib/auth';
import { OrderItem, WeddingItem } from '@/lib/types';
import { formatVnd } from '@/lib/vietqr';

interface PaymentInfo {
  bankId: string;
  accountNo: string;
  accountName: string;
  amount: number;
  content: string;
  qrUrl: string;
}

const PLANS = [
  {
    key: 'basic' as const,
    name: 'Gói Cơ Bản (Basic)',
    price: 199000,
    duration: 'Lưu trữ 6 tháng',
    features: [
      'Gỡ hoàn toàn watermark Thiệp Hỷ',
      'Mở khóa mẫu phổ thông & cổ điển',
      'Form RSVP, Sổ lời chúc & xuất file Excel',
      'Hộp mừng cưới VietQR cho Cô Dâu & Chú Rể',
    ],
  },
  {
    key: 'pro' as const,
    name: 'Gói Nâng Cao (Pro)',
    price: 349000,
    duration: 'Lưu trữ 12 tháng',
    recommended: true,
    features: [
      'Toàn bộ quyền lợi gói Basic',
      'Mở khóa toàn bộ 100 mẫu Hot Trend, Song ngữ VI/EN, Concept độc lạ & Lịch Trái Tim',
      'Cá nhân hóa tên khách mời không giới hạn (?g=)',
      'Nhạc nền riêng MP3 & không giới hạn album ảnh WebP',
    ],
  },
];

export default function CheckoutPage({ params }: { params: Promise<{ weddingId: string }> }) {
  const { weddingId } = use(params);
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();

  const [wedding, setWedding] = useState<WeddingItem | null>(null);
  const [selectedPlan, setSelectedPlan] = useState<'basic' | 'pro'>('pro');
  const [order, setOrder] = useState<OrderItem | null>(null);
  const [payment, setPayment] = useState<PaymentInfo | null>(null);
  const [creating, setCreating] = useState(false);
  const [simulating, setSimulating] = useState(false);
  const [copiedField, setCopiedField] = useState<'account' | 'content' | null>(null);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!authLoading && !user) {
      router.replace('/login');
      return;
    }
    if (!user) return;
    apiFetch<{ wedding: WeddingItem }>(`/api/weddings/${weddingId}`)
      .then((res) => setWedding(res.wedding))
      .catch((err) => setError(err instanceof Error ? err.message : 'Không tải được thông tin thiệp.'));
  }, [authLoading, user, weddingId, router]);

  useEffect(() => {
    if (!order || order.status === 'paid') return;
    const timer = setInterval(async () => {
      try {
        const res = await apiFetch<{ order: OrderItem }>(`/api/orders/${order.orderCode}`);
        if (res.order.status === 'paid') {
          setOrder(res.order);
        }
      } catch {
        // ignore transient polling error
      }
    }, 4000);
    return () => clearInterval(timer);
  }, [order]);

  const handleCreateOrder = async () => {
    if (!wedding) return;
    setCreating(true);
    setError('');
    try {
      const res = await apiFetch<{ order: OrderItem; payment: PaymentInfo }>('/api/orders', {
        method: 'POST',
        body: JSON.stringify({ weddingId: wedding.id, planType: selectedPlan }),
      });
      setOrder(res.order);
      setPayment(res.payment);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Không thể tạo đơn thanh toán.');
    } finally {
      setCreating(false);
    }
  };

  const handleSimulateWebhook = async () => {
    if (!order) return;
    setSimulating(true);
    setError('');
    try {
      const res = await apiFetch<{ order: OrderItem }>(
        `/api/orders/${order.orderCode}/simulate-pay`,
        { method: 'POST' }
      );
      setOrder(res.order);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Mô phỏng thanh toán thất bại.');
    } finally {
      setSimulating(false);
    }
  };

  const copyValue = (text: string, field: 'account' | 'content') => {
    navigator.clipboard?.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const currentStep = order?.status === 'paid' ? 3 : order && payment ? 2 : 1;

  return (
    <div className="min-h-dvh-safe bg-[#FAF7F3] text-[#141110]">
      <Navbar />
      <main id="main-content" className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:py-10">
        {/* Header */}
        <header className="flex items-center gap-3 border-b border-[#E5DDD4] pb-6">
          <Link
            href="/dashboard"
            aria-label="Quay lại trang Thiệp của tôi"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#E5DDD4] bg-white text-[#44403C] transition-colors hover:bg-[#F4EFE9] hover:text-[#141110]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </Link>
          <div>
            <h1 className="font-serif-luxury text-2xl font-bold text-[#141110]">
              Kích Hoạt Thiệp Cưới &amp; Thanh Toán VietQR
            </h1>
            {wedding && (
              <p className="mt-0.5 text-xs text-[#57534E]">
                Thiệp: <strong className="font-mono text-[#141110]">/{wedding.slug}</strong> (
                {wedding.weddingData.couple.groom.shortName} &amp;{' '}
                {wedding.weddingData.couple.bride.shortName})
              </p>
            )}
          </div>
        </header>

        {/* 3-Step Visual Progress Stepper */}
        <ol
          aria-label="Tiến trình kích hoạt thiệp"
          className="mt-6 grid grid-cols-3 gap-2 rounded-2xl border border-[#E5DDD4] bg-white p-3"
        >
          {[
            { num: 1, label: 'Chọn gói dịch vụ' },
            { num: 2, label: 'Quét mã VietQR' },
            { num: 3, label: 'Kích hoạt xong' },
          ].map((step) => {
            const active = currentStep === step.num;
            const done = currentStep > step.num;
            return (
              <li
                key={step.num}
                aria-current={active ? 'step' : undefined}
                className={`flex items-center justify-center gap-2 rounded-xl px-2 py-2 text-xs font-semibold ${
                  active
                    ? 'bg-[#FDF6F6] text-[#8B1E24]'
                    : done
                    ? 'text-[#047857]'
                    : 'text-[#57534E]'
                }`}
              >
                <span
                  className={`tabular-nums inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[11px] font-bold ${
                    done
                      ? 'bg-[#047857] text-white'
                      : active
                      ? 'bg-[#8B1E24] text-white'
                      : 'bg-[#F4EFE9] text-[#57534E]'
                  }`}
                >
                  {done ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : step.num}
                </span>
                <span className="hidden sm:inline">{step.label}</span>
              </li>
            );
          })}
        </ol>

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

        {/* Paid Success State */}
        {order?.status === 'paid' ? (
          <section
            role="status"
            aria-live="polite"
            className="atelier-card mt-8 rounded-3xl border-emerald-200 p-8 text-center"
          >
            <span className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-[#047857]">
              <CheckCircle2 className="h-9 w-9" aria-hidden="true" />
            </span>
            <h2 className="mt-4 font-serif-luxury text-3xl font-bold text-[#141110]">
              Thanh Toán Thành Công!
            </h2>
            <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[#44403C]">
              Gói <strong className="uppercase text-[#141110]">{order.planType}</strong> đã được
              kích hoạt tự động. Watermark đã được gỡ bỏ và thiệp của bạn đã sẵn sàng gửi tới khách
              mời.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              {wedding && (
                <Link
                  href={`/${wedding.slug}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center rounded-full bg-[#8B1E24] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#6E151B]"
                >
                  Xem thiệp chính thức
                </Link>
              )}
              <Link
                href="/dashboard"
                className="inline-flex min-h-[46px] items-center rounded-full border border-[#D4C8BC] bg-white px-6 py-2.5 text-sm font-semibold text-[#141110] transition-colors hover:bg-[#F4EFE9]"
              >
                Về trang quản lý
              </Link>
            </div>
          </section>
        ) : !order || !payment ? (
          /* Step 1: Select Plan */
          <section aria-label="Chọn gói kích hoạt" className="mt-8 space-y-6">
            <div role="radiogroup" aria-label="Gói dịch vụ" className="grid gap-5 md:grid-cols-2">
              {PLANS.map((plan) => {
                const selected = selectedPlan === plan.key;
                return (
                  <button
                    key={plan.key}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => setSelectedPlan(plan.key)}
                    className={`relative flex flex-col rounded-3xl border-2 bg-white p-6 text-left transition-colors duration-200 ${
                      selected
                        ? 'border-[#8B1E24] ring-4 ring-[#8B1E24]/10'
                        : 'border-[#E5DDD4] hover:border-[#D4C8BC]'
                    }`}
                  >
                    {plan.recommended && (
                      <span className="absolute right-5 top-5 inline-flex items-center gap-1 rounded-full bg-amber-100 px-3 py-1 text-[11px] font-bold text-amber-950">
                        <Crown className="h-3 w-3" aria-hidden="true" />
                        Phổ biến nhất
                      </span>
                    )}
                    <h2 className="font-serif-luxury text-xl font-bold text-[#141110]">
                      {plan.name}
                    </h2>
                    <p className="mt-1 text-xs text-[#57534E]">{plan.duration}</p>
                    <p className="tabular-nums mt-4 font-serif-luxury text-3xl font-bold text-[#8B1E24]">
                      {formatVnd(plan.price)}
                    </p>
                    <ul className="mt-5 space-y-2.5 text-xs leading-relaxed text-[#44403C]">
                      {plan.features.map((f) => (
                        <li key={f} className="flex items-start gap-2">
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#047857]"
                            aria-hidden="true"
                          />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                  </button>
                );
              })}
            </div>

            <div className="text-center">
              <button
                type="button"
                onClick={handleCreateOrder}
                disabled={creating}
                className="inline-flex min-h-[50px] items-center gap-2 rounded-full bg-[#8B1E24] px-8 py-3 text-sm font-semibold text-white shadow-[0_12px_28px_-10px_rgba(139,30,36,0.55)] transition-colors hover:bg-[#6E151B] disabled:opacity-60"
              >
                {creating ? (
                  <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                ) : (
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                )}
                {creating ? 'Đang khởi tạo mã VietQR...' : 'Tạo Mã VietQR Thanh Toán'}
              </button>
              <p className="mt-3 inline-flex items-center justify-center gap-1.5 text-xs text-[#57534E]">
                <ShieldCheck className="h-4 w-4 text-[#047857]" aria-hidden="true" />
                Kích hoạt tự động 24/7 trong 5–15 giây ngay sau khi chuyển khoản.
              </p>
            </div>
          </section>
        ) : (
          /* Step 2: Scan VietQR */
          <section
            aria-label="Thông tin chuyển khoản VietQR"
            className="atelier-card mt-8 grid gap-6 rounded-3xl p-6 sm:p-8 md:grid-cols-2"
          >
            <div className="flex flex-col items-center justify-center rounded-2xl border border-[#EFE8E0] bg-[#FAF7F3] p-6 text-center">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3.5 py-1 text-xs font-bold text-amber-950">
                <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                Đang chờ nhận chuyển khoản tự động...
              </span>
              <img
                src={payment.qrUrl}
                alt={`Mã VietQR thanh toán đơn ${order.orderCode}`}
                className="mt-4 h-64 w-64 rounded-2xl border border-[#E5DDD4] bg-white object-contain p-2 shadow-xs"
              />
              <p className="mt-3 text-xs leading-relaxed text-[#57534E]">
                Mở App Ngân hàng bất kỳ và quét mã QR. Hệ thống tự động kích hoạt trong 5–15 giây.
              </p>
            </div>

            <div className="flex flex-col justify-between space-y-5">
              <div>
                <h2 className="font-serif-luxury text-xl font-bold text-[#141110]">
                  Thông tin chuyển khoản
                </h2>
                <dl className="mt-4 space-y-3 text-sm">
                  <div className="flex justify-between border-b border-[#EFE8E0] pb-2.5">
                    <dt className="text-[#57534E]">Ngân hàng</dt>
                    <dd className="font-semibold text-[#141110]">{payment.bankId}</dd>
                  </div>
                  <div className="flex items-center justify-between border-b border-[#EFE8E0] pb-2.5">
                    <dt className="text-[#57534E]">Số tài khoản</dt>
                    <dd className="flex items-center gap-2">
                      <span className="tabular-nums font-mono font-bold text-[#141110]">
                        {payment.accountNo}
                      </span>
                      <button
                        type="button"
                        onClick={() => copyValue(payment.accountNo, 'account')}
                        aria-label="Sao chép số tài khoản"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#E5DDD4] bg-white text-[#57534E] hover:bg-[#F4EFE9]"
                      >
                        {copiedField === 'account' ? (
                          <Check className="h-3.5 w-3.5 text-[#047857]" aria-hidden="true" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                      </button>
                    </dd>
                  </div>
                  <div className="flex justify-between border-b border-[#EFE8E0] pb-2.5">
                    <dt className="text-[#57534E]">Chủ tài khoản</dt>
                    <dd className="font-semibold text-[#141110]">{payment.accountName}</dd>
                  </div>
                  <div className="flex justify-between border-b border-[#EFE8E0] pb-2.5">
                    <dt className="text-[#57534E]">Số tiền</dt>
                    <dd className="tabular-nums font-bold text-[#8B1E24]">
                      {formatVnd(payment.amount)}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-3">
                    <div>
                      <dt className="text-[11px] font-semibold uppercase tracking-wider text-amber-900">
                        Nội dung chuyển khoản (Bắt buộc)
                      </dt>
                      <dd className="tabular-nums font-mono text-base font-bold text-amber-950">
                        {payment.content}
                      </dd>
                    </div>
                    <button
                      type="button"
                      onClick={() => copyValue(payment.content, 'content')}
                      aria-label="Sao chép nội dung chuyển khoản"
                      className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-amber-200 bg-white px-3 text-xs font-semibold text-amber-950 shadow-2xs hover:bg-amber-100/50"
                    >
                      {copiedField === 'content' ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-[#047857]" aria-hidden="true" />
                          Đã chép
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          Copy
                        </>
                      )}
                    </button>
                  </div>
                </dl>
              </div>

              {/* Dev mode webhook simulator */}
              <div className="rounded-2xl border border-dashed border-sky-300 bg-sky-50/75 p-4">
                <p className="text-xs font-semibold text-sky-950">
                  Môi trường thử nghiệm (Local Dev)
                </p>
                <p className="mt-1 text-[11px] leading-relaxed text-sky-900/80">
                  Bấm nút bên dưới để mô phỏng webhook báo đã nhận tiền và kích hoạt thiệp ngay lập
                  tức.
                </p>
                <button
                  type="button"
                  onClick={handleSimulateWebhook}
                  disabled={simulating}
                  className="mt-3 inline-flex min-h-[42px] w-full items-center justify-center gap-1.5 rounded-xl bg-sky-700 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-sky-800 disabled:opacity-60"
                >
                  <Zap className="h-4 w-4" aria-hidden="true" />
                  {simulating
                    ? 'Đang kích hoạt...'
                    : 'Mô phỏng Thanh Toán Thành Công (Test Webhook)'}
                </button>
              </div>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
