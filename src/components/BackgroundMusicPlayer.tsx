import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import { Pause, Play, Volume1, Volume2, VolumeX } from 'lucide-react';

interface BackgroundMusicPlayerProps {
  src: string;
  trackLabel?: string;
}

const DEFAULT_VOLUME = 35;

export function BackgroundMusicPlayer({
  src,
  trackLabel = '숨돌테마BGM',
}: BackgroundMusicPlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const playerBarRef = useRef<HTMLDivElement | null>(null);
  const userPausedRef = useRef<boolean>(false);
  const lastNonZeroVolumeRef = useRef<number>(DEFAULT_VOLUME);

  const [volume, setVolume] = useState<number>(DEFAULT_VOLUME);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [hasError, setHasError] = useState<boolean>(false);

  const effectiveVolume = isMuted ? 0 : volume;

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = effectiveVolume / 100;
    audio.muted = effectiveVolume === 0;
  }, [effectiveVolume]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = DEFAULT_VOLUME / 100;

    let interactionListenerAttached = false;

    const handleFirstInteraction = (event: Event) => {
      if (playerBarRef.current?.contains(event.target as Node)) {
        return;
      }
      removeInteractionListeners();
      if (userPausedRef.current || !audio.paused) return;
      audio
        .play()
        .then(() => {
          setIsPlaying(true);
        })
        .catch(() => {
          // Playback blocked by browser policy until direct play control click
        });
    };

    const removeInteractionListeners = () => {
      if (!interactionListenerAttached) return;
      interactionListenerAttached = false;
      window.removeEventListener('pointerdown', handleFirstInteraction);
      window.removeEventListener('keydown', handleFirstInteraction);
    };

    audio
      .play()
      .then(() => {
        setIsPlaying(true);
      })
      .catch(() => {
        interactionListenerAttached = true;
        window.addEventListener('pointerdown', handleFirstInteraction, { passive: true });
        window.addEventListener('keydown', handleFirstInteraction);
      });

    return () => {
      removeInteractionListeners();
    };
  }, [src]);

  const handleTogglePlay = () => {
    const audio = audioRef.current;
    if (!audio || hasError) return;

    if (!audio.paused) {
      userPausedRef.current = true;
      audio.pause();
      setIsPlaying(false);
      return;
    }

    userPausedRef.current = false;
    if (isMuted || volume === 0) {
      const restored = lastNonZeroVolumeRef.current > 0 ? lastNonZeroVolumeRef.current : DEFAULT_VOLUME;
      setIsMuted(false);
      setVolume(restored);
      audio.muted = false;
      audio.volume = restored / 100;
    }

    audio
      .play()
      .then(() => {
        setIsPlaying(true);
      })
      .catch(() => {
        setIsPlaying(false);
      });
  };

  const handleToggleMute = () => {
    const audio = audioRef.current;
    if (hasError) return;

    if (effectiveVolume === 0) {
      const restored = lastNonZeroVolumeRef.current > 0 ? lastNonZeroVolumeRef.current : DEFAULT_VOLUME;
      setIsMuted(false);
      setVolume(restored);
      if (audio) {
        audio.muted = false;
        audio.volume = restored / 100;
        if (audio.paused && !userPausedRef.current) {
          audio
            .play()
            .then(() => setIsPlaying(true))
            .catch(() => {});
        }
      }
      return;
    }

    lastNonZeroVolumeRef.current = volume;
    setIsMuted(true);
    if (audio) {
      audio.muted = true;
    }
  };

  const handleVolumeChange = (event: ChangeEvent<HTMLInputElement>) => {
    const nextVolume = Number(event.target.value);
    const audio = audioRef.current;

    if (nextVolume > 0) {
      lastNonZeroVolumeRef.current = nextVolume;
      setIsMuted(false);
    } else {
      setIsMuted(true);
    }

    setVolume(nextVolume);

    if (audio && !hasError) {
      audio.volume = nextVolume / 100;
      audio.muted = nextVolume === 0;
      if (nextVolume > 0 && audio.paused && !userPausedRef.current) {
        audio
          .play()
          .then(() => setIsPlaying(true))
          .catch(() => {});
      }
    }
  };

  const renderVolumeIcon = () => {
    if (effectiveVolume === 0) {
      return <VolumeX className="h-4 w-4" aria-hidden="true" />;
    }
    if (effectiveVolume < 50) {
      return <Volume1 className="h-4 w-4" aria-hidden="true" />;
    }
    return <Volume2 className="h-4 w-4" aria-hidden="true" />;
  };

  return (
    <aside
      ref={playerBarRef}
      aria-label="배경음악 재생 및 볼륨 조절"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200/90 bg-white/95 backdrop-blur-md"
    >
      <audio
        ref={audioRef}
        src={src}
        loop
        preload="metadata"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onError={() => {
          setHasError(true);
          setIsPlaying(false);
        }}
      />

      <div className="mx-auto flex w-full max-w-2xl items-center gap-1.5 px-4 py-1.5 sm:px-6">
        <button
          type="button"
          onClick={handleTogglePlay}
          disabled={hasError}
          aria-label={isPlaying ? '배경음악 일시정지' : '배경음악 재생'}
          aria-pressed={isPlaying}
          className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E463A] disabled:cursor-not-allowed disabled:opacity-45 ${
            isPlaying
              ? 'border-[#1E463A]/30 bg-[#1E463A] text-white hover:bg-[#17372D]'
              : 'border-slate-200 bg-[#F8FAFC] text-[#1E463A] hover:border-[#1E463A]/40 hover:bg-[#1E463A]/5'
          }`}
        >
          {isPlaying ? (
            <Pause className="h-4 w-4" aria-hidden="true" />
          ) : (
            <Play className="h-4 w-4 translate-x-[0.5px]" aria-hidden="true" />
          )}
        </button>

        <span className="shrink-0 pl-0.5 text-xs font-semibold text-slate-700 whitespace-nowrap">
          {hasError ? '음원 오류' : trackLabel}
        </span>

        <button
          type="button"
          onClick={handleToggleMute}
          disabled={hasError}
          aria-label={effectiveVolume === 0 ? '배경음악 음소거 해제' : '배경음악 음소거'}
          aria-pressed={effectiveVolume === 0}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-slate-600 transition-colors hover:bg-slate-100 hover:text-[#1E463A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E463A] disabled:cursor-not-allowed disabled:opacity-45"
        >
          {renderVolumeIcon()}
        </button>

        <div className="flex min-w-0 flex-1 items-center">
          <input
            type="range"
            min={0}
            max={100}
            step={1}
            value={effectiveVolume}
            onChange={handleVolumeChange}
            disabled={hasError}
            aria-label="배경음악 볼륨"
            aria-valuetext={`${effectiveVolume}%`}
            className="h-6 w-full cursor-pointer accent-[#1E463A] disabled:cursor-not-allowed disabled:opacity-45"
          />
        </div>

        <span
          aria-live="polite"
          className="w-9 shrink-0 text-right text-xs font-semibold text-slate-600 tabular-nums"
        >
          {effectiveVolume}%
        </span>
      </div>
    </aside>
  );
}
