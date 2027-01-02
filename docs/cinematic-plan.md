# 旷淡 · Cinematic Scroll Experience — 技术方案

> 目标：把首页从「多个带视差的章节」重构为一部由滚动进度控制放映的视觉短片。
> 参考的是 Apple 官网的交互技术（scrub 时间轴、pin 章节、序列帧、镜头运动、无缝转场），不复制其页面、素材与品牌。

## 0. 现状与判断

- 技术底座：Next.js 15 App Router（全站 SSG，可静态导出到 GitHub Pages）+ React 19 + TypeScript + GSAP 3 / ScrollTrigger + Lenis + 原生 CSS 设计令牌 + `@fontsource-variable` 自托管字体。
- 现有素材：25 张原创抽象影像（摄影、乐谱、城市、网格、雾山等），可在新场景继续使用。
- 问题：旧版（v2）的动效以「进入视口触发一次」和「各自独立的 scrub」为主，章节之间只有背景换色，没有一条连续的时间轴；没有序列帧 scrubbing，也没有真正的镜头推进。→ 需要重构首页的叙事层，底座与内容资产保留。

## 1. 架构改造范围

**保留**：字体、设计令牌（色彩 / 排版 / 缓动）、`lib/site.ts` / `lib/works.ts` / `lib/notes.ts` 内容、`public/images/*`、作品详情页 `/works/[slug]`、`/notes/[slug]`、404、sitemap / robots、`next.config.ts`（导出模式）、GitHub Pages 工作流、`Frame`、`Header`、`Cursor`。

**重构（首页）**：
- `app/page.tsx`：由 9 个旧章节改为 5 个 SCENE 组件。
- `components/scenes/`：`IntroScene` / `AboutScene` / `VisualsScene` / `CraftScene` / `EndingScene` 各一个文件，每个章节自己持有 GSAP 时间轴（`gsap.context` 内创建，卸载时 `revert`）。
- `components/motion/SequenceCanvas.tsx`：图片序列预加载 + Canvas 渲染（cover、DPR、离屏懒解码、回退最近已加载帧）。
- `components/SiteMotion.tsx`：保留 Lenis（lerp 0.1，`lenis.on("scroll", ScrollTrigger.update)`）与鼠标深度引擎；全局 reveal 仅服务详情页与次要文本。
- `app/styles/`：新增 `scenes/*.css`（intro / about / visuals / craft / ending / shared）与 `scenes-mobile.css`、`scenes-a11y.css`；旧首页样式与组件从首页移除，避免两套体系并存。
- 导航：`Header.tsx` 改为 5 个场景锚点（`#intro #about #visuals #craft #ending`），移动端菜单同步；`mix-blend-mode: difference` 继续适配明暗场景。

**新增素材**：
- 原创连续帧序列 `public/images/sequence/intro/000–059.webp`（1280×720，相机推进 60 帧，Scene 01 核心）。
- `public/images/sequence/intro-m/000–035.webp`（800×450，移动端 36 帧）。
- 一段程序合成的原创钢琴 / 氛围音频（Scene 04 播放器使用，真实可播放；`lib/music.ts` 提供替换真实音频的接口）。

## 2. 技术选型（每类效果用什么实现）

