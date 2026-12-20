export const site = {
  name: "旷淡",
  nameEn: "KUANGDAN",
  signature: "旷而不远，淡而有味。",
  title: "旷淡 · Personal Space",
  description:
    "旷淡的个人空间：摄影与影像、音乐与编曲、软件与创意技术。旷而不远，淡而有味。",
  email: "hello@example.com",
  year: 2026,
  volume: "VOL. 01",
  about: {
    eyebrow: "ABOUT — 关于",
    sideNote: ["旷而不远", "淡而有味"],
    statement: ["在光、声音与代码之间，", "留一点空白。"],
    paragraphs: [
      "我是旷淡。大部分时间，我在拍照、听声音、写一点代码，也在学着把这三件事放进同一个房间。",
      "影像让我留意光线的方向，音乐让我理解时间的形状，代码则把一闪而过的念头变成可以打开的东西。这里没有完整的履历，只有一些正在发生的事。",
      "如果你也喜欢安静的东西，欢迎慢慢看。",
    ],
    portrait: {
      src: "/images/about.jpg",
      alt: "柔和的光影褶皱，像被风掀起的一角窗帘",
      caption: "FIG. 02 — 光落在墙上，像一句话说到一半。",
    },
    directions: [
      {
        no: "01",
        zh: "摄影与影像",
        en: "Visuals",
        desc: "拍照，也拍一点会动的光。记录那些安静、容易被错过的瞬间。",
      },
      {
        no: "02",
        zh: "音乐与编曲",
        en: "Music",
        desc: "弹钢琴和吉他，写旋律，也做编曲。相信留白和休止符同样重要。",
      },
      {
        no: "03",
        zh: "软件与创意技术",
        en: "Creative Technology",
        desc: "把想法写成可以运行的东西。偏爱工具、界面和浏览器的实验。",
      },
      {
        no: "04",
        zh: "视觉与设计",
        en: "Design",
        desc: "字、版式与秩序。喜欢克制的颜色、准确的间距和刚刚好的表达。",
      },
    ],
  },
  works: {
    title: "Works",
    lead: "三个方向，七个仍在生长的条目。影像、声音与代码，各自成章，也彼此照应。",
  },
  music: {
    kicker: "LISTEN — 声音的方向",
    line: "钢琴、吉他，和几页还没写完的总谱。",
  },
  interlude: {
    eyebrow: "INTERLUDE — 06 / 07",
    eyebrowRight: "LIGHT, SLOWLY FADING",
    lines: ["留白不是空无，", "是让目光有地方停靠。"],
    footLeft: "留白 — NEGATIVE SPACE",
  },
  notes: {
    eyebrow: "NOTES — 随笔",
    title: "Notes",
    zh: "一些还没写完的句子。",
    lead: "这里会放一些关于影像、声音、创作和日常的短文字。不急着填满，等它们慢慢长出来。",
    status: "WRITING — 不定期更新",
    empty: "还没有文章。下一段文字，会从这里开始。",
  },
  contact: {
    titleLines: ["Everything", "leaves a trace."],
    zh: "如果你也想留下点什么，写信给我。",
    footerNote: "旷而不远，淡而有味。",
    legal: ["© 2026 旷淡", "所有影像与文字归作者所有", "VOL. 01"],
  },
} as const;
