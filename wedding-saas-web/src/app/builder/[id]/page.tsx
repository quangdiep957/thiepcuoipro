'use client';

import { use, useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ArrowLeft,
  Calendar,
  Check,
  ChevronLeft,
  ChevronRight,
  Crown,
  ExternalLink,
  Heart,
  Image as ImageIcon,
  Infinity as InfinityIcon,
  Loader2,
  Music2,
  Palette,
  Pause,
  Play,
  Plus,
  QrCode,
  RefreshCw,
  Save,
  ShieldCheck,
  SlidersHorizontal,
  Smartphone,
  Sparkles,
  Trash2,
  Unlock,
  Upload,
} from 'lucide-react';
import { ALBUM_STYLE_OPTIONS, AlbumModeSetting } from '@/components/invitation/GalleryLightbox';
import { AMBIENT_EFFECT_OPTIONS, AmbientEffectType } from '@/components/effects/AmbientEffectsOverlay';
import { ApiError, apiFetch, uploadMediaFile } from '@/lib/api';
import { useAuth } from '@/lib/auth';
import { LIMITED_TEMPLATE_CONFIGS } from '@/lib/limitedConfig';
import {
  extractYouTubeVideoId,
  WEDDING_FONT_OPTIONS,
  WEDDING_MUSIC_LIBRARY,
} from '@/lib/musicLibrary';
import { ALL_100_TEMPLATES } from '@/lib/templateCatalog100';
import { TemplateItem, WeddingData, WeddingItem } from '@/lib/types';
import { VIET_BANKS } from '@/lib/vietqr';

type TabKey = 'template' | 'couple' | 'events' | 'media' | 'story' | 'settings' | 'admin';

function toDateInputValue(iso?: string | null): string {
  if (!iso) return '';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return d.toISOString().slice(0, 10);
}