| 需求 | 选型 | 理由 |
| --- | --- | --- |
| 滚动主时间轴、pin、反向同步 | GSAP Timeline + ScrollTrigger（`scrub`、`pin: true`、`pinSpacing`、`invalidateOnRefresh`、`anticipatePin`） | 所有属性都由同一个 `self.progress` 映射，向上滚动精确倒放；不用 onEnter 一次性动画。 |
| Scene 01 连续镜头 | **Canvas 图片序列 scrubbing**（60 帧 WebP） | 无需视频解码、不存在黑屏 / Range 问题、每帧显式可控，可逐帧倒放。序列本身就是连续相机推进，不是随机拼图。 |
| 全屏图片扩展、遮罩、无缝过渡 | DOM + GSAP（`clip-path`、`scale`、`border-radius`、`backgroundColor`、`opacity`）+ `position: sticky/pin` | 高分辨率静态图是矢量容器内的位图，放大不糊；避免 canvas 与 DOM 的文本可读性问题。 |
| 多层深度 | 每章 4 层：Background（序列/背景图）/ Midground（几何光晕、雾）/ Foreground（卡片、前景光斑）/ Typography，各自 `data-depth` 与独立 GSAP 时间轴位置 | 层间用不同 `ease` 与速度，制造前后景相对位移。 |
| 文字时间轴 | 字符 / 行 mask 容器 + yPercent / opacity / scale 的 timeline；不同章节使用不同节拍（rise / line clip / tracking / scale） | 字符与行都在 overflow hidden 容器里做 transform，只动合成层。 |
| 鼠标交互 | 全局 `--mx/--my`（rAF 平滑、停顿回中）+ 元素 `--depth` 的 `translate3d`；桌面 hover 的位移与图片微缩放 | 只是滚动叙事的辅助；使用独立 wrapper 层，避免与 GSAP transform 冲突。 |
| 平滑滚动 | Lenis 1.3（`autoRaf`、`lerp 0.1`）+ `ScrollTrigger.update`；锚点滚动 | 只保留这一套滚动库，避免多库打架。 |
| 移动端 | `ScrollTrigger.matchMedia`：桌面 60 帧 / 移动 36 帧；降低 DPR 上限、减少运动层与模糊；固定章节改为更短的 pin 或静态重排 | 移动端是重新编排（不是缩放桌面）。 |
| reduced-motion | 不建立任何 ScrollTrigger / 不加载序列（静态 poster）、Lenis 不启用、CSS 直接显示终态 | 可读、无动画但保留全部内容。 |
| 3D / Three.js | **不引入** | 2.5D 分层 + 序列帧 + GSAP 已能表达镜头推进；WebGL 会增加包体与移动端风险，不为了技术而技术。 |

## 3. 五个场景的动效设计

### SCENE 01 — THE INTRODUCTION（初见）
- **尺寸**：pin 约 420vh；深石墨黑底；Canvas 序列（60 帧）+ 标题 / 签名 / meta 时间轴在同一个 ScrollTrigger scrub 下。
- **序列镜头**：帧 0 近乎全黑 → 暖光光门在雾中渐显（远山剪影、层间雾、迎面浮尘）→ 相机推进（近层放大更快，透视消失点 0.5/0.45）→ 穿过光门进入暖白纸色（末帧 = ABOUT 底色），完成第一次全屏转换。
- **DOM 时间轴（progress）**：
  - 0–0.05：顶部 meta、底部 cue 淡入；描边幽灵字「旷淡」在暗场中以低透明度可见。
  - 0.03–0.17：实心「旷淡」逐字从遮罩升起（stagger），`KUANGDAN / A PERSONAL SPACE` 字距展开淡入；描边字退后。
  - 0.17–0.50：停留，标题随镜头轻微放大（1 → 1.035）；背景序列持续推进。
  - 0.50–0.76：标题缩小并向左上/上缘退让（scale 0.34），签名「旷而不远，淡而有味。」自遮罩升起。
  - 0.80–0.94：签名上浮淡出；标题继续退后。
  - 0.90–1.00：暖白 veil 与序列末帧同步覆盖全屏，接入 SCENE 02。
- **层**：canvas（背景）+ 光晕/雾（中景，反向位移）+ 浮尘（前景，位移最快）+ 文字（独立速度）。
- **鼠标**：canvas ±5px、标题 ±3px、光晕 ±9px（CSS `--depth`，独立 wrapper）。
- **加载失败兜底**：poster（序列关键帧）与纸色 veil 保证永不黑屏。

### SCENE 02 — ABOUT（一个人的不同侧面）
- **尺寸**：pin 约 360vh；开场暖白纸面；固定视觉元素在视口中，右侧「同一视觉区域」用 `clip-path + scale` 轮播 4 张不同图片（肖像 / 雾 / 乐谱 / 网格）对应四个方向，文字分段进入；最后一张局部放大展开成全屏，纸色 → 深黑过渡到 VISUALS。
- **文字**：四段方向描述按进度逐段替换（不是全部淡入）；超大描边英文大字「ABOUT」慢速反向位移作为中景。

