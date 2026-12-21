'use client';

import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';
import { Check, ListMusic, Music2, Pause, Play, VolumeX, X } from 'lucide-react';
import { DEFAULT_WEDDING_MUSIC_URL, WEDDING_MUSIC_LIBRARY } from '@/lib/musicLibrary';

export interface AudioPlayerHandle {
  play: () => void;
  pause: () => void;
}

interface Props {
  musicUrl?: string;
  accentColor?: string;
}

function resolveMusicUrl(raw?: string) {
  if (!raw || raw.includes('cdn.pixabay.com')) {
    return DEFAULT_WEDDING_MUSIC_URL;
  }
  return raw;
}

export const AudioPlayer = forwardRef<AudioPlayerHandle, Props>(function AudioPlayer(
  { musicUrl, accentColor = '#8B1E24' },
  ref
) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [currentUrl, setCurrentUrl] = useState(() => resolveMusicUrl(musicUrl));
  const [playing, setPlaying] = useState(false);
  const [pickerOpen, setPickerOpen] = useState(false);

  useEffect(() => {
    setCurrentUrl(resolveMusicUrl(musicUrl));
  }, [musicUrl]);

  useImperativeHandle(ref, () => ({
    play() {
      const el = audioRef.current;
      if (!el || !currentUrl) return;
      el.play()
        .then(() => setPlaying(true))
        .catch(() => setPlaying(false));
    },
    pause() {
      const el = audioRef.current;
      if (!el) return;
      el.pause();
      setPlaying(false);
    },
  }));

  const toggle = () => {
    const el = audioRef.current;
    if (!el) return;
    if (playing) {
      el.pause();
      setPlaying(false);
    } else {
      el.play()
        .then(() => setPlaying(true))
        .catch(() => setPlaying(false));
    }
  };

  const selectTrack = (url: string) => {
    setCurrentUrl(url);
    setTimeout(() => {
      const el = audioRef.current;
      if (!el) return;
      el.load();
      el.play()
        .then(() => setPlaying(true))
        .catch(() => setPlaying(false));
    }, 30);
  };

  const activeTrack = WEDDING_MUSIC_LIBRARY.find((t) => t.url === currentUrl);

  return (
    <>
      <audio ref={audioRef} loop preload="none">
        <source src={currentUrl} type="audio/mpeg" />
      </audio>

      {/* Music Picker Drawer */}
      {pickerOpen && (
        <div className="fixed bottom-20 right-4 z-50 w-72 overflow-hidden rounded-2xl border border-stone-200 bg-white/95 text-stone-900 shadow-2xl backdrop-blur-md">
          <div className="flex items-center justify-between border-b border-stone-100 px-4 py-3">
            <span className="flex items-center gap-1.5 text-xs font-bold text-stone-900">
              <ListMusic className="h-4 w-4" style={{ color: accentColor }} />
              Chọn Nhạc Nền Đám Cưới
            </span>
            <button
              type="button"
              onClick={() => setPickerOpen(false)}
              className="rounded-lg p-1 text-stone-400 hover:bg-stone-100 hover:text-stone-700"
              aria-label="Đóng danh sách nhạc"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="max-h-72 divide-y divide-stone-100 overflow-y-auto p-1.5">
            {WEDDING_MUSIC_LIBRARY.map((track) => {
              const isSelected = currentUrl === track.url;
              return (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => selectTrack(track.url)}
                  className={`flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-left transition ${
                    isSelected ? 'bg-rose-50/90' : 'hover:bg-stone-50'
                  }`}
                >
                  <div className="min-w-0">
                    <p className="truncate text-xs font-bold text-stone-900">{track.title}</p>
                    <p className="truncate text-[11px] text-stone-500">
                      {track.mood} • {track.artist}
                    </p>
                  </div>
                  <span
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-white"
                    style={{ backgroundColor: isSelected ? accentColor : '#d6d3d1' }}
                  >
                    {isSelected && playing ? (
                      <Pause className="h-3.5 w-3.5" />
                    ) : isSelected ? (
                      <Check className="h-3.5 w-3.5" />
                    ) : (
                      <Play className="ml-0.5 h-3.5 w-3.5 text-stone-700" />
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Floating Audio Controls */}
      <div className="fixed bottom-5 right-4 z-40 flex items-center gap-2">
        <button
          type="button"
          onClick={() => setPickerOpen((v) => !v)}
          title="Chọn bài nhạc cưới khác"
          className="inline-flex items-center gap-1.5 rounded-full border border-white/40 bg-stone-900/80 px-3.5 py-2 text-[11px] font-semibold text-white shadow-lg backdrop-blur-md transition hover:bg-stone-900"
        >
          <ListMusic className="h-3.5 w-3.5" />
          <span className="max-w-[110px] truncate">
            {activeTrack ? activeTrack.title : 'Chọn nhạc'}
          </span>
        </button>

        <button
          type="button"
          onClick={toggle}
          aria-label={playing ? 'Tắt nhạc nền' : 'Bật nhạc nền'}
          className="flex h-12 w-12 items-center justify-center rounded-full text-white shadow-lg ring-4 ring-white/50 transition active:scale-95"
          style={{ backgroundColor: accentColor }}
        >
          {playing ? (
            <Music2 className="h-5 w-5 animate-slow-spin" />
          ) : (
            <VolumeX className="h-5 w-5 opacity-90" />
          )}
        </button>
      </div>
    </>
  );
});
