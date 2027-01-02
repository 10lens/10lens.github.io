# 旷淡 · Cinematic Scroll Experience

> 旷而不远，淡而有味。

个人主页，以「由滚动进度控制放映的视觉短片」为设计与工程目标：参考 Apple 官网产品叙事页的交互技术（scrub 时间轴、固定章节、序列帧、镜头推进、无缝转场），结合瑞士国际主义排版与编辑式留白，全部视觉与音频素材为本项目原创生成。

## 一、五个场景

| 场景 | 主题 / 底色 | 滚动长度（桌面） | 核心动态 |
| --- | --- | --- | --- |
| **01 初见** `#intro` | THE INTRODUCTION · 深石墨黑 `#070606` | 固定 420vh | Canvas 连续序列帧（60 帧）相机推进：暗场 → 雾中光门显现 → 镜头穿过光门 → 暖白纸色；描边幽灵字 → 实心字逐字从遮罩升起 → 名称随镜头轻推后缩向画布左上 → 签名升起 → 纸色 veil 收束 |
| **02 关于** `#about` | ABOUT · 暖白纸 `#ebe6da` | 固定 360vh | 左文右图编辑式布局；同一视觉区域通过 `clip-path` 自下揭幕依次切换 4 张图（肖像 / 雾 / 乐谱 / 网格），四个创作方向文字同步切换；最后一张图按实测图框起点扩展为全屏并压暗，衔接深色场景 |
| **03 影像** `#visuals` | VISUALS · 深黑 `#0b0a09` | 固定 300vh + 260vh | A：暗场小画框随滚动用 `clip-path` 扩展至全屏，镜头继续推进，再以擦除方式与第二张图完成衔接（雾 → 城市），标题与拍摄信息按时间轴进出；B：纵向滚动驱动的横向作品画廊（2 个作品卡 + 4 张图版），图片内部反向漂移，底部进度条同步 |
| **04 创作** `#craft` + `.projects` | MUSIC · 深褐 → PROJECTS · 深黑 | 固定 340vh + 300vh | MUSIC：乐谱卡倾斜扶正，暖色光轨影像自下擦除进入，标题行升起，随后**真实可用的音频播放器**出现（播放 / 暂停 / 进度拖动 / 波形 Canvas）；PROJECTS：两个项目大屏交替，图框揭幕 + 镜头拉回，信息行逐条升起 |
| **05 余韵** `#ending` | THE ENDING · 回归深色 | 固定 190vh | 背景图逐渐变暗，前景照片缩小上移并淡出；`Everything / leaves a trace.` 两行升起，`旷淡` 与签名、邮箱、页脚依次出现，留白收束，无跳转 |

节奏：每个场景的 pin 长度与动画节拍各不相同；同一时刻只有 2–3 层在运动，各层速度与方向独立。

## 二、技术栈

- **Next.js 15（App Router，SSG，可静态导出）** + React 19 + TypeScript 5.9（strict）
- **GSAP 3 + ScrollTrigger**：所有滚动叙事均为 `scrub` 时间轴（`pin: true`、`pinSpacing`、`anticipatePin: 1`、`invalidateOnRefresh`），无一次性 onEnter 动画
- **Lenis 1.3**：`autoRaf`、`lerp 0.1`、`anchors: true`，`lenis.on("scroll", ScrollTrigger.update)`；全站唯一平滑滚动库
- **Canvas 2D** 序列帧与音频波形；**原生 `<input type="range">` + `<audio>`** 播放器
- **原生 CSS** 设计令牌与场景样式（`app/styles/scenes/*.css`），无 CSS 框架
- `@fontsource-variable` 自托管字体：Noto Serif SC（中文标题）、Cormorant Garamond（英文衬线 / 斜体）、Inter（无衬线）、Noto Sans SC
- 图片 / 音频入口统一通过 `lib/asset.ts` 的 `asset()` 拼接 `NEXT_PUBLIC_BASE_PATH`，兼容 GitHub Pages 子路径

## 三、目录结构

