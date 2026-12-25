'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  LogOut,
  Menu,
  PhoneCall,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { BrandLogo } from '@/components/brand/BrandLogo';
import { useAuth } from '@/lib/auth';

const NAV_LINKS = [
  { href: '/templates', label: 'Kho Mẫu' },
  { href: '/#ve-chung-toi', label: 'Thương Hiệu' },
  { href: '/#feedback', label: 'Đánh Giá' },
  { href: '/#bang-gia', label: 'Bảng Giá' },
  { href: '/#lien-he', label: 'Liên Hệ' },
  { href: '/huong-dan', label: 'Hướng Dẫn' },
];

export function Navbar() {
  const { user, logout } = useAuth();
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  // Close mobile drawer on route change or Escape key
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-[#8B1E24] focus:px-5 focus:py-2.5 focus:text-xs focus:font-bold focus:text-white focus:shadow-xl"
      >
        Chuyển tới nội dung chính
      </a>

      <header className="atelier-glass sticky top-0 z-40 border-b border-[#E5DDD4]">
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            aria-label="Thiệp Hỷ — Trang chủ"
            className="shrink-0 rounded-xl focus-visible:outline-offset-4"
          >
            <BrandLogo variant="light" compact />
          </Link>

          <nav
            aria-label="Điều hướng chính"
            className="hidden items-center gap-1 rounded-full border border-[#E5DDD4]/80 bg-white/75 px-2 py-1 shadow-[0_1px_2px_rgba(20,17,16,0.03)] lg:flex"
          >
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? 'page' : undefined}
                  className={`whitespace-nowrap rounded-full px-3.5 py-2 text-[13px] font-medium transition-colors duration-200 ${
                    isActive
                      ? 'bg-[#8B1E24]/10 font-semibold text-[#8B1E24]'
                      : 'text-[#44403C] hover:bg-[#F4EFE9] hover:text-[#141110]'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="hidden shrink-0 items-center gap-2 lg:flex">
            <a
              href="tel:0911067145"
              className="hidden items-center gap-1.5 whitespace-nowrap rounded-full border border-[#E5DDD4] bg-white px-3.5 py-2 text-xs font-semibold text-[#44403C] transition-colors duration-200 hover:border-[#8B1E24]/40 hover:text-[#8B1E24] xl:inline-flex"
            >
              <PhoneCall className="h-3.5 w-3.5 shrink-0 text-[#8B1E24]" aria-hidden="true" />
              <span className="tabular-nums">0911 067 145</span>
            </a>

            {user ? (
              <>
                {user.role === 'admin' && (
                  <Link
                    href="/admin"
                    aria-current={pathname === '/admin' ? 'page' : undefined}
                    className={`inline-flex min-h-[40px] items-center gap-1.5 whitespace-nowrap rounded-full border px-3.5 py-2 text-xs font-semibold transition-colors duration-200 ${
                      pathname === '/admin'
                        ? 'border-amber-500 bg-amber-100 text-amber-950'
                        : 'border-amber-300/80 bg-amber-50 text-amber-950 hover:bg-amber-100'
                    }`}
                  >
                    <ShieldCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    Admin
                  </Link>
                )}
                <Link
                  href="/dashboard"
                  aria-current={pathname === '/dashboard' ? 'page' : undefined}
                  className="inline-flex min-h-[40px] items-center gap-1.5 whitespace-nowrap rounded-full bg-[#1C1917] px-4 py-2 text-xs font-semibold text-white shadow-xs transition-colors duration-200 hover:bg-[#2E2926]"
                >
                  <LayoutDashboard className="h-4 w-4 shrink-0" aria-hidden="true" />
                  Thiệp của tôi
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  title="Đăng xuất"
                  aria-label="Đăng xuất"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-transparent text-[#57534E] transition-colors duration-200 hover:border-[#E5DDD4] hover:bg-white hover:text-[#141110]"
                >
                  <LogOut className="h-4 w-4" aria-hidden="true" />
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="inline-flex min-h-[40px] items-center whitespace-nowrap rounded-full px-3.5 py-2 text-[13px] font-medium text-[#44403C] transition-colors duration-200 hover:bg-[#F4EFE9] hover:text-[#141110]"
                >
                  Đăng nhập
                </Link>
                <Link
                  href="/login?mode=register"
                  className="inline-flex min-h-[40px] items-center gap-1.5 whitespace-nowrap rounded-full bg-[#8B1E24] px-5 py-2 text-[13px] font-semibold text-white shadow-[0_6px_18px_-6px_rgba(139,30,36,0.55)] transition-colors duration-200 hover:bg-[#6E151B]"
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
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#E5DDD4] bg-white text-[#141110] transition-colors duration-200 hover:bg-[#F4EFE9] lg:hidden"
            aria-label={open ? 'Đóng menu điều hướng' : 'Mở menu điều hướng'}
            aria-expanded={open}
            aria-controls="mobile-nav-drawer"
          >
            {open ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>

        {open && (
          <div
            id="mobile-nav-drawer"
            className="border-t border-[#E5DDD4] bg-white px-4 pb-5 pt-3 shadow-lg lg:hidden"
          >
            <nav aria-label="Điều hướng di động" className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setOpen(false)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`flex min-h-[44px] items-center rounded-xl px-3.5 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#8B1E24]/10 font-semibold text-[#8B1E24]'
                        : 'text-[#44403C] hover:bg-[#F4EFE9] hover:text-[#141110]'
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}

              <a
                href="tel:0911067145"
                className="mt-1 flex min-h-[44px] items-center gap-2.5 rounded-xl border border-[#8B1E24]/15 bg-[#FDF6F6] px-3.5 text-sm font-semibold text-[#8B1E24]"
              >
                <PhoneCall className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="tabular-nums">Hotline / Zalo: 0911 067 145</span>
              </a>

              <div className="my-2 border-t border-[#E5DDD4]" />

              {user ? (
                <div className="flex flex-col gap-2">
                  <Link
                    href="/dashboard"
                    onClick={() => setOpen(false)}
                    className="flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#1C1917] px-4 text-sm font-semibold text-white"
                  >
                    <LayoutDashboard className="h-4 w-4" aria-hidden="true" />
                    <span className="truncate">Thiệp của tôi ({user.fullName || user.email})</span>
                  </Link>
                  {user.role === 'admin' && (
                    <Link
                      href="/admin"
                      onClick={() => setOpen(false)}
                      className="flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-amber-300 bg-amber-50 px-4 text-sm font-semibold text-amber-950"
                    >
                      <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                      Trang Quản Trị Admin
                    </Link>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      setOpen(false);
                      handleLogout();
                    }}
                    className="flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#E5DDD4] px-4 text-sm font-medium text-[#57534E] hover:bg-[#F4EFE9]"
                  >
                    <LogOut className="h-4 w-4" aria-hidden="true" />
                    Đăng xuất
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-2.5">
                  <Link
                    href="/login"
                    onClick={() => setOpen(false)}
                    className="flex min-h-[44px] items-center justify-center rounded-xl border border-[#D4C8BC] bg-white px-4 text-sm font-semibold text-[#141110]"
                  >
                    Đăng nhập
                  </Link>
                  <Link
                    href="/login?mode=register"
                    onClick={() => setOpen(false)}
                    className="flex min-h-[44px] items-center justify-center rounded-xl bg-[#8B1E24] px-4 text-sm font-semibold text-white"
                  >
                    Tạo miễn phí
                  </Link>
                </div>
              )}
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
