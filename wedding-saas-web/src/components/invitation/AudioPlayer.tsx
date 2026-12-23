'use client';

import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';
import { Check, ListMusic, Music2, Pause, Play, VolumeX, X } from 'lucide-react';
import {
  DEFAULT_WEDDING_MUSIC_URL,
  extractYouTubeVideoId,
  WEDDING_MUSIC_LIBRARY,
} from '@/lib/musicLibrary';

export interface AudioPlayerHandle {
  play: () => void;
  pause: () => void;
}

interface Props {
  musicUrl?: string;
  accentColor?: string;
}

interface YTPlayerInstance {
  playVideo: () => void;
  pauseVideo: () => void;
  loadVideoById: (videoId: string) => void;
  cueVideoById: (videoId: string) => void;
  unMute: () => void;
  setVolume: (volume: number) => void;
  destroy: () => void;
}

interface YTGlobal {
  Player: new (
    el: HTMLElement | string,
    options: {
      host?: string;
      height?: string | number;
      width?: string | number;
      videoId?: string;
      playerVars?: Record<string, string | number>;
      events?: {
        onReady?: (event: { target: YTPlayerInstance }) => void;
        onStateChange?: (event: { data: number; target: YTPlayerInstance }) => void;
        onError?: () => void;
      };
    }
  ) => YTPlayerInstance;
  PlayerState: {
    ENDED: number;
    PLAYING: number;
    PAUSED: number;
    BUFFERING: number;
  };
}

declare global {
  interface Window {
    YT?: YTGlobal;
    onYouTubeIframeAPIReady?: () => void;
  }
}

let ytApiPromise: Promise<YTGlobal> | null = null;

function loadYouTubeIframeApi(): Promise<YTGlobal> {
  if (typeof window === 'undefined') {
    return Promise.reject(new Error('No window'));
  }
  if (window.YT?.Player) {
    return Promise.resolve(window.YT);
  }
  if (ytApiPromise) return ytApiPromise;

  ytApiPromise = new Promise((resolve) => {
    const prevCallback = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      prevCallback?.();
      if (window.YT) resolve(window.YT);
    };

    if (!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')) {
      const tag = document.createElement('script');
      tag.src = 'https://www.youtube.com/iframe_api';
      tag.async = true;
      document.head.appendChild(tag);
    }
  });

  return ytApiPromise;
}

// Replace broken third-party or legacy default YouTube URLs with instant local MP3
const LEGACY_YOUTUBE_DEFAULTS = new Set([
  'https://www.youtube.com/watch?v=rIXhXaQ8tiM',
  'https://www.youtube.com/watch?v=IOe0tNoUGv8',
  'https://www.youtube.com/watch?v=__kGJZ-kPno',
  'https://www.youtube.com/watch?v=o_lN37OAJ9U',
  'https://www.youtube.com/watch?v=XqgyD0yadH0',
  'https://www.youtube.com/watch?v=ds_U7Ifvsx4',
  'https://www.youtube.com/watch?v=TKlXc3iywoM',
  'https://www.youtube.com/watch?v=XO9Gqz32ceE',
  'https://www.youtube.com/watch?v=FN7ALfpGxiI',
]);

function resolveMusicUrl(raw?: string) {
  if (
    !raw ||
    raw.includes('cdn.pixabay.com') ||
    raw.includes('incompetech.com') ||
    LEGACY_YOUTUBE_DEFAULTS.has(raw.trim())
  ) {
    return DEFAULT_WEDDING_MUSIC_URL;
  }
  return raw;
}

