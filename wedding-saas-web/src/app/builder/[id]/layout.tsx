import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Trình Thiết Kế Thiệp Cưới Live',
  robots: { index: false, follow: false },
};

export default function BuilderLayout({ children }: { children: React.ReactNode }) {
  return children;
}
