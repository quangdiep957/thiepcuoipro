import Link from 'next/link';
import { Sparkles } from 'lucide-react';
import { BRAND_NAME } from '@/lib/api';

export function WatermarkBanner() {
  return (
    <div className="sticky top-0 z-30 flex items-center justify-between gap-2 bg-stone-900/90 px-4 py-2 text-xs text-stone-100 backdrop-blur-md">
      <span className="flex items-center gap-1.5">
        <Sparkles className="h-3.5 w-3.5 text-amber-400" />
        Bản dùng thử miễn phí của <strong>{BRAND_NAME}</strong>
      </span>
      <Link
        href="/dashboard"
        className="rounded-full bg-amber-400 px-3 py-1 text-[11px] font-bold text-stone-950 hover:bg-amber-300 transition"
      >
        Nâng cấp bỏ watermark
      </Link>
    </div>
  );
}
