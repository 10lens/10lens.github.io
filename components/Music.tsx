"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";
import { gsap } from "@/lib/gsap";
import { site } from "@/lib/site";
import { asset } from "@/lib/asset";
import { works } from "@/lib/works";

const depth = (value: number) =>
  ({ "--depth": value }) as unknown as CSSProperties;

const tracks = works.filter((work) => work.category === "music");

export default function Music() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const back = root.querySelector<HTMLElement>(".music-back");
      const scoreA = root.querySelector<HTMLElement>(".music-score--a");
      const scoreB = root.querySelector<HTMLElement>(".music-score--b");
      const kicker = root.querySelector<HTMLElement>(".music-kicker");
      const line = root.querySelector<HTMLElement>(".music-line");
      const items = Array.from(
        root.querySelectorAll<HTMLElement>(".music-track-link")
      );
      if (!back || !scoreA || !scoreB || !kicker || !line) return;

      gsap.set(scoreA, { yPercent: 6, rotate: 2.4, scale: 1.05 });
      gsap.set(scoreB, { opacity: 0, clipPath: "inset(100% 0% 0% 0%)" });
      gsap.set([kicker, line, ...items], { opacity: 0 });
      gsap.set(line, { y: 34 });
      gsap.set(items, { y: 26 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
          invalidateOnRefresh: true,
        },
      });

      tl.to(scoreA, { yPercent: -5, rotate: -1.2, scale: 1, duration: 1, ease: "none" }, 0)
        .to(back, { xPercent: -4, yPercent: -6, duration: 1, ease: "none" }, 0)
        .to(scoreB, { opacity: 1, duration: 0.08, ease: "none" }, 0.3)
        .to(scoreB, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.22, ease: "power2.inOut" }, 0.3)
        .to(scoreB, { yPercent: -8, duration: 0.7, ease: "none" }, 0.3)
        .to(kicker, { opacity: 1, duration: 0.08, ease: "none" }, 0.12)
        .to(line, { opacity: 1, y: 0, duration: 0.16, ease: "power2.out" }, 0.16)
        .to(line, { opacity: 0.34, y: -18, duration: 0.12, ease: "power1.in" }, 0.5);

      items.forEach((item, index) => {
        tl.to(item, { opacity: 1, y: 0, duration: 0.12, ease: "power2.out" }, 0.42 + index * 0.12);
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="music"
      ref={rootRef}
      className="music chapter chapter--dark chapter--umber"
      aria-label="音乐与编曲"
    >
      <div className="music-viewport">
        <div className="music-bg" aria-hidden="true">
          <div className="music-glow" />
          <div className="vignette-layer" />
          <div className="grain-layer" />
        </div>

        <div className="music-top">
          <div className="container">
            <div className="section-head">
              <span className="section-head-no">04</span>
              <span className="section-head-label eyebrow">MUSIC — 音乐与编曲</span>
              <span className="section-head-rule" aria-hidden="true" />
              <span className="section-head-label eyebrow">04 / 07</span>
            </div>
          </div>
        </div>

        <div className="music-back" aria-hidden="true">
          Music
        </div>

        <div className="music-stage container">
          <figure className="music-score music-score--a">
            <div className="music-score-media">
              <div className="music-score-inner" data-mouse-depth style={depth(-10)}>
                <Image
                  src={asset("/images/work-score-1.jpg")}
                  alt="纸上被拉长的一条暖红色旋律线"
                  fill
                  sizes="(max-width: 1023px) 92vw, 34vw"
                  quality={86}
                />
              </div>
            </div>
            <figcaption className="caption">FIG. 04 — 纸上的一条旋律线</figcaption>
          </figure>

          <figure className="music-score music-score--b" aria-hidden="true">
            <div className="music-score-media">
              <div className="music-score-inner" data-mouse-depth style={depth(14)}>
                <Image
                  src={asset("/images/work-trails-2.jpg")}
                  alt=""
                  fill
                  sizes="(max-width: 1023px) 56vw, 15vw"
                  quality={78}
                />
              </div>
            </div>
          </figure>

          <div className="music-copy">
            <p className="eyebrow music-kicker">{site.music.kicker}</p>
            <p className="music-line music-line--1">{site.music.line}</p>

            <ul className="music-list" aria-label="音乐作品">
              {tracks.map((work, index) => (
                <li key={work.slug}>
                  <Link
                    href={`/works/${work.slug}`}
                    className="music-track-link"
                    data-cursor="view"
                  >
                    <span className="music-track-no">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="music-track-title">
                      {work.title}
                      <span className="music-track-en">{work.titleEn}</span>
                    </span>
                    <span className="music-track-meta">
                      {work.medium} · {work.year}
                      <span className="music-track-arrow" aria-hidden="true">
                        ↗
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
