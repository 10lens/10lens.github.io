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
    id: "echoes-unfinished",
    title: "未完成的回声",
    titleEn: "Echoes, Unfinished",
    year: "2026",
    src: asset("/audio/echoes-unfinished.mp3") + "?v=7",
    note: "原创作品 · 3 分 01 秒 · 钢琴 + 弦乐采样 · −19.5 LUFS 动态母带 — 详情见 M.04",
    isDemo: false,
  },
];
