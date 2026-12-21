'use client';

import { use, useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Copy,
  Crown,
  Loader2,
  Sparkles,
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
      'Gỡ hoàn toàn watermark ThiepCuoiPro',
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
      'Mở khóa toàn bộ 17 mẫu Hot Trend, Concept độc lạ & Hiệu ứng mở phong bì/cửa Song Hỷ',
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
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!authLoading && !user) {
      router.replace('/login');
      return;
    }
    if (!user) return;
    apiFetch<{ wedding: WeddingItem }>(`/api/weddings/${weddingId}`).then((res) =>
      setWedding(res.wedding)
    );
  }, [authLoading, user, weddingId, router]);

  // Poll order status every 4 seconds once order is pending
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
    try {
      const res = await apiFetch<{ order: OrderItem; payment: PaymentInfo }>('/api/orders', {
        method: 'POST',
        body: JSON.stringify({ weddingId: wedding.id, planType: selectedPlan }),
      });
      setOrder(res.order);
      setPayment(res.payment);
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Không thể tạo đơn thanh toán');
    } finally {
      setCreating(false);
    }
  };

  const handleSimulateWebhook = async () => {
    if (!order) return;
    setSimulating(true);
    try {
      const res = await apiFetch<{ order: OrderItem }>(`/api/orders/${order.orderCode}/simulate-pay`, {
        method: 'POST',
      });
      setOrder(res.order);
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Mô phỏng thanh toán thất bại');
    } finally {
      setSimulating(false);
    }
  };

  return (
    <div className="min-h-dvh-safe bg-[#faf7f5]">
      <Navbar />
      <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
        <div className="flex items-center gap-3">
          <Link
            href="/dashboard"
            className="rounded-xl border border-stone-200 bg-white p-2.5 text-stone-600 hover:bg-stone-50"
          >
            <ArrowLeft className="h-4 w-4" />
          </Link>
          <div>
            <h1 className="font-serif-luxury text-2xl font-bold text-stone-900">
              Kích Hoạt Thiệp Cưới & Thanh Toán VietQR Tự Động
            </h1>
            {wedding && (
              <p className="text-xs text-stone-500">
                Thiệp: <strong>/{wedding.slug}</strong> (
                {wedding.weddingData.couple.groom.shortName} &{' '}
                {wedding.weddingData.couple.bride.shortName})
              </p>
            )}
          </div>
        </div>

        {/* Paid Success State */}
        {order?.status === 'paid' ? (
          <div className="mt-8 rounded-3xl border border-emerald-200 bg-white p-8 text-center shadow-sm">
            <CheckCircle2 className="mx-auto h-14 w-14 text-emerald-600" />
            <h2 className="mt-4 font-serif-luxury text-3xl font-bold text-stone-900">
              Thanh Toán Thành Công!
            </h2>
            <p className="mt-2 text-sm text-stone-600">
              Gói <strong className="uppercase">{order.planType}</strong> đã được kích hoạt tự động.
              Watermark đã được gỡ bỏ và thiệp của bạn đã sẵn sàng gửi tới khách mời!
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              {wedding && (
                <Link
                  href={`/${wedding.slug}`}
                  target="_blank"
                  className="rounded-full bg-[#8B1E24] px-6 py-3 text-sm font-semibold text-white hover:bg-[#70161b]"
                >
                  Xem thiệp chính thức
                </Link>
              )}
              <Link
                href="/dashboard"
                className="rounded-full border border-stone-300 px-6 py-3 text-sm font-semibold text-stone-700 hover:bg-stone-50"
              >
                Về trang quản lý
              </Link>
            </div>
          </div>
        ) : !order || !payment ? (
          /* Step 1: Select Plan */
          <div className="mt-8 space-y-6">
            <div className="grid gap-5 md:grid-cols-2">
              {PLANS.map((plan) => (
                <button
                  key={plan.key}
                  type="button"
                  onClick={() => setSelectedPlan(plan.key)}
                  className={`relative flex flex-col rounded-3xl border-2 bg-white p-6 text-left transition ${
                    selectedPlan === plan.key
                      ? 'border-[#8B1E24] ring-4 ring-[#8B1E24]/10'
                      : 'border-stone-200 hover:border-stone-300'
                  }`}
                >
                  {plan.recommended && (
                    <span className="absolute right-5 top-5 inline-flex items-center gap-1 rounded-full bg-amber-100 px-3 py-1 text-[11px] font-bold text-amber-900">
                      <Crown className="h-3 w-3" />
                      Phổ biến nhất
                    </span>
                  )}
                  <h3 className="font-serif-luxury text-xl font-bold text-stone-900">{plan.name}</h3>
                  <p className="mt-1 text-xs text-stone-500">{plan.duration}</p>
                  <p className="mt-4 font-serif-luxury text-3xl font-bold text-[#8B1E24]">
                    {formatVnd(plan.price)}
                  </p>
                  <ul className="mt-5 space-y-2.5 text-xs text-stone-600">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </button>
              ))}
            </div>

            <div className="text-center">
              <button
                type="button"
                onClick={handleCreateOrder}
                disabled={creating}
                className="inline-flex items-center gap-2 rounded-full bg-[#8B1E24] px-8 py-3.5 text-sm font-semibold text-white shadow-md hover:bg-[#70161b] disabled:opacity-60"
              >
                {creating ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />}
                Tạo Mã VietQR Thanh Toán
              </button>
            </div>
          </div>
        ) : (
          /* Step 2: Scan VietQR */
          <div className="mt-8 grid gap-6 rounded-3xl border border-stone-200 bg-white p-6 shadow-sm md:grid-cols-2 sm:p-8">
            <div className="flex flex-col items-center justify-center rounded-2xl bg-stone-50 p-6 text-center">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-900">
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                Đang chờ nhận chuyển khoản tự động...
              </span>
              <img
                src={payment.qrUrl}
                alt="VietQR Payment"
                className="mt-4 h-64 w-64 rounded-2xl border border-stone-200 bg-white object-contain p-2 shadow-xs"
              />
              <p className="mt-3 text-xs text-stone-500">
                Mở App Ngân hàng bất kỳ và quét mã QR. Hệ thống SePay tự động kích hoạt trong 5–15 giây.
              </p>
            </div>

            <div className="flex flex-col justify-between space-y-5">
              <div>
                <h2 className="font-serif-luxury text-xl font-bold text-stone-900">
                  Thông tin chuyển khoản
                </h2>
                <dl className="mt-4 space-y-3 text-sm">
                  <div className="flex justify-between border-b border-stone-100 pb-2">
                    <dt className="text-stone-500">Ngân hàng</dt>
                    <dd className="font-semibold text-stone-900">{payment.bankId}</dd>
                  </div>
                  <div className="flex justify-between border-b border-stone-100 pb-2">
                    <dt className="text-stone-500">Số tài khoản</dt>
                    <dd className="font-mono font-bold text-stone-900">{payment.accountNo}</dd>
                  </div>
                  <div className="flex justify-between border-b border-stone-100 pb-2">
                    <dt className="text-stone-500">Chủ tài khoản</dt>
                    <dd className="font-semibold text-stone-900">{payment.accountName}</dd>
                  </div>
                  <div className="flex justify-between border-b border-stone-100 pb-2">
                    <dt className="text-stone-500">Số tiền</dt>
                    <dd className="font-bold text-[#8B1E24]">{formatVnd(payment.amount)}</dd>
                  </div>
                  <div className="flex items-center justify-between rounded-xl bg-amber-50 px-3.5 py-2.5">
                    <div>
                      <dt className="text-[11px] uppercase tracking-wider text-amber-800">
                        Nội dung chuyển khoản (Bắt buộc)
                      </dt>
                      <dd className="font-mono text-base font-bold text-amber-950">
                        {payment.content}
                      </dd>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard?.writeText(payment.content);
                        setCopied(true);
                        setTimeout(() => setCopied(false), 2000);
                      }}
                      className="rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-amber-900 shadow-xs"
                    >
                      {copied ? <Check className="h-4 w-4 text-emerald-600" /> : <Copy className="h-4 w-4" />}
                    </button>
                  </div>
                </dl>
              </div>

              {/* Dev mode webhook simulator */}
              <div className="rounded-2xl border border-dashed border-sky-300 bg-sky-50/70 p-4">
                <p className="text-xs font-semibold text-sky-900">
                  Môi trường thử nghiệm (Local Dev)
                </p>
                <p className="mt-1 text-[11px] text-sky-700">
                  Bấm nút bên dưới để mô phỏng webhook SePay báo đã nhận tiền và kích hoạt thiệp ngay lập tức.
                </p>
                <button
                  type="button"
                  onClick={handleSimulateWebhook}
                  disabled={simulating}
                  className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-sky-700 px-4 py-2.5 text-xs font-semibold text-white hover:bg-sky-800 disabled:opacity-60"
                >
                  <Zap className="h-4 w-4" />
                  {simulating ? 'Đang kích hoạt...' : 'Mô phỏng Thanh Toán Thành Công (Test Webhook)'}
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
