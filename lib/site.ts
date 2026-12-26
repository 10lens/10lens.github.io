export const site = {
  name: "旷淡",
  nameEn: "KUANGDAN",
  lens: "10LENS — 十号镜头",
  signature: "旷而不远，淡而有味。",
  title: "旷淡 · 10Lens — A Space to Create, Explore and Remember",
  description:
    "旷淡（KUANGDAN）的个人空间 10Lens：一个对影像、音乐、文字与技术保持兴趣的学生。摄影、声音与代码，以及一些正在变成真实作品的想法。",
  /* 联系方式（2026-12-20 已确认可展示）：公开页面只显示主邮箱；
     完整邮箱与微信、社交链接放在移动菜单里，避免页面变成链接列表。 */
  email: "nickzou2011@163.com",
  emails: ["nickzou2011@163.com", "dinosouregg@gmail.com"],
  wechat: "DinosourEgg",
  socials: [
    { label: "GitHub", href: "https://github.com/10lens/" },
    { label: "Bilibili", href: "https://space.bilibili.com/446634704" },
    { label: "网易云音乐", href: "https://music.163.com/#/artist?id=95802140" },
  ],
  year: 2026,
  volume: "VOL. 01 — 10LENS",
  about: {
    eyebrow: "ABOUT — 关于",
    sideNote: ["旷而不远", "淡而有味"],
    statement: ["比起局限于某一种表达方式，", "我更愿意把想法变成真实的作品。"],
    lede: "A curious mind, exploring the intersection of visuals, music and technology.",
    paragraphs: [
      "我对不同形式的创作始终保持兴趣。",
      "从摄影与影像，到音乐与文字，再到软件开发，我喜欢探索不同媒介所能表达的可能性。",
      "有时是一次影像记录，有时是一段旋律，也可能是一个从零开始构思的小工具。比起局限于某一种表达方式，我更愿意尝试把想法变成真实的作品。",
      "仍在学习，也仍在创造。",
    ],
    portrait: {
      src: "/images/about.jpg",
      alt: "一面挂满旧电视机与显像管屏幕的墙，暖色灯光照亮机身",
      caption: "FIG. 02 — 一墙旧电视，和一墙过去的未来。",
    },
    directions: [
      {
        no: "01",
        zh: "影像",
        en: "Visuals",
        desc: "摄影、动态影像、航拍与后期。用照片和镜头，留下日常里容易被错过的片刻。",
      },
      {
        no: "02",
        zh: "音乐",
        en: "Music",
        desc: "钢琴、吉他、词曲与编曲。做《夏间小事》《雨未落》，也在打磨《慢了七分钟》。",
      },
      {
        no: "03",
        zh: "项目",
        en: "Projects",
        desc: "从真实的使用需求出发写工具。作文描摹工作台，为中文作文练习与答题卡排版而做。",
      },
      {
        no: "04",
        zh: "探索",
        en: "Exploration",
        desc: "也写字，也做设计。保持好奇，尝试不同的媒介，把想法慢慢做成真实的作品。",
      },
    ],
  },
  works: {
    title: "Works",
    lead: "影像、声音与代码，三个方向。有的已经完成，有的还在路上，也留了空位给下一件。",
  },
  visuals: {
    strap: "PHOTOGRAPHY · MOTION · AERIAL · POST-PRODUCTION",
    gear: "TOOLS — Canon EOS R5 · RF 24-70mm F2.8 · DJI Mini 3 Pro · DJI Pocket 2 · GoPro HERO10 · DaVinci Resolve · Lightroom / Photoshop",
  },
  music: {
    kicker: "LISTEN — 声音的方向",
    line: "钢琴、木吉他、弦乐，和几首还在打磨的歌。",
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
    lead: "创作随笔、摄影札记、音乐创作记录，以及对技术与设计的思考。不急着填满，等它们慢慢长出来。",
    status: "WRITING — 不定期更新",
    empty: "还没有文章。下一段文字，会从这里开始。",
  },
  contact: {
    titleLines: ["Everything", "leaves a trace."],
    zh: "如果你也想留下点什么，写信给我。",
    footerNote: "旷而不远，淡而有味。",
    legal: ["© 2026 旷淡 · 10Lens", "所有影像、文字与音乐归作者所有", "VOL. 01"],
  },
} as const;
