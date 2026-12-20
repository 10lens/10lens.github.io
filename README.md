# 旷淡 · Personal Space

> 旷而不远，淡而有味。

以 **Swiss Minimalism × Dark Cinematic × Editorial Design** 为方向的个人作品主页：瑞士式的网格、字阶与细线负责秩序；电影式的光影、景深、胶片颗粒与滚动叙事负责氛围。深石墨与暖白两种章节语言交替出现，整页被编排成一次连续的空间穿行。

## 技术栈

| 层 | 选型 |
| --- | --- |
| 框架 | Next.js 15（App Router，静态生成 SSG）+ React 19 + TypeScript 5.9（strict） |
| 样式 | 原生 CSS 设计令牌 + 按章节拆分的样式表（`app/globals.css` + `app/styles/*.css`），无 CSS 框架 |
| 动效 | GSAP 3 + ScrollTrigger（scrub 时间轴、pin、横向滚动、clip-path 揭示）+ Lenis（平滑滚动） |
| 图片 | `next/image`（AVIF / WebP、`sizes`、按需加载）+ sharp；25 张原创程序生成影像 |
| 字体 | `@fontsource-variable` 自托管变量字体：Inter、Cormorant Garamond、Noto Serif SC、Noto Sans SC |
| SEO | Metadata API、Open Graph / Twitter 卡片、`sitemap.ts`、`robots.ts`、语义化标题层级 |

## 章节结构与色彩叙事

首页按「深 → 浅 → 深 → 深褐 → 浅 → 浅 → 深」编排，每一章都有可辨识的核心动态：

| 序号 | 章节 | 底色 | 核心动态 |
| --- | --- | --- | --- |
| 01 | HERO 首屏 | 深石墨 `#0d0c0b` | 四层视差：背景缓慢缩放位移，卡片、环形几何、巨型标题按不同速度运动并淡出 |
| 02 | PORTAL 过渡 | 深石墨 → 暖白 | 全屏图片揭示：小幅取景框在滚动中展开铺满视口，随后纸色覆盖进入下一章 |
| 02 | ABOUT 关于 | 暖白 `#ebe6da` | 编辑式 12 栏非对称排版、描边大字视差、行遮罩升起、竖幅肖像 sticky + 视差 |
| 03 | VISUALS 摄影与影像 | 深黑 `#0d0c0b` | 固定章节横向浏览：5 幅画框（2 个作品卡片 + 3 张图版）横移，图片内部反向视差，巨型描边字慢速位移 |
| 04 | MUSIC 音乐与编曲 | 深褐 `#15100c` | 固定章节滚动叙事：纸面乐谱入场扶正、暗色光轨擦除进入、叙述句起伏、两条作品链接依次出现 |
| 05 | PROJECTS 项目 | 暖白 `#ebe6da` | 错位卡片、图片遮罩揭示、内层视差 |
| 06 | NOTES 随笔 | 暖灰纸 `#e3ded1` | 独立出版物版式；当前为空状态，添加文章后自动成列 |
| 07 | CONTACT 联系 | 深黑 `#0d0c0b` | 影像收束（主视觉作背景）+ 巨型斜体背景字视差 + 大标题揭幕 |

在 PROJECTS 与 NOTES 之间还有一段 **INTERLUDE 分层影像过渡**：三张全幅影像依次擦除（浅色墙面 → 雾山 → 夜间光斑），叠加「留白不是空无，是让目光有地方停靠。」，最后以纸色覆盖衔接随笔章节。

- `/works/[slug]` 作品详情页（6 个静态页）：暗色刊头、封面揭示、导语、正文、旁注（音乐条目预留 `<audio>`）、交替画廊、引语、上一件/下一件。
- `/notes/[slug]` 随笔详情页（有文章时自动生成）。
- `not-found`、`icon.svg`、`sitemap.xml`、`robots.txt`。

## 本地运行

要求 Node.js 20+。

```bash
npm install
npm run dev        # http://localhost:3000
```

生产构建：

```bash
npm run build
npm run start      # http://localhost:3000
npm run typecheck  # TypeScript 严格检查
```

可选环境变量（复制 `.env.example` 为 `.env.local`）：

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

未设置时 canonical / sitemap / OG 地址回退为 `http://localhost:3000`，上线前务必设置。

## 目录结构

