'use client';

import { Suspense, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import {
  AlertCircle,
  ArrowLeft,
  Check,
  Eye,
  EyeOff,
  Heart,
  Lock,
  Mail,
  Phone,
  ShieldCheck,
  Sparkles,
  User,
} from 'lucide-react';
import { Navbar } from '@/components/layout/Navbar';
import { useAuth } from '@/lib/auth';
import { BRAND_NAME } from '@/lib/api';

function LoginFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { login, register } = useAuth();

  const initialMode = searchParams.get('mode') === 'register' ? 'register' : 'login';
  const [mode, setMode] = useState<'login' | 'register'>(initialMode);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [role, setRole] = useState<'user' | 'studio'>('user');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      if (mode === 'login') {
        const u = await login(email.trim(), password);
        router.push(u.role === 'admin' ? '/admin' : '/dashboard');
      } else {
        await register({
          email: email.trim(),
          password,
          fullName: fullName.trim(),
          phone: phone.trim(),
          role,
        });
        router.push('/dashboard');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Có lỗi xảy ra, vui lòng kiểm tra lại thông tin.');
    } finally {
      setLoading(false);
    }
  };

  const quickLogin = async (demoEmail: string, demoPass: string) => {
    setError('');
    setLoading(true);
    try {
      const u = await login(demoEmail, demoPass);
      router.push(u.role === 'admin' ? '/admin' : '/dashboard');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Không thể đăng nhập tài khoản demo.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main id="main-content" className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:py-16">
      <div className="grid items-stretch gap-8 lg:grid-cols-12">
        {/* Left Editorial Brand Showcase (Desktop) */}
        <aside className="hidden flex-col justify-between overflow-hidden rounded-[2rem] border border-[#5A1116]/40 bg-gradient-to-br from-[#5A1116] via-[#460B10] to-[#240609] p-10 text-white shadow-[0_24px_48px_-18px_rgba(45,11,15,0.45)] lg:col-span-5 lg:flex">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F5D79E]/35 bg-[#F5D79E]/12 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-[#F5D79E]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Atelier {BRAND_NAME} 2026
            </span>
            <h2 className="mt-6 font-serif-luxury text-3xl font-bold leading-snug text-white">
              Tạo Thiệp Cưới Đẳng Cấp Tạp Chí Trong 3 Phút
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-rose-100/85">
              Dùng thử hoàn toàn miễn phí 100 mẫu thiết kế độc bản, đổi mẫu không mất dữ liệu và gửi
              link Zalo cá nhân hóa tên từng vị khách quý.
            </p>

            <ul className="mt-8 space-y-3.5 text-sm text-rose-50/90">
              {[
                '100 mẫu thiệp & 3 phiên bản Limited 3D tương tác',
                '8 hiệu ứng Album ảnh 3D / Lật sách Photobook',
                'Tạo link mời riêng (?g=) & theo dõi RSVP xuất Excel',
                'Hỗ trợ 1–1 trực tiếp qua Zalo 0911 067 145',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#F5D79E]/20 text-[#F5D79E]">
                    <Check className="h-3 w-3" aria-hidden="true" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-8 rounded-2xl border border-white/10 bg-black/20 p-4 text-xs text-rose-100/85">
            <p className="flex items-center gap-2 font-semibold text-white">
              <ShieldCheck className="h-4 w-4 text-[#F5D79E]" aria-hidden="true" />
              Bảo mật &amp; lưu trữ ổn định
            </p>
            <p className="mt-1 leading-relaxed">
              Dữ liệu thiệp cưới, ảnh cưới nén WebP và danh sách khách mời được lưu giữ an toàn trên
              hệ thống đám mây tốc độ cao.
            </p>
          </div>
        </aside>

        {/* Right Auth Card */}
        <div className="mx-auto w-full max-w-lg lg:col-span-7 lg:max-w-none">
          <div className="atelier-card rounded-[2rem] p-6 sm:p-10">
            <div className="text-center">
              <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#8B1E24] text-white shadow-sm">
                <Heart className="h-5 w-5 fill-current" aria-hidden="true" />
              </span>
              <h1 className="mt-4 font-serif-luxury text-2xl font-bold text-[#141110] sm:text-3xl">
                {mode === 'login' ? `Đăng nhập ${BRAND_NAME}` : 'Tạo tài khoản miễn phí'}
              </h1>
              <p className="mt-1.5 text-sm text-[#57534E]">
                {mode === 'login'
                  ? 'Quản lý thiệp cưới, khách mời và danh sách RSVP của bạn'
                  : 'Dùng thử toàn bộ 100 mẫu thiệp & concept độc lạ 2026 không giới hạn'}
              </p>
            </div>

            {/* Mode Switcher */}
            <div
              role="tablist"
              aria-label="Chế độ xác thực"
              className="mt-6 grid grid-cols-2 rounded-xl border border-[#E5DDD4] bg-[#F4EFE9] p-1"
            >
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'login'}
                onClick={() => {
                  setMode('login');
                  setError('');
                }}
                className={`min-h-[40px] rounded-lg text-xs font-semibold transition-colors duration-200 ${
                  mode === 'login'
                    ? 'bg-white text-[#141110] shadow-xs'
                    : 'text-[#57534E] hover:text-[#141110]'
                }`}
              >
                Đăng nhập
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'register'}
                onClick={() => {
                  setMode('register');
                  setError('');
                }}
                className={`min-h-[40px] rounded-lg text-xs font-semibold transition-colors duration-200 ${
                  mode === 'register'
                    ? 'bg-white text-[#141110] shadow-xs'
                    : 'text-[#57534E] hover:text-[#141110]'
                }`}
              >
                Đăng ký mới
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              {error && (
                <div
                  role="alert"
                  className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-3 text-xs font-medium text-red-900"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-700" aria-hidden="true" />
                  <span>{error}</span>
                </div>
              )}

              {mode === 'register' && (
                <>
                  <div>
                    <label htmlFor="auth-fullname" className="block text-xs font-semibold text-[#141110]">
                      Họ và tên <span className="text-[#8B1E24]">*</span>
                    </label>
                    <div className="relative mt-1.5">
                      <User
                        className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#57534E]"
                        aria-hidden="true"
                      />
                      <input
                        id="auth-fullname"
                        name="fullName"
                        type="text"
                        required
                        autoComplete="name"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Nguyễn Minh Tuấn"
                        className="atelier-input py-2.5 pl-10 pr-4"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="auth-phone" className="block text-xs font-semibold text-[#141110]">
                      Số điện thoại / Zalo
                    </label>
                    <div className="relative mt-1.5">
                      <Phone
                        className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#57534E]"
                        aria-hidden="true"
                      />
                      <input
                        id="auth-phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="0912 345 678"
                        className="atelier-input py-2.5 pl-10 pr-4"
                      />
                    </div>
                  </div>

                  <fieldset>
                    <legend className="block text-xs font-semibold text-[#141110]">
                      Loại tài khoản
                    </legend>
                    <div className="mt-1.5 grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        aria-pressed={role === 'user'}
                        onClick={() => setRole('user')}
                        className={`min-h-[44px] rounded-xl border px-3 py-2 text-xs font-semibold transition-colors ${
                          role === 'user'
                            ? 'border-[#8B1E24] bg-[#FDF6F6] text-[#8B1E24]'
                            : 'border-[#E5DDD4] bg-white text-[#44403C] hover:bg-[#F4EFE9]'
                        }`}
                      >
                        Cô Dâu / Chú Rể
                      </button>
                      <button
                        type="button"
                        aria-pressed={role === 'studio'}
                        onClick={() => setRole('studio')}
                        className={`min-h-[44px] rounded-xl border px-3 py-2 text-xs font-semibold transition-colors ${
                          role === 'studio'
                            ? 'border-[#8B1E24] bg-[#FDF6F6] text-[#8B1E24]'
                            : 'border-[#E5DDD4] bg-white text-[#44403C] hover:bg-[#F4EFE9]'
                        }`}
                      >
                        Studio / Wedding Planner
                      </button>
                    </div>
                  </fieldset>
                </>
              )}

              <div>
                <label htmlFor="auth-email" className="block text-xs font-semibold text-[#141110]">
                  Email <span className="text-[#8B1E24]">*</span>
                </label>
                <div className="relative mt-1.5">
                  <Mail
                    className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#57534E]"
                    aria-hidden="true"
                  />
                  <input
                    id="auth-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="ban@email.com"
                    className="atelier-input py-2.5 pl-10 pr-4"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="auth-password" className="block text-xs font-semibold text-[#141110]">
                  Mật khẩu <span className="text-[#8B1E24]">*</span>
                </label>
                <div className="relative mt-1.5">
                  <Lock
                    className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#57534E]"
                    aria-hidden="true"
                  />
                  <input
                    id="auth-password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    required
                    minLength={6}
                    autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Tối thiểu 6 ký tự"
                    className="atelier-input py-2.5 pl-10 pr-12"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    aria-label={showPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
                    className="absolute right-2 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-lg text-[#57534E] hover:bg-[#F4EFE9] hover:text-[#141110]"
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Eye className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="min-h-[48px] w-full rounded-xl bg-[#8B1E24] py-3 text-sm font-semibold text-white shadow-[0_10px_24px_-10px_rgba(139,30,36,0.55)] transition-colors duration-200 hover:bg-[#6E151B] disabled:opacity-60"
              >
                {loading
                  ? 'Đang xử lý...'
                  : mode === 'login'
                  ? 'Đăng nhập ngay'
                  : 'Tạo tài khoản & Bắt đầu thiết kế'}
              </button>
            </form>

            {/* Quick Demo Access */}
            <div className="mt-6 border-t border-[#EFE8E0] pt-5">
              <p className="flex items-center justify-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-[#57534E]">
                <Sparkles className="h-3.5 w-3.5 text-amber-600" aria-hidden="true" />
                Trải nghiệm nhanh tài khoản mẫu
              </p>
              <div className="mt-3 grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  disabled={loading}
                  onClick={() => quickLogin('demo@thiepcuoipro.vn', 'Demo@123')}
                  className="min-h-[42px] rounded-xl border border-[#E5DDD4] bg-[#FAF7F3] px-3 py-2 text-xs font-semibold text-[#141110] transition-colors hover:bg-[#F4EFE9] disabled:opacity-60"
                >
                  Khách hàng Demo
                </button>
                <button
                  type="button"
                  disabled={loading}
                  onClick={() => quickLogin('admin@thiepcuoipro.vn', 'Admin@123')}
                  className="min-h-[42px] rounded-xl border border-amber-300/80 bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-950 transition-colors hover:bg-amber-100 disabled:opacity-60"
                >
                  Quản trị Admin
                </button>
              </div>
            </div>
          </div>

          <p className="mt-5 text-center text-xs text-[#57534E]">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 font-medium transition-colors hover:text-[#141110]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              Quay lại trang chủ
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}

export default function LoginPage() {
  return (
    <div className="min-h-dvh-safe bg-[#FAF7F3]">
      <Navbar />
      <Suspense
        fallback={
          <div className="py-20 text-center text-sm text-[#57534E]">Đang tải biểu mẫu...</div>
        }
      >
        <LoginFormContent />
      </Suspense>
    </div>
  );
}
