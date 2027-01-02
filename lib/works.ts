import { asset } from "@/lib/asset";

export type CategoryId = "visuals" | "music" | "projects";

export interface WorkCategory {
  id: CategoryId;
  no: string;
  name: string;
  zh: string;
  lead: string;
}

export interface WorkImage {
  src: string;
  alt: string;
  caption: string;
  /** 可选：详情页图框的比例，缺省按 4 / 3、4 / 5 交替 */
  ratio?: string;
}

export interface WorkLink {
  label: string;
  href: string;
}

export interface Work {
  slug: string;
  category: CategoryId;
  title: string;
  titleEn: string;
  /** 未提供日期时使用 "—" */
  year: string;
  medium: string;
  summary: string;
  lead: string;
  body: string[];
  note: string;
  quote: string;
  cover: string;
  coverAlt: string;
  /** CSS aspect-ratio，例如 "4 / 3" */
  ratio: string;
  images: WorkImage[];
  /** 详情页 STATUS 一栏。 */
  status: string;
  /** 可选：封面在宽幅图框中裁切时的焦点，例如 "50% 27%" */
  coverPos?: string;
  /** 可选：外部链接（作品发布页、仓库地址等） */
  links?: WorkLink[];
  /** 可选：真实音频地址；没有文件时不放置播放器 */
  audio?: string;
  /** 可选：同一作品的不同版本对照（例如纯钢琴 / 含铺底） */
  versions?: { label: string; note: string; src: string }[];
}

export const categories: WorkCategory[] = [
  {
    id: "visuals",
    no: "01",
    name: "Visuals",
    zh: "摄影 · 动态影像 · 航拍",
    lead: "把看见的留下来。照片、视频与航拍，用镜头留住日常里容易错过的片刻。",
  },
  {
    id: "music",
    no: "02",
    name: "Music",
    zh: "钢琴 · 弦乐 · 编曲 · MIDI 制作",
    lead: "把听见的写下来。夏日片刻、雨前的空气，和一些还在打磨的歌。",
  },
  {
    id: "projects",
    no: "03",
    name: "Projects",
    zh: "个人软件项目、创意工具、技术实践",
    lead: "把想到的做出来。从实际使用需求出发的小工具，也有一件可以直接访问的互动网站。",
  },
];

/**
 * 作品数据。
 * - visuals：雾中风景、城市的呼吸为真实摄影作品（各 3 幅，2026-12 补入，原占位条目已替换）；
 *   画廊航拍方向卡已换为本人航拍（work-aerial-1/2.jpg，2027-01-01 补入），音乐章节背景为 work-aerial-3.jpg；
 *   「后期」方向已移除；仅「动态影像」方向卡仍为占位视觉（placeholder-motion.jpg），待替换为真实影像静帧。
 * - music：夏间小事、雨未落、余响 2027-01-02 换用 AI 概念视觉图组（主视觉 3:2 + 配图 4:3 / 4:5，存于 work-{summer,rain,lingering}-1/2/3.jpg）；慢了七分钟同批换用 AI 概念封面与两张概念配图；三首已发行单曲对应网易云音乐专辑《夏间小事》《片刻》《In Its Own Time》（2027-01-01 按网易云专辑页核对并补充曲目与链接）；慢了七分钟为制作中项目；全部 9 张专辑见 lib/discography.ts 与 /music/。
 * - projects：作文描摹工作台为真实个人项目（2027-01-01 补入工作台截图与导出的 A3 答题卡；2027-01-02 加入 AI 概念宣传视觉作封面与配图）；第二个项目 2027-01-02 暂由 A NEW CHAPTER.（/newyear/ 新年站，真实截图）占据，原「留白 / open-slot」预留位数据已移除（图片 work-grid-1/2/3.jpg 保留在 public/images 备用）。
 */