```
app/
  layout.tsx            全局 metadata、字体与全局组件
  page.tsx              首页九段式编排：Hero → Portal → About → Visuals → Music → Projects → Interlude → Notes → Contact
  globals.css           设计令牌、章节色彩上下文、reset 与共享工具类
  styles/               按章节与设备拆分的样式表
  works/[slug]/         作品详情页（generateStaticParams）
  notes/[slug]/         随笔详情页
components/             Hero / Portal / About / Visuals / Music / Projects / Interlude /
                        Notes / Contact / Header / Cursor / SiteMotion / Frame / SectionHead
lib/
  site.ts               全站文案与站点信息
  works.ts              作品数据与查询函数
  notes.ts              随笔数据（目前为空）
  gsap.ts               GSAP + ScrollTrigger 注册
public/images/          25 张原创程序生成影像（约 8.2 MB）
```

## 内容维护

所有可编辑内容集中在 `lib/`，无需改动组件：

- **站点信息**：`lib/site.ts` — 名称、签名、简介、About 文案、四个方向、音乐章节导语、过渡章节引言、Contact 文案、年份与卷号。
- **作品**：`lib/works.ts` — `works` 数组，每个条目包含 `slug / category / title / titleEn / year / medium / summary / lead / body / note / quote / cover / coverAlt / ratio / images / status`；`category` 取 `"visuals" | "music" | "projects"`。新增条目后自动出现在对应章节、详情页、上下一件导航与 sitemap。首页 VISUALS 横移队列由 `visuals` 分类前两个条目及其图组拼成；MUSIC 叙事区的两条链接取自 `music` 分类；PROJECTS 卡片取自 `projects` 分类。
  - 音乐条目可加 `audio: "/audio/xxx.mp3"`（文件放入 `public/audio/`），详情页自动渲染 `<audio controls>` 试听控件。
- **随笔**：`lib/notes.ts` — 往 `notes` 数组添加 `{ slug, title, date, excerpt, body: string[] }`，首页 Notes 区由空状态自动切换为列表，并生成 `/notes/<slug>`。
- **图片**：替换 `public/images/` 下同名文件，或在数据中修改 `src`。`next.config.ts` 的 `images.qualities` 仅允许 `70 / 78 / 86`，新增 `quality` 时需同步该列表。

## 视差与动效系统

| 效果 | 实现 | 位置 |
| --- | --- | --- |
| 全局鼠标深度 | 一个 rAF 引擎在 `:root` 写入 `--mx / --my`，元素按 `data-mouse-depth` 与 `--depth`（正负不同方向）做 `translate3d`；指针停顿后目标值按帧衰减、当前值缓动追随，平滑回归中心 | `SiteMotion.tsx`、`globals.css` |
| 首屏四层视差 | 背景 `scale 1 → 1.16` 缓慢推近；标题上移淡出至 0.03；主图、小图、环形几何反向位移；顶栏、签名、滚动提示依次淡出 | `Hero.tsx`、`hero.css` |
| 全屏图片揭示 | 260vh 的 sticky 章节：`clip-path: inset()` 从 17%/25% 展开至 0，图片内层 `scale 1.35 → 1.04`，文案上浮，末尾纸色覆盖完成明暗交接 | `Portal.tsx`、`portal.css` |
| 固定横向作品展示 | 380vh sticky + 轨迹 `x` 平移；巨型描边 `Visuals` 以不同速度移动形成前后景交错；每张图内部 `xPercent ±speed` 反向视差；底部进度条与滚动进度同步 | `Visuals.tsx`、`visuals.css` |
| 固定滚动叙事 | 330vh sticky + scrub 时间轴：乐谱卡片 `yPercent / rotate / scale` 变化；光轨图 `clip-path` 自上而下擦除；叙述句升起、变暗；两条作品链接依次上浮 | `Music.tsx`、`music.css` |
| 分层影像过渡 | 280vh sticky：三层全幅图依次以 `clip-path` 横向/纵向擦除（内层同步反向缩放），两行引言以遮罩升起，结尾 `--paper-2` 覆盖衔接到 Notes | `Interlude.tsx`、`interlude.css` |
| 通用视差 / 揭幕 | `data-parallax="N"` 驱动封面、肖像、卡片、背景字；`data-reveal="rise / mask / 默认"` 三种进入方式，全部 `once` | `SiteMotion.tsx`、`Frame.tsx` |
| 自定义光标 | 仅精细指针桌面：小点即时跟随 + 圆环 rAF 插值（0.16），`mix-blend-mode: difference`，悬停作品放大并显示 VIEW | `Cursor.tsx`、`cursor.css` |
| 平滑滚动 | Lenis（`lerp 0.1`、`autoRaf`），锚点跳转与浏览器前进/后退均使用原生滚动位置 | `SiteMotion.tsx` |