```
app/
  page.tsx                  五个场景组合
  layout.tsx                字体、全局样式、Header / Cursor / SiteMotion
  globals.css               设计令牌（色彩、排版、缓动）+ 基础重置
  styles/
    header.css cursor.css detail.css music.css
    scenes/
      base.css              减弱动效全局基线
      intro.css about.css visuals.css craft.css ending.css
  works/[slug]/page.tsx     作品详情页（保留）
  music/page.tsx            Discography 所有专辑页（9 张网易云专辑 · 封面 / 曲目 / 链接）
  notes/[slug]/page.tsx     随笔详情页（保留，随笔为空时导出占位）
  not-found.tsx  sitemap.ts  robots.ts  icon.svg
components/
  scenes/
    IntroScene.tsx          Scene 01（Canvas 序列 + 主时间轴）
    AboutScene.tsx          Scene 02
    VisualsScene.tsx        Scene 03（A 固定全屏扩展 + B 横向画廊）
    CraftScene.tsx          Scene 04（MUSIC 播放器与 PROJECTS）
    EndingScene.tsx         Scene 05
  Header.tsx Cursor.tsx Frame.tsx SiteMotion.tsx
lib/
  site.ts works.ts notes.ts music.ts discography.ts asset.ts gsap.ts
public/
  images/                   原创影像与作品图（含 work-lingering/summer/rain/seven/essay 系列、work-aerial-1/2/3）+ albums/（9 张网易云专辑封面 800×800）+ sequence/intro（60 帧 2560×1440）+ sequence/intro-m（36 帧 1080×1920 竖屏）+ intro-poster.webp
  audio/lingering.mp3    原创完整曲目《余响》在线版（3 分 01 秒，320 kbps MP3，48 kHz；钢琴 + 大提琴/小提琴弦乐铺底）；纯钢琴版为 `lingering-pure.mp3`；48 kHz / 24-bit WAV 母带在 `releases/`
scripts/build-pages.mjs     静态导出构建脚本
docs/cinematic-plan.md      技术方案与实现记录
```

## 四、动画实现要点

- **统一时间轴**：每个场景一个 `gsap.timeline({ scrollTrigger: { scrub: 0.6, pin: true, ... } })`，总长归一化为 1；文字、图层、遮罩、背景 veil、横向位移全部挂在同一进度上，天然支持反向与中途刷新。
- **序列帧 scrubbing**：`IntroScene` 首帧优先加载，其余以并发 4 预加载并 `decode()`；`tl.eventCallback("onUpdate")` 每帧按 `progress × (total − 1)` 求帧索引，Canvas 以 cover 方式绘制并开启 `imageSmoothingQuality: high`（DPR 上限桌面 1.8 / 移动 2）。帧未就绪时回退最近已加载帧；首帧失败显示 poster。桌面 60 帧 2560×1440，≤1023px 时切换为 36 帧 1080×1920 竖屏构图（`matchMedia` 切换，跨断点自动换组）。
- **镜头运动**：序列帧来自同一连续场景（分层山脊按不同 `zc^depth` 透视推进、雾场平移缩放、光门扩张、迎面浮尘），不是随机图片拼接；DOM 层再以 `scale / yPercent / xPercent` 叠加标题推拉、签名抬起与纸色 veil。
- **全屏扩展**：About 用 `offsetLeft/offsetTop` 读取图框真实布局矩形（含 1.035 持续推近系数）生成 `clip-path` 起点，保证展开瞬间与静帧重合；Visuals 用 `inset(... round Npx)` 从小画框插值到全屏圆角归零。
- **多层深度**：画框 / 标题 / 卡片为 Foreground，背景图与幽灵字为 Midground，序列 / 全幅图为 Background，Typography 独立运动；桌面鼠标 `--mx/--my` 写入 `--depth` wrapper（仅辅助，停顿平滑回中）。
- **背景清晰度与色彩断层**：序列帧 2560×1440（竖屏 1080×1920），渲染后做轻度 unsharp 与亚 LSB 抖动再编码 WebP（q84 / q80）；静态背景同样在保存前做 unsharp、抖动与 JPEG 4:4:4（`subsampling=0`）；全站叠加一层固定胶片颗粒（`.site-grain`，`mix-blend-mode: overlay`，2D 渐变与暗部不再出现色阶断层）。
- **章节衔接**：Intro 末尾纸色 veil；About 末尾全屏图转入 `#0b0a09`；Visuals 末尾黑 veil → 画廊；MUSIC 末尾深褐 veil；PROJECTS 末尾黑 veil → ENDING。
- **真实播放器**：`lib/music.ts` 的 `musicTracks[0]` 指向 `public/audio/lingering.mp3`（3 分 01 秒完整曲目）；播放时通过 `AudioContext → AnalyserNode` 绘制真实频谱波形，暂停时退化为静态波形；进度条与时间来自 `HTMLAudioElement` 的真实事件，不存在伪造的播放状态。

