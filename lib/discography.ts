/**
 * Discography — 网易云音乐音乐人「霖」(id 95802140) 的全部专辑。
 * 数据取自网易云音乐公开接口（/api/v1/artist/95802140 与 /api/artist/albums/95802140），
 * 2027-01-01 核对；封面保存于 public/images/albums/。
 * 说明：歌手热门歌曲里另有与其他音乐人合作的《Reverse (纯音乐氛围版)》，
 * 不计入网易云显示的 9 张专辑与 22 首收录曲。
 */
export interface AlbumTrack {
  no: number;
  title: string;
  duration: string;
}

export interface Album {
  id: string;
  title: string;
  kind: "Single" | "Album";
  /** 发行日期（Asia/Shanghai），格式 YYYY.MM.DD，按网易云公开数据。 */
  date: string;
  cover: string;
  note: string;
  tracks: AlbumTrack[];
  href: string;
}

export const neteaseArtist = {
  name: "霖",
  aliases: ["邹亿霖", "10", "DinosourEgg"],
  albumHref: "https://music.163.com/#/artist/album?id=95802140",
  artistHref: "https://music.163.com/#/artist?id=95802140",
  albumCount: 9,
  trackCount: 22,
  span: "2023 — 2026",
} as const;

export const albums: Album[] = [
  {
    id: "617808002",
    title: "A DAY IN UNISON",
    kind: "Single",
    date: "2026.12.23",
    cover: "/images/albums/617808002.jpg",
    note: "《幻昼》与《His Theme》的三次相遇：共鸣、余白、双声。同一段旋律的三种距离。",
    tracks: [
      { no: 1, title: "幻昼 × His Theme — 共鸣", duration: "3:44" },
      { no: 2, title: "幻昼 × His Theme — 余白", duration: "3:55" },
      { no: 3, title: "幻昼 × His Theme — 双声", duration: "3:56" },
    ],
    href: "https://music.163.com/#/album?id=617808002",
  },
  {
    id: "617825252",
    title: "In Its Own Time",
    kind: "Single",
    date: "2026.12.20",
    cover: "/images/albums/617825252.jpg",
    note: "《余响 / Lingering》收录于此：一首钢琴与弦乐的三分钟小品，关于声音停下之后仍然继续的那一部分。",
    tracks: [{ no: 1, title: "余响 / Lingering", duration: "3:01" }],
    href: "https://music.163.com/#/album?id=617825252",
  },
  {
    id: "402393813",
    title: "片刻",
    kind: "Single",
    date: "2026.10.06",
    cover: "/images/albums/402393813.jpg",
    note: "《雨未落》收录于此。雨还没有落下来的时候，空气先安静了。",
    tracks: [{ no: 1, title: "雨未落", duration: "4:37" }],
    href: "https://music.163.com/#/album?id=402393813",
  },
  {
    id: "398456541",
    title: "重塑",
    kind: "Single",
    date: "2026.08.27",
    cover: "/images/albums/398456541.jpg",
    note: "《失眠 · Piano.Ver》——把没有睡意的夜色，重新编排成钢琴。",
    tracks: [{ no: 1, title: "失眠 · Piano.Ver", duration: "4:02" }],
    href: "https://music.163.com/#/album?id=398456541",
  },
  {
    id: "392772236",
    title: "where streetlights lose their names",
    kind: "Single",
    date: "2026.08.15",
    cover: "/images/albums/392772236.jpg",
    note: "两首关于十二月灰雨与黄昏蝉鸣的声音速写：路灯照亮雨线，也照亮还没结束的夏天。",
    tracks: [
      { no: 1, title: "grey rain in december", duration: "2:52" },
      { no: 2, title: "cicada frequencies at dusk", duration: "3:23" },
    ],
    href: "https://music.163.com/#/album?id=392772236",
  },
  {
    id: "391703624",
    title: "夏间小事",
    kind: "Single",
    date: "2026.08.09",
    cover: "/images/albums/391703624.jpg",
    note: "《夏拍》与它的 Instrumental 版本，记录一个很小的夏天。",
    tracks: [
      { no: 1, title: "夏拍", duration: "3:20" },
      { no: 2, title: "夏拍 - Instrumental", duration: "3:20" },
    ],
    href: "https://music.163.com/#/album?id=391703624",
  },
  {
    id: "277932013",
    title: "Hyrule Memory",
    kind: "Single",
    date: "2025.07.10",
    cover: "/images/albums/277932013.jpg",
    note: "《Kass' Theme》——一段来自海拉鲁记忆的钢琴独奏。",
    tracks: [{ no: 1, title: "Kass' Theme", duration: "2:30" }],
    href: "https://music.163.com/#/album?id=277932013",
  },
  {
    id: "260181098",
    title: "Echoes of Anime: Piano Reflections",
    kind: "Album",
    date: "2025.01.20",
    cover: "/images/albums/260181098.jpg",
    note: "九首动画钢琴：从《Call of Silence》《Sparkle》到《三葉のテーマ》，把熟悉的旋律交还给黑白键。",
    tracks: [
      { no: 1, title: "Cry For Me - Piano.Ver", duration: "3:04" },
      { no: 2, title: "三葉のテーマ - 「君の名は。」", duration: "3:33" },
      { no: 3, title: "aLiez - Piano.Ver", duration: "4:32" },
      { no: 4, title: "Call of Silence - Piano.Ver", duration: "5:54" },
      { no: 5, title: "Grand Escape - Piano.Ver", duration: "4:40" },
      { no: 6, title: "Isabella's Lullaby - Piano.Ver", duration: "2:19" },
      { no: 7, title: "Levi's Choice - Piano.Ver", duration: "4:40" },
      { no: 8, title: "Next To You - Piano.Ver", duration: "1:29" },
      { no: 9, title: "Sparkle - Piano.Ver", duration: "6:32" },
    ],
    href: "https://music.163.com/#/album?id=260181098",
  },
  {
    id: "252609806",
    title: "Piano playing",
    kind: "Single",
    date: "2023.08.11",
    cover: "/images/albums/252609806.jpg",
    note: "最早的一张：从《民间玩具》到巴赫《法国组曲第五号》的吉格舞曲，钢琴演奏的起点。",
    tracks: [
      { no: 1, title: "民间玩具-选自《他山集》", duration: "3:35" },
      { no: 2, title: "J.S.BACHFRENCH SUITE No.5 IN G,BWV 8167. GIGUE", duration: "2:15" },
    ],
    href: "https://music.163.com/#/album?id=252609806",
  },
];

export const latestAlbum = albums[0];

export function albumByWorkSlug(slug: string): Album | undefined {
  const map: Record<string, string> = {
    "little-things-of-summer": "391703624",
    "before-the-rain": "402393813",
    lingering: "617825252",
  };
  const id = map[slug];
  return id ? albums.find((album) => album.id === id) : undefined;
}
