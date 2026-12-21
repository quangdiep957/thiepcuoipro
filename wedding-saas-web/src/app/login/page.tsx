'use client';

import { Suspense, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Heart, Lock, Mail, Phone, Sparkles, User } from 'lucide-react';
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
        const u = await login(email, password);
        router.push(u.role === 'admin' ? '/admin' : '/dashboard');
      } else {
        await register({ email, password, fullName, phone, role });
        router.push('/dashboard');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Có lỗi xảy ra, vui lòng thử lại');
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
      setError(err instanceof Error ? err.message : 'Không thể đăng nhập tài khoản demo');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto flex max-w-md flex-col px-4 py-12 sm:py-16">
      <div className="rounded-3xl border border-stone-200 bg-white p-7 shadow-sm sm:p-9">
        <div className="text-center">
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#8B1E24] text-white">
            <Heart className="h-5 w-5 fill-current" />
          </span>
          <h1 className="mt-4 font-serif-luxury text-2xl font-bold text-stone-900">
            {mode === 'login' ? `Đăng nhập ${BRAND_NAME}` : 'Tạo tài khoản miễn phí'}
          </h1>
          <p className="mt-1 text-sm text-stone-500">
            {mode === 'login'
              ? 'Quản lý thiệp cưới, khách mời và danh sách RSVP của bạn'
              : 'Dùng thử toàn bộ 100 mẫu thiệp & concept độc lạ 2026 không giới hạn'}
          </p>
        </div>

        {/* Mode Tabs */}
        <div className="mt-6 grid grid-cols-2 rounded-xl bg-stone-100 p-1">
          <button
            type="button"
            onClick={() => setMode('login')}
            className={`rounded-lg py-2 text-xs font-semibold transition ${
              mode === 'login' ? 'bg-white text-stone-900 shadow-xs' : 'text-stone-500'
            }`}
          >
            Đăng nhập
          </button>
          <button
            type="button"
            onClick={() => setMode('register')}
            className={`rounded-lg py-2 text-xs font-semibold transition ${
              mode === 'register' ? 'bg-white text-stone-900 shadow-xs' : 'text-stone-500'
            }`}
          >
            Đăng ký mới
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          {mode === 'register' && (
            <>
              <div>
                <label className="block text-xs font-semibold text-stone-700">Họ và tên *</label>
                <div className="relative mt-1">
                  <User className="absolute left-3.5 top-3 h-4 w-4 text-stone-400" />
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Nguyễn Minh Tuấn"
                    className="w-full rounded-xl border border-stone-300 py-2.5 pl-10 pr-4 text-sm focus:border-[#8B1E24] focus:outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-stone-700">Số điện thoại</label>
                <div className="relative mt-1">
                  <Phone className="absolute left-3.5 top-3 h-4 w-4 text-stone-400" />
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="0912 345 678"
                    className="w-full rounded-xl border border-stone-300 py-2.5 pl-10 pr-4 text-sm focus:border-[#8B1E24] focus:outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-stone-700">Loại tài khoản</label>
                <div className="mt-1 grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setRole('user')}
                    className={`rounded-xl border px-3 py-2 text-xs font-semibold ${
                      role === 'user'
                        ? 'border-[#8B1E24] bg-rose-50 text-[#8B1E24]'
                        : 'border-stone-200 text-stone-600'
                    }`}
                  >
                    Cô Dâu / Chú Rể
                  </button>
                  <button
                    type="button"
                    onClick={() => setRole('studio')}
                    className={`rounded-xl border px-3 py-2 text-xs font-semibold ${
                      role === 'studio'
                        ? 'border-[#8B1E24] bg-rose-50 text-[#8B1E24]'
                        : 'border-stone-200 text-stone-600'
                    }`}
                  >
                    Studio / Wedding Planner
                  </button>
                </div>
              </div>
            </>
          )}

          <div>
            <label className="block text-xs font-semibold text-stone-700">Email *</label>
            <div className="relative mt-1">
              <Mail className="absolute left-3.5 top-3 h-4 w-4 text-stone-400" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="ban@email.com"
                className="w-full rounded-xl border border-stone-300 py-2.5 pl-10 pr-4 text-sm focus:border-[#8B1E24] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-stone-700">Mật khẩu *</label>
            <div className="relative mt-1">
              <Lock className="absolute left-3.5 top-3 h-4 w-4 text-stone-400" />
              <input
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Tối thiểu 6 ký tự"
                className="w-full rounded-xl border border-stone-300 py-2.5 pl-10 pr-4 text-sm focus:border-[#8B1E24] focus:outline-none"
              />
            </div>
          </div>

          {error && (
            <div className="rounded-xl bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700">
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-xl bg-[#8B1E24] py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#70161b] transition disabled:opacity-60"
          >
            {loading
              ? 'Đang xử lý...'
              : mode === 'login'
              ? 'Đăng nhập ngay'
              : 'Tạo tài khoản & Bắt đầu thiết kế'}
          </button>
        </form>

        {/* Quick Demo Access */}
        <div className="mt-6 border-t border-stone-100 pt-5">
          <p className="flex items-center justify-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-stone-400">
            <Sparkles className="h-3.5 w-3.5 text-amber-500" />
            Trải nghiệm nhanh tài khoản mẫu
          </p>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <button
              type="button"
              disabled={loading}
              onClick={() => quickLogin('demo@thiepcuoipro.vn', 'Demo@123')}
              className="rounded-xl border border-stone-200 bg-stone-50 px-3 py-2 text-xs font-semibold text-stone-700 hover:bg-stone-100 transition"
            >
              Khách hàng Demo
            </button>
            <button
              type="button"
              disabled={loading}
              onClick={() => quickLogin('admin@thiepcuoipro.vn', 'Admin@123')}
              className="rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-900 hover:bg-amber-100 transition"
            >
              Quản trị Admin
            </button>
          </div>
        </div>
      </div>

      <p className="mt-4 text-center text-xs text-stone-500">
        <Link href="/" className="hover:underline">
          ← Quay lại trang chủ
        </Link>
      </p>
    </div>
  );
}

export default function LoginPage() {
  return (
    <div className="min-h-dvh-safe bg-[#faf7f5]">
      <Navbar />
      <Suspense fallback={<div className="py-20 text-center text-sm text-stone-500">Đang tải...</div>}>
        <LoginFormContent />
      </Suspense>
    </div>
  );
}