export default function BuilderPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();
  const isAdmin = user?.role === 'admin';

  const [wedding, setWedding] = useState<WeddingItem | null>(null);
  const [templates, setTemplates] = useState<TemplateItem[]>([]);
  const [templateCode, setTemplateCode] = useState('wax-seal-red');
  const [slug, setSlug] = useState('');
  const [planType, setPlanType] = useState<'trial' | 'basic' | 'pro'>('trial');
  const [weddingStatus, setWeddingStatus] = useState<'draft' | 'published' | 'expired'>('published');
  const [expiresAtInput, setExpiresAtInput] = useState('');
  const [data, setData] = useState<WeddingData | null>(null);
  const [activeTab, setActiveTab] = useState<TabKey>('couple');
  const [previewGuest, setPreviewGuest] = useState('Anh Hoàng Nam & Gia Đình');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [unlocking, setUnlocking] = useState(false);
  const [savedToast, setSavedToast] = useState(false);
  const [uploadingField, setUploadingField] = useState<string | null>(null);
  const [galleryProgress, setGalleryProgress] = useState<string | null>(null);
  const [newGalleryUrl, setNewGalleryUrl] = useState('');
  const [templateSearch, setTemplateSearch] = useState('');
  const [error, setError] = useState('');
  const [previewAudioUrl, setPreviewAudioUrl] = useState<string | null>(null);
  const [previewAudioEl, setPreviewAudioEl] = useState<HTMLAudioElement | null>(null);
  const previewIframeRef = useRef<HTMLIFrameElement | null>(null);

  const sendPreviewToIframe = useCallback(() => {
    const win = previewIframeRef.current?.contentWindow;
    if (!win || !data) return;
    win.postMessage(
      {
        type: 'THIEPCUOIPRO_PREVIEW_UPDATE',
        payload: {
          templateCode,
          data,
          guestName: previewGuest,
          showWatermark: planType === 'trial',
        },
      },
      window.location.origin
    );
  }, [templateCode, data, previewGuest, planType]);

  useEffect(() => {
    sendPreviewToIframe();
  }, [sendPreviewToIframe]);

  useEffect(() => {
    const onMsg = (event: MessageEvent) => {
      if (event.origin !== window.location.origin) return;
      if (event.data?.type === 'THIEPCUOIPRO_PREVIEW_READY') {
        sendPreviewToIframe();
      }
    };
    window.addEventListener('message', onMsg);
    return () => window.removeEventListener('message', onMsg);
  }, [sendPreviewToIframe]);

  useEffect(() => {
    return () => {
      previewAudioEl?.pause();
    };
  }, [previewAudioEl]);

  const togglePreviewTrack = (url: string) => {
    if (previewAudioUrl === url) {
      previewAudioEl?.pause();
      setPreviewAudioEl(null);
      setPreviewAudioUrl(null);
      return;
    }
    previewAudioEl?.pause();
    setPreviewAudioEl(null);

    if (extractYouTubeVideoId(url)) {
      setPreviewAudioUrl(url);
      return;
    }

    const audio = new Audio(url);
    audio.play().catch(() => {});
    audio.onended = () => setPreviewAudioUrl(null);
    setPreviewAudioEl(audio);
    setPreviewAudioUrl(url);
  };

  useEffect(() => {
    if (!authLoading && !user) {
      router.replace('/login');
      return;
    }
    if (!user) return;

    Promise.all([
      apiFetch<{ wedding: WeddingItem }>(`/api/weddings/${id}`),
      apiFetch<{ templates: TemplateItem[] }>(
        user.role === 'admin' ? '/api/templates?includeInactive=true' : '/api/templates'
      ),
    ])
      .then(([wRes, tRes]) => {
        setWedding(wRes.wedding);
        setTemplateCode(wRes.wedding.template.code);
        setSlug(wRes.wedding.slug);
        setPlanType((wRes.wedding.planType as 'trial' | 'basic' | 'pro') || 'trial');
        setWeddingStatus((wRes.wedding.status as 'draft' | 'published' | 'expired') || 'published');
        setExpiresAtInput(toDateInputValue(wRes.wedding.expiresAt));
        setData(wRes.wedding.weddingData);
        setTemplates(tRes.templates);
      })
      .catch((err) => setError(err instanceof Error ? err.message : 'Không tải được thiệp'))
      .finally(() => setLoading(false));
  }, [authLoading, user, id, router]);

  const formatApiError = (err: unknown, fallback: string) => {
    if (err instanceof ApiError && err.errors && err.errors.length > 0) {
      return `${err.message}: ${err.errors.map((e) => e.message).join(' • ')}`;
    }
    return err instanceof Error ? err.message : fallback;
  };

  const persistWeddingData = async (nextData: WeddingData) => {
    if (!wedding) return;
    setSaving(true);
    setError('');
    try {
      const payload: Record<string, unknown> = {
        slug: slug.trim(),
        templateCode,
        weddingData: nextData,
      };
      if (isAdmin) {
        payload.planType = planType;
        payload.status = weddingStatus;
        payload.expiresAt = expiresAtInput ? `${expiresAtInput}T23:59:59.000Z` : null;
      }
      const res = await apiFetch<{ wedding: WeddingItem }>(`/api/weddings/${wedding.id}`, {
        method: 'PATCH',
        body: JSON.stringify(payload),
      });
      setWedding(res.wedding);
      setPlanType((res.wedding.planType as 'trial' | 'basic' | 'pro') || 'trial');
      setWeddingStatus((res.wedding.status as 'draft' | 'published' | 'expired') || 'published');
      setExpiresAtInput(toDateInputValue(res.wedding.expiresAt));
      setSavedToast(true);
      setTimeout(() => setSavedToast(false), 2500);
    } catch (err) {
      setError(formatApiError(err, 'Lưu thất bại'));
    } finally {
      setSaving(false);
    }
  };

  const handleSave = async () => {
    if (!data) return;
    await persistWeddingData(data);
  };

  const handleAdminUnlockFull = async () => {
    if (!wedding || !isAdmin) return;
    setUnlocking(true);
    setError('');
    try {
      const res = await apiFetch<{ wedding: WeddingItem }>(`/api/weddings/${wedding.id}`, {
        method: 'PATCH',
        body: JSON.stringify({ unlockFull: true }),
      });
      setWedding(res.wedding);
      setPlanType('pro');
      setWeddingStatus('published');
      setExpiresAtInput('');
      setSavedToast(true);
      setTimeout(() => setSavedToast(false), 2500);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Không thể mở khóa quyền Admin');
    } finally {
      setUnlocking(false);
    }
  };

  const handleAdminQuickExtend = async (months: number) => {
    if (!wedding || !isAdmin) return;
    setUnlocking(true);
    setError('');
    try {
      const res = await apiFetch<{ wedding: WeddingItem }>(`/api/weddings/${wedding.id}`, {
        method: 'PATCH',
        body: JSON.stringify({ extendMonths: months }),
      });
      setWedding(res.wedding);
      setWeddingStatus((res.wedding.status as 'draft' | 'published' | 'expired') || 'published');
      setExpiresAtInput(toDateInputValue(res.wedding.expiresAt));
      setSavedToast(true);
      setTimeout(() => setSavedToast(false), 2500);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gia hạn thất bại');
    } finally {
      setUnlocking(false);
    }
  };

  const handleImageUpload = async (
    file: File | undefined,
    fieldKey: string,
    buildNextData: (prev: WeddingData, url: string) => WeddingData
  ) => {
    if (!file || !wedding || !data) return;
    setUploadingField(fieldKey);
    setError('');
    try {
      const url = await uploadMediaFile(file, wedding.id, 'image');
      const nextData = buildNextData(data, url);
      setData(nextData);
      await persistWeddingData(nextData);
    } catch (err) {
      const msg = formatApiError(err, 'Upload ảnh thất bại');
      setError(msg);
      alert(msg);
    } finally {
      setUploadingField(null);
    }
  };

  const handleMultiGalleryUpload = async (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0 || !wedding || !data) return;
    const files = Array.from(fileList);
    setUploadingField('gallery');
    setError('');
    const uploadedUrls: string[] = [];
    try {
      for (let idx = 0; idx < files.length; idx++) {
        setGalleryProgress(`Đang tải ${idx + 1}/${files.length}...`);
        const url = await uploadMediaFile(files[idx], wedding.id, 'image');
        uploadedUrls.push(url);
      }
      if (uploadedUrls.length > 0) {
        const nextData: WeddingData = {
          ...data,
          media: {
            ...data.media,
            gallery: [...data.media.gallery, ...uploadedUrls],
          },
        };
        setData(nextData);
        await persistWeddingData(nextData);
      }
    } catch (err) {
      if (uploadedUrls.length > 0) {
        const nextData: WeddingData = {
          ...data,
          media: {
            ...data.media,
            gallery: [...data.media.gallery, ...uploadedUrls],
          },
        };
        setData(nextData);
        await persistWeddingData(nextData);
      }
      const msg = formatApiError(err, 'Upload ảnh thất bại');
      setError(msg);
      alert(msg);
    } finally {
      setUploadingField(null);
      setGalleryProgress(null);
    }
  };

  const moveGalleryImage = (index: number, direction: -1 | 1) => {
    if (!data) return;
    const target = index + direction;
    if (target < 0 || target >= data.media.gallery.length) return;
    const next = [...data.media.gallery];
    const [moved] = next.splice(index, 1);
    next.splice(target, 0, moved);
    setData({ ...data, media: { ...data.media, gallery: next } });
  };

  const handleAudioUpload = async (file: File | undefined) => {
    if (!file || !wedding || !data) return;
    setUploadingField('music');
    setError('');
    try {
      const url = await uploadMediaFile(file, wedding.id, 'audio');
      const nextData: WeddingData = { ...data, media: { ...data.media, musicUrl: url } };
      setData(nextData);
      await persistWeddingData(nextData);
    } catch (err) {
      const msg = formatApiError(err, 'Upload nhạc thất bại');
      setError(msg);
      alert(msg);
    } finally {
      setUploadingField(null);
    }
  };

  if (loading || !data || !wedding) {
    return (
      <div className="flex min-h-dvh-safe items-center justify-center bg-stone-50">
        {error ? (
          <div className="rounded-2xl bg-white p-6 text-center shadow-sm">
            <p className="text-sm text-red-600">{error}</p>
            <Link href="/dashboard" className="mt-4 inline-block text-xs font-semibold underline">
              Về danh sách thiệp
            </Link>
          </div>
        ) : (
          <Loader2 className="h-8 w-8 animate-spin text-[#8B1E24]" />
        )}
      </div>
    );
  }

  const tabs: Array<{ key: TabKey; label: string; icon: React.ReactNode }> = [
    { key: 'template', label: 'Mẫu & Link', icon: <Palette className="h-4 w-4" /> },
    { key: 'couple', label: 'Cô Dâu & Chú Rể', icon: <Heart className="h-4 w-4" /> },
    { key: 'events', label: 'Lịch Trình', icon: <Calendar className="h-4 w-4" /> },
    { key: 'media', label: 'Ảnh & Nhạc', icon: <ImageIcon className="h-4 w-4" /> },
    { key: 'story', label: 'Chuyện Tình', icon: <Heart className="h-4 w-4" /> },
    { key: 'settings', label: 'VietQR & Tùy Chọn', icon: <QrCode className="h-4 w-4" /> },
    ...(isAdmin
      ? [{ key: 'admin' as TabKey, label: 'Quyền Admin', icon: <ShieldCheck className="h-4 w-4" /> }]
      : []),
  ];

  const isFullyUnlocked =
    planType === 'pro' && weddingStatus === 'published' && !expiresAtInput;

  return (
    <div className="flex min-h-dvh-safe flex-col bg-[#FAF7F3] text-[#141110]">
      {/* Sticky Top Toolbar */}
      <header className="atelier-glass sticky top-0 z-40 flex flex-wrap items-center justify-between gap-3 border-b border-[#E5DDD4] px-4 py-3">
        <div className="flex items-center gap-3">
          <Link
            href={isAdmin ? '/admin' : '/dashboard'}
            title={isAdmin ? 'Về trang Admin' : 'Về danh sách thiệp'}
            aria-label={isAdmin ? 'Quay lại trang Quản trị Admin' : 'Quay lại danh sách thiệp'}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#E5DDD4] bg-white text-[#44403C] transition-colors hover:bg-[#F4EFE9] hover:text-[#141110]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </Link>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="truncate font-serif-luxury text-base font-bold text-[#141110]">
                Trình Thiết Kế — {data.couple.groom.shortName} &amp; {data.couple.bride.shortName}
              </h1>
              {isAdmin && (
                <span className="inline-flex items-center gap-1 rounded-full border border-amber-300 bg-amber-100 px-2.5 py-0.5 text-[10px] font-bold text-amber-950">
                  <ShieldCheck className="h-3 w-3" aria-hidden="true" />
                  Chế độ Admin
                </span>
              )}
            </div>
            <p className="text-[11px] text-[#57534E]">
              Đường dẫn: <span className="font-mono font-medium text-[#141110]">/{slug}</span> • Gói:{' '}
              <strong className="uppercase text-[#8B1E24]">{planType}</strong>
              {isAdmin && (
                <>
                  {' '}
                  • Hạn:{' '}
                  <strong className="tabular-nums text-[#141110]">
                    {expiresAtInput ? expiresAtInput : 'Vĩnh viễn'}
                  </strong>
                </>
              )}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            href={`/${wedding.slug}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-[#D4C8BC] bg-white px-3.5 py-2 text-xs font-semibold text-[#141110] transition-colors hover:bg-[#F4EFE9]"
          >
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            Xem bản thật
          </Link>
          {isAdmin ? (
            isFullyUnlocked ? (
              <button
                type="button"
                onClick={() => setActiveTab('admin')}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-xs font-bold text-emerald-900 transition-colors hover:bg-emerald-100"
              >
                <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                Full Quyền
              </button>
            ) : (
              <button
                type="button"
                onClick={handleAdminUnlockFull}
                disabled={unlocking}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-amber-400 px-3.5 py-2 text-xs font-bold text-[#1C1917] shadow-xs transition-colors hover:bg-amber-300 disabled:opacity-60"
              >
                {unlocking ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                ) : (
                  <Unlock className="h-3.5 w-3.5" aria-hidden="true" />
                )}
                Bỏ giới hạn (Full Pro)
              </button>
            )
          ) : (
            wedding.planType === 'trial' && (
              <Link
                href={`/checkout/${wedding.id}`}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl border border-amber-300 bg-amber-100 px-3.5 py-2 text-xs font-bold text-amber-950 transition-colors hover:bg-amber-200"
              >
                <Crown className="h-3.5 w-3.5" aria-hidden="true" />
                Bỏ Watermark
              </Link>
            )
          )}
          <button
            type="button"
            onClick={handleSave}
            disabled={saving}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-[#8B1E24] px-4 py-2 text-xs font-semibold text-white shadow-[0_8px_18px_-8px_rgba(139,30,36,0.55)] transition-colors hover:bg-[#6E151B] disabled:opacity-60"
          >
            {saving ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
            ) : savedToast ? (
              <Check className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Save className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            {saving ? 'Đang lưu...' : savedToast ? 'Đã lưu!' : 'Lưu thay đổi'}
          </button>
        </div>
      </header>

      {error && (
        <div
          role="alert"
          className="sticky top-[65px] z-30 bg-[#B91C1C] px-4 py-2.5 text-center text-xs font-semibold text-white shadow-sm"
        >
          {error}
        </div>
      )}

      {savedToast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 left-1/2 z-50 inline-flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-[#047857] px-5 py-2.5 text-xs font-bold text-white shadow-xl"
        >
          <Check className="h-4 w-4" aria-hidden="true" />
          Đã lưu thay đổi thành công!
        </div>
      )}

      {/* 2-Column Main Builder Workspace */}
      <main
        id="main-content"
        className="mx-auto grid w-full max-w-[1520px] flex-1 gap-6 p-4 lg:grid-cols-12 lg:p-6"
      >
        {/* LEFT COLUMN: Tabbed Editor */}
        <div className="atelier-card flex flex-col overflow-hidden rounded-3xl lg:col-span-7">
          {/* Tabs Bar */}
          <div
            role="tablist"
            aria-label="Các mục chỉnh sửa thiệp cưới"
            className="no-scrollbar flex gap-1.5 overflow-x-auto border-b border-[#E5DDD4] bg-[#FAF7F3] p-2.5"
          >
            {tabs.map((tab) => {
              const active = activeTab === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab.key)}
                  className={`inline-flex min-h-[38px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-xl px-3.5 py-2 text-xs font-semibold transition-colors duration-200 ${
                    active
                      ? 'bg-[#8B1E24] text-white shadow-xs'
                      : 'text-[#44403C] hover:bg-[#EFE8E0] hover:text-[#141110]'
                  }`}
                >
                  {tab.icon}
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Tab Panel Content */}
          <div className="flex-1 space-y-6 overflow-y-auto p-5 sm:p-6">
            {/* TAB 1: Template & Slug */}
            {activeTab === 'template' && (
              <div className="space-y-6">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-stone-600">
                    Đường dẫn thiệp cưới (Slug)
                  </label>
                  <div className="mt-1.5 flex items-center rounded-xl border border-stone-300 bg-stone-50 px-3">
                    <span className="text-xs text-stone-500">thiephy.vn/</span>
                    <input
                      type="text"
                      value={slug}
                      onChange={(e) => setSlug(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ''))}
                      className="w-full bg-transparent py-2.5 pl-1 font-mono text-sm text-stone-900 focus:outline-none"
                    />
                  </div>
                </div>

                {/* LIMITED EDITION 3D CONFIGURATION PANEL (SAVED TO DB & LOCKED FOR GUESTS) */}
                {LIMITED_TEMPLATE_CONFIGS[templateCode] && (() => {
                  const cfg = LIMITED_TEMPLATE_CONFIGS[templateCode];
                  const activeScene = data.settings.limitedScene || cfg.defaultScene;
                  const activeDisplay = data.settings.limitedDisplayMode || cfg.defaultDisplayMode;
                  const activeEffect = data.settings.limitedEffectMode || cfg.defaultEffectMode;
                  return (
                    <div className="rounded-2xl border-2 border-amber-300 bg-gradient-to-br from-amber-50/90 via-white to-rose-50/60 p-4 space-y-4 shadow-xs">
                      <div className="flex flex-wrap items-start justify-between gap-2">
                        <div>
                          <span className="inline-flex items-center gap-1 rounded-full bg-amber-400 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-stone-950">
                            <Crown className="h-3 w-3" />
                            {cfg.badge}
                          </span>
                          <h3 className="mt-1.5 text-sm font-bold text-stone-900">{cfg.title}</h3>
                          <p className="mt-0.5 text-[11px] text-stone-600">
                            Thiết lập cố định khung cảnh, dạng hiển thị &amp; hiệu ứng 3D cho thiệp. Sau khi bấm{' '}
                            <strong>Lưu thay đổi</strong>, các nút chỉnh sửa sẽ tự động ẩn đi trên bản gửi khách mời.
                          </p>
                        </div>
                        <SlidersHorizontal className="h-4 w-4 shrink-0 text-amber-700" />
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-stone-700">
                          1. Chọn Khung Cảnh Thực Cảnh ({cfg.scenes.length} cảnh)
                        </label>
                        <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3">
                          {cfg.scenes.map((sc) => {
                            const selected = activeScene === sc.key;
                            return (
                              <button
                                key={sc.key}
                                type="button"
                                onClick={() =>
                                  setData({
                                    ...data,
                                    settings: { ...data.settings, limitedScene: sc.key },
                                  })
                                }
                                className={`rounded-xl border-2 px-3 py-2 text-left text-xs font-semibold transition ${
                                  selected
                                    ? 'border-[#8B1E24] bg-rose-50 text-[#8B1E24] shadow-2xs'
                                    : 'border-stone-200 bg-white text-stone-700 hover:border-stone-300'
                                }`}
                              >
                                {sc.label}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-stone-700">
                          2. Chọn Dạng Hiển Thị Trang ({cfg.displayModes.length} kiểu)
                        </label>
                        <div className="mt-2 grid grid-cols-2 gap-2">
                          {cfg.displayModes.map((dm) => {
                            const selected = activeDisplay === dm.key;
                            return (
                              <button
                                key={dm.key}
                                type="button"
                                onClick={() =>
                                  setData({
                                    ...data,
                                    settings: { ...data.settings, limitedDisplayMode: dm.key },
                                  })
                                }
                                className={`rounded-xl border-2 px-3 py-2 text-left text-xs font-semibold transition ${
                                  selected
                                    ? 'border-amber-600 bg-amber-50 text-amber-950 shadow-2xs'
                                    : 'border-stone-200 bg-white text-stone-700 hover:border-stone-300'
                                }`}
                              >
                                {dm.label}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-stone-700">
                          3. Chọn Hiệu Ứng 3D Độc Quyền ({cfg.effectModes.length} hiệu ứng)
                        </label>
                        <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                          {cfg.effectModes.map((ef) => {
                            const selected = activeEffect === ef.key;
                            return (
                              <button
                                key={ef.key}
                                type="button"
                                onClick={() =>
                                  setData({
                                    ...data,
                                    settings: { ...data.settings, limitedEffectMode: ef.key },
                                  })
                                }
                                className={`rounded-xl border-2 px-3 py-2 text-left text-xs font-semibold transition ${
                                  selected
                                    ? 'border-stone-900 bg-stone-900 text-white shadow-2xs'
                                    : 'border-stone-200 bg-white text-stone-700 hover:border-stone-300'
                                }`}
                              >
                                {ef.label}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  );
                })()}

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-stone-600">
                    Màu chủ đạo
                  </label>
                  <div className="mt-2 flex flex-wrap items-center gap-2.5">
                    {[
                      '#8B1E24',
                      '#6B1117',
                      '#0D4A3E',
                      '#5C4B43',
                      '#3E5C46',
                      '#13294B',
                      '#D4A359',
                      '#2EA043',
                      '#1DB954',
                      '#0F766E',
                      '#4F46E5',
                      '#EC4899',
                      '#DD2A7B',
                      '#1C1917',
                    ].map(
                      (c) => (
                        <button
                          key={c}
                          type="button"
                          onClick={() =>
                            setData({ ...data, settings: { ...data.settings, primaryColor: c } })
                          }
                          className={`h-9 w-9 rounded-full border-2 transition ${
                            data.settings.primaryColor === c
                              ? 'scale-110 border-stone-950 ring-2 ring-stone-300'
                              : 'border-white shadow-xs'
                          }`}
                          style={{ backgroundColor: c }}
                        />
                      )
                    )}
                    <input
                      type="color"
                      value={data.settings.primaryColor}
                      onChange={(e) =>
                        setData({
                          ...data,
                          settings: { ...data.settings, primaryColor: e.target.value },
                        })
                      }
                      className="h-9 w-12 cursor-pointer rounded-lg border border-stone-200"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-stone-600">
                    Phông chữ tiếng Việt (áp dụng cho tiêu đề thiệp)
                  </label>
                  <div className="mt-2.5 grid gap-2.5 sm:grid-cols-2">
                    {WEDDING_FONT_OPTIONS.map((f) => {
                      const active = data.settings.fontFamily === f.id;
                      return (
                        <button
                          key={f.id}
                          type="button"
                          onClick={() =>
                            setData({ ...data, settings: { ...data.settings, fontFamily: f.id } })
                          }
                          className={`rounded-2xl border-2 px-4 py-3 text-left transition ${
                            active
                              ? 'border-[#8B1E24] bg-rose-50/70'
                              : 'border-stone-200 bg-white hover:border-stone-300'
                          }`}
                        >
                          <p
                            className="text-lg font-bold text-stone-900"
                            style={{ fontFamily: f.cssVar }}
                          >
                            {data.couple.groom.shortName} &amp; {data.couple.bride.shortName}
                          </p>
                          <p className="mt-0.5 text-[11px] text-stone-500">
                            <strong>{f.label}</strong> — {f.styleNote}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-stone-600">
                    Hiệu ứng rơi trên thiệp (Hoa đào, Tuyết rơi, Hoa mai, Kim tuyến...)
                  </label>
                  <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-4">
                    <button
                      type="button"
                      onClick={() =>
                        setData({ ...data, settings: { ...data.settings, effectType: 'auto' } })
                      }
                      className={`rounded-xl border-2 px-3 py-2 text-left text-xs font-semibold transition ${
                        !data.settings.effectType || data.settings.effectType === 'auto'
                          ? 'border-[#8B1E24] bg-rose-50/80 text-[#8B1E24]'
                          : 'border-stone-200 bg-white text-stone-700 hover:border-stone-300'
                      }`}
                    >
                      🪄 Tự động theo mẫu
                    </button>
                    {AMBIENT_EFFECT_OPTIONS.map((opt) => {
                      const active = data.settings.effectType === opt.key;
                      return (
                        <button
                          key={opt.key}
                          type="button"
                          onClick={() =>
                            setData({
                              ...data,
                              settings: {
                                ...data.settings,
                                effectType: opt.key as AmbientEffectType,
                              },
                            })
                          }
                          className={`inline-flex items-center gap-2 rounded-xl border-2 px-3 py-2 text-left text-xs font-semibold transition ${
                            active
                              ? 'border-[#8B1E24] bg-rose-50/80 text-[#8B1E24]'
                              : 'border-stone-200 bg-white text-stone-700 hover:border-stone-300'
                          }`}
                        >
                          {opt.iconSrc ? (
                            <img src={opt.iconSrc} alt="" className="h-4 w-4 shrink-0 object-contain" />
                          ) : (
                            <span>{opt.emoji}</span>
                          )}
                          <span>{opt.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-stone-600">
                      Đổi trong 100 mẫu thiệp (dữ liệu tự động giữ nguyên)
                    </label>
                    <input
                      type="text"
                      value={templateSearch}
                      onChange={(e) => setTemplateSearch(e.target.value)}
                      placeholder="Tìm nhanh trong 100 mẫu..."
                      className="w-52 rounded-xl border border-stone-300 px-3 py-1.5 text-xs focus:border-[#8B1E24] focus:outline-none"
                    />
                  </div>
                  <div className="mt-3 grid max-h-96 grid-cols-2 gap-3 overflow-y-auto pr-1 sm:grid-cols-3">
                    {(templates.length >= 100 ? templates : ALL_100_TEMPLATES)
                      .filter((t) => {
                        const q = templateSearch.trim().toLowerCase();
                        return !q || `${t.name} ${t.code}`.toLowerCase().includes(q);
                      })
                      .map((t) => (
                        <button
                          key={t.code}
                          type="button"
                          onClick={() => {
                            setTemplateCode(t.code);
                            const nextLimited = LIMITED_TEMPLATE_CONFIGS[t.code];
                            if (nextLimited && data) {
                              const validScene = nextLimited.scenes.some(
                                (s) => s.key === data.settings.limitedScene
                              );
                              const validDisplay = nextLimited.displayModes.some(
                                (d) => d.key === data.settings.limitedDisplayMode
                              );
                              const validEffect = nextLimited.effectModes.some(
                                (e) => e.key === data.settings.limitedEffectMode
                              );
                              setData({
                                ...data,
                                settings: {
                                  ...data.settings,
                                  limitedScene: validScene
                                    ? data.settings.limitedScene
                                    : nextLimited.defaultScene,
                                  limitedDisplayMode: validDisplay
                                    ? data.settings.limitedDisplayMode
                                    : nextLimited.defaultDisplayMode,
                                  limitedEffectMode: validEffect
                                    ? data.settings.limitedEffectMode
                                    : nextLimited.defaultEffectMode,
                                },
                              });
                            }
                          }}
                          className={`overflow-hidden rounded-2xl border-2 text-left transition ${
                            templateCode === t.code
                              ? 'border-[#8B1E24] ring-2 ring-[#8B1E24]/20'
                              : 'border-stone-200 hover:border-stone-300'
                          }`}
                        >
                          <img
                            src={t.thumbnailUrl || data.media.coverImage}
                            alt={t.name}
                            loading="lazy"
                            className="h-24 w-full object-cover"
                          />
                          <div className="p-2.5">
                            <span className="rounded bg-stone-100 px-1.5 py-0.5 text-[10px] font-bold uppercase text-stone-600">
                              {t.tier}
                            </span>
                            <p className="mt-1 line-clamp-2 text-xs font-semibold text-stone-900">
                              {t.name}
                            </p>
                          </div>
                        </button>
                      ))}
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: Couple */}
            {activeTab === 'couple' && (
              <div className="space-y-6">
                {(['groom', 'bride'] as const).map((side) => {
                  const person = data.couple[side];
                  const label = side === 'groom' ? 'Thông Tin Chú Rể' : 'Thông Tin Cô Dâu';
                  return (
                    <div key={side} className="rounded-2xl border border-stone-200 bg-stone-50/50 p-4 space-y-3">
                      <h3 className="text-sm font-bold text-stone-900">{label}</h3>
                      <div className="grid gap-3 sm:grid-cols-2">
                        <div>
                          <label className="text-xs font-medium text-stone-600">Họ và tên đầy đủ</label>
                          <input
                            type="text"
                            value={person.fullName}
                            onChange={(e) =>
                              setData({
                                ...data,
                                couple: {
                                  ...data.couple,
                                  [side]: { ...person, fullName: e.target.value },
                                },
                              })
                            }
                            className="mt-1 w-full rounded-xl border border-stone-300 bg-white px-3 py-2 text-sm"
                          />
                        </div>
                        <div>
                          <label className="text-xs font-medium text-stone-600">Tên ngắn hiển thị lớn</label>
                          <input
                            type="text"
                            value={person.shortName}
                            onChange={(e) =>
                              setData({
                                ...data,
                                couple: {
                                  ...data.couple,
                                  [side]: { ...person, shortName: e.target.value },
                                },
                              })
                            }
                            className="mt-1 w-full rounded-xl border border-stone-300 bg-white px-3 py-2 text-sm"
                          />
                        </div>
                      </div>
                      <div>
                        <label className="text-xs font-medium text-stone-600">Thông tin phụ huynh</label>
                        <input
                          type="text"
                          value={person.parentTitle || ''}
                          onChange={(e) =>
                            setData({
                              ...data,
                              couple: {
                                ...data.couple,
                                [side]: { ...person, parentTitle: e.target.value },
                              },
                            })
                          }
                          placeholder="Con ông Nguyễn Văn A & Bà Trần Thị B"
                          className="mt-1 w-full rounded-xl border border-stone-300 bg-white px-3 py-2 text-sm"
                        />
                      </div>
                      <div className="flex flex-wrap items-center gap-3">
                        {person.avatarUrl ? (
                          <img
                            src={person.avatarUrl}
                            alt={label}
                            className="h-14 w-14 rounded-full object-cover border border-stone-200 shadow-xs"
                          />
                        ) : (
                          <div className="flex h-14 w-14 items-center justify-center rounded-full border border-dashed border-stone-300 bg-white text-stone-400">
                            <ImageIcon className="h-5 w-5" />
                          </div>
                        )}
                        <div className="flex flex-1 flex-wrap items-center gap-2">
                          <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-stone-900 px-3.5 py-2 text-xs font-semibold text-white hover:bg-stone-800">
                            <Upload className="h-3.5 w-3.5" />
                            {uploadingField === `avatar-${side}`
                              ? 'Đang nén WebP...'
                              : person.avatarUrl
                              ? 'Upload ảnh thay thế'
                              : 'Tải ảnh chân dung'}
                            <input
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={(e) => {
                                const file = e.target.files?.[0];
                                e.target.value = '';
                                handleImageUpload(file, `avatar-${side}`, (prev, url) => ({
                                  ...prev,
                                  couple: {
                                    ...prev.couple,
                                    [side]: { ...prev.couple[side], avatarUrl: url },
                                  },
                                }));
                              }}
                            />
                          </label>
                          {person.avatarUrl && (
                            <button
                              type="button"
                              onClick={() =>
                                setData({
                                  ...data,
                                  couple: {
                                    ...data.couple,
                                    [side]: { ...person, avatarUrl: '' },
                                  },
                                })
                              }
                              className="inline-flex items-center gap-1 rounded-xl border border-stone-200 bg-white px-2.5 py-2 text-xs font-medium text-red-600 hover:bg-red-50"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                              Xóa
                            </button>
                          )}
                          <input
                            type="url"
                            value={person.avatarUrl || ''}
                            onChange={(e) =>
                              setData({
                                ...data,
                                couple: {
                                  ...data.couple,
                                  [side]: { ...person, avatarUrl: e.target.value },
                                },
                              })
                            }
                            placeholder="Hoặc dán link ảnh https://..."
                            className="min-w-[200px] flex-1 rounded-xl border border-stone-300 bg-white px-3 py-2 text-xs"
                          />
                        </div>
                      </div>
                    </div>
                  );
                })}

                <div className="space-y-3">
                  <div>
                    <label className="text-xs font-semibold text-stone-700">Tiêu đề lời mời</label>
                    <input
                      type="text"
                      value={data.content.greetingTitle}
                      onChange={(e) =>
                        setData({
                          ...data,
                          content: { ...data.content, greetingTitle: e.target.value },
                        })
                      }
                      className="mt-1 w-full rounded-xl border border-stone-300 px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-stone-700">Nội dung lời mời</label>
                    <textarea
                      rows={3}
                      value={data.content.invitationMessage}
                      onChange={(e) =>
                        setData({
                          ...data,
                          content: { ...data.content, invitationMessage: e.target.value },
                        })
                      }
                      className="mt-1 w-full rounded-xl border border-stone-300 px-3 py-2 text-sm"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* TAB 3: Events */}
            {activeTab === 'events' && (
              <div className="space-y-4">
                {data.events.map((ev, idx) => (
                  <div key={ev.id} className="rounded-2xl border border-stone-200 bg-stone-50/50 p-4 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold uppercase text-[#8B1E24]">
                        Sự kiện #{idx + 1}
                      </span>
                      {data.events.length > 1 && (
                        <button
                          type="button"
                          onClick={() =>
                            setData({
                              ...data,
                              events: data.events.filter((_, i) => i !== idx),
                            })
                          }
                          className="text-xs text-red-600 hover:underline"
                        >
                          Xóa
                        </button>
                      )}
                    </div>
                    <div className="grid gap-3 sm:grid-cols-2">
                      <div>
                        <label className="text-xs text-stone-600">Tên buổi lễ</label>
                        <input
                          type="text"
                          value={ev.title}
                          onChange={(e) => {
                            const next = [...data.events];
                            next[idx] = { ...ev, title: e.target.value };
                            setData({ ...data, events: next });
                          }}
                          className="mt-1 w-full rounded-xl border border-stone-300 bg-white px-3 py-2 text-sm"
                        />
                      </div>
                      <div>
                        <label className="text-xs text-stone-600">Ngày giờ (ISO / Local)</label>
                        <input
                          type="datetime-local"
                          value={ev.dateTime.slice(0, 16)}
                          onChange={(e) => {
                            const next = [...data.events];
                            next[idx] = { ...ev, dateTime: `${e.target.value}:00+07:00` };
                            setData({ ...data, events: next });
                          }}
                          className="mt-1 w-full rounded-xl border border-stone-300 bg-white px-3 py-2 text-sm"
                        />
                      </div>
                    </div>
                    <div className="grid gap-3 sm:grid-cols-2">
                      <div>
                        <label className="text-xs text-stone-600">Ngày âm lịch</label>
                        <input
                          type="text"
                          value={ev.lunarDate || ''}
                          onChange={(e) => {
                            const next = [...data.events];
                            next[idx] = { ...ev, lunarDate: e.target.value };
                            setData({ ...data, events: next });
                          }}
                          placeholder="Ngày 20 tháng 11 năm Bính Ngọ"
                          className="mt-1 w-full rounded-xl border border-stone-300 bg-white px-3 py-2 text-sm"
                        />
                      </div>
                      <div>
                        <label className="text-xs text-stone-600">Tên địa điểm</label>
                        <input
                          type="text"
                          value={ev.venueName}
                          onChange={(e) => {
                            const next = [...data.events];
                            next[idx] = { ...ev, venueName: e.target.value };
                            setData({ ...data, events: next });
                          }}
                          className="mt-1 w-full rounded-xl border border-stone-300 bg-white px-3 py-2 text-sm"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="text-xs text-stone-600">Địa chỉ chi tiết</label>
                      <input
                        type="text"
                        value={ev.address}
                        onChange={(e) => {
                          const next = [...data.events];
                          next[idx] = { ...ev, address: e.target.value };
                          setData({ ...data, events: next });
                        }}
                        className="mt-1 w-full rounded-xl border border-stone-300 bg-white px-3 py-2 text-sm"
                      />
                    </div>
                    <div>
                      <label className="text-xs text-stone-600">Link Google Maps</label>
                      <input
                        type="url"
                        value={ev.mapUrl || ''}
                        onChange={(e) => {
                          const next = [...data.events];
                          next[idx] = { ...ev, mapUrl: e.target.value };
                          setData({ ...data, events: next });
                        }}
                        placeholder="https://maps.google.com/?q=..."
                        className="mt-1 w-full rounded-xl border border-stone-300 bg-white px-3 py-2 text-sm"
                      />
                    </div>
                  </div>
                ))}

                <button
                  type="button"
                  onClick={() =>
                    setData({
                      ...data,
                      events: [
                        ...data.events,
                        {
                          id: `event-${Date.now()}`,
                          title: 'Tiệc Cưới Nhà Gái',
                          dateTime: '2026-12-28T11:30:00+07:00',
                          lunarDate: '',
                          venueName: 'Nhà Hàng Tiệc Cưới',
                          address: 'Hà Nội',
                          mapUrl: 'https://maps.google.com',
                        },
                      ],
                    })
                  }
                  className="inline-flex items-center gap-1.5 rounded-xl border border-dashed border-stone-300 px-4 py-2.5 text-xs font-semibold text-stone-700 hover:bg-stone-50"
                >
                  <Plus className="h-4 w-4" />
                  Thêm sự kiện (Lễ Ăn Hỏi / Vu Quy / Tiệc Cưới)
                </button>
              </div>
            )}

            {/* TAB 4: Media & Music */}
            {activeTab === 'media' && (
              <div className="space-y-6">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-stone-600">
                    Ảnh bìa chính (tự động nén sang .webp)
                  </label>
                  <div className="mt-2 flex flex-wrap items-center gap-4">
                    <img
                      src={data.media.coverImage}
                      alt="Cover"
                      className="h-28 w-24 rounded-xl object-cover border border-stone-200"
                    />
                    <div className="flex-1 space-y-2">
                      <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-stone-900 px-4 py-2 text-xs font-semibold text-white hover:bg-stone-800">
                        <Upload className="h-3.5 w-3.5" />
                        {uploadingField === 'cover' ? 'Đang nén WebP...' : 'Upload ảnh bìa thay thế'}
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            e.target.value = '';
                            handleImageUpload(file, 'cover', (prev, url) => ({
                              ...prev,
                              media: { ...prev.media, coverImage: url },
                            }));
                          }}
                        />
                      </label>
                      <input
                        type="url"
                        value={data.media.coverImage}
                        onChange={(e) =>
                          setData({ ...data, media: { ...data.media, coverImage: e.target.value } })
                        }
                        placeholder="Hoặc dán link ảnh https://..."
                        className="w-full rounded-xl border border-stone-300 px-3 py-2 text-xs"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <label className="text-xs font-bold uppercase tracking-wider text-stone-600">
                      Album ảnh cưới ({data.media.gallery.length} ảnh)
                    </label>
                    <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#8B1E24] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#70161b]">
                      <Upload className="h-3.5 w-3.5" />
                      {uploadingField === 'gallery'
                        ? galleryProgress || 'Đang tải...'
                        : 'Tải lên nhiều ảnh vào Album'}
                      <input
                        type="file"
                        accept="image/*"
                        multiple
                        className="hidden"
                        onChange={(e) => {
                          const files = e.target.files;
                          handleMultiGalleryUpload(files);
                          e.target.value = '';
                        }}
                      />
                    </label>
                  </div>

                  {/* Quick add gallery photo by URL */}
                  <div className="mt-2.5 flex gap-2">
                    <input
                      type="url"
                      value={newGalleryUrl}
                      onChange={(e) => setNewGalleryUrl(e.target.value)}
                      placeholder="Hoặc dán link ảnh https://... để thêm nhanh vào Album"
                      className="flex-1 rounded-xl border border-stone-300 px-3 py-1.5 text-xs focus:border-[#8B1E24] focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        const trimmed = newGalleryUrl.trim();
                        if (!trimmed) return;
                        setData({
                          ...data,
                          media: { ...data.media, gallery: [...data.media.gallery, trimmed] },
                        });
                        setNewGalleryUrl('');
                      }}
                      className="inline-flex items-center gap-1 rounded-xl border border-stone-300 bg-white px-3 py-1.5 text-xs font-semibold text-stone-700 hover:bg-stone-50"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      Thêm link
                    </button>
                  </div>

                  <p className="mt-2 text-[11px] text-stone-500">
                    Bấm <strong>Thay ảnh</strong> trên từng ảnh để upload ảnh mới thay thế trực tiếp đúng vị trí đó.
                  </p>

                  <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
                    {data.media.gallery.map((img, i) => {
                      const isReplacing = uploadingField === `gallery-replace-${i}`;
                      return (
                        <div
                          key={`${i}-${img.slice(-16)}`}
                          className="group relative flex flex-col overflow-hidden rounded-xl border border-stone-200 bg-stone-50"
                        >
                          <div className="relative aspect-square overflow-hidden bg-stone-200">
                            <img
                              src={img}
                              alt={`Gallery ${i + 1}`}
                              className="h-full w-full object-cover"
                            />
                            <span className="absolute left-1.5 top-1.5 rounded-md bg-black/65 px-1.5 py-0.5 text-[10px] font-bold text-white">
                              #{i + 1}
                            </span>
                            <button
                              type="button"
                              title="Xóa ảnh này"
                              onClick={() =>
                                setData({
                                  ...data,
                                  media: {
                                    ...data.media,
                                    gallery: data.media.gallery.filter((_, idx) => idx !== i),
                                  },
                                })
                              }
                              className="absolute right-1.5 top-1.5 rounded-full bg-black/70 p-1 text-white opacity-90 hover:bg-red-600"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                            {isReplacing && (
                              <div className="absolute inset-0 flex items-center justify-center bg-black/60 text-white">
                                <Loader2 className="h-5 w-5 animate-spin" />
                              </div>
                            )}
                          </div>

                          <div className="flex items-center justify-between gap-1 border-t border-stone-200 bg-white p-1.5">
                            <label className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1 rounded-lg bg-stone-900 px-2 py-1 text-[10px] font-semibold text-white hover:bg-[#8B1E24] transition">
                              <RefreshCw className="h-3 w-3" />
                              {isReplacing ? 'Đang tải...' : 'Thay ảnh'}
                              <input
                                type="file"
                                accept="image/*"
                                className="hidden"
                                onChange={(e) => {
                                  const file = e.target.files?.[0];
                                  e.target.value = '';
                                  handleImageUpload(file, `gallery-replace-${i}`, (prev, url) => {
                                    const nextGallery = [...prev.media.gallery];
                                    nextGallery[i] = url;
                                    return {
                                      ...prev,
                                      media: { ...prev.media, gallery: nextGallery },
                                    };
                                  });
                                }}
                              />
                            </label>
                            <button
                              type="button"
                              title="Đặt làm ảnh bìa chính"
                              onClick={() =>
                                setData({
                                  ...data,
                                  media: { ...data.media, coverImage: img },
                                })
                              }
                              className="rounded-lg border border-stone-200 px-1.5 py-1 text-[10px] font-semibold text-stone-600 hover:bg-stone-100"
                            >
                              Bìa
                            </button>
                            <div className="flex items-center">
                              <button
                                type="button"
                                disabled={i === 0}
                                title="Di chuyển sang trái"
                                onClick={() => moveGalleryImage(i, -1)}
                                className="rounded p-0.5 text-stone-500 hover:bg-stone-100 disabled:opacity-30"
                              >
                                <ChevronLeft className="h-3.5 w-3.5" />
                              </button>
                              <button
                                type="button"
                                disabled={i === data.media.gallery.length - 1}
                                title="Di chuyển sang phải"
                                onClick={() => moveGalleryImage(i, 1)}
                                className="rounded p-0.5 text-stone-500 hover:bg-stone-100 disabled:opacity-30"
                              >
                                <ChevronRight className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* 8-Style Album Presentation Picker */}
                  <div className="mt-5 rounded-2xl border border-stone-200 bg-stone-50/70 p-4">
                    <div className="flex items-center justify-between gap-2">
                      <label className="text-xs font-bold uppercase tracking-wider text-stone-700">
                        Kiểu hiển thị hiệu ứng Album ảnh (8 phong cách)
                      </label>
                      <button
                        type="button"
                        onClick={() =>
                          setData({
                            ...data,
                            settings: { ...data.settings, albumMode: 'auto' },
                          })
                        }
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold transition ${
                          !data.settings.albumMode || data.settings.albumMode === 'auto'
                            ? 'bg-[#8B1E24] text-white'
                            : 'bg-white text-stone-600 border border-stone-300 hover:bg-stone-100'
                        }`}
                      >
                        Mặc định theo mẫu
                      </button>
                    </div>
                    <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
                      {ALBUM_STYLE_OPTIONS.map((style) => {
                        const selected = data.settings.albumMode === style.key;
                        return (
                          <button
                            key={style.key}
                            type="button"
                            onClick={() =>
                              setData({
                                ...data,
                                settings: {
                                  ...data.settings,
                                  albumMode: style.key as AlbumModeSetting,
                                },
                              })
                            }
                            className={`relative rounded-xl border-2 p-2.5 text-left transition ${
                              selected
                                ? 'border-[#8B1E24] bg-rose-50/80 shadow-xs'
                                : 'border-stone-200 bg-white hover:border-stone-300'
                            }`}
                          >
                            {style.badge && (
                              <span className="absolute right-1.5 top-1.5 rounded-full bg-amber-100 px-1.5 py-0.5 text-[9px] font-extrabold uppercase text-amber-800">
                                {style.badge}
                              </span>
                            )}
                            <p className="text-xs font-bold text-stone-900">{style.label}</p>
                            <p className="mt-0.5 text-[10px] leading-snug text-stone-500">
                              {style.shortDesc}
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-stone-600">
                    <Music2 className="h-4 w-4 text-[#8B1E24]" />
                    Thư viện nhạc cưới MP3 bản quyền (phát tức thì 1 chạm)
                  </label>
                  {previewAudioUrl && extractYouTubeVideoId(previewAudioUrl) && (
                    <iframe
                      key={previewAudioUrl}
                      src={`https://www.youtube-nocookie.com/embed/${extractYouTubeVideoId(
                        previewAudioUrl
                      )}?autoplay=1&loop=1&playlist=${extractYouTubeVideoId(
                        previewAudioUrl
                      )}&playsinline=1`}
                      allow="autoplay; encrypted-media"
                      title="Nghe thử nhạc cưới"
                      className="pointer-events-none fixed -left-[9999px] -top-[9999px] h-px w-px opacity-0"
                    />
                  )}
                  <div className="grid gap-2 sm:grid-cols-2">
                    {WEDDING_MUSIC_LIBRARY.map((track) => {
                      const isSelected = data.media.musicUrl === track.url;
                      const isPreviewing = previewAudioUrl === track.url;
                      return (
                        <div
                          key={track.id}
                          className={`flex items-center justify-between gap-2 rounded-2xl border-2 p-3 transition ${
                            isSelected
                              ? 'border-[#8B1E24] bg-rose-50/70'
                              : 'border-stone-200 bg-stone-50/60 hover:border-stone-300'
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() => togglePreviewTrack(track.url)}
                            title={isPreviewing ? 'Tạm dừng' : 'Nghe thử'}
                            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-stone-900 text-white hover:bg-[#8B1E24] transition"
                          >
                            {isPreviewing ? (
                              <Pause className="h-4 w-4" />
                            ) : (
                              <Play className="ml-0.5 h-4 w-4" />
                            )}
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setData({ ...data, media: { ...data.media, musicUrl: track.url } })
                            }
                            className="min-w-0 flex-1 text-left"
                          >
                            <p className="truncate text-xs font-bold text-stone-900">
                              {track.title}
                            </p>
                            <p className="truncate text-[11px] text-stone-500">
                              {track.mood} • {track.artist}
                            </p>
                          </button>
                          {isSelected && (
                            <span className="shrink-0 rounded-full bg-[#8B1E24] px-2 py-0.5 text-[10px] font-bold text-white">
                              Đang chọn
                            </span>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <input
                      type="url"
                      value={data.media.musicUrl || ''}
                      onChange={(e) =>
                        setData({ ...data, media: { ...data.media, musicUrl: e.target.value } })
                      }
                      placeholder="Hoặc dán link YouTube / link nhạc MP3 riêng..."
                      className="flex-1 rounded-xl border border-stone-300 px-3 py-2 text-xs"
                    />
                    <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-stone-300 bg-white px-3.5 py-2 text-xs font-semibold text-stone-700 hover:bg-stone-50">
                      <Upload className="h-3.5 w-3.5" />
                      {uploadingField === 'music' ? 'Đang tải...' : 'Tải file MP3 riêng'}
                      <input
                        type="file"
                        accept="audio/*"
                        className="hidden"
                        onChange={(e) => {
                          const file = e.target.files?.[0];
                          e.target.value = '';
                          handleAudioUpload(file);
                        }}
                      />
                    </label>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 5: Love Story */}
            {activeTab === 'story' && (
              <div className="space-y-4">
                <div>
                  <label className="text-xs font-semibold text-stone-700">Câu trích dẫn tình yêu (Quote)</label>
                  <input
                    type="text"
                    value={data.content.quote || ''}
                    onChange={(e) =>
                      setData({ ...data, content: { ...data.content, quote: e.target.value } })
                    }
                    className="mt-1 w-full rounded-xl border border-stone-300 px-3 py-2 text-sm"
                  />
                </div>
                {data.content.loveStory.map((item, idx) => (
                  <div key={idx} className="rounded-2xl border border-stone-200 bg-stone-50/50 p-4 space-y-2.5">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[#8B1E24]">Cột mốc #{idx + 1}</span>
                      <button
                        type="button"
                        onClick={() =>
                          setData({
                            ...data,
                            content: {
                              ...data.content,
                              loveStory: data.content.loveStory.filter((_, i) => i !== idx),
                            },
                          })
                        }
                        className="text-xs text-red-600 hover:underline"
                      >
                        Xóa
                      </button>
                    </div>
                    <div className="grid gap-2.5 sm:grid-cols-3">
                      <input
                        type="text"
                        value={item.year}
                        onChange={(e) => {
                          const next = [...data.content.loveStory];
                          next[idx] = { ...item, year: e.target.value };
                          setData({ ...data, content: { ...data.content, loveStory: next } });
                        }}
                        placeholder="2024"
                        className="rounded-xl border border-stone-300 bg-white px-3 py-2 text-sm"
                      />
                      <input
                        type="text"
                        value={item.title}
                        onChange={(e) => {
                          const next = [...data.content.loveStory];
                          next[idx] = { ...item, title: e.target.value };
                          setData({ ...data, content: { ...data.content, loveStory: next } });
                        }}
                        placeholder="Tiêu đề cột mốc"
                        className="sm:col-span-2 rounded-xl border border-stone-300 bg-white px-3 py-2 text-sm"
                      />
                    </div>
                    <textarea
                      rows={2}
                      value={item.description}
                      onChange={(e) => {
                        const next = [...data.content.loveStory];
                        next[idx] = { ...item, description: e.target.value };
                        setData({ ...data, content: { ...data.content, loveStory: next } });
                      }}
                      className="w-full rounded-xl border border-stone-300 bg-white px-3 py-2 text-sm"
                    />
                    <div className="flex flex-wrap items-center gap-3 pt-1">
                      {item.imageUrl ? (
                        <img
                          src={item.imageUrl}
                          alt={item.title}
                          className="h-14 w-20 rounded-xl border border-stone-200 object-cover"
                        />
                      ) : (
                        <div className="flex h-14 w-20 items-center justify-center rounded-xl border border-dashed border-stone-300 bg-white text-stone-400">
                          <ImageIcon className="h-4 w-4" />
                        </div>
                      )}
                      <div className="flex flex-1 flex-wrap items-center gap-2">
                        <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-stone-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-stone-800">
                          <Upload className="h-3.5 w-3.5" />
                          {uploadingField === `story-${idx}`
                            ? 'Đang nén WebP...'
                            : item.imageUrl
                            ? 'Upload ảnh thay thế'
                            : 'Tải ảnh kỷ niệm'}
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) => {
                              const file = e.target.files?.[0];
                              e.target.value = '';
                              handleImageUpload(file, `story-${idx}`, (prev, url) => {
                                const next = [...prev.content.loveStory];
                                if (!next[idx]) return prev;
                                next[idx] = { ...next[idx], imageUrl: url };
                                return { ...prev, content: { ...prev.content, loveStory: next } };
                              });
                            }}
                          />
                        </label>
                        {item.imageUrl && (
                          <button
                            type="button"
                            onClick={() => {
                              const next = [...data.content.loveStory];
                              next[idx] = { ...item, imageUrl: '' };
                              setData({ ...data, content: { ...data.content, loveStory: next } });
                            }}
                            className="inline-flex items-center gap-1 rounded-xl border border-stone-200 bg-white px-2.5 py-1.5 text-xs text-red-600 hover:bg-red-50"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                            Xóa ảnh
                          </button>
                        )}
                        <input
                          type="url"
                          value={item.imageUrl || ''}
                          onChange={(e) => {
                            const next = [...data.content.loveStory];
                            next[idx] = { ...item, imageUrl: e.target.value };
                            setData({ ...data, content: { ...data.content, loveStory: next } });
                          }}
                          placeholder="Hoặc dán link ảnh kỷ niệm https://..."
                          className="min-w-[180px] flex-1 rounded-xl border border-stone-300 bg-white px-3 py-1.5 text-xs"
                        />
                      </div>
                    </div>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={() =>
                    setData({
                      ...data,
                      content: {
                        ...data.content,
                        loveStory: [
                          ...data.content.loveStory,
                          { year: '2026', title: 'Kỷ niệm mới', description: 'Mô tả kỷ niệm của hai bạn...' },
                        ],
                      },
                    })
                  }
                  className="inline-flex items-center gap-1.5 rounded-xl border border-dashed border-stone-300 px-4 py-2.5 text-xs font-semibold text-stone-700 hover:bg-stone-50"
                >
                  <Plus className="h-4 w-4" />
                  Thêm cột mốc chuyện tình
                </button>
              </div>
            )}

            {/* TAB 6: VietQR & Toggles */}
            {activeTab === 'settings' && (
              <div className="space-y-6">
                <div className="grid gap-3 sm:grid-cols-2">
                  {[
                    { key: 'showCountdown', label: 'Hiển thị đồng hồ đếm ngược' },
                    { key: 'showRsvp', label: 'Hiển thị form xác nhận RSVP' },
                    { key: 'showWishes', label: 'Hiển thị sổ lời chúc công khai' },
                    { key: 'showGiftQr', label: 'Hiển thị Hộp Mừng Cưới VietQR' },
                  ].map((opt) => (
                    <label
                      key={opt.key}
                      className="flex items-center justify-between rounded-2xl border border-stone-200 px-4 py-3 text-xs font-semibold text-stone-700"
                    >
                      <span>{opt.label}</span>
                      <input
                        type="checkbox"
                        checked={Boolean(data.settings[opt.key as keyof WeddingData['settings']])}
                        onChange={(e) =>
                          setData({
                            ...data,
                            settings: { ...data.settings, [opt.key]: e.target.checked },
                          })
                        }
                        className="h-4 w-4 accent-[#8B1E24]"
                      />
                    </label>
                  ))}
                </div>

                {(['groom', 'bride'] as const).map((side) => {
                  const person = data.couple[side];
                  const bank = person.bank || { bankId: 'VCB', accountNo: '', accountName: '' };
                  return (
                    <div key={side} className="rounded-2xl border border-stone-200 bg-stone-50/50 p-4 space-y-3">
                      <h4 className="text-xs font-bold uppercase text-stone-700">
                        Tài khoản nhận mừng cưới — {side === 'groom' ? 'Chú Rể' : 'Cô Dâu'}
                      </h4>
                      <div className="grid gap-3 sm:grid-cols-3">
                        <select
                          value={bank.bankId}
                          onChange={(e) =>
                            setData({
                              ...data,
                              couple: {
                                ...data.couple,
                                [side]: { ...person, bank: { ...bank, bankId: e.target.value } },
                              },
                            })
                          }
                          className="rounded-xl border border-stone-300 bg-white px-3 py-2 text-sm"
                        >
                          {VIET_BANKS.map((b) => (
                            <option key={b.id} value={b.id}>
                              {b.name} ({b.id})
                            </option>
                          ))}
                        </select>
                        <input
                          type="text"
                          value={bank.accountNo}
                          onChange={(e) =>
                            setData({
                              ...data,
                              couple: {
                                ...data.couple,
                                [side]: { ...person, bank: { ...bank, accountNo: e.target.value } },
                              },
                            })
                          }
                          placeholder="Số tài khoản"
                          className="rounded-xl border border-stone-300 bg-white px-3 py-2 text-sm"
                        />
                        <input
                          type="text"
                          value={bank.accountName}
                          onChange={(e) =>
                            setData({
                              ...data,
                              couple: {
                                ...data.couple,
                                [side]: {
                                  ...person,
                                  bank: { ...bank, accountName: e.target.value.toUpperCase() },
                                },
                              },
                            })
                          }
                          placeholder="TEN CHU TAI KHOAN"
                          className="rounded-xl border border-stone-300 bg-white px-3 py-2 text-sm"
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* TAB 7: Admin Override & Unlock Controls */}
            {activeTab === 'admin' && isAdmin && (
              <div className="space-y-6">
                <div className="rounded-2xl border border-amber-300 bg-amber-50/80 p-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h3 className="flex items-center gap-2 text-sm font-bold text-amber-950">
                        <ShieldCheck className="h-4 w-4 text-amber-700" />
                        Quyền Quản Trị Viên — Mở Khóa &amp; Gỡ Bỏ Giới Hạn
                      </h3>
                      <p className="mt-1 text-xs text-amber-900/80">
                        Gỡ Watermark, nâng cấp gói Pro, bỏ giới hạn thời gian lưu trữ và mở khóa toàn bộ mẫu mà không cần qua bước thanh toán.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleAdminUnlockFull}
                      disabled={unlocking}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-amber-500 px-4 py-2.5 text-xs font-bold text-stone-950 shadow-xs hover:bg-amber-400 disabled:opacity-60"
                    >
                      {unlocking ? (
                        <Loader2 className="h-4 w-4 animate-spin" />
                      ) : (
                        <Sparkles className="h-4 w-4" />
                      )}
                      Mở khóa Full 1 chạm (Pro • Không Watermark • Vĩnh viễn)
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-stone-600">
                    Gói dịch vụ &amp; Watermark
                  </label>
                  <div className="mt-2.5 grid gap-2.5 sm:grid-cols-3">
                    {[
                      {
                        key: 'trial' as const,
                        label: 'Trial (Dùng thử)',
                        desc: 'Hiển thị thanh Watermark dùng thử',
                      },
                      {
                        key: 'basic' as const,
                        label: 'Basic (Cơ bản)',
                        desc: 'Gỡ hoàn toàn Watermark',
                      },
                      {
                        key: 'pro' as const,
                        label: 'Pro (Full Quyền)',
                        desc: 'Gỡ Watermark + Mở khóa 100% tính năng',
                      },
                    ].map((opt) => (
                      <button
                        key={opt.key}
                        type="button"
                        onClick={() => setPlanType(opt.key)}
                        className={`rounded-2xl border-2 p-3.5 text-left transition ${
                          planType === opt.key
                            ? 'border-[#8B1E24] bg-rose-50/70'
                            : 'border-stone-200 bg-white hover:border-stone-300'
                        }`}
                      >
                        <p className="text-xs font-bold text-stone-900">{opt.label}</p>
                        <p className="mt-0.5 text-[11px] text-stone-500">{opt.desc}</p>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-stone-600">
                    Trạng thái xuất bản thiệp
                  </label>
                  <div className="mt-2.5 grid gap-2.5 sm:grid-cols-3">
                    {[
                      { key: 'published' as const, label: 'Đang công khai (Published)' },
                      { key: 'draft' as const, label: 'Bản nháp (Draft)' },
                      { key: 'expired' as const, label: 'Hết hạn (Expired)' },
                    ].map((st) => (
                      <button
                        key={st.key}
                        type="button"
                        onClick={() => setWeddingStatus(st.key)}
                        className={`rounded-xl border-2 px-3.5 py-2.5 text-left text-xs font-semibold transition ${
                          weddingStatus === st.key
                            ? 'border-stone-900 bg-stone-900 text-white'
                            : 'border-stone-200 bg-white text-stone-700 hover:border-stone-300'
                        }`}
                      >
                        {st.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="rounded-2xl border border-stone-200 bg-stone-50/70 p-4 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-stone-700">
                        Giới hạn thời hạn lưu trữ
                      </label>
                      <p className="mt-0.5 text-[11px] text-stone-500">
                        Để trống ngày hết hạn để đặt thiệp ở chế độ <strong>Vĩnh viễn (không giới hạn)</strong>.
                      </p>
                    </div>
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold ${
                        !expiresAtInput
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-stone-200 text-stone-700'
                      }`}
                    >
                      {!expiresAtInput ? (
                        <>
                          <InfinityIcon className="h-3.5 w-3.5" />
                          Không giới hạn
                        </>
                      ) : (
                        `Hết hạn: ${expiresAtInput}`
                      )}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <input
                      type="date"
                      value={expiresAtInput}
                      onChange={(e) => setExpiresAtInput(e.target.value)}
                      className="rounded-xl border border-stone-300 bg-white px-3 py-2 text-xs font-medium text-stone-900"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        setExpiresAtInput('');
                        if (weddingStatus === 'expired') setWeddingStatus('published');
                      }}
                      className="inline-flex items-center gap-1 rounded-xl border border-emerald-300 bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-800 hover:bg-emerald-100"
                    >
                      <InfinityIcon className="h-3.5 w-3.5" />
                      Bỏ giới hạn (Vĩnh viễn)
                    </button>
                    <button
                      type="button"
                      disabled={unlocking}
                      onClick={() => handleAdminQuickExtend(6)}
                      className="rounded-xl border border-stone-300 bg-white px-3 py-2 text-xs font-semibold text-stone-700 hover:bg-stone-100"
                    >
                      +6 tháng ngay
                    </button>
                    <button
                      type="button"
                      disabled={unlocking}
                      onClick={() => handleAdminQuickExtend(12)}
                      className="rounded-xl border border-stone-300 bg-white px-3 py-2 text-xs font-semibold text-stone-700 hover:bg-stone-100"
                    >
                      +12 tháng ngay
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between rounded-2xl border border-stone-200 bg-white px-4 py-3">
                  <p className="text-xs text-stone-500">
                    Bấm <strong>Lưu thay đổi</strong> ở thanh trên cùng hoặc nút bên cạnh để lưu cấu hình Admin cùng nội dung thiệp.
                  </p>
                  <button
                    type="button"
                    onClick={handleSave}
                    disabled={saving}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-stone-900 px-4 py-2 text-xs font-semibold text-white hover:bg-stone-800 disabled:opacity-60"
                  >
                    <Save className="h-3.5 w-3.5" />
                    Lưu cấu hình Admin
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* RIGHT COLUMN: Live Mobile Phone Preview */}
        <div className="flex flex-col items-center lg:col-span-5">
          <div className="sticky top-20 flex w-full flex-col items-center">
            <div className="atelier-card mb-3 flex w-full max-w-[395px] items-center justify-between gap-2 rounded-2xl px-3.5 py-2 text-xs">
              <span className="inline-flex items-center gap-1.5 font-semibold text-[#141110]">
                <Smartphone className="h-4 w-4 text-[#8B1E24]" aria-hidden="true" />
                Xem trước Live
              </span>
              <input
                type="text"
                aria-label="Tên khách mời xem thử"
                value={previewGuest}
                onChange={(e) => setPreviewGuest(e.target.value)}
                placeholder="Tên khách thử..."
                className="w-44 rounded-lg border border-[#D4C8BC] bg-[#FAF7F3] px-2.5 py-1.5 text-xs text-[#141110] focus:border-[#8B1E24] focus:outline-none"
              />
            </div>

            {/* Phone Bezel (Real 375px Mobile Viewport Iframe so responsive CSS & fixed 3D layers render 100% accurately) */}
            <div className="relative flex h-[740px] w-full max-w-[395px] flex-col overflow-hidden rounded-[2.75rem] border-[10px] border-[#1C1917] bg-[#1C1917] shadow-[0_30px_60px_-20px_rgba(28,25,23,0.45)]">
              <div className="flex h-6 shrink-0 items-center justify-center bg-[#1C1917]" aria-hidden="true">
                <div className="h-3.5 w-24 rounded-full bg-[#2E2926]" />
              </div>
              <div className="relative flex-1 overflow-hidden rounded-b-[2rem] bg-white">
                <iframe
                  ref={previewIframeRef}
                  src="/builder/preview"
                  title="Xem trước thiệp cưới Live"
                  onLoad={sendPreviewToIframe}
                  className="h-full w-full border-0 bg-white"
                />
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
