"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { asset } from "@/lib/asset";
import { site } from "@/lib/site";

const FIGURES = [
  {
    src: "/images/about.jpg",
    alt: site.about.portrait.alt,
    caption: site.about.portrait.caption,
  },
  {
    src: "/images/work-mist-1.jpg",
    alt: "云压着雪线，山谷草甸与针叶林，远处雪峰隐在雾里",
    caption: "FIG. 03 — 雪线以上，云还没散 / VISUALS",
  },
  {
    src: "/images/about-tea.jpg",
    alt: "木桌上的一只青花盖碗与一只盛着茶汤的茶杯",
    caption: "FIG. 04 — 茶还温着，旋律写到一半 / STILL",
  },
  {
    src: "/images/fig-grid.jpg",
    alt: "夜色里的清水混凝土立面与玻璃幕墙，一格一格的窗洞排成网格",
    caption: "FIG. 05 — 网格，代码与秩序 / GRID",
  },
];

export default function AboutScene() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const q = gsap.utils.selector(root);
    const vh = window.innerHeight;

    const build = (isMobile: boolean) => {
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: isMobile ? "+=300%" : "+=360%",
          scrub: 0.6,
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });
      tl.to({}, { duration: 1 }, 0);

      const lines = q(".about-line");
      const ghost = q(".about-ghost")[0];
      const frame = q(".about-frame")[0];
      const copy = q(".about-copy")[0];
      const head = q(".about-head")[0];
      const figs = q(".about-fig");
      const imgs = q(".about-fig-img");
      const dirs = q(".about-dir");
      const caps = q(".about-cap");
      const full = q(".about-full")[0];
      const fullImg = q(".about-full-img")[0];
      const end = q(".about-end")[0];
      const lede = q(".about-lede")[0];

      const starts = [0, 0.24, 0.44, 0.63];

      /* opening: editorial statement rises line by line */
      tl.fromTo(
        lines,
        { yPercent: 112 },
        { yPercent: 0, duration: 0.11, stagger: 0.035, ease: "power3.out" },
        0.015
      );
      if (lede) {
        tl.fromTo(lede, { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.07, ease: "power2.out" }, 0.06);
      }
      tl.fromTo(ghost, { yPercent: 14, xPercent: 0 }, { yPercent: -16, xPercent: -4, duration: 1 }, 0);
      tl.fromTo(frame, { scale: 0.95, yPercent: 5 }, { scale: 1, yPercent: 0, duration: 0.09, ease: "power2.out" }, 0);
      tl.to(frame, { scale: 1.035, duration: 0.78 }, 0.09);

      /* four surfaces switch inside one fixed visual region, camera never stops */
      tl.fromTo(imgs[0], { scale: 1.02 }, { scale: 1.1, duration: 0.26 }, 0);
      for (let i = 1; i < figs.length; i++) {
        const at = starts[i];
        tl.fromTo(
          figs[i],
          { clipPath: "inset(100% 0% 0% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 0.075, ease: "power3.inOut" },
          at
        );
        tl.fromTo(imgs[i], { scale: 1.14 }, { scale: 1.05, duration: 0.24 }, at);
      }

      /* directions & captions swap with the same boundaries */
      for (let i = 0; i < dirs.length; i++) {
        const at = starts[i];
        if (i > 0) {
          tl.fromTo(
            dirs[i],
            { autoAlpha: 0, y: 26 },
            { autoAlpha: 1, y: 0, duration: 0.055, ease: "power2.out" },
            at
          );
          tl.fromTo(caps[i], { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.045 }, at);
        }
        if (i < dirs.length - 1) {
          tl.to(dirs[i], { autoAlpha: 0, y: -18, duration: 0.05, ease: "power1.in" }, starts[i + 1] - 0.012);
          tl.to(caps[i], { autoAlpha: 0, duration: 0.04 }, starts[i + 1] - 0.012);
        }
      }

      /* closing: copy leaves, the last surface expands to full-bleed and turns to dark */
      tl.to([copy, ghost, head], { opacity: 0, duration: 0.055, ease: "power1.in" }, 0.845);
      tl.to([frame, q(".about-frame-rule")[0]], { opacity: 0, duration: 0.045, ease: "power1.in" }, 0.858);

      /* measure the real frame rectangle (layout, ignoring transforms) so the
         full-bleed layer starts exactly where the frame sits — no jump */
      const frameClip = () => {
        let x = 0;
        let y = 0;
        let node: HTMLElement | null = frame;
        while (node && node !== root) {
          x += node.offsetLeft;
          y += node.offsetTop;
          node = node.offsetParent as HTMLElement | null;
        }
        const sw = root.clientWidth || 1;
        const sh = root.clientHeight || 1;
        const w = frame.offsetWidth;
        const h = frame.offsetHeight;
        const s = 1.035; /* the frame's ongoing push-in scale */
        const cw = w * s;
        const ch = h * s;
        const cx = x + w / 2;
        const cy = y + h / 2;
        const top = ((cy - ch / 2) / sh) * 100;
        const left = ((cx - cw / 2) / sw) * 100;
        const right = ((sw - (cx + cw / 2)) / sw) * 100;
        const bottom = ((sh - (cy + ch / 2)) / sh) * 100;
        return `inset(${top.toFixed(3)}% ${right.toFixed(3)}% ${bottom.toFixed(3)}% ${left.toFixed(3)}% round 0px)`;
      };
      tl.set(full, { autoAlpha: 1 }, 0.852);
      tl.fromTo(
        full,
        { clipPath: () => frameClip() },
        { clipPath: "inset(0% 0% 0% 0% round 0px)", duration: 0.12, ease: "power2.inOut" },
        0.852
      );
      tl.fromTo(fullImg, { scale: 1.085 }, { scale: 1.2, duration: 0.17, ease: "power1.out" }, 0.852);
      if (end) tl.fromTo(end, { opacity: 0 }, { opacity: 1, duration: 0.04, ease: "power1.in" }, 0.965);

      return () => {
        /* ScrollTriggers belong to this matchMedia context and revert with it */
      };
    };

    const mm = gsap.matchMedia(root);
    mm.add("(min-width: 768px)", () => build(false));
    mm.add("(max-width: 767px)", () => build(true));
    void vh;
    return () => mm.revert();
  }, []);

  return (
    <section id="about" className="about" ref={rootRef} aria-label="关于 — 一个人的不同侧面">
      <div className="about-stage">
        <div className="about-head">
          <p className="eyebrow">SCENE 02 — 关于 / ABOUT ME</p>
          <p className="eyebrow">02 / 05</p>
        </div>

        <div className="about-ghost" aria-hidden="true">
          About
        </div>

        <div className="about-grid">
          <div className="about-copy">
            <h2 className="about-statement">
              {site.about.statement.map((line) => (
                <span className="line-mask" key={line}>
                  <span className="about-line">{line}</span>
                </span>
              ))}
            </h2>

            <p className="about-lede">{site.about.lede}</p>

            <div className="about-dirs">
              {site.about.directions.map((item) => (
                <article className="about-dir" key={item.no}>
                  <div className="about-dir-head">
                    <span className="eyebrow">{item.no}</span>
                    <h3>{item.zh}</h3>
                    <span className="eyebrow about-dir-en">{item.en}</span>
                  </div>
                  <p className="about-dir-desc">{item.desc}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="about-visual">
            <div className="about-frame">
              {FIGURES.map((fig, i) => (
                <figure className={`about-fig about-fig--${i}`} key={fig.src}>
                  <img
                    className="about-fig-img"
                    src={asset(fig.src)}
                    alt={fig.alt}
                    loading={i < 2 ? "eager" : "lazy"}
                    decoding="async"
                  />
                </figure>
              ))}
              <div className="about-caps" aria-hidden="true">
                {FIGURES.map((fig) => (
                  <span className="about-cap eyebrow" key={fig.caption}>
                    {fig.caption}
                  </span>
                ))}
              </div>
            </div>
            <div className="about-frame-rule" aria-hidden="true" />
          </div>
        </div>

        <div className="about-full" aria-hidden="true">
          <div className="about-full-inner">
            <img
              className="about-full-img"
              src={asset("/images/fig-grid.jpg")}
              alt=""
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
        <div className="about-end" aria-hidden="true" />
      </div>
    </section>
  );
}
