# 旷淡 · Personal Space

> 旷而不远，淡而有味。

一个以「克制、留白、秩序、纵深」为核心的个人作品主页：暖白纸面、墨色文字、赤陶色点缀，五个章节（Hero / About / Works / Notes / Contact）以多层视差、滚动叙事与细微交互串联。

## 技术栈

| 层 | 选型 |
| --- | --- |
| 框架 | Next.js 15（App Router，静态生成 SSG）+ React 19 + TypeScript 5.9（strict） |
| 样式 | 原生 CSS 设计 token + 模块化样式表（`app/globals.css` + `app/styles/*.css`），无 CSS 框架 |
| 动效 | GSAP 3 + ScrollTrigger（滚动 scrub / reveal / 横向滚动）、Lenis（平滑滚动） |
| 图片 | `next/image`（AVIF / WebP、`sizes`、lazy loading）+ sharp |
| 字体 | `@fontsource-variable` 自托管变量字体：Inter、Cormorant Garamond、Noto Serif SC、Noto Sans SC（无外部字体请求） |
| SEO | Metadata API、Open Graph / Twitter 卡片、`sitemap.ts`、`robots.ts`、语义化标题层级 |

## 页面结构

- `/` 首页
  - **01 Hero**：近全屏，「旷淡」巨型标题（一实一描边）、签名、三层摄影素材、鼠标视差、滚动缩放淡出、SCROLL 提示。
  - **02 About**：编辑式非对称 12 栏网格，巨型描边字、自述、四个创作方向、竖幅肖像（sticky）。
  - **03 Works**：VISUALS / MUSIC / PROJECTS 三个分类，左侧 sticky 分类标题 + 右侧错位作品卡片（6 个条目）；分类之后接一段 **横向滚动叙事**（5 帧画廊，仅桌面且未开启 reduced-motion 时启用）。
  - **04 Notes**：深色章节，先是一段全幅图像引言，再是以独立出版物版式排布的随笔列表；目前为空状态。
  - **05 Contact**：*Everything leaves a trace.* 收束、邮件链接、版权与卷号。
- `/works/[slug]` 作品详情页（6 个静态页）：刊头信息、封面、导语、正文、旁注（音乐条目可带 `<audio>`）、交替画廊、引语、上/下一件。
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
npm run typecheck  # 可选：TypeScript 严格检查
```

可选环境变量（复制 `.env.example` 为 `.env.local`）：

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

未设置时 canonical / sitemap / OG 地址回退为 `http://localhost:3000`，上线前请务必设置。

## 目录结构

```
app/
  layout.tsx            全局 metadata、字体、噪点与跳转链接
  page.tsx              首页：五个章节组件
  globals.css           设计 token、reset、排版基础
  styles/               按章节/设备拆分的样式表
  works/[slug]/         作品详情页（generateStaticParams）
  notes/[slug]/         随笔详情页
components/             Hero / About / Works / HorizontalFrames / Notes / Contact /
                        Header / Cursor / SiteMotion / Frame / SectionHead
lib/
  site.ts               全站文案与站点信息
  works.ts              作品数据与查询函数
  notes.ts              随笔数据（目前为空）
  gsap.ts               GSAP + ScrollTrigger 注册
public/images/          24 张原创程序生成抽象影像（7.7 MB）
```

## 内容维护

所有可编辑内容集中在 `lib/`，无需改动组件：

- **站点信息**：`lib/site.ts` — 名称、签名、简介、About 文案、四个方向、Contact 文案、年份与卷号。
- **作品**：`lib/works.ts` — `works` 数组。每个条目包含 `slug / category / title / titleEn / year / medium / summary / lead / body / note / quote / cover / coverAlt / ratio / images / status` 等；`category` 取 `"visuals" | "music" | "projects"`。新增条目后自动出现在首页对应分类、详情页、上下一件导航与 sitemap。
  - 音乐条目可加 `audio: "/audio/xxx.mp3"`（文件放入 `public/audio/`），详情页会自动渲染原生 `<audio controls>` 试听控件。
- **随笔**：`lib/notes.ts` — 往 `notes` 数组添加 `{ slug, title, date, excerpt, body: string[] }`，首页 Notes 区由空状态自动切换为列表，并生成 `/notes/<slug>`。
- **图片**：替换 `public/images/` 下同名文件即可，或在数据中改 `src`。详情页封面与画廊使用 `Frame` 的 `aspect` 比例。

## 视差与动效系统