### SCENE 03 — VISUALS（影像）
- **尺寸**：深黑；前段是一张摄影从局部 / 带圆角的容器（28vw）随滚动扩展至全屏（`clip-path + width/height + border-radius` 同时插值），镜头继续推入（scale 1 → 1.5），然后局部与下一张图的局部叠化；后段由纵滚驱动的横向作品序列（`containerAnimation` 或 pinned x 位移）。
- **图片内部有独立视差**（img 比容器多 12%，按方向位移）；标题、拍摄信息、编号按时间轴依次出现；`data-cursor="view"` 点击进详情页。

### SCENE 04 — MUSIC & PROJECTS（创造）
- **MUSIC**：深褐；抽象声波 / 频谱 Canvas（由真实音频 `AnalyserNode` 或播放进度 + 滚动进度共同驱动），**真实 `<audio>` 播放器**：播放 / 暂停 / 进度 / 时长全部来自真实媒体状态，未放置真实音频前默认播放原创合成 demo，`lib/music.ts` 可替换为个人作品；无音频文件时不会伪造播放状态。
- **PROJECTS**：回归深黑 / 暖白，两张项目以固定章节展示：大图 + 分层标题，图片 / 文字不同速度；局部细节通过 `clip-path` 展开；章节末尾并入 ENDING。

### SCENE 05 — THE ENDING（余韵）
- 深色收束，无 pin 或轻量 scrub：背景图（contact.jpg）逐渐变暗、前景图缓慢缩小远离、文字自下升起；最终画面只留 `Everything leaves a trace.` / `旷淡` / 签名 + 邮箱，页脚与版权克制排布；结尾不跳转（可平滑回到顶部）。

## 4. 性能与工程

- 只动 `transform / opacity / clip-path / filter`（少量、短时），不使用 `backdrop-filter`；不逐帧查询 DOM（元素引用在 mount 时缓存）。
- Canvas：`dpr = min(devicePixelRatio, 1.6)`（移动端 1.25）；帧仅在索引变化时重绘；`ResizeObserver` 重新计算 backing store；滚动通过 ScrollTrigger 更新，用 rAF 合并同帧多次更新。
- 序列帧：首帧优先解码 → 其余并发 4 预加载；`HTMLImageElement.decode()`；未加载帧回退最近已加载帧；不重复请求。
- 每个场景 `useEffect` 返回清理：`ctx.revert()`、`ScrollTrigger.getAll()` 由 context 管理、移除监听；Lenis 销毁在 SiteMotion。
- `document.fonts.ready`、`load`、延迟 700ms 后 `ScrollTrigger.refresh()`；窗口 resize 由 ScrollTrigger 自行刷新并 `invalidateOnRefresh`。
- `prefers-reduced-motion: reduce`：无 GSAP / 无 Lenis / 无 canvas 序列；poster + 终态文字。

## 5. 验收方法

用 Playwright（headless Chromium）在 `next start` 生产模式逐段采集：p = 0 / 8% / 15% / 30% / 50% / 70% / 85% / 95% / 100% 的截图 + canvas 帧索引 + 标题 transform/opacity + pin 状态；向上滚回 p=30% 核对帧与画面恢复一致；移动端 390×844 全页 0 溢出；reduced-motion 静态可读；控制台 / 网络 0 错误。若首屏仍只像 fade-in / 缩放，继续改，不进入下一阶段。

---

## 实施记录与验收结果（已完成）

执行顺序：检查现状 → 输出方案（本文件）→ **SCENE 01 原型与多轮修复** → 真实浏览器逐段验收 → 扩展其余四场景 → 移动端 / 无障碍 / 性能 → 全页回归。

### 新增设计资产

