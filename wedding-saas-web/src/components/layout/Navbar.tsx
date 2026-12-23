'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { LayoutDashboard, LogOut, Menu, PhoneCall, ShieldCheck, Sparkles, X } from 'lucide-react';
import { useState } from 'react';
import { BrandLogo } from '@/components/brand/BrandLogo';
import { useAuth } from '@/lib/auth';

export function Navbar() {
  const { user, logout } = useAuth();
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  const navLinks = [
    { href: '/templates', label: 'Kho Mẫu' },
    { href: '/#ve-chung-toi', label: 'Thương Hiệu' },
    { href: '/#feedback', label: 'Feedback' },
    { href: '/#bang-gia', label: 'Bảng Giá' },
    { href: '/#lien-he', label: 'Liên Hệ' },
    { href: '/huong-dan', label: 'Hướng Dẫn' },
  ];

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  return (
    <header className="sticky top-0 z-40 border-b border-stone-200/80 bg-[#faf7f5]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" aria-label="Thiệp Hỷ — Trang chủ" className="shrink-0">
          <BrandLogo variant="light" compact />
        </Link>

        <nav aria-label="Điều hướng chính" className="hidden items-center gap-5 xl:gap-6 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`whitespace-nowrap text-[13px] xl:text-sm font-medium transition ${
                pathname === link.href
                  ? 'font-semibold text-[#8B1E24]'
                  : 'text-stone-700 hover:text-stone-950'
              }`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden shrink-0 items-center gap-2.5 lg:flex">
          <a
            href="tel:0911067145"
            className="hidden items-center gap-1.5 whitespace-nowrap rounded-full border border-stone-200 bg-white px-3 py-2 text-xs font-bold text-[#8B1E24] shadow-2xs hover:bg-rose-50 transition xl:inline-flex"
          >
            <PhoneCall className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            0911 067 145
          </a>
          {user ? (
            <>
              {user.role === 'admin' && (
                <Link
                  href="/admin"
                  className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border border-amber-300 bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-900 hover:bg-amber-100 transition"
                >
                  <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  Admin
                </Link>
              )}
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-stone-900 px-4 py-2 text-xs xl:text-sm font-medium text-white hover:bg-stone-800 transition"
              >
                <LayoutDashboard className="h-4 w-4 shrink-0" aria-hidden="true" />
                Thiệp của tôi
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                title="Đăng xuất"
                aria-label="Đăng xuất"
                className="rounded-full p-2 text-stone-600 hover:bg-stone-200/70 hover:text-stone-900 transition"
              >
                <LogOut className="h-4 w-4" aria-hidden="true" />
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="whitespace-nowrap rounded-full px-3 py-2 text-[13px] xl:text-sm font-medium text-stone-700 hover:text-stone-950 transition"
              >
                Đăng nhập
              </Link>
              <Link
                href="/login?mode=register"
                className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-[#8B1E24] px-4 py-2 text-[13px] xl:px-5 xl:py-2.5 xl:text-sm font-semibold text-white shadow-sm hover:bg-[#70161b] transition"
              >
                <Sparkles className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                Tạo thiệp miễn phí
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="rounded-lg p-2 text-stone-800 lg:hidden"
          aria-label={open ? 'Đóng menu điều hướng' : 'Mở menu điều hướng'}
          aria-expanded={open}
        >
          {open ? <X className="h-6 w-6" aria-hidden="true" /> : <Menu className="h-6 w-6" aria-hidden="true" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-stone-200 bg-white px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-stone-700 hover:bg-stone-100"
              >
                {link.label}
              </Link>
            ))}
            <a
              href="tel:0911067145"
              className="mt-1 inline-flex items-center gap-2 rounded-lg bg-rose-50 px-3 py-2 text-sm font-bold text-[#8B1E24]"
            >
              <PhoneCall className="h-4 w-4" aria-hidden="true" />
              Hotline / Zalo: 0911 067 145
            </a>
            <hr className="my-1 border-stone-100" />
            {user ? (
              <>
                <Link
                  href="/dashboard"
                  onClick={() => setOpen(false)}
                  className="rounded-xl bg-stone-900 px-4 py-2.5 text-center text-sm font-semibold text-white"
                >
                  Thiệp của tôi ({user.fullName || user.email})
                </Link>
                {user.role === 'admin' && (
                  <Link
                    href="/admin"
                    onClick={() => setOpen(false)}
                    className="rounded-xl bg-amber-100 px-4 py-2.5 text-center text-sm font-semibold text-amber-900"
                  >
                    Trang Quản Trị Admin
                  </Link>
                )}
                <button
                  onClick={() => {
                    setOpen(false);
                    handleLogout();
                  }}
                  className="rounded-xl border border-stone-200 px-4 py-2 text-sm text-stone-600"
                >
                  Đăng xuất
                </button>
              </>
            ) : (
              <div className="flex flex-col gap-2">
                <Link
                  href="/login"
                  onClick={() => setOpen(false)}
                  className="rounded-xl border border-stone-300 px-4 py-2.5 text-center text-sm font-medium text-stone-800"
                >
                  Đăng nhập
                </Link>
                <Link
                  href="/login?mode=register"
                  onClick={() => setOpen(false)}
                  className="rounded-xl bg-[#8B1E24] px-4 py-2.5 text-center text-sm font-semibold text-white"
                >
                  Tạo thiệp miễn phí
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
