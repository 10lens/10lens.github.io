import { useEffect, useRef, useState, type CSSProperties } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ChevronUp,
  Music2,
  Pause,
  Play,
  Volume2,
  VolumeX,
} from "lucide-react";
import { useAudio } from "../../hooks/useAudio";
import { audioEngine } from "../../lib/audio";
import { formatDuration } from "../../lib/time";

interface MusicPlayerProps {
  /** Playback is only enabled after the visitor enters the experience. */
  enabled: boolean;
}

/**
 * Fixed bottom-right music controller.
 * State comes from a single shared Howler engine, so playback survives every
 * chapter change; errors degrade to a quiet "Score unavailable" state.
 */
export function MusicPlayer({ enabled }: MusicPlayerProps) {
  const audio = useAudio();
  const [expanded, setExpanded] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!expanded) return;
    const onPointer = (event: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setExpanded(false);
      }
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setExpanded(false);
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [expanded]);

  // Close the panel if the experience is replayed and playback is disabled.
  useEffect(() => {
    if (!enabled) setExpanded(false);
  }, [enabled]);

  const error = audio.status === "error";
  const loading = enabled && audio.status === "loading";
  const duration = audio.duration || 196;
  const progress = duration > 0 ? Math.min(100, (audio.position / duration) * 100) : 0;

  const subLabel = !enabled
    ? "Enter to begin"
    : error
      ? "Score unavailable"
      : loading
        ? "Loading score…"
        : "Original score · 旷淡";

  const handlePlay = () => {
    if (!enabled || error) return;
    audioEngine.toggle();
  };

  return (
    <div
      className={`music-wrap ${enabled ? "is-enabled" : "is-locked"} ${expanded ? "is-expanded" : ""}`}
      ref={rootRef}
    >
      <AnimatePresence>
        {expanded && enabled && (
          <motion.div
            className="player-panel"
            role="dialog"
            aria-label="Music player controls"
            initial={{ opacity: 0, y: 10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="player-panel__top">
              <span className="kicker player-panel__kicker">Original Score</span>
              <button
                type="button"
                className="player-panel__mute"
                aria-label={audio.muted ? "Unmute music" : "Mute music"}
                aria-pressed={audio.muted}
                onClick={() => audioEngine.toggleMute()}
                disabled={error}
              >
                {audio.muted ? <VolumeX size={16} strokeWidth={1.5} /> : <Volume2 size={16} strokeWidth={1.5} />}
              </button>
            </div>

            <div className="player-panel__title">A New Chapter</div>
            <div className="player-panel__meta">Piano &amp; cinematic strings — 旷淡</div>

            <div className="player-panel__time">
              <span>{formatDuration(audio.position)}</span>
              <span>{formatDuration(duration)}</span>
            </div>

            <input
              className="range player-panel__seek"
              type="range"
              min={0}
              max={duration}
              step={0.1}
              value={Math.min(audio.position, duration)}
              disabled={!audio.duration || error}
              aria-label="Playback position"
              onChange={(event) =>
                audioEngine.seekFraction(Number(event.target.value) / duration)
              }
              style={{ "--fill": `${progress}%` } as CSSProperties}
            />

            <div className="player-panel__volume">
              <button
                type="button"
                className="player-panel__volbtn"
                aria-label={audio.muted ? "Unmute music" : "Mute music"}
                aria-pressed={audio.muted}
                onClick={() => audioEngine.toggleMute()}
                disabled={error}
              >
                {audio.muted ? <VolumeX size={15} strokeWidth={1.5} /> : <Volume2 size={15} strokeWidth={1.5} />}
              </button>
              <input
                className="range"
                type="range"
                min={0}
                max={1}
                step={0.01}
                value={audio.volume}
                disabled={error}
                aria-label="Music volume"
                onChange={(event) => audioEngine.setVolume(Number(event.target.value))}
                style={{ "--fill": `${audio.muted ? 0 : audio.volume * 100}%` } as CSSProperties}
              />
              <span className="player-panel__pct">
                {Math.round((audio.muted ? 0 : audio.volume) * 100)}
              </span>
            </div>

            {error && (
              <p className="player-panel__error" role="status">
                The score could not be loaded. The experience continues without sound.
              </p>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <div className="player" aria-label="Music player: A New Chapter by 旷淡">
        <span className="player__progress-line" aria-hidden="true">
          <span style={{ width: `${progress}%` }} />
        </span>

        <button
          type="button"
          className="player__play"
          onClick={handlePlay}
          disabled={!enabled || error}
          aria-label={
            !enabled
              ? "Enter the experience to enable music"
              : error
                ? "Music unavailable"
                : audio.playing
                  ? "Pause music"
                  : "Play music"
          }
          title={!enabled ? "Enter the experience to enable sound" : undefined}
        >
          {loading ? (
            <span className="player__spinner" aria-hidden="true" />
          ) : audio.playing ? (
            <Pause size={16} strokeWidth={1.8} fill="currentColor" />
          ) : (
            <Play size={16} strokeWidth={1.8} fill="currentColor" className="player__play-icon" />
          )}
        </button>

        <div className="player__meta">
          <span className="player__title">A NEW CHAPTER</span>
          <span className="player__sub">
            {audio.playing && enabled && !error ? (
              <span className="player__eq" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
            ) : (
              <Music2 size={11} strokeWidth={1.5} aria-hidden="true" className="player__note" />
            )}
            {subLabel}
          </span>
        </div>

        <button
          type="button"
          className="player__more"
          onClick={() => setExpanded((value) => !value)}
          disabled={!enabled}
          aria-label={expanded ? "Collapse music controls" : "Expand music controls"}
          aria-expanded={expanded}
        >
          <ChevronUp
            size={15}
            strokeWidth={1.5}
            className={`player__chevron ${expanded ? "is-open" : ""}`}
          />
        </button>
      </div>
    </div>
  );
}