- 原创相机推进序列：`public/images/sequence/intro/000–059.webp`（1280×720，3.36 MB）、`intro-m/000–035.webp`（800×450，0.50 MB）、`intro-poster.webp`。同一连续场景（远山剪影、层间雾、光门、浮尘、末帧纸色），按 `zc^depth` 透视推进。
- 原创音频：`public/audio/lingering.mp3`（在线 320 kbps；母带 `releases/lingering-48k-24bit.wav`，48 kHz/24-bit、−19.5 LUFS、真峰 −2.6 dBFS；纯钢琴版 `lingering-pure-piano-48k-24bit.wav`；3 分 01 秒，60 BPM；钢琴 VSO2 采样 + VSO2 大提琴/小提琴弦乐铺底）。

### 实现过程中修复的关键问题

1. **首屏 reveal 残影**：CSS 初始 `translateY(118%)` 被 GSAP 解析为基础位移，动画结束后字仍停在遮罩外 → CSS 只保留 `opacity: 0`，transform 全部交给 GSAP。
2. **序列帧不随 scrub 补间 / 反向滞后**：最初只在 ScrollTrigger `onUpdate` 重绘，scrub 补间期间不触发 → 改为 `tl.eventCallback("onUpdate")` 读取 `tl.progress()`，rAF 合并重绘；逐点核对帧索引 = `round(progress × (total−1))`，反向回到 35% 时恢复帧 21。
3. **遮罩裁切 text-shadow 出现矩形色块**：字形大阴影被 `overflow: hidden` 字框裁切 → 移到外层 `.intro-figure` / `.intro-sign` 的 `filter: drop-shadow()`。
4. **About 移动端图框宽度塌陷**：绝对定位 `left/right + width:auto` 在 flex 祖先下宽度计算为 0 → 显式 `left: 8vw; width: 84vw; right: auto`。
5. **减弱动效下懒加载导致布局位移**：项目图未加载时高度为 0 → 固定 `height: 56svh; width: 100%` 与 `align-items: stretch`，`docH` 加载前后一致（10809 px）。
6. **旧首页样式表重名冲突**：旧 `about.css / music.css / responsive-*.css` 与新场景类名冲突 → 移除旧首页样式与组件，详情页所需响应式规则迁移到 `detail.css`，头部规则迁到 `header.css`。
7. 其他：签名椭圆暗晕改为字形投影；移动端标题退让终点改到左上暗区；画廊移动端 `width:auto; max-width:100%` 恢复原生触摸横滑。

### 验收数据（生产构建，Playwright + Chromium）

- 桌面 1440×900 / 1920×1080：五场景 pin 位置与节拍全部命中（`#about` 4680、`#visuals` 8820、画廊 12420、`#craft` 15660、`.projects` 19620、`#ending` 23220，`docH 25830`），各采样点帧索引 0→59 与进度一致，反向恢复，0 溢出，0 报错。
- 移动端 390×844：重新编排定点 `intro 0 / about 3545 / visuals 6921 / gallery / craft 10367 / projects 13574 / ending 16443`，`docH 18637`，全采样 0 溢出；画廊 `clientWidth 390 / scrollWidth 1674` 可触摸横滑（`scroll-snap-type: x mandatory`）。
- 平板 820×1180：`docH 30433`，12 个采样点最大横向溢出 0。
- 减弱动效：`pinSpacers 0`，序列请求 1（仅 poster），`docH 10809` 稳定；五场景静态版面截图核对可读无重叠。
- 音频：`paused → false`、`currentTime 1.67s`、`aria-pressed true`、进度文字 `0:01 / 0:28`、Canvas 实际绘制；再次点击暂停；拖动进度到 12s 后 `currentTime = 12`。
- 导航锚点：点击「影像」→ 8818（目标 8820）；「余韵」→ 23219（目标 23220）。
- 详情页 `/works/landscape-in-mist/`（桌面 / 移动）与 404：正常、0 溢出、0 报错。
- 静态导出子路径模式（`/kuangdan`）通过：HTML、`audio()`、序列帧均带前缀。

### 未完成 / 待用户决策

- 新版本尚未推送到 GitHub Pages（线上仍是之前的 v2 深色版），本地已提交并打标签 `v3-cinematic-scroll`；确认后即可推送并由 Actions 自动部署。
- 真实邮箱、作品、音乐、随笔等待用户提供；占位内容清单见 README 第八节。

---

## v4 更新记录（个人资料整合 + 背景清晰度）

