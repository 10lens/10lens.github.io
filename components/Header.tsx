"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { site } from "@/lib/site";

const navItems = [
  { no: "02", label: "关于", en: "About", hash: "#about" },
  { no: "03", label: "影像", en: "Visuals", hash: "#visuals" },
  { no: "04", label: "创作", en: "Craft", hash: "#craft" },
  { no: "05", label: "余韵", en: "Ending", hash: "#ending" },
];

export default function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.documentElement.classList.add("menu-open");
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.classList.remove("menu-open");
    };
  }, [open]);

  const hrefFor = (hash: string) => (isHome ? hash : `/${hash}`);

  return (
    <>
      <header className={`site-header${open ? " is-open" : ""}`}>
        <Link href="/" className="site-brand" aria-label="旷淡 — 回到首页">
          <span className="site-brand-zh">{site.name}</span>
          <span className="site-brand-en eyebrow">{site.nameEn}</span>
        </Link>

        <nav className="site-nav" aria-label="主导航">
          {navItems.map((item) => (
            <Link key={item.hash} href={hrefFor(item.hash)} className="site-nav-link">
              <span className="site-nav-no">{item.no}</span>
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>

        <div className="site-header-side">
          <a className="site-header-mail eyebrow" href={`mailto:${site.email}`}>
            {site.email}
          </a>
          <button
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => setOpen((value) => !value)}
          >
            <span className="menu-toggle-label eyebrow">{open ? "关闭" : "菜单"}</span>
            <span className="menu-toggle-icon" aria-hidden="true">
              <span />
              <span />
            </span>
          </button>
        </div>
      </header>

      <div
        id="site-menu"
        className={`menu-overlay${open ? " is-open" : ""}`}
        aria-hidden={!open}
      >
        <nav aria-label="移动端导航">
          <ul className="menu-list">
            {navItems.map((item) => (
              <li key={item.hash}>
                <Link
                  href={hrefFor(item.hash)}
                  className="menu-link"
                  onClick={() => setOpen(false)}
                >
                  <span className="menu-link-no">{item.no}</span>
                  <span className="menu-link-zh">{item.label}</span>
                  <span className="menu-link-en">{item.en}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="menu-foot">
          <span className="eyebrow">{site.lens}</span>
          <span className="eyebrow">{site.signature}</span>
          <div className="menu-foot-contacts">
            {site.emails.map((mail) => (
              <a className="menu-foot-mail" href={`mailto:${mail}`} key={mail}>
                {mail}
              </a>
            ))}
            <span className="eyebrow menu-foot-wechat">WeChat — {site.wechat}</span>
          </div>
          <ul className="menu-foot-socials">
            {site.socials.map((social) => (
              <li key={social.href}>
                <a href={social.href} target="_blank" rel="noreferrer">
                  {social.label}
                  <span aria-hidden="true"> ↗</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}
