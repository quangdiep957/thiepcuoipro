'use client';

import { InvitationRenderer } from '@/components/invitation/InvitationRenderer';
import { PublicWeddingResponse } from '@/lib/types';

export function InvitationClientPage({ payload }: { payload: PublicWeddingResponse }) {
  const { wedding, guest, wishes } = payload;

  if (wedding.status === 'expired') {
    return (
      <div className="flex min-h-dvh-safe items-center justify-center bg-[#faf7f5] px-4 text-center">
        <div className="max-w-md rounded-3xl border border-stone-200 bg-white p-8 shadow-sm">
          <h1 className="font-serif-luxury text-2xl font-bold text-stone-900">
            Thiệp cưới đã hết hạn lưu trữ
          </h1>
          <p className="mt-2 text-sm text-stone-600">
            Chủ thiệp có thể đăng nhập vào ThiepCuoiPro để gia hạn gói lưu trữ bất cứ lúc nào.
          </p>
        </div>
      </div>
    );
  }

  return (
    <InvitationRenderer
      templateCode={wedding.template.code}
      data={wedding.weddingData}
      guestName={guest?.guestName}
      slug={wedding.slug}
      wishes={wishes}
      showWatermark={wedding.showWatermark}
    />
  );
}
