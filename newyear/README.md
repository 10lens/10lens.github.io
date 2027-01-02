# A NEW CHAPTER. — 2027 Interactive New Year Experience

> 从 2026 的最后一刻，走向 2027 的第一束光。
> 一个以 **2026 → 2027** 为主题的沉浸式单页数字作品，部署在 **旷淡.xyz/newyear/**。

- 线上地址：[https://旷淡.xyz/newyear/](https://xn--fhv19o.xyz/newyear/)（Punycode：`https://xn--fhv19o.xyz/newyear/`）
- 所在仓库：[10lens/10lens.github.io](https://github.com/10lens/10lens.github.io)（公开）
- 部署方式：GitHub Pages + GitHub Actions（根工作流 `.github/workflows/deploy.yml`）
- 构建基线：`VITE_BASE_PATH=/newyear/`，产物合并进根站静态导出目录 `out/newyear/`

---

## 1. 体验结构

| 进度 | 章节 | 内容 |
| --- | --- | --- |
| 00 | The Entrance | 全屏入口 `2026`，月亮与轨道；点击 `ENTER EXPERIENCE` 后才解锁音频并进入 |
| 01 | The Last Moments | 固定全屏湖面反射，`Every ending holds a beginning.`，滚动显现中英文正文 |
| 02 | The Countdown | 本地时区真实倒计时（天 / 时 / 分 / 秒），数字翻页、向心光环；跨年后自动移除 |
| 03 | The New Beginning | 零点银白光效 + Canvas 2D 粒子由中心扩散 + `2027` 自远而近；跨年后首访为静态新年状态，不重放零点动画 |
| 04 | A Message to Everyone | 固定全屏河谷场景，`Make this year yours.` 逐行显现、停留、淡出 |
| 05 | Make a Wish | 完全本地的许愿输入；愿望文字化作彗星融入星空，并只保存在当前浏览器 |
| 06 | A New Chapter | `A NEW CHAPTER.` / 重播 / 分享 / 回到开头；页脚 `DESIGNED FOR THE MOMENTS THAT MATTER. 2026 — 2027` |

全站固定组件：

- 左上：品牌标记 `A NEW CHAPTER.`
- 右上：章节进度 `00 / 07` 与刻度
- 左下：无障碍设置（减少动态效果 / 更高对比度，保存在本机）
- 右下：音乐播放器（播放 / 暂停、进度拖动、音量、静音、曲目状态）
- 页面底部：分享按钮（Web Share API，失败自动降级为复制链接）

### 时间与跨年逻辑

- 目标时间：`new Date(2027, 0, 1, 0, 0, 0, 0).getTime()` —— **访问者设备本地时区** 的 2027-01-01 00:00:00，不使用 `Date.UTC()`、不固定北京时间、不依赖服务器。
- 倒计时每次都从 `Date.now()` 重新计算；页面切到后台或设备休眠后恢复时，通过 `visibilitychange` / `focus` / `pageshow` 立即校准。
- `PRE-NEW-YEAR`（未到本地零点）：显示倒计时与「Almost time.」门槛章节；到达零点时触发**一次**跨年事件（闪光 → 自动滚动至 New Beginning → 粒子与 2027 显现）。
- `NEW-YEAR`（本地已过零点后首次打开）：不渲染倒计时，直接展示静态的新年章节，不重放零点动画，其余章节完整可浏览。
- 若零点时访客仍停在入口封面：先保留这一时刻，待点击 `ENTER EXPERIENCE` 后直接切入 New Beginning 并播放一次粒子高潮。
- 跨年事件用 `celebratedRef` 锁定，只触发一次；`REPLAY EXPERIENCE` 不会重放已用掉的零点事件。

### 许愿隐私

- 愿望只在浏览器内处理：不发送请求、不收集姓名或任何个人信息。
- 仅写入当前设备的 `localStorage`（`anc:wish:2027`）；点击 `MAKE ANOTHER WISH` 即清除。
- 愿望文字会被哈希到一个固定的左上角星空坐标，变成一颗更亮的星；换设备/清除站点数据后不会保留。

---

## 2. 技术栈

- **Vite 8** + **React 19** + **TypeScript 7**（strict）
- **Tailwind CSS 4**（`@tailwindcss/vite`，负责 reset / 工具类 / 主题令牌；电影化场景由与 Tailwind 共用令牌的自定义 CSS 完成）
- **GSAP 3 + ScrollTrigger**：固定场景、scrub 时间轴、图片视差、文字逐行显现与退场
- **Framer Motion**：入口退场、倒计时数字翻牌、音乐/无障碍面板、许愿状态转场与新年显现
- **Lucide React**：图标
- **Howler.js**：单实例音频引擎（懒加载、循环淡入、错误降级）
- **Canvas 2D**：零点光粒子（`CelebrationCanvas`）与许愿星空/彗星（`WishSky`）
- 纯静态前端：无 Next.js 服务端组件、无 API Routes、无 Server Actions、无数据库、无 Vercel 依赖。

### 目录

```
newyear/
├── public/
│   ├── images/        hero / reflection / midnight / message / ending / wish-sky (.webp)
│   ├── audio/         a-new-chapter.mp3（3:16，320 kbps，原创配乐；2027-01-02 重编 v2）
│   ├── fonts/         inter-var.woff2 / inter-italic.woff2
│   ├── icons/         icon-192.png / icon-512.png
│   ├── og-image.webp  1200 × 630 分享封面
│   ├── favicon.svg / favicon.ico / apple-touch-icon.png / site.webmanifest / robots.txt
├── src/
│   ├── components/
│   │   ├── experience/   Experience（总控）, Entrance, Reflection, Countdown,
│   │   │                 NewYear, Message, Wish, Ending
│   │   ├── ui/           MusicPlayer, ProgressIndicator, AccessibilityControls,
│   │   │                 ShareButton, ScrollCue
│   │   └── effects/      CelebrationCanvas, WishSky
│   ├── hooks/            useCountdown, useAudio, useSettings, useReducedMotion
│   ├── lib/              asset, audio, scroll, share, time
│   ├── styles/           globals.css（令牌 / 固定 UI / 入口）, scenes.css（章节 01–06）
│   └── App.tsx / main.tsx
├── index.html         SEO / Open Graph / Twitter Card / 字体预加载
├── vite.config.ts     base = VITE_BASE_PATH || "/newyear/"
├── tsconfig.json
└── package.json / package-lock.json
```

体验状态由 `Experience.tsx` 统一管理：`stage: entrance → entering → live`、`isNewYear`、`celebrateToken`、`chapter`、全局 toast / flash；各章节不维护互相冲突的全局状态。

---

## 3. 本地运行

要求 Node.js ≥ 22（Vite 8 需要 20.19+ / 22.12+）。

```bash
cd newyear
npm ci
npm run dev        # http://localhost:5177/newyear/
```

生产构建与本地预览（模拟 Pages 子路径）：

```bash
npm run typecheck  # tsc --noEmit
npm run build      # tsc --noEmit && vite build → dist/
npm run preview    # http://localhost:4177/newyear/
```

其他常用命令：

```bash
# 若拆分为独立仓库（部署在 https://<user>.github.io/<repo>/）
VITE_BASE_PATH=/<repo>/ npm run build
# 若部署在根域名
VITE_BASE_PATH=/ npm run build
```

> `index.html` 中的 canonical / OG URL、`public/site.webmanifest` 的 `start_url` 与图标、`src/lib/asset.ts` 的 `SITE.url` 目前按 `https://xn--fhv19o.xyz/newyear/` 写死；如更改部署位置，请同步修改这三处。manifest 的图标与 scope 为相对路径，随部署目录自动解析。

---

## 4. 素材说明与替换指南

所有视觉素材都来自**作者本人拍摄的照片**（经裁切、冷银色调色与暗角处理）以及一张程序生成的星空背景，无第三方图库素材。

| 文件 | 尺寸 | 来源 | 用途 |
| --- | --- | --- | --- |
| `images/hero.webp` | 2400 × 1350 | 本人摄影：月面特写（去除相机水印后重新构图，叠加星点与冷色光晕） | Entrance 背景 |
| `images/reflection.webp` | 2400 × 1350 | 本人摄影：山谷湖泊倒影（冷银调色） | Chapter 01 湖面 |
| `images/midnight.webp` | 2400 × 1350 | 本人摄影：山城夜景（压暗、去饱和） | Chapter 02 倒计时背景 |
| `images/message.webp` | 2400 × 1350 | 本人摄影：蓝调时刻的河流与远山（低对比调色） | Chapter 04 背景 |
| `images/ending.webp` | 1440 × 2160 | 本人摄影：蓝调时刻湖畔撑伞静坐的人与对岸灯火 | Chapter 06 右侧/上方竖图 |
| `images/wish-sky.webp` | 2400 × 1350 | 程序生成（numpy/PIL：渐变、银河带、fbm 星云、星点） | Chapter 05 星空底图 |
| `og-image.webp` | 1200 × 630 | HTML + Inter 字体渲染（Hero 月亮 + `A NEW CHAPTER.` 标题） | 社交分享封面 |
| `favicon.svg` / `favicon.ico` / `apple-touch-icon.png` / `icons/*` | 64 / 多尺寸 / 180 / 192 / 512 | 手绘 SVG 标记 | 站点图标 |

替换图片时保持文件名与近似宽高比即可（建议继续用 WebP，宽 2400px 左右，单张 < 350 KB）；替换后执行 `npm run build` 重新生成 `dist/`。图片在 `src/components/experience/*` 与 `src/components/effects/*` 中通过 `asset("images/…")` 引用，不使用根绝对路径。

### 原创配乐《A New Chapter》

- 文件：`public/audio/a-new-chapter.mp3`（3:16，48 kHz，320 kbps，−19.5 LUFS，动态范围 7.7 LU，峰值 −3.4 dBFS，纯线性增益母带；无压缩器 / 限幅器 / 饱和）。
- 编制：钢琴 + 大提琴 / 小提琴弦乐铺底，原创旋律与编曲。**v2（2027-01-02）**是《余响 / Lingering》的同系列姊妹曲（同一张专辑）：G 大调、72 BPM、56 小节，和声走到副歌时整调上行至 A 大调；结构 0:00 引子（钢琴独奏）→ 0:27 A1 主题 → 0:53 A2 变奏 → 1:20 B 段（弦乐对位长音）→ 1:47 A3 高潮（A 大调，八度齐奏 + 十六分分解）→ 2:13 A4 回落 → 2:40 尾声 → 3:07 尾音至 3:16。
- 采样来源（CC-BY 3.0，经 `nbrosowsky/tonejs-instruments`）：
  - 钢琴、小提琴：Versilian Studios Chamber Orchestra 2 (VSO2) — CC-BY 3.0
  - 大提琴：Freesound #12408（作者 flcellogrl）— CC-BY 3.0
- 48 kHz / 24-bit WAV 母带保存在仓库外的 `releases/a-new-chapter-48k-24bit.wav`（不随 Pages 部署）。
- 替换音乐：直接覆盖 `public/audio/a-new-chapter.mp3`。播放器初始时长回退值为 196 秒，实际时长以 Howler `onload` 读取为准；如时长变化较大可同步修改 `MusicPlayer.tsx` 中的 `196`。

### 字体

- 英文：Inter 可变字体（SIL OFL 1.1），自托管于 `public/fonts/`，`index.html` 预加载。
- 中文：系统中文字体栈（PingFang SC / Hiragino Sans GB / Noto Sans SC / Microsoft YaHei），不额外加载数 MB 的中文字体文件。

---

## 5. 部署架构（GitHub Pages）

主站（Next.js 静态导出）与新年站（Vite SPA）位于同一公开仓库，由根目录的工作流 `.github/workflows/deploy.yml` 一次构建、一次发布：

```
push → main
  └─ build job
       ├─ actions/checkout@v7
       ├─ actions/setup-node@v7（Node 22，缓存根与 newyear 两份 lockfile）
       ├─ actions/configure-pages@v6
       ├─ npm ci && npm run build:pages          → out/            （主站）
       ├─ cd newyear && npm ci
       ├─ npm run typecheck                      → 严格 TypeScript 检查
       ├─ VITE_BASE_PATH=/newyear/ npm run build → newyear/dist/
       ├─ cp -R newyear/dist/. out/newyear/ + touch out/.nojekyll
       └─ actions/upload-pages-artifact@v5（path: ./out）
  └─ deploy job
       └─ actions/deploy-pages@v5 → GitHub Pages
```

- 仓库：`10lens/10lens.github.io`，默认分支 `main`，公开仓库。
- Pages Source：**GitHub Actions**（`build_type: workflow`），自定义域名 `xn--fhv19o.xyz`（旷淡.xyz），HTTPS 强制开启。
- 根路径 `/` 仍是原来的个人主页；`/newyear/` 为新年站。
- 无需任何 API Key 或仓库变量；`VITE_BASE_PATH=/newyear/` 已写在工作流中。
- 单页应用，没有前端路由；刷新 `/newyear/` 永远命中 `newyear/index.html`。旧的根站作品页（如 `/works/lingering/`）由 Next 生成的静态目录继续提供。

### 更新与重新部署

```bash
# 修改 newyear/ 下的源码或素材后，在仓库根目录提交并推送即可自动部署
git add newyear .github/workflows/deploy.yml tsconfig.json .gitignore
git commit -m "feat(newyear): ..."
git push origin main
```

- 也可以在 GitHub → Actions → **Deploy to GitHub Pages** → Run workflow 手动触发。
- 查看进度：`gh run list --repo 10lens/10lens.github.io --workflow "Deploy to GitHub Pages"`。
- 发布完成后访问 `https://xn--fhv19o.xyz/newyear/` 验证；必要时在浏览器强制刷新（GitHub Pages 静态资源带内容哈希，HTML 缓存约 10 分钟）。

### 本地验证整个 Pages 产物

```bash
# 在仓库根目录
npm ci && npm run build:pages
cd newyear && npm ci && VITE_BASE_PATH=/newyear/ npm run build && cd ..
mkdir -p out/newyear && cp -R newyear/dist/. out/newyear/ && touch out/.nojekyll
python3 -m http.server 8080 -d out
# 打开 http://localhost:8080/newyear/ 与 http://localhost:8080/
```

---

## 6. 性能与可访问性

- 首屏只依赖入口：字体预加载（约 48 KB）、Hero 图 82 KB、入口 JS/CSS；音乐在点击 `ENTER EXPERIENCE` 后才创建 Howler 实例并按需加载 8.7 MB MP3；其余图片全部 `loading="lazy"`。
- 图片为 WebP（总计约 0.9 MB），无位图字体或第三方脚本；JS 按 `react / motion / scroll / audio / icons` 分包。
- 粒子数量随视口面积缩放（96 / 150 / 230 / 300），DPR 上限 2，按需 30–60 fps；`prefers-reduced-motion` 或无障碍面板开启「Reduce motion」时 Canvas 不运行动画，GSAP 视差全部跳过，数字不翻页，许愿彗星变为直接出现。
- 所有 GSAP 效果均在 `gsap.context()` 中创建并 `revert()`；计时器、rAF、IntersectionObserver、ResizeObserver、事件监听器均在组件卸载时清理。
- 键盘：`Tab` 可遍历全部控件；`Esc` 关闭音乐/无障碍面板；进入体验后按 `M` 可静音/取消静音；入口打开时背景层设置 `inert` 防止焦点穿透。
- 更高对比度模式会提高文字、遮罩与控件边框的对比度，并持久化到 `localStorage`（`anc:prefs:v1`）。

### 已知边界

- 时间以访客设备本地时钟为准（第一版设计约定）；设备时间错误时倒计时也会相应偏移。
- 微信内置浏览器等不支持 Web Share API 的环境会自动复制链接并提示。
- iOS 静音拨片可能使 HTML5 音频静音；页面其他体验不受影响。
- 「跨年时刻」逻辑已用浏览器模拟时钟验证；真实跨年不可重演，因此零点动画只能通过受控时钟回归。
