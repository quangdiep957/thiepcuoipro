'use client';

import { use, useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ArrowLeft,
  Calendar,
  Check,
  Crown,
  ExternalLink,
  Heart,
  Image as ImageIcon,
  Loader2,
  Music2,
  Palette,
  Pause,
  Play,
  Plus,
  QrCode,
  Save,
  Smartphone,
  Trash2,
  Upload,
} from 'lucide-react';
import { InvitationRenderer } from '@/components/invitation/InvitationRenderer';
import { ALBUM_STYLE_OPTIONS, AlbumModeSetting } from '@/components/invitation/GalleryLightbox';
import { AMBIENT_EFFECT_OPTIONS, AmbientEffectType } from '@/components/effects/AmbientEffectsOverlay';
import { apiFetch, uploadMediaFile } from '@/lib/api';
import { useAuth } from '@/lib/auth';
import { WEDDING_FONT_OPTIONS, WEDDING_MUSIC_LIBRARY } from '@/lib/musicLibrary';
import { ALL_100_TEMPLATES } from '@/lib/templateCatalog100';
import { TemplateItem, WeddingData, WeddingItem } from '@/lib/types';
import { VIET_BANKS } from '@/lib/vietqr';

type TabKey = 'template' | 'couple' | 'events' | 'media' | 'story' | 'settings';

