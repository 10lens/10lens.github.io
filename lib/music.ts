import { asset } from "@/lib/asset";

export interface MusicTrack {
  id: string;
  title: string;
  titleEn: string;
  year: string;
  /** Stream or file URL. Replace with a real recording path such as "/audio/my-track.mp3". */
  src: string;
  note: string;
  isDemo?: boolean;
}

/**
 * Scene 04 audio source. To swap in your own recording:
 *   1. put the file under `public/audio/`
 *   2. change `src` below (asset() keeps the GitHub Pages base path working)
 *   3. set `isDemo` to false / update `note`
 */
export const musicTracks: MusicTrack[] = [
  {
    id: "echoes-in-progress",
    title: "未完成的回声",
    titleEn: "Échos, Unfinished",
    year: "2026",
    src: asset("/audio/echoes-in-progress.mp3"),
    note: "原创合成试听 · 28 秒 — 可替换为你的真实录音",
    isDemo: true,
  },
];
