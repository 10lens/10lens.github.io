import { Howl } from "howler";
import { asset } from "./asset";

export type AudioStatus = "idle" | "loading" | "ready" | "error";

export interface AudioSnapshot {
  status: AudioStatus;
  playing: boolean;
  duration: number;
  position: number;
  volume: number;
  muted: boolean;
}

/**
 * Single Howler instance for the whole experience.
 * - created lazily on the first play() (which always follows a user gesture)
 * - chapter changes never recreate or restart the track
 * - loops softly at the end so the score can outlast the scroll journey
 * - any load/play error is captured in state; the site keeps working without sound
 */
class AudioEngine {
  private howl: Howl | null = null;
  private listeners = new Set<() => void>();
  private timer: number | null = null;
  private snapshot: AudioSnapshot = {
    status: "idle",
    playing: false,
    duration: 0,
    position: 0,
    volume: 0.82,
    muted: false,
  };

  subscribe = (listener: () => void): (() => void) => {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  };

  getSnapshot = (): AudioSnapshot => this.snapshot;

  private emit(patch: Partial<AudioSnapshot>): void {
    this.snapshot = { ...this.snapshot, ...patch };
    this.listeners.forEach((listener) => listener());
  }

  private startTicker(): void {
    this.stopTicker();
    this.timer = window.setInterval(() => {
      const howl = this.howl;
      if (!howl) return;
      const seek = howl.seek();
      const position = typeof seek === "number" ? seek : 0;
      const duration = howl.duration();
      const patch: Partial<AudioSnapshot> = { position };
      if (Number.isFinite(duration) && duration > 0 && Math.abs(duration - this.snapshot.duration) > 0.2) {
        patch.duration = duration;
      }
      this.emit(patch);
    }, 250);
  }

  private stopTicker(): void {
    if (this.timer !== null) {
      window.clearInterval(this.timer);
      this.timer = null;
    }
  }

  private ensureHowl(): Howl {
    if (this.howl) return this.howl;

    this.emit({ status: "loading" });

    const howl = new Howl({
      src: [asset("audio/a-new-chapter.mp3")],
      html5: true,
      preload: true,
      loop: false,
      volume: this.snapshot.volume,
      mute: this.snapshot.muted,
      onload: () => {
        const duration = howl.duration();
        this.emit({
          status: this.snapshot.status === "error" ? "error" : "ready",
          duration: Number.isFinite(duration) ? duration : 0,
        });
      },
      onplay: () => {
        this.emit({ playing: true, status: "ready" });
        this.startTicker();
      },
      onpause: () => {
        this.emit({ playing: false });
        this.stopTicker();
      },
      onstop: () => {
        this.emit({ playing: false, position: 0 });
        this.stopTicker();
      },
      onend: () => {
        // Seamless, soft loop: restart from silence and fade back in.
        try {
          howl.seek(0);
          howl.volume(0);
          howl.play();
          howl.fade(0, this.snapshot.volume, 1600);
          this.emit({ position: 0 });
        } catch {
          this.emit({ playing: false });
        }
      },
      onloaderror: () => {
        this.emit({ status: "error", playing: false });
        this.stopTicker();
      },
      onplayerror: () => {
        this.emit({ status: "error", playing: false });
        this.stopTicker();
      },
    });

    this.howl = howl;
    return howl;
  }

  play = (): void => {
    if (this.snapshot.status === "error") return;
    try {
      const howl = this.ensureHowl();
      if (!howl.playing()) {
        howl.play();
      }
    } catch {
      this.emit({ status: "error", playing: false });
    }
  };

  pause = (): void => {
    const howl = this.howl;
    if (!howl) return;
    try {
      howl.pause();
    } catch {
      this.emit({ playing: false });
    }
  };

  toggle = (): void => {
    if (this.snapshot.playing) this.pause();
    else this.play();
  };

  seekFraction = (fraction: number): void => {
    const howl = this.howl;
    const duration = this.snapshot.duration;
    if (!howl || !duration) return;
    const clamped = Math.min(1, Math.max(0, fraction));
    const position = clamped * duration;
    try {
      howl.seek(position);
      this.emit({ position });
    } catch {
      /* seeking is non-critical */
    }
  };

  setVolume = (value: number): void => {
    const volume = Math.min(1, Math.max(0, value));
    this.emit({ volume });
    try {
      this.howl?.volume(volume);
    } catch {
      /* non-critical */
    }
  };

  toggleMute = (): void => {
    const muted = !this.snapshot.muted;
    this.emit({ muted });
    try {
      this.howl?.mute(muted);
    } catch {
      /* non-critical */
    }
  };

  setMuted = (muted: boolean): void => {
    if (muted === this.snapshot.muted) return;
    this.toggleMute();
  };
}

export const audioEngine = new AudioEngine();