export default function BuilderPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const router = useRouter();
  const { user, loading: authLoading } = useAuth();

  const [wedding, setWedding] = useState<WeddingItem | null>(null);
  const [templates, setTemplates] = useState<TemplateItem[]>([]);
  const [templateCode, setTemplateCode] = useState('wax-seal-red');
  const [slug, setSlug] = useState('');
  const [data, setData] = useState<WeddingData | null>(null);
  const [activeTab, setActiveTab] = useState<TabKey>('couple');
  const [previewGuest, setPreviewGuest] = useState('Anh Hoàng Nam & Gia Đình');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [savedToast, setSavedToast] = useState(false);
  const [uploadingField, setUploadingField] = useState<string | null>(null);
  const [templateSearch, setTemplateSearch] = useState('');
  const [error, setError] = useState('');
  const [previewAudioUrl, setPreviewAudioUrl] = useState<string | null>(null);
  const [previewAudioEl, setPreviewAudioEl] = useState<HTMLAudioElement | null>(null);

  useEffect(() => {
    return () => {
      previewAudioEl?.pause();
    };
  }, [previewAudioEl]);

  const togglePreviewTrack = (url: string) => {
    if (previewAudioUrl === url && previewAudioEl) {
      previewAudioEl.pause();
      setPreviewAudioUrl(null);
      return;
    }
    previewAudioEl?.pause();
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
      apiFetch<{ templates: TemplateItem[] }>('/api/templates'),
    ])
      .then(([wRes, tRes]) => {
        setWedding(wRes.wedding);
        setTemplateCode(wRes.wedding.template.code);
        setSlug(wRes.wedding.slug);
        setData(wRes.wedding.weddingData);
        setTemplates(tRes.templates);
      })
      .catch((err) => setError(err instanceof Error ? err.message : 'Không tải được thiệp'))
      .finally(() => setLoading(false));
  }, [authLoading, user, id, router]);

  const handleSave = async () => {
    if (!wedding || !data) return;
    setSaving(true);
    setError('');
    try {
      const res = await apiFetch<{ wedding: WeddingItem }>(`/api/weddings/${wedding.id}`, {
        method: 'PATCH',
        body: JSON.stringify({
          slug: slug.trim(),
          templateCode,
          weddingData: data,
        }),
      });
      setWedding(res.wedding);
      setSavedToast(true);
      setTimeout(() => setSavedToast(false), 2500);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Lưu thất bại');
    } finally {
      setSaving(false);
    }
  };

  const handleImageUpload = async (
    file: File | undefined,
    fieldKey: string,
    onSuccess: (url: string) => void
  ) => {
    if (!file || !wedding) return;
    setUploadingField(fieldKey);
    try {
      const url = await uploadMediaFile(file, wedding.id, 'image');
      onSuccess(url);
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Upload ảnh thất bại');
    } finally {
      setUploadingField(null);
    }
  };

  const handleAudioUpload = async (file: File | undefined) => {
    if (!file || !wedding || !data) return;
    setUploadingField('music');
    try {
      const url = await uploadMediaFile(file, wedding.id, 'audio');
      setData({ ...data, media: { ...data.media, musicUrl: url } });
    } catch (err) {
      alert(err instanceof Error ? err.message : 'Upload nhạc thất bại');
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
  ];

  return (
    <div className="flex min-h-dvh-safe flex-col bg-stone-100">
      {/* Sticky Top Toolbar */}
      <header className="sticky top-0 z-40 flex flex-wrap items-center justify-between gap-3 border-b border-stone-200 bg-white px-4 py-3 shadow-xs">
        <div className="flex items-center gap-3">
          <Link
            href="/dashboard"
            className="rounded-xl border border-stone-200 p-2 text-stone-600 hover:bg-stone-100"
          >
            <ArrowLeft className="h-4 w-4" />
          </Link>
          <div>
            <h1 className="text-sm font-bold text-stone-900">
              Trình Thiết Kế Thiệp — {data.couple.groom.shortName} & {data.couple.bride.shortName}
            </h1>
            <p className="text-[11px] text-stone-500">
              Đường dẫn: <span className="font-mono">/{slug}</span> • Gói:{' '}
              <strong className="uppercase">{wedding.planType}</strong>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href={`/${wedding.slug}`}
            target="_blank"
            className="inline-flex items-center gap-1.5 rounded-xl border border-stone-200 px-3.5 py-2 text-xs font-semibold text-stone-700 hover:bg-stone-50"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            Xem bản thật
          </Link>
          {wedding.planType === 'trial' && (
            <Link
              href={`/checkout/${wedding.id}`}
              className="inline-flex items-center gap-1.5 rounded-xl bg-amber-100 px-3.5 py-2 text-xs font-bold text-amber-900 hover:bg-amber-200"
            >
              <Crown className="h-3.5 w-3.5" />
              Bỏ Watermark
            </Link>
          )}
          <button
            type="button"
            onClick={handleSave}
            disabled={saving}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#8B1E24] px-4 py-2 text-xs font-semibold text-white shadow-xs hover:bg-[#70161b] disabled:opacity-60"
          >
            {saving ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : savedToast ? (
              <Check className="h-3.5 w-3.5" />
            ) : (
              <Save className="h-3.5 w-3.5" />
            )}
            {saving ? 'Đang lưu...' : savedToast ? 'Đã lưu!' : 'Lưu thay đổi'}
          </button>
        </div>
      </header>

      {error && (
        <div className="bg-red-600 px-4 py-2 text-center text-xs font-medium text-white">
          {error}
        </div>
      )}

      {/* 2-Column Main Builder Workspace */}
      <div className="mx-auto grid w-full max-w-[1500px] flex-1 gap-6 p-4 lg:grid-cols-12 lg:p-6">
        {/* LEFT COLUMN: Tabbed Editor */}
        <div className="flex flex-col overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-xs lg:col-span-7">
          {/* Tabs Bar */}
          <div className="flex gap-1 overflow-x-auto border-b border-stone-200 bg-stone-50/70 p-2">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveTab(tab.key)}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition ${
                  activeTab === tab.key
                    ? 'bg-[#8B1E24] text-white shadow-xs'
                    : 'text-stone-600 hover:bg-stone-200/60'
                }`}
              >
                {tab.icon}
                {tab.label}
              </button>
            ))}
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
                    <span className="text-xs text-stone-400">thiepcuoipro.vn/</span>
                    <input
                      type="text"
                      value={slug}
                      onChange={(e) => setSlug(e.target.value.toLowerCase().replace(/[^a-z0-9-]/g, ''))}
                      className="w-full bg-transparent py-2.5 pl-1 font-mono text-sm text-stone-900 focus:outline-none"
                    />
                  </div>
                </div>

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
                          onClick={() => setTemplateCode(t.code)}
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
                      <div className="flex items-center gap-3">
                        {person.avatarUrl && (
                          <img
                            src={person.avatarUrl}
                            alt={label}
                            className="h-12 w-12 rounded-full object-cover border border-stone-200"
                          />
                        )}
                        <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-stone-300 bg-white px-3 py-2 text-xs font-semibold text-stone-700 hover:bg-stone-50">
                          <Upload className="h-3.5 w-3.5" />
                          {uploadingField === `avatar-${side}` ? 'Đang nén WebP...' : 'Tải ảnh chân dung'}
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) =>
                              handleImageUpload(e.target.files?.[0], `avatar-${side}`, (url) =>
                                setData({
                                  ...data,
                                  couple: {
                                    ...data.couple,
                                    [side]: { ...person, avatarUrl: url },
                                  },
                                })
                              )
                            }
                          />
                        </label>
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
                        {uploadingField === 'cover' ? 'Đang nén WebP...' : 'Tải ảnh bìa từ máy'}
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) =>
                            handleImageUpload(e.target.files?.[0], 'cover', (url) =>
                              setData({ ...data, media: { ...data.media, coverImage: url } })
                            )
                          }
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
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-bold uppercase tracking-wider text-stone-600">
                      Album ảnh cưới ({data.media.gallery.length} ảnh)
                    </label>
                    <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#8B1E24] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#70161b]">
                      <Upload className="h-3.5 w-3.5" />
                      {uploadingField === 'gallery' ? 'Đang tải...' : 'Thêm ảnh vào Album'}
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) =>
                          handleImageUpload(e.target.files?.[0], 'gallery', (url) =>
                            setData({
                              ...data,
                              media: { ...data.media, gallery: [...data.media.gallery, url] },
                            })
                          )
                        }
                      />
                    </label>
                  </div>
                  <div className="mt-3 grid grid-cols-3 gap-2.5 sm:grid-cols-4">
                    {data.media.gallery.map((img, i) => (
                      <div key={i} className="group relative aspect-square overflow-hidden rounded-xl border border-stone-200">
                        <img src={img} alt={`Gallery ${i}`} className="h-full w-full object-cover" />
                        <button
                          type="button"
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
                      </div>
                    ))}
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
                    Thư viện nhạc nền đám cưới (bấm nghe thử &amp; chọn 1 chạm)
                  </label>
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
                      placeholder="Hoặc dán link nhạc MP3 riêng..."
                      className="flex-1 rounded-xl border border-stone-300 px-3 py-2 text-xs"
                    />
                    <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-stone-300 bg-white px-3.5 py-2 text-xs font-semibold text-stone-700 hover:bg-stone-50">
                      <Upload className="h-3.5 w-3.5" />
                      {uploadingField === 'music' ? 'Đang tải...' : 'Tải file MP3 riêng'}
                      <input
                        type="file"
                        accept="audio/*"
                        className="hidden"
                        onChange={(e) => handleAudioUpload(e.target.files?.[0])}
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
          </div>
        </div>

        {/* RIGHT COLUMN: Live Mobile Phone Preview */}
        <div className="flex flex-col items-center lg:col-span-5">
          <div className="sticky top-20 flex w-full flex-col items-center">
            <div className="mb-3 flex w-full max-w-[390px] items-center justify-between gap-2 rounded-2xl border border-stone-200 bg-white px-3.5 py-2 text-xs">
              <span className="inline-flex items-center gap-1.5 font-semibold text-stone-700">
                <Smartphone className="h-4 w-4 text-[#8B1E24]" />
                Xem trước Live
              </span>
              <input
                type="text"
                value={previewGuest}
                onChange={(e) => setPreviewGuest(e.target.value)}
                placeholder="Tên khách thử..."
                className="w-40 rounded-lg border border-stone-200 px-2 py-1 text-[11px] focus:outline-none"
              />
            </div>

            {/* Phone Bezel */}
            <div className="relative h-[740px] w-full max-w-[390px] overflow-hidden rounded-[2.75rem] border-[10px] border-stone-900 bg-white shadow-2xl">
              <div className="pointer-events-none absolute left-1/2 top-2 z-40 h-5 w-28 -translate-x-1/2 rounded-full bg-stone-900" />
              <div className="h-full w-full overflow-y-auto">
                <InvitationRenderer
                  templateCode={templateCode}
                  data={data}
                  guestName={previewGuest}
                  showWatermark={wedding.planType === 'trial'}
                  previewMode
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
