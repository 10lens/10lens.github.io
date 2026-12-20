# 部署指南（含 GitHub Pages）

本文说明两个版本的压缩包内容、目录结构、本地运行，以及部署到 **GitHub Pages**、Vercel、自有服务器的方法。

## 一、压缩包与目录结构

| 压缩包 | 内容 | 说明 |
| --- | --- | --- |
| `kuangdan-v2-dark-cinematic.zip` | 当前版本（Swiss Minimalism × Dark Cinematic） | 含 GitHub Pages 自动部署配置 |
| `kuangdan-v1-light-editorial.zip` | 改版前暖白编辑式版本（备份） | 不含 Pages 配置，可本地运行或部署 Vercel |

解压后是一个完整的 Next.js 项目文件夹（zip 内已带一层顶级目录），不需要再找子目录：

```
kuangdan-v2-dark-cinematic/
├── .github/
│   └── workflows/
│       └── deploy.yml          GitHub Pages 自动构建与部署
├── app/
│   ├── layout.tsx              全局 metadata、字体、Cursor / SiteMotion / Header
│   ├── page.tsx                首页九段：Hero → Portal → About → Visuals → Music →
│   │                           Projects → Interlude → Notes → Contact
│   ├── globals.css             设计令牌、章节明暗上下文、reset、共享工具类
│   ├── styles/                 15 个按章节 / 设备拆分的样式表
│   ├── works/[slug]/           6 个作品详情页（SSG）
│   ├── notes/[slug]/           随笔详情页（有文章时生成）
│   ├── not-found.tsx / icon.svg / sitemap.ts / robots.ts
├── components/                 Hero、Portal、About、Visuals、Music、Projects、Interlude、
│                               Notes、Contact、Header、Cursor、SiteMotion、Frame、SectionHead
├── lib/
│   ├── site.ts                 全站文案与站点信息
│   ├── works.ts                6 个作品数据
│   ├── notes.ts                随笔数据（目前为空）
│   ├── asset.ts                子路径部署时的资源前缀工具
│   └── gsap.ts
├── public/
│   └── images/                 25 张原创影像（约 8.2 MB）
├── scripts/
│   └── build-pages.mjs         静态导出构建脚本（npm run build:pages）
├── next.config.ts              服务端模式 / 静态导出模式 + basePath 支持
├── package.json / package-lock.json
├── tsconfig.json
├── .env.example
├── README.md                   设计、动效与内容维护说明
├── DEPLOY.md                   本文件
└── .gitignore                  已忽略 node_modules、.next、out、releases 等
```

> `node_modules` 与 `.next` 不打进 zip，需要联网执行一次 `npm install`（或 `npm ci`）。

## 二、本地运行

要求 Node.js 20 或更高版本。

```bash
npm install
npm run dev          # 开发：http://localhost:3000
# 或本地验证生产版本
npm run build
npm run start        # http://localhost:3000
```

## 三、可以部署到 GitHub Pages 吗？

可以。本站首页与 6 个作品详情页全部是静态生成的，动效全部在浏览器端运行，不需要服务器。GitHub Pages 只能托管静态文件，所以走「静态导出」模式即可；项目里已经写好配置与自动部署工作流：

- `npm run build:pages` → 以 `output: "export"` 构建，把静态站点输出到 `out/`；
- `.github/workflows/deploy.yml` → 推送后自动安装依赖、构建并发布到 Pages。

### 部署步骤（约 3 分钟）

1. 解压 `kuangdan-v2-dark-cinematic.zip`，在文件夹内初始化仓库并推送到 GitHub（新建空仓库，例如 `kuangdan`，不要勾选添加 README）：

   ```bash
   cd kuangdan-v2-dark-cinematic
   git init
   git add -A
   git commit -m "init: kuangdan personal space"
   git branch -M main
   git remote add origin https://github.com/<你的用户名>/<仓库名>.git
   git push -u origin main
   ```

2. 打开仓库 **Settings → Pages → Build and deployment → Source**，选择 **GitHub Actions**（不要选 Deploy from a branch）。

3. 回到 **Actions** 标签页，会看到 `Deploy to GitHub Pages` 正在运行（也可以在页面里点 **Run workflow** 手动触发）。等待 1–3 分钟变绿。

4. 访问地址：
   - 仓库名为 `<用户名>.github.io`（用户站点）→ `https://<用户名>.github.io/`
   - 其他仓库名（项目站点）→ `https://<用户名>.github.io/<仓库名>/`

工作流会自动判断属于哪一种情况并设置好 `NEXT_PUBLIC_BASE_PATH` 与 `NEXT_PUBLIC_SITE_URL`，一般不需要手动配置；之后每次 `git push` 都会自动重新部署。

### 自定义域名或手动覆盖

仓库 **Settings → Secrets and variables → Actions → Variables** 可新增两个仓库变量覆盖自动推导：

| 变量 | 示例 | 用途 |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | `https://kuangdan.example.com` | canonical、Open Graph、sitemap 使用的完整站点地址 |
| `NEXT_PUBLIC_BASE_PATH` | `/kuangdan` | 子路径前缀；使用自定义域名或用户站点时留空 |