### 替换素材

- **替换音乐**：把真实录音放到 `public/audio/`，修改 `lib/music.ts` 中 `musicTracks` 的 `src`、`title`、`titleEn`、`note`、`isDemo: false`。播放器与波形自动生效。
- **替换作品 / 文案 / 邮箱**：编辑 `lib/site.ts`、`lib/works.ts`、`lib/notes.ts`；首页各场景的标题、说明、图组均从这些数据或组件常量读取。
- **替换序列帧**：保持 `public/images/sequence/intro/000.webp … 059.webp`（2560×1440）与 `intro-m/000.webp … 035.webp`（1080×1920 竖屏）的命名；若帧数变化，修改 `components/scenes/IntroScene.tsx` 顶部的 `SETS`。`intro-poster.webp` 用作减弱动效与加载失败兜底（取序列中段画面，不是近黑的第 0 帧）。2027-01-02 起，序列由一组 60 步 GPT 生成的推镜图（`intro-src/mtn60/16x9/step-01..60.png` 1536×1024 与 `9x16/` 1024×1536）经 `tools/gen_intro_sequence_v3.py` 处理：裁成 16:9 / 9:16、放大、统一曝光曲线（13→98 均值，保色）+ 末段约 20% 泛白到纸色，再接页面白幕。

## 五、本地运行

环境：Node 20+（当前开发环境 Node 22）。

```bash
npm install
npm run dev        # http://localhost:3000
npm run typecheck  # tsc --noEmit
npm run build && npm run start   # 生产预览
npm run build:pages              # 静态导出到 out/（GitHub Pages）
```

## 六、部署

- **GitHub Pages（仓库 `10lens/10lens.github.io`，用户站点，无子路径）**：`.github/workflows/deploy.yml` 监听 `main`，自动执行 `npm ci` → `npm run build:pages` → 上传 artifact → 部署 Pages。仓库名为 `<owner>.github.io` 时工作流自动把 `NEXT_PUBLIC_BASE_PATH` 留空、`NEXT_PUBLIC_SITE_URL` 设为 `https://<owner>.github.io`。
- **其他仓库 / 子路径**：工作流自动以仓库名设置 `NEXT_PUBLIC_BASE_PATH=/<repo>` 与站点 URL；本地验证：`NEXT_PUBLIC_BASE_PATH=/kuangdan NEXT_PUBLIC_SITE_URL=https://demo.github.io/kuangdan npm run build:pages`。
- **Vercel / Node 服务器**：直接 `npm run build && npm run start`；`next.config.ts` 仅在 `STATIC_EXPORT=1` 时启用 `output: "export"` 与 `images.unoptimized`。
- **自定义域名**：仓库 Settings → Pages → Custom domain，并在 Actions Variables 设置 `NEXT_PUBLIC_SITE_URL`（`NEXT_PUBLIC_BASE_PATH` 留空）。
- 变量说明见 `.env.example`；详细故障排查见 `DEPLOY.md`。

## 七、性能与可访问性

- 动画只改 `transform / opacity / clip-path`；场景元素引用在初始化时缓存，滚动回调内不查询 DOM；Canvas 仅在帧索引变化时重绘。
- `prefers-reduced-motion: reduce`：**不创建任何 ScrollTrigger / 不启用 Lenis / 不加载序列帧**（仅 1 张 poster）；五个场景全部退化为可读的静态流式版面（About 四图纵向堆叠、四段方向全部展示、Visuals 两张全幅图 + 横向可滚动画廊、Music 完整播放器与文字、Projects 两项目、Ending 完整文案）。`docH` 在懒加载图片前后保持一致，无布局跳动（实测 10809 px 稳定）。
- 移动端（≤767px）：重新编排而非缩放桌面——固定长度更短、标题退让路径不同、音乐播放器移至底部整行、Visuals 画廊变为原生横向 `scroll-snap`（无 pin 横向位移）；触摸设备不激活自定义光标。
- 桌面 1440 / 1920、平板 820、移动 390 实测均 0 横向溢出、0 破图、0 控制台错误；导航锚点经 Lenis 平滑滚动落点精确（`#visuals` 8818 / 目标 8820，`#ending` 23219 / 目标 23220）。

## 八、仍需你补充的个人内容