export const works: Work[] = [
  {
    slug: "landscape-in-mist",
    category: "visuals",
    title: "雾中风景",
    titleEn: "Landscape in Mist",
    year: "—",
    medium: "摄影 · 山野与雾",
    summary: "云压着雪线，河水漫过礁石，雾把湖面擦成一面旧镜子。",
    lead: "三个山中的画面：远的雪峰、近的河水，和一片起雾的湖。没有安排，只是刚好抬头。",
    body: [
      "云压得很低，沿着雪线缓缓移动，山脚的草甸还亮着。针叶林一层一层暗下去，像把光收进口袋。",
      "再近一点是水。河水流过林缘的礁石，颜色很冷；远处的山影被雾气削薄，一层比一层淡。",
      "雾最浓的时候，湖面几乎没有波纹。一棵枯树、几簇紫花和山的倒影叠在一起，分不清哪里是水，哪里是天。",
    ],
    note: "本组三张为本人拍摄的摄影作品；拍摄地点、日期与器材信息可按需补充。",
    quote: "雾散之前，山只露出一半。",
    cover: "/images/work-mist-1.jpg",
    coverAlt: "云压着雪线，山谷草甸与针叶林，远处雪峰隐在雾里",
    ratio: "3 / 2",
    images: [
      {
        src: "/images/work-mist-1.jpg",
        alt: "云压着雪线，山谷草甸与针叶林，远处雪峰隐在雾里",
        caption: "01 — 云压着雪线，草甸还亮着",
      },
      {
        src: "/images/work-mist-2.jpg",
        alt: "河水流过礁石，远处层叠的山影淡入雾中",
        caption: "02 — 河水漫过礁石",
      },
      {
        src: "/images/work-mist-3.jpg",
        alt: "起雾的湖面，枯树与紫色野花倒映在水中",
        caption: "03 — 雾里的湖，和一棵枯树",
      },
    ],
    status: "已完成 · 摄影 · 三幅",
  },
  {
    slug: "city-breathing",
    category: "visuals",
    title: "城市的呼吸",
    titleEn: "City, Breathing",
    year: "—",
    medium: "摄影 · 城市夜色",
    summary: "夜把灯点亮，江把光还回来；车流在高架上，慢慢呼吸。",
    lead: "三个夜里的片段：雨后的巷子、对岸的楼群与江面，还有高处流成两条线的车灯。",
    body: [
      "雨刚停，石板路还湿着。巷子上方撑着一排排伞，灯光从伞沿落下来，被水洼一一接住；抬头是还没有完全暗下去的蓝。",
      "江对岸，桥、楼群、窗和霓虹一层层叠起来。亮的地方很亮，暗的地方仍留着夜的轮廓；船从中间慢慢过去。",
      "再退后一点看，高架上的车灯排成两条线，一盏接着一盏亮向远处。城市并不安静，但它的节奏很清楚——一呼，一吸。",
    ],
    note: "本组三张为本人拍摄的摄影作品；拍摄地点、日期与器材信息可按需补充。",
    quote: "夜把灯点亮，江把光还回来。",
    cover: "/images/work-city-1.jpg",
    coverAlt: "雨后蓝调时刻的巷子，成排的伞与灯笼倒映在湿石板上",
    ratio: "2 / 3",
    images: [
      {
        src: "/images/work-city-1.jpg",
        alt: "雨后蓝调时刻的巷子，成排的伞与灯笼倒映在湿石板上",
        caption: "01 — 雨刚停，巷子上方撑开一排伞",
      },
      {
        src: "/images/work-city-2.jpg",
        alt: "夜色中的江岸高楼与桥上车流，灯火倒映在江面上",
        caption: "02 — 江对岸，楼群亮起来",
      },
      {
        src: "/images/work-city-3.jpg",
        alt: "夜色中的高架桥，两侧车道的车灯排成两条线",
        caption: "03 — 高架上，车灯排成两条线",
      },
    ],
    status: "已完成 · 摄影 · 三幅",
  },
  {
    slug: "little-things-of-summer",
    category: "music",
    title: "夏间小事",
    titleEn: "Little Things of Summer",
    year: "2026",
    medium: "Single《夏间小事》· 钢琴 · 编曲",
    summary: "数字单曲《夏间小事》：收录《夏拍》与它的 Instrumental 版本，记录一个很小的夏天。",
    lead: "《夏间小事》从一个很小的夏天开始。它不急着讲完什么，只把日常里那些容易被忽略的片刻留下来。",
    body: [
      "《夏间小事》于 2026 年 8 月 9 日在网易云音乐发行，是一张收录两首歌的 Single：主打《夏拍》，以及它的 Instrumental 版本；两首时长均为 3 分 20 秒。",
      "企划围绕夏日与日常片刻展开，关键词是：夏日、片刻、日常、克制、细腻。",
      "从 2023 年的《Piano playing》到这张单曲，再到后来的《片刻》《In Its Own Time》，作品会在这个条目与「所有专辑」里继续补充。",
    ],
    note: "已发行 Single，2026.08.09 上线网易云音乐。官方封面、发行信息与完整曲目见「所有专辑」；可在网易云音乐收听整张专辑或单曲。页面配图为 AI 生成的概念视觉，并非网易云官方封面。",
    quote: "夏天，是由许多小事组成的。",
    cover: "/images/work-summer-1.jpg",
    coverAlt: "盛夏午后的木窗台：摊开的笔记本与一支铅笔，旁边立着一只玻璃瓶，窗外是被阳光照亮的绿叶",
    ratio: "3 / 2",
    images: [
      {
        src: "/images/work-summer-1.jpg",
        alt: "盛夏午后的木窗台：摊开的笔记本与一支铅笔，旁边立着一只玻璃瓶，窗外是被阳光照亮的绿叶",
        caption: "01 — 窗台、玻璃瓶与摊开的作业本",
      },
      {
        src: "/images/work-summer-2.jpg",
        alt: "逆光里的玻璃汽水瓶立在旧窗台上，瓶身挂着水珠，身后是虚化的绿叶与金色光斑",
        caption: "02 — 一瓶汽水，晒到发亮的叶子",
      },
      {
        src: "/images/work-summer-3.jpg",
        alt: "傍晚的小巷里停着一辆旧自行车，墙上落满树影，巷子尽头是橙色的天",
        caption: "03 — 巷口，影子被拉得很长",
      },
    ],
    status: "已发行 · 2026.08.09 · 网易云音乐",
    links: [
      { label: "网易云音乐 — 专辑《夏间小事》", href: "https://music.163.com/#/album?id=391703624" },
      { label: "《夏拍》", href: "https://music.163.com/#/song?id=3419171801" },
      { label: "《夏拍》Instrumental", href: "https://music.163.com/#/song?id=3419212292" },
    ],
  },
  {
    slug: "before-the-rain",
    category: "music",
    title: "雨未落",
    titleEn: "Before the Rain",
    year: "2026",
    medium: "Single《片刻》· 钢琴 · 木吉他 · 弦乐",
    summary: "收录于数字单曲《片刻》的《雨未落》：钢琴、木吉他、弦乐与低沉男声，柔和的雨前空气。",
    lead: "雨还没有落下来的时候，空气先安静了。《雨未落》沿着这个方向，用柔和的编曲把那段空气留住。",
    body: [
      "《雨未落》收录于 2026 年 10 月 6 日发行的 Single《片刻》。全碟一首，时长 4 分 37 秒。",
      "方向：钢琴、木吉他、弦乐、低沉男声、柔和编曲。",
      "可在网易云音乐收听这首作品；官方封面、发行信息与完整曲目见「所有专辑」。",
    ],
    note: "已发行 Single，2026.10.06 上线网易云音乐；可在网易云音乐收听。页面配图为 AI 生成的概念视觉，官方封面见「所有专辑」。",
    quote: "雨落下来之前，空气先有了回声。",
    cover: "/images/work-rain-1.jpg",
    coverAlt: "雨前的旧木窗：白纱帘被风掀起一角，窗台上一只白瓷杯，窗外压着铅灰色的云与屋顶",
    ratio: "3 / 2",
    images: [
      {
        src: "/images/work-rain-1.jpg",
        alt: "雨前的旧木窗：白纱帘被风掀起一角，窗台上一只白瓷杯，窗外压着铅灰色的云与屋顶",
        caption: "01 — 雨前，窗台上的白瓷杯",
      },
      {
        src: "/images/work-rain-2.jpg",
        alt: "旧木窗台上凝着一滴将落未落的雨珠，窗外是压低的乌云与静止的树",
        caption: "02 — 还没落下的那滴雨",
      },
      {
        src: "/images/work-rain-3.jpg",
        alt: "雨前的空巷：墙边一张空着的木长椅，巷子尽头一盏路灯已经亮起暖光",
        caption: "03 — 空巷，路灯先亮了",
      },
    ],
    status: "已发行 · 2026.10.06 · 网易云音乐",
    links: [
      { label: "网易云音乐 — 专辑《片刻》", href: "https://music.163.com/#/album?id=402393813" },
      { label: "网易云音乐 — 单曲《雨未落》", href: "https://music.163.com/#/song?id=3444916011" },
    ],
  },
  {
    slug: "seven-minutes-late",
    category: "music",
    title: "慢了七分钟",
    titleEn: "Seven Minutes Late",
    year: "—",
    medium: "词曲 · 人声 · 编曲 · 制作中",
    summary: "一个持续打磨中的歌曲制作项目，涉及旋律、歌词、人声和编曲。",
    lead: "《慢了七分钟》还在制作中。旋律、歌词、人声与编曲都还在调整，没有发布，也还没有试听。",
    body: [
      "这个项目围绕一首歌的完整制作展开：旋律、歌词、人声和编曲都还在打磨。",
      "尚未发布，网易云音乐也还没有收录；没有音频文件之前，这里暂不放置播放器。",
      "完成之后会补上试听与更多说明。",
    ],
    note: "制作中，尚未发布，网易云音乐暂无收录，暂无试听。封面与配图为 AI 生成的概念视觉，正式封面待发行时确定。",
    quote: "慢一点，也许只是刚好。",
    cover: "/images/work-seven-clock-1.jpg",
    coverAlt: "暗处的一只黄铜闹钟，指针停在七分的位置（概念封面）",
    coverPos: "50% 13%",
    ratio: "4 / 5",
    images: [
      {
        src: "/images/work-seven-clock-1.jpg",
        alt: "暗处的一只黄铜闹钟，指针停在七分的位置（概念封面）",
        caption: "01 — 停在七分的黄铜闹钟（概念封面）",
        ratio: "4 / 5",
      },
      {
        src: "/images/work-seven-clock-2.jpg",
        alt: "一盏暖光台灯照着黄铜闹钟，桌面只有一小片光",
        caption: "02 — 台灯还亮着，时间慢了一拍",
        ratio: "4 / 5",
      },
      {
        src: "/images/work-seven-clock-3.jpg",
        alt: "黄铜闹钟表盘特写，分针停在七分处",
        caption: "03 — 分针停在原地",
        ratio: "1 / 1",
      },
    ],
    status: "制作中 · 尚未发布",
  },
  {
    slug: "lingering",
    category: "music",
    title: "余响",
    titleEn: "Lingering",
    year: "2026",
    medium: "Single《In Its Own Time》· 钢琴 · 弦乐 · 采样编曲",
    summary: "一首三分钟的钢琴小品。七个和弦缓慢更替，旋律在重复里慢慢长出新的枝节。",
    lead: "从一段 28 秒的草稿开始，一遍遍往下写，最后长成了三分钟。开头那七个和弦没有被换掉——它们成了回家的路。",
    body: [
      "全曲 60 BPM，以一个七小节的和声循环为骨架：Am9、Fmaj7、Cmaj9、G6/9、Am add9、Fmaj7、Cmaj7。引子先让这七个和弦各自呼吸一次；主题进入后，左手换成流动的八分音符分解和弦；第二遍变奏里旋律开始绕路；中段借 Dm9 与 Em7 把光抬高；主题回归时用八度齐奏和十六分音符推到最满；最后尾声把这些音一个一个放下。",
      "钢琴与小提琴来自 VSO2（Versilian Studios，CC-BY 3.0），大提琴来自 Freesound #12408 “real cello notes”（flcellogrl，CC-BY 3.0），均经 tonejs-instruments 提供（Samples CC-BY 3.0 / Code MIT）：钢琴由自写离线采样器回放——力度控制音量与琴盖开合，抬手有制音释放与自然余振，并叠上时间与音量的人性化抖动；因为采样本身偏暖偏暗，只在钢琴总线上做了克制的存在感提升（2.6 kHz +0.9 dB）与线性的高频搁架（4.2 kHz 起 +4.6 dB），把琴盖打开；不使用谐波激励、失真或总线压缩，所以没有颗粒感，触键的强弱原样保留。铺底用大提琴与小提琴采样，每个和弦音三条微失谐声部、慢速起伏，音量约为主钢琴的 28%，以中间声道为主、两侧展开，只负责托住和声。",
      "空间上做了分层：钢琴靠近听者——附点八分音符的乒乓延迟（0.5 秒左 / 0.625 秒右）与一间较短的开阔厅堂（湿声约 28%，左右声道带少量交叉来打开宽度）；弦乐在远处——更长更暗的空间（湿声约 44%）。母带只做 M/S 音色平衡：125 Hz 以下收成单声道，250 Hz 以上侧声道最多抬 +2.5 dB，再加一点空气感搁架；响度用纯线性增益定在 −19.5 LUFS（动态范围 7.0 LU，真峰 −2.6 dBFS），全程不加压缩、限制、饱和或谐波激励（48 kHz / 24-bit）。第一版只有 28 秒，用的是程序合成的钢琴；后来重新编曲、加长，换成真实钢琴与弦乐采样。现在它是一首三分钟的完整曲子了。",
    ],
    note: "页面配图为 AI 生成的概念视觉，官方封面见「所有专辑」。收录于 2026 年 12 月 20 日发行的 Single《In Its Own Time》，全碟一首。本曲为原创作品：作曲与编曲由代码生成；钢琴与小提琴采样来自 VSO2（Versilian Studios，CC-BY 3.0），大提琴采样来自 Freesound #12408（flcellogrl，CC-BY 3.0），经 tonejs-instruments 提供。60 BPM，时长 3 分 01 秒；母带 48 kHz / 24-bit WAV、−19.5 LUFS、动态范围 7.0 LU、真峰 −2.6 dBFS，在线播放为 320 kbps MP3。可在上方试听。",
    quote: "声音停下来之后，还在继续的那一部分，才是余响。",
    cover: "/images/work-lingering-1.jpg",
    coverAlt: "暮色里的旧立式钢琴：琴盖掀开，琴键映着暖光，窗外是最后一线天光与远处的湖",
    ratio: "3 / 2",
    images: [
      {
        src: "/images/work-lingering-1.jpg",
        alt: "暮色里的旧立式钢琴：琴盖掀开，琴键映着暖光，窗外是最后一线天光与远处的湖",
        caption: "01 — 琴还开着，天正在暗",
      },
      {
        src: "/images/work-lingering-2.jpg",
        alt: "余晖落在黑白琴键上，白键泛着暖光，一束光里浮着尘埃",
        caption: "02 — 余晖落在琴键上",
      },
      {
        src: "/images/work-lingering-3.jpg",
        alt: "暮色里的空房间：一把木椅与一只谱架面向落地窗，窗外蓝紫天光与一线橙红，地板上一道长长的光",
        caption: "03 — 声音停下之后的房间",
      },
    ],
    status: "已发行 · 2026.12.20 · 原创 · 3:01 · 网易云音乐",
    audio: asset("/audio/lingering.mp3"),
    versions: [
      {
        label: "纯钢琴",
        note: "仅钢琴、厅堂混响与延迟，不加铺底",
        src: asset("/audio/lingering-pure.mp3"),
      },
      {
        label: "钢琴 + 弦乐铺底",
        note: "当前主版本：钢琴居前、真实弦乐采样铺底在后；−19.5 LUFS，无压缩无饱和",
        src: asset("/audio/lingering.mp3"),
      },
    ],
    links: [
      { label: "网易云音乐 — 专辑《In Its Own Time》", href: "https://music.163.com/#/album?id=617825252" },
      { label: "网易云音乐 — 单曲《余响 / Lingering》", href: "https://music.163.com/#/song?id=3678366331" },
    ],
  },
  {
    slug: "essay-tracing-workbench",
    category: "projects",
    title: "作文描摹工作台",
    titleEn: "Essay Tracing Workbench",
    year: "—",
    medium: "个人项目 · 桌面应用 · 中文排版",
    summary: "一个围绕中文作文练习和答题卡排版设计的个人软件项目。",
    lead: "从实际使用需求出发：把范文描摹、答题卡网格与点评区域放进同一张版面，最后生成可以打印的 PDF。",
    body: [
      "项目主要围绕中文作文练习与答题卡排版：作文范文描摹、答题卡网格模拟、楷体文字排版、标题与正文布局、点评区域设计，以及 PDF 生成与打印。",
      "技术上涉及 Python、PyMuPDF、PyInstaller、HTML / CSS / JavaScript、WinUI 3 与 .NET，也在探索更完整的桌面端应用形态。",
      "这是一个从真实使用需求出发的个人工具项目，仍在持续迭代。更多截图、演示与更新记录会陆续补充到 GitHub 仓库。",
    ],
    note: "个人项目，持续迭代中。图 02 与 04 为工作台界面与示例文章导出的 A3 答题卡（三栏方格、2 格段首、字迹灰度、范文点评）；封面与图 03、05 为 AI 生成的概念宣传视觉，不是软件截图。源代码与更新记录见 GitHub 仓库。",
    quote: "工具从一张真正要用到的纸开始。",
    cover: "/images/work-essay-promo-1.jpg",
    coverAlt: "晨光里的书桌：一张印着三栏方格与赭色笔痕的米白答题卡，旁边放着钢笔、黄铜直尺与一杯茶（概念宣传视觉）",
    ratio: "3 / 2",
    images: [
      {
        src: "/images/work-essay-promo-1.jpg",
        alt: "晨光里的书桌：一张印着三栏方格与赭色笔痕的米白答题卡，旁边放着钢笔、黄铜直尺与一杯茶（概念宣传视觉）",
        caption: "01 — 晨光下的纸上网格（概念视觉）",
        ratio: "3 / 2",
      },
      {
        src: "/images/work-essay-1.jpg",
        alt: "作文描摹工作台界面：左侧为作文内容与描摹设置，右侧为实时 A3 答题卡预览",
        caption: "02 — 工作台界面：写作、描摹设置与实时预览",
        ratio: "4 / 3",
      },
      {
        src: "/images/work-essay-promo-2.jpg",
        alt: "象牙色方格纸上的赭色笔痕微距特写（概念宣传视觉）",
        caption: "03 — 纸张与赭色笔痕（概念视觉）",
        ratio: "3 / 2",
      },
      {
        src: "/images/work-essay-2.jpg",
        alt: "导出的 A3 横向作文答题卡：三栏方格、描摹范文与范文点评",
        caption: "04 — 导出的 A3 答题卡：三栏方格与范文点评",
        ratio: "4 / 3",
      },
      {
        src: "/images/work-essay-3.jpg",
        alt: "答题卡局部：标题、正文方格、描摹字迹与范文点评",
        caption: "05 — 描摹细节：字迹灰度、段首缩进与点评区",
        ratio: "4 / 5",
      },
    ],
    status: "个人项目 · 持续迭代",
    links: [
      {
        label: "GitHub — 10lens/essay-tracing-workbench",
        href: "https://github.com/10lens/essay-tracing-workbench",
      },
    ],
  },
  {
    slug: "a-new-chapter-2027",
    category: "projects",
    title: "A NEW CHAPTER.",
    titleEn: "2027 Interactive New Year Experience",
    year: "2027",
    medium: "互动新年站 · Vite · React · GSAP · Canvas",
    summary: "一个从 2026 的最后时刻走到 2027 第一束光的沉浸式新年互动网站：七章滚动叙事、本地时区倒计时与原创配乐。",
    lead: "把跨年做成一段可以走进去的体验：不是一张祝福海报，而是七个章节、一段音乐，和一次真实的倒数。",
    body: [
      "网站按七个章节展开：入口 2026、最后时刻、倒计时、新年开始、写给每个人的话、许愿，以及「结束是另一个开始」。滚动驱动整段剪辑；倒计时按访问者设备的本地时区计算；零点时触发一次性的银白光效与粒子高潮，之后不再重放。",
      "声音是一首约四分钟的原创钢琴与弦乐配乐《A New Chapter》，点击 ENTER EXPERIENCE 之后才播放；许愿完全在浏览器本地处理，不联网、不收集，只把愿望变成左上角星空里的一颗星。",
      "技术上使用 Vite、React、TypeScript、GSAP ScrollTrigger、Framer Motion 与 Canvas 2D，纯静态前端、无后端；与主站同仓，由 GitHub Actions 一并部署到 GitHub Pages 的 /newyear/ 子路径。",
    ],
    note: "已上线，2027.01.01 零点上线。入口在旷淡.xyz/newyear/；与主站同仓（newyear/ 目录）构建与发布，无登录、无后端，所有交互在浏览器本地完成。配图为网站真实截图（倒计时画面以模拟时间截取）。",
    quote: "The end is another beginning.",
    cover: "/images/work-newyear-1.jpg",
    coverAlt: "A NEW CHAPTER. 入口页：深色星空里的一轮满月，中央是白色巨幅 2026，下方是 ENTER EXPERIENCE 按钮",
    coverPos: "50% 48%",
    ratio: "16 / 9",
    images: [
      {
        src: "/images/work-newyear-1.jpg",
        alt: "A NEW CHAPTER. 入口页：深色星空里的一轮满月，中央是白色巨幅 2026，下方是 ENTER EXPERIENCE 按钮",
        caption: "01 — 入口：2026 与月亮",
        ratio: "16 / 10",
      },
      {
        src: "/images/work-newyear-2.jpg",
        alt: "倒计时章节：A MOMENT BEFORE EVERYTHING CHANGES. 与 00 : 00 : 01 : 24 的倒计时，背景是暗去的城市夜景",
        caption: "02 — 倒计时：A MOMENT BEFORE EVERYTHING CHANGES.",
        ratio: "16 / 10",
      },
      {
        src: "/images/work-newyear-3.jpg",
        alt: "跨年后的新年章节：巨大的 2027 与 HAPPY NEW YEAR，上方写着 A whole new world of possibilities.",
        caption: "03 — 零点之后：HAPPY NEW YEAR 2027",
        ratio: "16 / 10",
      },
      {
        src: "/images/work-newyear-4.jpg",
        alt: "许愿章节：星空里一颗亮起的星，标题 What do you wish for in 2027? 下方写着 May it find its way to you.",
        caption: "04 — 许愿：May it find its way to you.",
        ratio: "16 / 10",
      },
      {
        src: "/images/work-newyear-5.jpg",
        alt: "结尾章节：A NEW CHAPTER. The story continues. 与 REPLAY / SHARE / BACK TO THE BEGINNING 按钮",
        caption: "05 — 结尾：The story continues.",
        ratio: "16 / 10",
      },
    ],
    status: "已上线 · 2027.01.01 · 旷淡.xyz/newyear/",
    links: [
      { label: "访问 A NEW CHAPTER. — 旷淡.xyz/newyear/", href: "https://xn--fhv19o.xyz/newyear/" },
      { label: "GitHub — 10lens/10lens.github.io（newyear/）", href: "https://github.com/10lens/10lens.github.io/tree/main/newyear" },
    ],
  },
];

export function getWork(slug: string): Work | undefined {
  return works.find((work) => work.slug === slug);
}

export function getCategory(id: CategoryId): WorkCategory {
  return categories.find((category) => category.id === id)!;
}

export function getWorkNeighbours(slug: string): { prev: Work; next: Work } {
  const index = works.findIndex((work) => work.slug === slug);
  const prev = works[(index - 1 + works.length) % works.length];
  const next = works[(index + 1) % works.length];
  return { prev, next };
}
