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
      tl.to(".hero-bg-layer", { yPercent: 10, scale: 1.12, ease: "none" }, 0)
        .to(".hero-title", { yPercent: -24, opacity: 0.08, ease: "none" }, 0)
        .to(".hero-main-wrap", { yPercent: -16, ease: "none" }, 0)
        .to(".hero-small-wrap", { yPercent: 22, ease: "none" }, 0)
        .to(".hero-sign", { opacity: 0, ease: "none" }, 0)
        .to(".hero-topline", { opacity: 0, ease: "none" }, 0);
    }, root);

    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!fine) {
      return () => ctx.revert();
    }

    let frame = 0;
    let nextX = 0;
    let nextY = 0;

    const apply = () => {
      frame = 0;
      root.style.setProperty("--mx", nextX.toFixed(4));
      root.style.setProperty("--my", nextY.toFixed(4));
    };

    const onMove = (event: PointerEvent) => {
      nextX = event.clientX / window.innerWidth - 0.5;
      nextY = event.clientY / window.innerHeight - 0.5;
      if (!frame) frame = requestAnimationFrame(apply);
    };

    const onLeave = () => {
      nextX = 0;
      nextY = 0;
      if (!frame) frame = requestAnimationFrame(apply);
    };

    root.addEventListener("pointermove", onMove, { passive: true });
    root.addEventListener("pointerleave", onLeave);

    return () => {
      if (frame) cancelAnimationFrame(frame);
      root.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerleave", onLeave);
      ctx.revert();
    };
  }, []);

  return (
    <section ref={rootRef} className="hero" aria-label="首屏">
      <div className="hero-bg-wrap" aria-hidden="true">
        <div className="hero-bg-layer">
          <div className="hero-bg-inner" data-mouse-depth style={depth(10)}>
            <Image
              src={asset("/images/hero-bg.jpg")}
              alt=""
              fill
              priority
              sizes="100vw"
              quality={86}
            />
          </div>
        </div>
      </div>

      <div className="hero-inner">
        <div className="hero-topline">
          <span className="eyebrow">PERSONAL SPACE — {site.volume}</span>
          <span className="eyebrow">
            {site.name} · {site.nameEn}
          </span>
        </div>

        <div className="hero-stage">
          <h1 className="hero-title" aria-label={site.name}>
            <span
              className="hero-title-inner"
              data-mouse-depth
              style={depth(8)}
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
            <div className="hero-main" data-mouse-depth style={depth(28)}>
              <Image
                src={asset("/images/hero-main.jpg")}
                alt="雾中透出的一线暖光，映在深色的水面上"
                fill
                priority
                sizes="(max-width: 767px) 50vw, 28vw"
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
                sizes="(max-width: 767px) 30vw, 14vw"
                quality={86}
              />
            </div>
          </div>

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
          <a className="scroll-cue" href="#about" aria-label="向下滚动至关于">
            <span className="scroll-line" aria-hidden="true" />
            <span className="eyebrow">Scroll</span>
          </a>
          <span className="eyebrow hero-index">01 — 05</span>
        </div>
      </div>
    </section>
  );
}