| 效果 | 实现 | 位置 |
| --- | --- | --- |
| 鼠标多层视差 | 桌面 `pointermove` 写入 `--mx/--my`，各元素按 `--depth`（正负不同方向）做 `translate3d`，以 CSS `transition` 平滑 | `Hero.tsx`、`hero.css` |
| 首屏滚动缩放淡出 | ScrollTrigger `scrub` 时间轴：背景 `scale 1→1.12`、巨型标题上移并淡至 0.08、前后景框反向位移、签名与顶栏淡出 | `Hero.tsx` |
| 通用滚动视差 | `data-parallax="N"` 属性驱动，`yPercent` 依 N 大小做正负偏移并 `scrub`，作用于封面、画廊、肖像与作品卡片 | `SiteMotion.tsx`、`Frame.tsx` |
| 文字遮罩揭示 | `data-reveal="rise"` 遮罩升起、`data-reveal="mask"` clip-path 揭开、`data-reveal` 上浮淡入；皆 once，触点 top 86% | `SiteMotion.tsx` |
| 横向滚动叙事 | 300vh 容器 + `position: sticky` 100svh，`gsap.matchMedia`（≥900px 且非 reduced-motion）把 5 帧轨道横向平移，底部进度条 `scaleX` 同步 | `HorizontalFrames.tsx`、`frames.css` |
| 章节过渡 | 深浅底色切换（暖白 → 墨色 → 暖白）、全幅图像引言、`clip-path` 封面与遮罩标题、前后景反向位移 | `Notes.tsx`、`notes.css` |
| 自定义光标 | 仅 `pointer: fine` 且非 reduced-motion 的桌面启用：小点即时跟随 + 圆环 rAF lerp（0.16），`mix-blend-mode: difference`，悬停作品时放大并显示 VIEW | `Cursor.tsx`、`cursor.css` |
| 平滑滚动 | Lenis（`lerp 0.1`、`autoRaf`），锚点导航平滑滚动并修正 header 偏移 | `SiteMotion.tsx` |
| 移动端降级 | `frames` 变成原生横向 `scroll-snap` 画廊；鼠标视差与自定义光标不启用；字号、间距、布局按移动端重新设计（非压缩桌面版） | `responsive-mobile*.css`、`a11y.css` |
| 无障碍 | `prefers-reduced-motion` 全套降级：GSAP 不建立、Lenis 不启用、reveal 直接可见、横向区退化为静态布局；另有 skip-link、焦点样式、`aria-*` 选单、语义化标签 | `a11y.css`、`SiteMotion.tsx` |

性能取舍：动画只改 `transform` / `opacity` / `clip-path`；ScrollTrigger 的 scrub 由 GSAP 统一在 tick 调度；鼠标写入用 rAF 节流；首屏主图 `priority`，其余 lazy；字体自托管、图片自动 AVIF/WebP。

## 部署

**Vercel（推荐）**

1. 推送到 GitHub，Import 到 Vercel，框架自动识别 Next.js，无需改配置。
2. 环境变量设置 `NEXT_PUBLIC_SITE_URL=https://your-domain.com`。
3. 构建命令 `npm run build`，输出 `.next`。

**任意 Node 服务器 / 容器**

```bash
npm ci
npm run build
NEXT_PUBLIC_SITE_URL=https://your-domain.com npm run start   # 默认 3000，可用 -p 改端口
```

前面挂 Nginx / Caddy 反向代理并终止 HTTPS。`sharp` 会随 `npm ci` 安装用于图片优化；若平台无 glibc 或需最小镜像，可基于 `node:20-slim` 并只复制 `.next`、`public`、`node_modules`、`package.json`。

**静态托管（Netlify / Cloudflare Pages / OSS 等）**

本项目全部页面可静态生成。在 `next.config.ts` 加 `output: "export"` 并设 `images.unoptimized: true`（导出模式不支持内置图片优化）后 `npm run build`，把 `out/` 目录作为静态站点发布。注意此模式下 `next/image` 不再生成 AVIF/WebP，需自行预压缩图片或使用外部图片 CDN。

上线检查：`NEXT_PUBLIC_SITE_URL` 已设置、`robots.txt` 中 sitemap 域名正确、`og.jpg` 可公开访问。

## 待补充的个人信息与素材

目前所有图片为程序生成的原创抽象占位图（无版权风险，可长期保留，但建议替换为真实作品）；文字为可编辑占位内容：

1. **联系邮箱**：`lib/site.ts` 的 `email: "hello@example.com"` 需换成真实邮箱（影响 Contact 区 mailto）。
2. **署名与年份**：`site.name`、`site.year`、`contact.legal` 中的 `© 2026 旷淡`，如需英文名请同步 `nameEn`。
3. **About 自述**：三句自我介绍与四个方向描述均为代笔草稿，请按真实情况修改；未编造任何经历、奖项或职位，如需加入履历请自行补充。
4. **6 个作品**：`lib/works.ts` 中的标题、年份、介绍、图组均为占位（`landscape-in-mist`、`city-breathing`、`room-before-rain`、`april-on-paper`、`negative-space`、`parallax-study`），请替换为真实作品或删除不需要的条目；替换 `public/images/work-*.jpg` 为真实作品图。
5. **音乐音频**：两个 MUSIC 条目尚未有音频文件，在条目中加入 `audio: "/audio/xxx.mp3"` 并把文件放到 `public/audio/` 即可开启试听；目前详情页旁注已标注「音频待补充」。
6. **随笔文章**：`lib/notes.ts` 为空，添加文章后自动生成 `/notes/<slug>`；如需文章封面图，可按 `works` 的 `cover` 结构扩展。
7. **社交链接**：按设计要求未堆砌图标，如需要可在 Contact 区补充一两条文字链接。
8. **部署域名**：环境变量 `NEXT_PUBLIC_SITE_URL`。
