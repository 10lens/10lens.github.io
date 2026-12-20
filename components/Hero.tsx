"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";
import { gsap } from "@/lib/gsap";
import { site } from "@/lib/site";
import { asset } from "@/lib/asset";

const depth = (value: number) =>
  ({ "--depth": value }) as unknown as CSSProperties;

export default function Hero() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: "bottom top",
          scrub: true,
          invalidateOnRefresh: true,
        },
      });

      tl.to(".hero-bg-layer", { yPercent: 7, scale: 1.16, ease: "none" }, 0)
        .to(".hero-glow", { yPercent: -14, opacity: 0.5, ease: "none" }, 0)
        .to(".hero-rules", { opacity: 0.35, ease: "none" }, 0)
        .to(
          ".hero-title",
          { yPercent: -26, opacity: 0.03, scale: 1.035, ease: "none" },
          0
        )
        .to(".hero-main-wrap", { yPercent: -22, ease: "none" }, 0)
        .to(".hero-small-wrap", { yPercent: 32, ease: "none" }, 0)
        .to(".hero-orb", { yPercent: 24, scale: 1.1, ease: "none" }, 0)
        .to(".hero-sign", { opacity: 0, ease: "none" }, 0)
        .to(".hero-topline", { opacity: 0, ease: "none" }, 0)
        .to(".hero-caption", { opacity: 0, ease: "none" }, 0)
        .to(".hero-bottom", { opacity: 0, ease: "none" }, 0);
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={rootRef} className="hero chapter chapter--dark" aria-label="首屏">
      <div className="hero-bg" aria-hidden="true">
        <div className="hero-bg-layer">
          <div className="hero-bg-inner" data-mouse-depth style={depth(8)}>
            <Image
              src={asset("/images/contact.jpg")}
              alt=""
              fill
              priority
              sizes="100vw"
              quality={86}
            />
          </div>
        </div>
        <div className="hero-glow" />
        <div className="vignette-layer" />
        <div className="grain-layer" />
      </div>

      <div className="hero-rules" aria-hidden="true">
        <i />
        <i />
        <i />
      </div>

      <div className="hero-inner">
        <div className="hero-topline">
          <span className="eyebrow">PERSONAL SPACE — {site.volume}</span>
          <span className="eyebrow">01 / 07 — HERO</span>
        </div>

        <div className="hero-stage">
          <h1 className="hero-title" aria-label={site.name}>
            <span
              className="hero-title-inner"
              data-mouse-depth
              style={depth(6)}
              aria-hidden="true"
            >
              <span className="hero-line">
                <span className="hero-char">
                  <span className="hero-char-in">旷</span>
                </span>
                <span className="hero-char hero-char--outline">
                  <span className="hero-char-in">淡</span>
                </span>
              </span>
              <span className="hero-en">
                <span>KUANGDAN</span>
              </span>
            </span>
          </h1>

          <div className="hero-main-wrap">
            <div className="hero-main" data-mouse-depth style={depth(30)}>
              <Image
                src={asset("/images/hero-main.jpg")}
                alt="雾中透出的一线暖光，映在深色的水面上"
                fill
                priority
                sizes="(max-width: 767px) 50vw, 26vw"
                quality={86}
              />
            </div>
            <span className="caption hero-caption">
              FIG. 01 — 光在雾里停了一会儿
            </span>
          </div>

          <div className="hero-small-wrap">
            <div className="hero-small" data-mouse-depth style={depth(-20)}>
              <Image
                src={asset("/images/hero-small.jpg")}
                alt="浅色墙面上的柔和光影与一道细长的影子"
                fill
                sizes="(max-width: 767px) 28vw, 13vw"
                quality={86}
              />
            </div>
          </div>

          <div className="hero-orb" aria-hidden="true" />

          <p className="hero-sign" aria-label={site.signature}>
            <span
              className="hero-sign-inner"
              data-mouse-depth
              style={depth(12)}
              aria-hidden="true"
            >
              {site.signature}
            </span>
          </p>
        </div>

        <div className="hero-bottom">
          <a className="scroll-cue" href="#portal" aria-label="向下滚动，进入下一章节">
            <span className="scroll-line" aria-hidden="true" />
            <span className="eyebrow">Scroll</span>
          </a>
          <span className="eyebrow hero-index">SCROLL — 向下</span>
        </div>
      </div>
    </section>
  );
}