1. `lib/site.ts`：联系方式已按确认公开，但展示做了克制处理——页头与结尾只显示主邮箱 `nickzou2011@163.com`；第二个邮箱、微信 `DinosourEgg` 与 GitHub / Bilibili / 网易云音乐收藏在移动端菜单底部，不在主页面堆成链接列表。数据仍全部保存在 `emails / wechat / socials`，想调整展示位置改组件即可。
2. `lib/works.ts`（共 8 条）：music 四条为创作条目（夏间小事、雨未落、慢了七分钟、余响）并已按网易云音乐专辑页核对——夏间小事（Single《夏间小事》2026.08.09）、雨未落（收录于 Single《片刻》2026.10.06）、余响（收录于 Single《In Its Own Time》2026.12.20）均补上发行日期、专辑/单曲链接与说明；慢了七分钟仍在制作中、网易云暂无收录；夏间小事 / 雨未落 / 余响 的手记配图于 2027-01-02 换为 AI 概念视觉图组（每首 1 张 3:2 主视觉 + 4:3 与 4:5 各一张配图，存于 `work-summer-1/2/3.jpg`、`work-rain-1/2/3.jpg`、`work-lingering-1/2/3.jpg`，图注与 alt 按画面重写；官方专辑封面仍在 `/music/` 与网易云使用）；projects 两条为作文描摹工作台（附 GitHub；2027-01-01 补入真实工作台界面截图与导出的 A3 答题卡 `work-essay-1/2/3.jpg`）与 2027-01-02 起暂占第二个项目位的 **A NEW CHAPTER.**（`/works/a-new-chapter-2027/`，真实站点截图 `work-newyear-1..5.jpg`，链接到旷淡.xyz/newyear/ 与仓库 newyear/ 目录；原「留白 / open-slot」预留位条目已移除，`work-grid-1/2/3.jpg` 留在 public/images 备用）；visuals 两条已补入本人真实摄影——《雾中风景》《城市的呼吸》，各 3 幅（`work-mist-1/2/3.jpg`、`work-city-1/2/3.jpg`，2026-12-27 替换）。画廊已移除 POST / 后期 方向，AERIAL 方向卡换为本人航拍 `work-aerial-1.jpg`（盐湖之心）与 `work-aerial-2.jpg`（花田公路），音乐章节背景换为 `work-aerial-3.jpg`；MOTION 方向卡 2027-01-02 换为 AI 概念静帧 `work-motion-1.jpg`（图注已标「概念视觉」，原 `placeholder-motion.jpg` 不再引用，待真实动态影像静帧替换）；作文描摹工作台 2027-01-02 加入 AI 概念宣传视觉 `work-essay-promo-1.jpg`（封面，3:2）与 `work-essay-promo-2.jpg`（微距，3:2），真实工作台截图与 A3 答题卡仍保留在图集中并在 note 中区分说明；《慢了七分钟》2027-01-02 换用 AI 概念封面 `work-seven-clock-1.jpg` 与配图 `work-seven-clock-2/3.jpg`（`coverPos` 控制宽幅封面裁切焦点）；主站分享封面 `og.jpg` 2027-01-02 重做为暮色群山 + 站内字形的 1200×630 版本。详情页图集现在支持单图可选 `ratio`（缺省仍按 4/3、4/5 交替）。About 的 FIG. 05 已由透视网格占位图换为暖调建筑图 `fig-grid.jpg`（网格窗格 + 玻璃幕墙，2027-01-02）。全站文案已同步去掉「后期」表述（About 方向、VISUALS strap 与器材清单）。
2b. `lib/discography.ts` 与 `/music/`：网易云音乐人「霖」（id 95802140）的 9 张专辑、22 首收录曲（2027-01-01 通过公开接口 `/api/v1/artist/95802140` 与 `/api/artist/albums/95802140` 获取核对），按发行日期由新到旧排列；每张封面下载为 800×800 JPG 存于 `public/images/albums/<albumId>.jpg`，页面展示发行类型、日期、曲目与时长、专辑/单曲链接，并为《夏间小事》《雨未落》《余响》链到对应创作手记。MUSIC 场景右上角改用最新专辑《A DAY IN UNISON》封面，链接列表新增「全部专辑 · Discography 09 → /music/」；平板与手机端各有对应入口。热门歌曲中另有合作曲《Reverse (纯音乐氛围版)》，不计入 9 张专辑。
3. 音乐母带与在线文件：《余响》主版本（线性提亮：2.6 kHz +0.9 dB、4.2 kHz 高架 +4.6 dB，无谐波激励 / 无压缩 / 无饱和；钢琴厅堂混响 28%、乒乓延迟 16%；VSO2 钢琴与小提琴、Freesound #12408 大提琴铺底约 28% RMS）与纯钢琴版均以发行级标准处理——**48 kHz / 24-bit WAV 母带，−19.5 LUFS，LRA 7.0 LU，真峰 −2.6 dBFS**，位于 `releases/lingering-48k-24bit.wav`、`releases/lingering-pure-piano-48k-24bit.wav`（96 kHz 版为 `lingering-96k-24bit.wav` / `lingering-pure-piano-96k-24bit.wav`）；网站播放使用同源 320 kbps MP3（`public/audio/lingering.mp3` / `lingering-pure.mp3`）。夏间小事 / 雨未落暂无站内音频文件，详情页只给网易云链接；慢了七分钟未发布，不放置播放器。
3b. 器材与方向已写入数据与页面（`site.visuals.gear` 与画廊头部）。About 现使用 `about.jpg`（旧电视墙摄影）与 `about-tea.jpg`（茶具静物摄影）；MUSIC 场景的纸面乐谱卡已换成最新专辑《A DAY IN UNISON》封面（`work-score-1.jpg` 与 `work-trails-2.jpg` 目前不再被页面引用，保留在 public/images）。若后续补拍人像或换图，更新 `lib/site.ts` 的 `about.portrait` 与 `AboutScene.tsx` 的 `FIGURES` 图注即可。
4. `lib/notes.ts`：`notes` 为空；追加条目后 `/notes/<slug>` 自动生成。
5. 序列帧 `public/images/sequence/intro*`：当前由 60 步 GPT 推镜图组（`intro-src/mtn60/{16x9,9x16}/step-01..60.png`）经 `tools/gen_intro_sequence_v3.py` 裁切、放大、调色并输出（桌面取全部 60 步，手机取 36 步 + 中段海报）；想再换图就把新的 step 序列放进同一目录后重新运行脚本；也可换成真实拍摄素材（同名同尺寸替换，或提供视频由我抽帧）。
6. 站点已推送到 GitHub Pages：`main` 推送后由 Actions 自动构建发布到 https://10lens.github.io/ 。

