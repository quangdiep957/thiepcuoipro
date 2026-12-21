'use client';

import { forwardRef, useImperativeHandle, useRef, useState } from 'react';
import { Music2, VolumeX } from 'lucide-react';

export interface AudioPlayerHandle {
  play: () => void;
  pause: () => void;
}

interface Props {
  musicUrl?: string;
  accentColor?: string;
}

export const AudioPlayer = forwardRef<AudioPlayerHandle, Props>(function AudioPlayer(
  { musicUrl, accentColor = '#8B1E24' },
  ref
) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);

  useImperativeHandle(ref, () => ({
    play() {
      const el = audioRef.current;
      if (!el || !musicUrl) return;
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

  if (!musicUrl) return null;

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

  return (
    <>
      <audio ref={audioRef} src={musicUrl} loop preload="none" />
      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? 'Tắt nhạc nền' : 'Bật nhạc nền'}
        className="fixed bottom-5 right-4 z-40 flex h-12 w-12 items-center justify-center rounded-full text-white shadow-lg ring-4 ring-white/50 transition active:scale-95"
        style={{ backgroundColor: accentColor }}
      >
        {playing ? (
          <Music2 className="h-5 w-5 animate-slow-spin" />
        ) : (
          <VolumeX className="h-5 w-5 opacity-90" />
        )}
      </button>
    </>
  );
});
