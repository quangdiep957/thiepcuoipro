import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Thiệp Cưới Của Tôi — Quản Lý Thiệp',
  robots: { index: false, follow: false },
};

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return children;
}
