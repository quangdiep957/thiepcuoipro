'use client';

import { useEffect, useState } from 'react';
import { Loader2 } from 'lucide-react';
import { InvitationRenderer } from '@/components/invitation/InvitationRenderer';
import { WeddingData } from '@/lib/types';

interface PreviewPayload {
  templateCode: string;
  data: WeddingData;
  guestName?: string;
  showWatermark?: boolean;
}

export default function BuilderLivePreviewPage() {
  const [payload, setPayload] = useState<PreviewPayload | null>(null);

  useEffect(() => {
    const onMessage = (event: MessageEvent) => {
      if (event.origin !== window.location.origin) return;
      const msg = event.data;
      if (msg && msg.type === 'THIEPCUOIPRO_PREVIEW_UPDATE' && msg.payload) {
        setPayload(msg.payload as PreviewPayload);
      }
    };

    window.addEventListener('message', onMessage);
    if (window.parent && window.parent !== window) {
      window.parent.postMessage({ type: 'THIEPCUOIPRO_PREVIEW_READY' }, window.location.origin);
    }

    return () => window.removeEventListener('message', onMessage);
  }, []);

  if (!payload) {
    return (
      <div className="flex min-h-dvh-safe flex-col items-center justify-center gap-2 bg-[#faf7f5] px-4 text-center text-stone-500">
        <Loader2 className="h-6 w-6 animate-spin text-[#8B1E24]" />
        <p className="text-xs font-medium">Đang đồng bộ xem trước Live...</p>
      </div>
    );
  }

  return (
    <InvitationRenderer
      templateCode={payload.templateCode}
      data={payload.data}
      guestName={payload.guestName}
      showWatermark={payload.showWatermark}
      previewMode
    />
  );
}