绑定自定义域名：仓库 **Settings → Pages → Custom domain** 填入域名并按提示配置 DNS，随后把 `NEXT_PUBLIC_SITE_URL` 设为该域名、`NEXT_PUBLIC_BASE_PATH` 留空即可。

### 本地预览「GitHub Pages 版」

```bash
# 以仓库名 kuangdan 为例（Windows PowerShell 用 $env: 赋值）
NEXT_PUBLIC_BASE_PATH=/kuangdan \
NEXT_PUBLIC_SITE_URL=https://<用户名>.github.io/kuangdan \
npm run build:pages

# 让静态文件挂在 /kuangdan 路径下再预览
mkdir -p preview && ln -s ../out preview/kuangdan
npx --yes serve preview     # 打开 http://localhost:3000/kuangdan/
```

Base path 干净（没有多余子目录）时，直接 `npx serve out` 即可访问 `http://localhost:3000/`。

### GitHub Pages 注意事项

- 静态导出模式不经过服务器图片优化：`next/image` 直接加载 `public/images` 中的原始 JPG（25 张共约 8.2 MB，首屏主图优先加载，其余按需懒加载）。如果希望更轻，可压缩原图，或把图片换到图床 / CDN。
- 子路径前缀由 `lib/asset.ts` 自动处理，**新增图片时请沿用 `Frame` 组件或 `asset()`**，不要直接写死 `/images/...` 到未走工具函数的 `<Image>`。
- 404 页面由 `out/404.html` 提供，GitHub Pages 会自动使用；`out/.nojekyll` 由工作流自动创建，避免 Jekyll 忽略 `_next` 目录。
- 分支名需为 `main` 或 `master`（工作流已同时监听两者）；如果是其他分支名，改 `.github/workflows/deploy.yml` 顶部的 `branches`。
- 若 Actions 报 `Get Pages site failed` 或部署 404：回到 Settings → Pages，确认 Source 已选为 **GitHub Actions** 后重新运行工作流。
- 修改仓库名或从用户站点改为项目站点后，重新 push（或手动 Run workflow）即可按新名字自动重算 base path。

## 四、部署到 Vercel（最省事，零配置）

1. 把解压后的项目推送到 GitHub（同上）。
2. Vercel 控制台 **Add New → Project**，选择该仓库，框架自动识别 Next.js，直接 Deploy。
3. 环境变量（可选）：`NEXT_PUBLIC_SITE_URL=https://你的域名`，然后 Redeploy。
4. 此模式保留 `next/image` 的服务器端图片优化（AVIF / WebP），无需 `build:pages`。

## 五、部署到自有服务器 / 容器

```bash
npm ci
npm run build
NEXT_PUBLIC_SITE_URL=https://your-domain.com PORT=3000 npm run start
```

前面用 Nginx 或 Caddy 反向代理并启用 HTTPS；`sharp` 会随 `npm ci` 自动安装用于图片优化。GitHub 无法访问或更习惯下载构建物时，也可以把 `npm run build:pages` 生成的 `out/` 目录放到任意静态托管（Netlify、Cloudflare Pages、对象存储 CDN）。

## 六、常见问题

| 现象 | 原因 | 处理 |
| --- | --- | --- |
| 页面能打开但没有样式 / 白屏 | 项目站点的子路径前缀不正确 | 不要手动改 base；由工作流自动推导，或把变量 `NEXT_PUBLIC_BASE_PATH` 设为 `/<仓库名>` |
| 图片全部 404 | 同上；资源没有带子路径 | 确认变量与仓库名一致；自定义域名或用户站点时留空 |
| Actions 报 `Get Pages site failed` / `404` | Pages 的 Source 尚未设为 GitHub Actions | Settings → Pages → Source 选 GitHub Actions 后重跑工作流 |
| Actions 报 `npm ci can only install with an existing package-lock.json` | 压缩包被解压时丢了文件 | 确认 `package-lock.json` 与 `package.json` 在同一目录 |
| 构建报 Node 版本 | 本地 Node 低于 20 | 升级到 Node 20+；工作流已固定 Node 20 |
| 子路径下锚点跳转错位 | 手动改过 Header 链接 | 保持 `href="#visuals"` 这类站内锚点由 Next.js 自动加前缀，不要手写 `/仓库名/#...` |

## 七、两个版本说明

- **v2（当前，推荐）**：深色电影感改版，含 Portal 全屏揭示、Visuals 横向固定章节、Music 固定叙事、Interlude 分层过渡，以及本次新增的静态导出 / GitHub Pages 支持。目录结构与上文一致。
- **v1（备份）**：暖白编辑式初版，保留原始五个章节与素材，目录结构为 `app/`、`components/`、`lib/`、`public/` 与根目录配置文件；可本地 `npm run dev` 运行，也可直接部署到 Vercel，但没有 `.github` 工作流与 `lib/asset.ts`，若要发布到 GitHub Pages 请使用 v2。
