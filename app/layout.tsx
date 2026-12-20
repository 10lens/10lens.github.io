import type { Metadata, Viewport } from "next";
import "@fontsource-variable/inter";
import "@fontsource-variable/cormorant-garamond";
import "@fontsource-variable/cormorant-garamond/wght-italic.css";
import "@fontsource-variable/noto-serif-sc";
import "@fontsource-variable/noto-sans-sc";
import "./globals.css";
import Cursor from "@/components/Cursor";
import Header from "@/components/Header";
import SiteMotion from "@/components/SiteMotion";
import { site } from "@/lib/site";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: site.title,
    template: "%s — " + site.name,
  },
  description: site.description,
  keywords: ["旷淡", "KUANGDAN", "10Lens", "十号镜头", "个人主页", "摄影", "影像", "音乐", "编曲", "写作", "创意技术", "作文描摹工作台", "作品集"],
  authors: [{ name: site.name }],
  openGraph: {
    title: site.title,
    description: site.description,
    type: "website",
    locale: "zh_CN",
    images: ["/images/og.jpg"],
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0b0a09",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-CN" suppressHydrationWarning>
      <body>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
        <a className="skip-link" href="#main">跳到主要内容</a>
        <div id="top" />
        <div className="site-grain" aria-hidden="true" />
        <Cursor />
        <SiteMotion />
        <Header />
        {children}
      </body>
    </html>
  );
}
