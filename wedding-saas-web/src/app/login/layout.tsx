import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Đăng Nhập & Tạo Tài Khoản Miễn Phí',
  robots: { index: false, follow: false },
};

export default function LoginLayout({ children }: { children: React.ReactNode }) {
  return children;
}