## 九、版本与备份

- 当前为 **v3 Cinematic Scroll Experience**（滚动叙事重构）。
- 之前版本仍保留：标签 `v1-light-editorial`（暖白编辑式）、`v2-dark-cinematic`（深色电影感）；打包文件在 `releases/`（若存在）。旧首页代码由 git 历史保存，当前源码已清理为五场景结构。
- 实施记录与验收数据见 `docs/cinematic-plan.md`。

## 十、/newyear/ — A NEW CHAPTER. (2027)

仓库同时包含一个独立的纯静态新年互动站点，部署在 **旷淡.xyz/newyear/**（`https://xn--fhv19o.xyz/newyear/`）。

- 目录：`newyear/`（Vite 8 + React 19 + TypeScript + Tailwind CSS 4 + GSAP ScrollTrigger + Framer Motion + Lucide + Howler + Canvas 2D）
- 内容：七个章节的滚动电影体验（Entrance → Last Moments → Countdown → New Beginning → Message → Wish → Ending），本地时区倒计时、一次性跨年粒子高潮、本地许愿星空、单实例音乐播放器与原创配乐《A New Chapter》（3:16，2027-01-02 重编为《余响》的同系列姊妹曲：G 大调 72 BPM，副歌转 A 大调，与《余响》同属专辑《In Its Own Time》，母带 `releases/a-new-chapter-48k-24bit.wav` / `96k-24bit.wav`，发行信息见 `releases/a-new-chapter-release-info.md`）
- 部署：根工作流 `.github/workflows/deploy.yml` 在同一次 Pages 构建里先导出主站到 `out/`，再执行 `newyear` 的类型检查与 `VITE_BASE_PATH=/newyear/ vite build`，将 `newyear/dist/` 合并到 `out/newyear/` 后统一上传发布；不需要额外的仓库或密钥
- 本地开发：`cd newyear && npm ci && npm run dev` → `http://localhost:5177/newyear/`
- 详细说明（素材来源与替换、配乐信息、无障碍、验证清单、更新步骤）见 [`newyear/README.md`](./newyear/README.md)

主站原有 `/` 路由与静态页面不受影响。