**运动原则**：每个章节同一时刻只让 2–3 层运动，速度与方向各不相同；scrub 时间轴取代线性动画；每个章节都有一个独立的进入、发展与结束（首屏入场、揭示展开、擦除与纸色收束），不使用无限循环的主叙事动画；持续动画只有滚动提示线与光标圆环。

**性能**：只动画 `transform / opacity / clip-path`；ScrollTrigger 全部 `scrub` 由 GSAP tick 统一调度；鼠标深度用单个 rAF 循环并仅在值变化时写入；首屏图 `priority`，其余按需加载；字体自托管，图片自动输出 AVIF/WebP。

**移动端与无障碍**：`< 1024px` 时 Visuals / Music / Interlude 不使用固定与横向位移，改为按节奏排布的纵向版式，Portal 图片直接全幅显示；鼠标深度与自定义光标不启用；字号、留白与图文比例按移动端重新设定。`prefers-reduced-motion: reduce` 下不启动 GSAP 时间轴与 Lenis，所有固定章节高度归零、容器改为静态，所有内容直接可见（`a11y.css`）。另有 skip-link、`:focus-visible`、`aria-*` 移动菜单与键盘 Escape 关闭。

## 部署

> 完整的 GitHub Pages / Vercel / 服务器部署步骤、压缩包目录结构与排错见 [DEPLOY.md](./DEPLOY.md)。

**GitHub Pages（已内置支持）**：项目自带 `.github/workflows/deploy.yml` 与 `npm run build:pages`（静态导出到 `out/`）。推送到 GitHub 仓库，在 Settings → Pages → Source 选择 **GitHub Actions** 即可自动构建发布；项目站点子路径与站点地址由工作流自动推导（也可用仓库变量 `NEXT_PUBLIC_SITE_URL` / `NEXT_PUBLIC_BASE_PATH` 覆盖）。

**Vercel（推荐）**：推送到 GitHub 后 Import，框架自动识别 Next.js；设置环境变量 `NEXT_PUBLIC_SITE_URL=https://your-domain.com`。

**Node 服务器 / 容器**：`npm ci && npm run build && NEXT_PUBLIC_SITE_URL=... npm run start`（默认 3000），前置 Nginx / Caddy 终止 HTTPS；`sharp` 由 `npm ci` 一并安装用于图片优化。

**静态托管**：在 `next.config.ts` 加 `output: "export"` 并设 `images.unoptimized: true`，把 `out/` 作为静态站点发布（此模式不生成 AVIF/WebP，建议自行预压缩图片或接入图片 CDN）。

上线检查：`NEXT_PUBLIC_SITE_URL` 已设置、`/robots.txt` 中 sitemap 域名正确、`/images/og.jpg` 可公开访问。

## 版本备份

深色电影感改版前的暖白编辑式版本完整保留：

- Git 标签：`v1-light-editorial`（对应提交 `bb699b3`，可用 `git checkout v1-light-editorial` 查看或另建分支恢复）。
- 打包备份：`backups/kuangdan-v1-light-editorial-20261220.tar.gz`（含源码与 24 张原素材，已加入 `.gitignore` 不会被后续提交影响）。
- 发布压缩包：`releases/kuangdan-v1-light-editorial.zip`（备份版）、`releases/kuangdan-v2-dark-cinematic.zip`（当前版，含 GitHub Pages 配置）；zip 内带顶级目录，不含 `node_modules` 与 `.next`。

## 待补充的个人信息与素材

25 张图片均为程序生成的原创抽象占位图（无版权风险，可长期保留，但建议替换为真实作品）；文字为可编辑占位内容：

1. **联系邮箱**：`lib/site.ts` 的 `hello@example.com` → 真实邮箱。
2. **署名 / 年份**：`site.name`、`site.nameEn`、`contact.legal`。
3. **About 自述与四个方向描述**：代笔草稿，未编造经历、奖项或职位，请按真实情况修改。
4. **6 个作品**（`lib/works.ts`）：标题、年份、文案、图组均为占位；替换 `public/images/work-*.jpg` 为真实作品图。注意 VISUALS 横移队列目前使用 `mist-1/2/3`、`city-1/2`，替换时保持相同文件名最省事。
5. **音乐音频**：两个 MUSIC 条目尚无音频，在条目中加入 `audio: "/audio/xxx.mp3"` 并放到 `public/audio/`。
6. **随笔**：`lib/notes.ts` 为空，添加条目即可自动生成列表与详情页。
7. **社交链接**：按设计未堆砌图标，需要时可在 Contact 补充文字链接。
8. **部署域名**：环境变量 `NEXT_PUBLIC_SITE_URL`。
