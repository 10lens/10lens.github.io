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
}

export interface Work {
  slug: string;
  category: CategoryId;
  title: string;
  titleEn: string;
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
  /** 详情页 STATUS 一栏。当前条目为可编辑占位内容。 */
  status: string;
  /** 可选：填入真实音频地址后，详情页会显示试听控件 */
  audio?: string;
}

export const categories: WorkCategory[] = [
  {
    id: "visuals",
    no: "01",
    name: "Visuals",
    zh: "摄影、视频、影像记录",
    lead: "把看见的留下来。照片、短片，以及一些关于光线的练习。",
  },
  {
    id: "music",
    no: "02",
    name: "Music",
    zh: "原创音乐、编曲、音乐实验",
    lead: "把听见的写下来。钢琴、吉他、编曲，和一些还没有结尾的旋律。",
  },
  {
    id: "projects",
    no: "03",
    name: "Projects",
    zh: "个人软件项目、创意工具、技术实践",
    lead: "把想到的做出来。小工具、界面实验，和认真对待的代码。",
  },
];

/**
 * 以下作品条目为可编辑占位内容，标题、描述与图片均可替换。
 * 图片由本项目的程序生成，位于 public/images/。
 */
export const works: Work[] = [
  {
    slug: "landscape-in-mist",
    category: "visuals",
    title: "雾中风景",
    titleEn: "Landscape in Mist",
    year: "2025",
    medium: "摄影 · 影像",
    summary: "一组关于清晨、距离和看不清的边的照片。",
    lead: "雾把远处变得很轻。这组照片拍于几个没有计划的清晨，画面里没有明确的主体，只有一层一层退远的光。",
    body: [
      "我习惯在天亮之前出门，沿着熟悉的河岸走一段。雾最浓的时候，连对岸的树都只剩下一个轮廓，世界像被擦去了一半。",
      "这组照片想保留的正是那种不确定：看不清边界，也说不清距离。它不记录某一个地点，只记录光在空气里停留的方式。",
    ],
    note: "视觉素材为项目内置的占位影像，可替换为真实作品照片。",
    quote: "看不清的地方，不一定需要被照亮。",
    cover: "/images/work-mist-1.jpg",
    coverAlt: "层叠的雾中山影，灰褐色调，远处渐渐变淡",
    ratio: "4 / 3",
    images: [
      {
        src: "/images/work-mist-1.jpg",
        alt: "层叠的雾中山影，灰褐色调",
        caption: "01 — 雾还没散，山在更远的地方",
      },
      {
        src: "/images/work-mist-2.jpg",
        alt: "更暗的雾景，山脊连成柔软的波浪",
        caption: "02 — 另一侧的坡，光落在背面",
      },
      {
        src: "/images/work-mist-3.jpg",
        alt: "竖幅雾景，山影一层压着一层",
        caption: "03 — 竖幅，雾退到山背后",
      },
    ],
    status: "占位条目 · 待补充真实信息",
  },
  {
    slug: "city-breathing",
    category: "visuals",
    title: "城市的呼吸",
    titleEn: "City Breathing",
    year: "2025",
    medium: "夜景 · 影像实验",
    summary: "雨后的街灯、失焦的光斑，以及城市在深夜里的呼吸。",
    lead: "雨停之后，街灯在湿漉漉的路面上被拉长。我把焦点移开，让熟悉的城市变得模糊而柔软。",
    body: [
      "深夜的城市有一种白天没有的耐心。车流慢下来，便利店的灯还亮着，光在积水里被重新排列。",
      "这组影像全部以失焦的方式拍摄。没有清晰的地标，只有颜色、光斑和雨留下的痕迹。它们像一场关于城市的印象，而不是一份地图。",
    ],
    note: "视觉素材为项目内置的占位影像，可替换为真实作品照片。",
    quote: "一座城市安静下来的时候，才听得见它的呼吸。",
    cover: "/images/work-city-1.jpg",
    coverAlt: "深夜城市的失焦灯光，暖色光斑散落在黑色背景上",
    ratio: "4 / 5",
    images: [
      {
        src: "/images/work-city-1.jpg",
        alt: "失焦的城市街灯，竖幅深色画面",
        caption: "01 — 雨后的路口，灯被拉成光斑",
      },
      {
        src: "/images/work-city-2.jpg",
        alt: "横幅的城市夜景光斑，右下有湿地的反光",
        caption: "02 — 积水里的另一座城市",
      },
      {
        src: "/images/work-city-3.jpg",
        alt: "竖幅夜景，光斑更稀疏，整体偏暗",
        caption: "03 — 凌晨两点，只剩几盏灯还醒着",
      },
    ],
    status: "占位条目 · 待补充真实信息",
  },
  {
    slug: "room-before-rain",
    category: "music",
    title: "雨前的房间",
    titleEn: "Room Before Rain",
    year: "2025",
    medium: "钢琴 · 氛围",
    summary: "一段为钢琴、房间噪声和窗外雨声写的短曲。",
    lead: "旋律写在一个闷热的下午，窗户开着，雨还没有落下来。琴键的声音很轻，房间里的风扇和远处的车声都被留在了录音里。",
    body: [
      "这首曲子只有一个动机，反复出现，又慢慢变形。它不急着抵达哪里，像暴雨来临前的十几分钟，空气停在原地。",
      "写作的时候我尽量少弹一些音。让休止符和房间本身的底噪参与进来，它们和旋律一样重要。",
    ],
    note: "音乐条目为占位内容，音频文件待补充。在 lib/works.ts 中为该条目增加 audio 字段（例如 /audio/room-before-rain.mp3）后，详情页会自动显示试听控件。",
    quote: "有些音乐不是被弹出来的，是被等待出来的。",
    cover: "/images/work-trails-1.jpg",
    coverAlt: "深色背景上的暖色长曝光光轨，像夜里的旋律线",
    ratio: "1 / 1",
    images: [
      {
        src: "/images/work-trails-1.jpg",
        alt: "暖色光轨在深色画面中横向流动",
        caption: "01 — 旋律的形态，像暗室里的一束光",
      },
      {
        src: "/images/work-trails-2.jpg",
        alt: "横幅光轨，线条轻微上扬",
        caption: "02 — 第二段，雨落下来了",
      },
      {
        src: "/images/work-trails-3.jpg",
        alt: "竖幅光轨，深色背景",
        caption: "03 — 尾声，光慢慢收回去",
      },
    ],
    status: "占位条目 · 音频待补充",
  },
  {
    slug: "april-on-paper",
    category: "music",
    title: "纸上的四月",
    titleEn: "April on Paper",
    year: "2026",
    medium: "编曲 · 器乐写作",
    summary: "为吉他、钢琴和一页总谱写下的四月练习。",
    lead: "四月的全部内容是一张写满又划掉的谱纸。留下来的那几行，后来变成了吉他和钢琴的对话。",
    body: [
      "我想写一首不依赖歌词的歌。吉他在左，钢琴在右，中间留给空气。编曲里没有太多层，每个声部都保留自己的呼吸。",
      "标题里的“纸上”是字面意思。很多想法只有先落在纸上，才知道它到底是不是一个完整的句子。",
    ],
    note: "音乐条目为占位内容，音频文件待补充。在 lib/works.ts 中为该条目增加 audio 字段即可开启试听。",
    quote: "先写下，再决定它值不值得被听见。",
    cover: "/images/work-score-1.jpg",
    coverAlt: "暖白色纸面上有淡淡的五线谱和一条红褐色墨线",
    ratio: "3 / 2",
    images: [
      {
        src: "/images/work-score-1.jpg",
        alt: "浅色纸面上的谱线与红褐色曲线",
        caption: "01 — 第一页，划掉的比留下的多",
      },
      {
        src: "/images/work-score-2.jpg",
        alt: "横幅的谱纸与曲线",
        caption: "02 — 间奏，把速度放慢一半",
      },
      {
        src: "/images/work-score-3.jpg",
        alt: "竖幅的谱纸局部",
        caption: "03 — 最后一页，只有一个长音",
      },
    ],
    status: "占位条目 · 音频待补充",
  },
  {
    slug: "echoes-unfinished",
    category: "music",
    title: "未完成的回声",
    titleEn: "Echoes, Unfinished",
    year: "2026",
    medium: "钢琴 · 环境 · 程序作曲",
    summary: "一首三分钟的钢琴小品。七个和弦缓慢更替，旋律在重复里慢慢长出新的枝节。",
    lead: "从一段 28 秒的草稿开始，一遍遍往下写，最后长成了三分钟。开头那七个和弦没有被换掉——它们成了回家的路。",
    body: [
      "全曲 60 BPM，以一个七小节的和声循环为骨架：Am9、Fmaj7、Cmaj9、G6/9、Am add9、Fmaj7、Cmaj7。引子先让这七个和弦各自呼吸一次；主题进入后，左手换成流动的八分音符分解和弦；第二遍变奏里旋律开始绕路；中段借 Dm9 与 Em7 把光抬高；主题回归时用八度齐奏和十六分音符推到最满；最后尾声把这些音一个一个放下。",
      "钢琴音色不是采样，而是由程序逐音符合成：每个音有三条微微失谐的弦，泛音按非谐比例排开并各自衰减，力度越轻高次泛音越少，再叠上极短的击弦噪声；所有这些声音通过一层卷积混响和一层很轻的铺底合在一起。",
      "第一版只有 28 秒。后来把它重新编曲、加长，保留开头与结尾的动机，让中间的部分真正展开。它现在是一首完整的曲子了。",
    ],
    note: "本曲为原创作品，由代码逐音符合成：三条微失谐弦列、非谐泛音与击弦噪声、卷积混响和一层很轻的铺底；60 BPM，时长 3 分 01 秒。可在上方播放试听。",
    quote: "声音停下来之后，还在继续的那一部分，才是回声。",
    cover: "/images/work-echoes-1.jpg",
    coverAlt: "暖白纸面上的五线谱与一条红褐色的声波剪影",
    ratio: "3 / 2",
    images: [
      {
        src: "/images/work-echoes-1.jpg",
        alt: "暖白纸面上的五线谱与红褐色声波剪影",
        caption: "01 — 波形，三分钟的呼吸",
      },
      {
        src: "/images/work-echoes-2.jpg",
        alt: "深色底上铜色的频谱刻画，下方是一条细的声波线",
        caption: "02 — 频谱，七个和弦的回声",
      },
      {
        src: "/images/work-echoes-3.jpg",
        alt: "竖幅纸面上放大的红褐色声波细节",
        caption: "03 — 局部，回声留下的细小褶皱",
      },
    ],
    status: "已完成 · 原创 · 程序作曲 · 3:01",
    audio: asset("/audio/echoes-unfinished.mp3"),
  },
  {
    slug: "negative-space",
    category: "projects",
    title: "留白",
    titleEn: "Negative Space",
    year: "2026",
    medium: "独立项目 · 写作工具",
    summary: "一个只留下纸、字和光标的本地写作工具。把界面删到不能再删。",
    lead: "一个很小的本地写作工具。打开就是一张纸，除了光标，几乎没有别的东西。",
    body: [
      "做这个工具的起因很简单：我厌倦了在写作时看见侧边栏、字数统计和各式各样的提示。它应该像一张真正的纸，只是不会被风吹走。",
      "所有数据保存在本地，界面只保留最必要的操作。没有账号，没有同步，没有提醒。你可以关掉它，第二天再打开。",
    ],
    note: "项目条目为占位内容。可替换为真实项目说明，或补充仓库地址与截图。",
    quote: "好的工具应该在需要的时候出现，其余时间保持安静。",
    cover: "/images/work-space-1.jpg",
    coverAlt: "暖白色极简画面，细黑线与一处柔和的光影",
    ratio: "1 / 1",
    images: [
      {
        src: "/images/work-space-1.jpg",
        alt: "极简的暖白色画面与一条细线",
        caption: "01 — 打开之后，只有一张纸",
      },
      {
        src: "/images/work-space-2.jpg",
        alt: "横幅的极简光影与线条",
        caption: "02 — 光标在，其余都退后",
      },
      {
        src: "/images/work-space-3.jpg",
        alt: "竖幅的极简留白画面",
        caption: "03 — 留白也是界面的一部分",
      },
    ],
    status: "占位条目 · 待补充真实信息",
  },
  {
    slug: "parallax-study",
    category: "projects",
    title: "视差研究",
    titleEn: "Parallax Study",
    year: "2026",
    medium: "创意技术 · 浏览器实验",
    summary: "一个研究滚动速度、图层深度与观看节奏的网页实验。",
    lead: "一个关于“深度”的小实验。没有图片也要做出空间：只靠线条、速度和一点点透视。",
    body: [
      "我想知道，最少需要多少元素，才能让一个平面的网页看起来有前后关系。答案可能只是一组会向消失点汇聚的线，和不同的滚动速度。",
      "实验里记录了几种参数：滚动系数、缩放曲线和停顿的时机。它们后来也成了这个个人主页里视差系统的一部分。",
    ],
    note: "项目条目为占位内容。可替换为真实项目说明与在线地址。",
    quote: "空间感不是堆出来的，是速度差出来的。",
    cover: "/images/work-grid-1.jpg",
    coverAlt: "深色背景上的透视网格线台，线条汇向远处的暖色光点",
    ratio: "4 / 5",
    images: [
      {
        src: "/images/work-grid-1.jpg",
        alt: "竖幅透视网格，暖色光点在远处",
        caption: "01 — 所有线条都去往同一个点",
      },
      {
        src: "/images/work-grid-2.jpg",
        alt: "横幅透视网格",
        caption: "02 — 改变视点，空间就换了一种说法",
      },
      {
        src: "/images/work-grid-3.jpg",
        alt: "竖幅透视网格的另一角度",
        caption: "03 — 速度差，是所有深度的来源",
      },
    ],
    status: "占位条目 · 待补充真实信息",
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
