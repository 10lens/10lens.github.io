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
    id: "lingering",
    title: "余响",
    titleEn: "Lingering",
    year: "2026",
    src: asset("/audio/lingering.mp3"),
    note: "原创作品 · Single《In Its Own Time》· 2026.12.20 · 3:01 · −19.5 LUFS 动态母带",
    isDemo: false,
  },
];