export const AudioPlayer = forwardRef<AudioPlayerHandle, Props>(function AudioPlayer(
  { musicUrl, accentColor = '#8B1E24' },
  ref
) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const ytHostRef = useRef<HTMLDivElement | null>(null);
  const ytPlayerRef = useRef<YTPlayerInstance | null>(null);
  const ytReadyRef = useRef(false);
  const pendingYtPlayRef = useRef(false);
  const currentYtIdRef = useRef<string | null>(null);

  const [currentUrl, setCurrentUrl] = useState(() => resolveMusicUrl(musicUrl));
  const [playing, setPlaying] = useState(false);
  const [pickerOpen, setPickerOpen] = useState(false);
  const [ytActivated, setYtActivated] = useState(false);

  const ytVideoId = extractYouTubeVideoId(currentUrl);
  currentYtIdRef.current = ytVideoId;

  useEffect(() => {
    setCurrentUrl(resolveMusicUrl(musicUrl));
  }, [musicUrl]);

  // Lazy-load YouTube IFrame Player ONLY after user explicitly triggers playback/track selection
  // (avoids 3rd-party cookies & ~700KB script execution during initial page load)
  useEffect(() => {
    if (!ytActivated || !ytVideoId) {
      if (ytPlayerRef.current && ytReadyRef.current && !ytVideoId) {
        try {
          ytPlayerRef.current.pauseVideo();
        } catch {
          // ignore
        }
      }
      return;
    }

    let cancelled = false;

    loadYouTubeIframeApi()
      .then((YT) => {
        if (cancelled || !ytHostRef.current) return;

        if (ytPlayerRef.current && ytReadyRef.current) {
          if (pendingYtPlayRef.current) {
            pendingYtPlayRef.current = false;
            ytPlayerRef.current.loadVideoById(ytVideoId);
            ytPlayerRef.current.unMute();
            ytPlayerRef.current.playVideo();
          } else {
            ytPlayerRef.current.cueVideoById(ytVideoId);
          }
          return;
        }

        if (ytPlayerRef.current) return;

        ytPlayerRef.current = new YT.Player(ytHostRef.current, {
          host: 'https://www.youtube-nocookie.com',
          height: '1',
          width: '1',
          videoId: ytVideoId,
          playerVars: {
            autoplay: 0,
            controls: 0,
            disablekb: 1,
            fs: 0,
            iv_load_policy: 3,
            loop: 1,
            modestbranding: 1,
            playlist: ytVideoId,
            playsinline: 1,
            rel: 0,
            origin: window.location.origin,
          },
          events: {
            onReady: (ev) => {
              ytReadyRef.current = true;
              ev.target.setVolume(85);
              if (pendingYtPlayRef.current && currentYtIdRef.current) {
                pendingYtPlayRef.current = false;
                if (currentYtIdRef.current !== ytVideoId) {
                  ev.target.loadVideoById(currentYtIdRef.current);
                }
                ev.target.unMute();
                ev.target.playVideo();
              }
            },
            onStateChange: (ev) => {
              if (ev.data === YT.PlayerState.PLAYING) {
                setPlaying(true);
              } else if (ev.data === YT.PlayerState.PAUSED) {
                setPlaying(false);
              } else if (ev.data === YT.PlayerState.ENDED) {
                ev.target.playVideo();
              }
            },
            onError: () => {
              setPlaying(false);
            },
          },
        });
      })
      .catch(() => {
        setPlaying(false);
      });

    return () => {
      cancelled = true;
    };
  }, [ytActivated, ytVideoId]);

  useEffect(() => {
    return () => {
      if (ytPlayerRef.current) {
        try {
          ytPlayerRef.current.destroy();
        } catch {
          // ignore
        }
        ytPlayerRef.current = null;
        ytReadyRef.current = false;
      }
    };
  }, []);

  const playCurrent = () => {
    const activeYtId = extractYouTubeVideoId(currentUrl);
    if (activeYtId) {
      audioRef.current?.pause();
      if (ytPlayerRef.current && ytReadyRef.current) {
        ytPlayerRef.current.unMute();
        ytPlayerRef.current.playVideo();
        setPlaying(true);
      } else {
        pendingYtPlayRef.current = true;
        setYtActivated(true);
        setPlaying(true);
      }
      return;
    }

    const el = audioRef.current;
    if (!el || !currentUrl) return;
    el.play()
      .then(() => setPlaying(true))
      .catch(() => setPlaying(false));
  };

  const pauseCurrent = () => {
    pendingYtPlayRef.current = false;
    if (ytPlayerRef.current && ytReadyRef.current) {
      try {
        ytPlayerRef.current.pauseVideo();
      } catch {
        // ignore
      }
    }
    audioRef.current?.pause();
    setPlaying(false);
  };

  useImperativeHandle(ref, () => ({
    play: playCurrent,
    pause: pauseCurrent,
  }));

  const toggle = () => {
    if (playing) {
      pauseCurrent();
    } else {
      playCurrent();
    }
  };

  const selectTrack = (url: string) => {
    const nextYtId = extractYouTubeVideoId(url);
    setCurrentUrl(url);

    if (nextYtId) {
      audioRef.current?.pause();
      if (ytPlayerRef.current && ytReadyRef.current) {
        ytPlayerRef.current.loadVideoById(nextYtId);
        ytPlayerRef.current.unMute();
        ytPlayerRef.current.playVideo();
        setPlaying(true);
      } else {
        pendingYtPlayRef.current = true;
        setYtActivated(true);
        setPlaying(true);
      }
      return;
    }

    if (ytPlayerRef.current && ytReadyRef.current) {
      try {
        ytPlayerRef.current.pauseVideo();
      } catch {
        // ignore
      }
    }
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
      {/* Hidden YouTube audio host */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -left-[9999px] -top-[9999px] h-px w-px overflow-hidden opacity-0"
      >
        <div ref={ytHostRef} />
      </div>

      {/* Fallback HTML5 audio for custom uploaded MP3 */}
      {!ytVideoId && (
        <audio ref={audioRef} loop preload="none">
          <source src={currentUrl} type="audio/mpeg" />
        </audio>
      )}

      {/* Music Picker Drawer */}
      {pickerOpen && (
        <div className="fixed bottom-20 right-4 z-50 w-72 overflow-hidden rounded-2xl border border-stone-200 bg-white/95 text-stone-900 shadow-2xl backdrop-blur-md">
          <div className="flex items-center justify-between border-b border-stone-100 px-4 py-3">
            <span className="flex items-center gap-1.5 text-xs font-bold text-stone-900">
              <ListMusic className="h-4 w-4" style={{ color: accentColor }} aria-hidden="true" />
              Nhạc Cưới MP3 Bản Quyền
            </span>
            <button
              type="button"
              onClick={() => setPickerOpen(false)}
              className="rounded-lg p-1 text-stone-600 hover:bg-stone-100 hover:text-stone-900"
              aria-label="Đóng danh sách nhạc"
            >
              <X className="h-4 w-4" aria-hidden="true" />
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
                    <p className="truncate text-[11px] text-stone-600">
                      {track.mood} • {track.license}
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
          title="Chọn bài nhạc cưới Việt Nam khác"
          className="inline-flex items-center gap-1.5 rounded-full border border-white/40 bg-stone-900/80 px-3.5 py-2 text-[11px] font-semibold text-white shadow-lg backdrop-blur-md transition hover:bg-stone-900"
        >
          <ListMusic className="h-3.5 w-3.5" />
          <span className="max-w-[120px] truncate">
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