- 内容：`lib/site.ts` 按提供的个人资料重写（定位、签名、四个方向、器材、作品说明）；`lib/works.ts` 重组为 8 条：visuals 2 条明确标注为占位视觉；music 4 条（夏间小事 / 雨未落 / 慢了七分钟 / 余响）；projects 2 条（作文描摹工作台 / 留白预留位）；详情页新增外部链接列表。
- 背景：序列帧升级 2560×1440 与 1080×1920 竖屏，山脊细节与纹理增强，`finish()` unsharp + 抖动；静态图 `save()` 加入 unsharp、抖动、4:4:4；全局 `.site-grain` 颗粒层消除暗部条带；画布 DPR 上限 1.8 / 2。
- 隐私：联系方式保持占位，真实邮箱 / 微信 / 社交账号待确认后启用。

- 联系方式确认（2026-12-20）：数据全部保存在 `lib/site.ts`；展示收敛为——页头 / 结尾只保留主邮箱 `nickzou2011@163.com`，第二邮箱、微信 `DinosourEgg` 与 GitHub / Bilibili / 网易云音乐收进移动端菜单底部。
- 音乐音色（2026-12-20）：《余响》由纯加法合成钢琴改为 **VSO2 Piano 真实采样**（Versilian Studios，CC-BY 3.0，via nbrosowsky/tonejs-instruments）离线回放；`gen_music_sampled.py` 实现采样映射、力度→增益 + 低通亮度、制音释放、人性化抖动、卷积混响与轻铺底；响度 I −19.6 LUFS / LRA 7.5 LU / 真峰 −1.3 dBFS；作品封面同步按新音频重新生成。
- 铺底混音（2026-12-20）：主版本提高合成铺底存在感——带通 75–2100 Hz、新增 4 次泛音与慢速漂移、RMS 提到主钢琴的 34%（约 −9.4 dB）；保留纯钢琴版 `lingering-pure.mp3` 并在作品详情页做「版本对照」。
- 发行级重制（2026-12-20）：钢琴 VSO2 采样；铺底改为 VSO2 大提琴/小提琴真实采样（每音 3 条微失谐声部、慢速起伏、立体声分布，70–4200 Hz 带通，RMS 为主钢琴的 45%）；修正弱奏过暗（低通改为 640 Hz–16.2 kHz 映射）；卷积混响 + 4.8–11.6 kHz 空气提升 + 轻饱和；EBU R128 loudnorm 两遍处理到 −14 LUFS / TP −1.0 dBTP；输出 48 kHz/24-bit WAV 与 320 kbps MP3；纯钢琴版同标准输出。
- 空间化混音（2026-12-21）：钢琴总线加入存在感提升（2.6 kHz +3.2 dB）、开放的 3.6 kHz 高架（+5.5 dB）、并行奇次谐波激励（1.5 kHz 以上）、哈斯左右交叉（11/14 ms）与更亮的一阶低通；弦乐铺底降至主钢琴 31% RMS，带通 85–3200 Hz、M/S 侧声道 ×1.9 并带慢速反向漂移；钢琴走短而亮的厅 + 近距离早期反射 + 附点八分乒乓延迟（0.5 s L / 0.625 s R，反馈 0.33），弦乐走 3.4 s 长暗空间（湿声约 0.48）；母带 M/S：125 Hz 以下单声道、250 Hz 以上侧声道逐渐 +3 dB；实测中频段 1–4 kHz 相对提升 +4.1 dB、4–10 kHz +13 dB（相比旧主版本纯钢琴）、10–16 kHz +20 dB，整体 L/R 相关度 0.905→0.801，Side/Mid −12.5→−9.3 dB，单声道折叠损失 −0.5 dB；-13.9 LUFS / LRA 5.1 / 真峰 −1.0 dBTP。
- 收敛处理（2026-12-22）：上一版偏亮偏响偏硬（−13.9 LUFS、LRA 5.1、总线压缩 1.9:1、母带 tanh 饱和、较重的谐波激励与叠加高架）。本版撤回总线压缩与母带饱和、激励降至 0.045 并软化驱动、二段均衡下调（2.6 kHz +1.4 dB、3.8 kHz 高架 +3.8 dB、母带 2.8 kHz +0.3 dB / 6.5 kHz +1.2 dB / 空气感 +0.9 dB），侧声道提升 0.42→0.36；响度目标降到 −16 LUFS 并放宽 LRA 目标至 12；实测 −15.9 LUFS、LRA 6.7 LU、A1 段 0.25 s RMS 动态跨度 6.1→8.9 dB，L/R 相关度 0.801（空间感保留），4–10 kHz 回到 −40.3 dB、10–16 kHz −60.7 dB（介于原版与过亮版之间）。
- 降响度留动态（2026-12-26）：响度目标由 −16 再降到 −18 LUFS（LRA 目标 14），峰值归一化留出余量（主版 −2.2 dBFS / 纯钢琴 −1.0 dBFS），EBU R128 过程不再触发任何限幅；实测主版 −18.0 LUFS、LRA 6.7 LU、侧声道/相关度保持 0.801，A1 段 0.25 s RMS 动态跨度 8.9 dB、引子 10.5 dB、尾声 10.9 dB。
- 干净动态母带（2026-12-26）：移除谐波激励（非线性会产生颗粒与混叠）、哈斯交叉（梳状滤波）与近距离反射室（只会糊），拉低混响比例（钢琴湿声 28%、弦乐 44%）；高频只靠线性 4.2 kHz 搁架 +4.6 dB 与极轻 2.6 kHz +0.9 dB；空间来自厅堂混响的左右去相关（交叉 20%）、乒乓延迟 16% 与弦乐 M/S 1.95；母带取消 loudnorm 动态处理，改为纯线性增益到 −19.5 LUFS（−1.31 dB），实测 −19.5 LUFS / LRA 7.0 LU（原 6.7）/ TP −2.6 dBFS，左右相关度 0.891、S-M −12.2 dB；音频 URL 增加 ?v=7 以绕过浏览器与 CDN 缓存。
- 作品更名（2026-12-26）：《未完成的回声 / Echoes, Unfinished》正式更名为 **《余响 / Lingering》**；slug `echoes-unfinished` → `lingering`，作品图 `work-echoes-*` → `work-lingering-*`，音频 `lingering.mp3` / `lingering-pure.mp3`（320 kbps，ID3 title/album 更新为余响），母带 `lingering-48k-24bit.wav` / `lingering-pure-piano-48k-24bit.wav`；旧地址 `app/works/echoes-unfinished/page.tsx` 保留为 meta refresh 跳转到 `/works/lingering/`，并设 noindex 与 canonical 指向新页。
- 署名更正（2026-12-26）：按 tonejs-instruments 的 sample-source-info.txt 核对，钢琴、小提琴为 VSO2（Versilian Studios），大提琴为 Freesound #12408（flcellogrl），均为 CC-BY 3.0；站点文案与脚本注释已同步更正。
- 真实摄影补入（2026-12-27）：从用户自选素材中采用 8 张真实照片——`work-mist-1/2/3.jpg`（山谷雪峰云海 / 河滩层山 / 雾中湖与枯树）、`work-city-1/2/3.jpg`（蓝调伞巷 / 江岸城市夜景 / 夜间高架车流）、`about.jpg`（旧电视墙 4:5 裁切）、`about-tea.jpg`（青花盖碗与茶汤 4:5 裁切，用于 About FIG.04 替代原乐谱抽象图）；两条 visuals 作品改写为真实摄影条目（标题、媒介、简介、正文、图注、alt 全部对应实际画面，年份保留 “—”，状态「已完成 · 摄影 · 三幅」）；旧抽象 `work-city-2.jpg` 另存为 `placeholder-motion.jpg`，供画廊 MOTION 方向卡继续占位；AERIAL/POST 卡片与作文描摹工作台截图仍待真实素材。VISUALS 场景去掉全部 PLACEHOLDER 字样，加强左侧遮罩（0.42→0.70）与文字阴影提升亮背景上的可读性；About FIGURES 与 `site.about.portrait` 图注同步更新。390 / 820 宽度全页复测 0 溢出、0 破图、0 报错。
- 2027-01-01：主站素材与方向更新——按要求移除影像画廊 POST / 后期 方向卡，同步删除全站「后期」文案（About 方向、VISUALS strap、器材清单）；AERIAL 方向卡换为本人航拍 `work-aerial-1.jpg`（盐湖之心，DJI_0035 方裁）、`work-aerial-2.jpg`（花田公路，DJI_0062 4:5 裁切），音乐章节背景换为 `work-aerial-3.jpg`（DJI_0034 16:10 裁切）；作文描摹工作台三张配图由抽象概念图替换为真实素材——工作台界面截图 `work-essay-1.jpg`、PDF 渲染的 A3 答题卡 `work-essay-2.jpg`、答题卡左栏细节 `work-essay-3.jpg`，并更新 alt、图注、note 与封面说明；仅 MOTION 方向卡仍使用 `placeholder-motion.jpg` 占位，等待真实动态影像静帧。
- 2027-01-02：音乐内容按网易云音乐人「霖」(id 95802140) 专辑信息全面核对并扩展——新增 `lib/discography.ts`（9 张专辑 / 22 首曲目 / 发行日期 / 封面 / 链接）与静态页 `/music/`（Discography 所有专辑，摄影棚式专辑行：方形封面、曲目表、网易云链接、关联创作手记）；9 张封面（800×800）由网易云 CDN 下载存入 `public/images/albums/`。MUSIC 场景右上角由纸面乐谱卡改为最新专辑《A DAY IN UNISON》封面，链接列表加入「ALL 全部专辑 · Discography 09」；平板（768–1023）以文字胶囊入口、手机端仅保留「全部专辑」单行入口，避免与封面/播放器重叠。`lib/works.ts` 中《夏间小事》《雨未落》《余响》更新为已发行 Single（2026.08.09 / 2026.10.06 / 2026.12.20）并补专辑与单曲链接，《慢了七分钟》标注网易云暂无收录；sitemap 加入 `/music/`。
- 2027-01-02：About 第四张图卡 FIG. 05「网格，代码与秩序 / GRID」由程序生成的透视网格占位图换为高对比建筑摄影（清水混凝土窗格 + 玻璃幕墙格栅，用户提供的 AI 生成图），暖调分级后 2× 放大输出 `public/images/fig-grid.jpg`（2244×2804），并更新 alt；同一文件用于结尾的全屏展开。原 `work-grid-1/2/3.jpg` 仅保留给「留白」占位项目。
- 2027-01-02：AI 概念视觉批量接入——① 作文描摹工作台：新增 `work-essay-promo-1.jpg`（晨光下三栏方格答题卡静物，1920×1280）作封面、`work-essay-promo-2.jpg`（赭色笔痕微距，1600×1067）入图集，真实截图与 A3 答题卡仍在图集（02、04），note 注明哪些是 AI 概念视觉；② 《慢了七分钟》：`work-seven-clock-1/2/3.jpg`（黄铜闹钟概念封面、台灯版、表盘微距）替换原抽象图，封面加 `coverPos: "50% 13%"` 以便宽幅封面框正确取景；③ 影像画廊 MOTION 卡换为 `work-motion-1.jpg`（雨后街口光轨），图注改为「MOTION — 动态影像 · 概念视觉」；④ 主站分享封面 `og.jpg` 重做（暮色群山 · 极简字幕式排版，1200×630）；⑤ 代码：`WorkImage.ratio?`（详情页图集逐图比例）、`Work.coverPos?` 与 `Frame.objectPosition?`（封面裁切焦点）。
- 2027-01-02：三首已发行单曲的手记详情页配图换为 AI 概念视觉图组（按「主视觉 3:2 + 配图 4:3 / 4:5」提示词生成共 9 张）——夏间小事（窗台/汽水瓶/巷口自行车）、雨未落（雨前旧窗/雨珠/空巷路灯）、余响（暮色琴房/琴键/空房间），分别覆盖 `work-{summer,rain,lingering}-1/2/3.jpg`（1920×1280、1600×1200、1400×1750 JPEG），同步更新 coverAlt、图注、alt 与 note（注明「AI 生成的概念视觉，并非网易云官方封面」）；网易云官方专辑封面仍只用于 `/music/` 专辑页。旧的抽象生成图归档于 `backup-before-music-art-2027`。
- 2027-01-02：首屏序列帧整体换新——原程序绘制的褐色调山脊（muddy、发虚）替换为两张 AI 关键帧（远景 A：层叠山脊与一线天光；推近 B：山脊退到两侧、暖光更近），竖屏同样 A/B 两张（1080×1920）。新增 `tools/gen_intro_sequence_v2.py`：远→近缓融 + 缓推镜头（1.0→1.075/1.06）+ 起始曝光 0.11→1（保持暗场起手）+ 末段 20% 泛白到纸色 #EBE6DA（与 `.intro-veil` 衔接）+ 细抖动防色带；生成 `intro/000–059.webp`（2560×1440，总计 1.6 MB）与 `intro-m/000–035.webp`（1080×1920，0.6 MB）；`intro-poster.webp` 改为序列中段（t=0.42）画面作减弱动效/加载失败兜底。旧帧归档于 `backup-before-intro-v2`。
- 2027-01-02：首屏序列再升级——用用户提供的 60 步 GPT 推镜图组（`mtn60/16x9` 1536×1024 ×60、`mtn60/9x16` 1024×1536 ×60）替换上一版 A/B 双关键帧渐融（用户反馈叠化不自然）。`tools/gen_intro_sequence_v3.py`：16:9 裁自 3:2（去上下各 80px）、9:16 裁自 2:3（去左右各 80px），Lanczos 放大到 2560×1440 / 1080×1920 + 轻锐化；统一曝光曲线 13→98（前 42% 提升、此后保持，SAT 1.03 保色不偏灰）；末段 20% 泛白到纸色 #EBE6DA 接页面白幕；细抖动防色带。桌面 60 帧 1.76 MB，手机 36 帧 0.50 MB，海报取 t=0.42（第 26 步）。桌面/手机/减弱动效实测通过。
- 2027-01-02：第二个 project 位（原「留白 / open-slot」）暂由 **A NEW CHAPTER.**（/newyear/ 新年站）占用：`lib/works.ts` 新增 `a-new-chapter-2027` 条目（Projects 类，标题 A NEW CHAPTER. / 副题 2027 Interactive New Year Experience，年份 2027，外链 旷淡.xyz/newyear/ 与仓库 newyear/），五张真实站点截图（入口 16:9 作封面去掉了被卡片裁断的边角小字；倒计时 / 2027 / 许愿 / 结尾为 1200×900 4:3 截图，图框 ratio 设 16/10 以免 8% 视差内扩裁字）存 `work-newyear-1..5.jpg`；详情页用 `data-work` 属性 + 移动端 CSS 让 16:9 封面按原比例显示（不裁 2026）。同步 `lib/site.ts` works.lead、About 项目方向与 works 分类 lead 文案；删除 open-slot 条目（图片保留）。
- 2027-01-02：《A New Chapter》重做为《余响 / Lingering》的同系列姊妹曲（v2）：改成 G 大调、72 BPM、56 小节，和声 I–V6–vi–IV，副歌整调上行 A 大调（与《余响》的 A 小调 60 BPM i–VI–III–VII 七和弦循环明显区分）；引子改为钢琴独奏、B 段与高潮加入小提琴长音对位，高潮十六分分解 + 八度齐奏；−19.5 LUFS（LRA 7.7，峰值 −3.4 dBFS）线性母带，48k/24-bit 与 96k/24-bit WAV、320 kbps MP3（ID3：album=In Its Own Time，track=2/2）；总长 3:16。脚本 `tools/gen_new_chapter_v2.py`；新年站 `newyear/public/audio/a-new-chapter.mp3` 替换、`MusicPlayer` 时长回退 228→196、README 更新；主站 `public/audio/a-new-chapter.mp3` 同步一份；发行信息表 `releases/a-new-chapter-release-info.md`。旧版母带备份于 `backup-before-new-chapter-v2`。
