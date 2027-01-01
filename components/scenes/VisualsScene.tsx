"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { gsap } from "@/lib/gsap";
import { asset } from "@/lib/asset";
import { site } from "@/lib/site";
import { works } from "@/lib/works";

const VISUALS = works.filter((work) => work.category === "visuals");

const PLATES = [
  { src: "/images/work-mist-2.jpg", alt: "河水流过礁石，远处层叠的山影隐在雾里", cap: "PHOTOGRAPHY — 摄影", ratio: "3 / 2" },
  { src: "/images/work-motion-1.jpg", alt: "雨后夜色里的街口，车灯拖出暖色的光轨（概念视觉）", cap: "MOTION — 动态影像 · 概念视觉", ratio: "4 / 3" },
  { src: "/images/work-aerial-1.jpg", alt: "俯瞰盐湖：灰白盐滩之间，一汪翡翠色的湖水", cap: "AERIAL — 航拍 · 盐湖之心", ratio: "1 / 1" },
  { src: "/images/work-aerial-2.jpg", alt: "俯瞰高原花田：一条笔直的公路穿过大片金黄色花海", cap: "AERIAL — 航拍 · 花田公路", ratio: "4 / 5" },
];

export default function VisualsScene() {
  const rootRef = useRef<HTMLElement>(null);
  const galleryRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const gal = galleryRef.current;
    if (!root || !gal) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const q = gsap.utils.selector(root);
    const gq = gsap.utils.selector(gal);
    const [a, b] = VISUALS;

    /* ---------- phase A: small frame → full-bleed → match cut ---------- */
    const buildStage = (isMobile: boolean) => {
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: isMobile ? "+=230%" : "+=300%",
          scrub: 0.6,
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });
      tl.to({}, { duration: 1 }, 0);

      const fullA = q(".vsl-full--a")[0];
      const fullB = q(".vsl-full--b")[0];
      const imgA = q(".vsl-img--a")[0];
      const imgB = q(".vsl-img--b")[0];
      const ghost = q(".vsl-ghost")[0];
      const head = q(".vsl-head")[0];
      const copyA = q(".vsl-feature--a")[0];
      const copyB = q(".vsl-feature--b")[0];
      const scrim = q(".vsl-scrim")[0];
      const caption = q(".vsl-caption")[0];
      const bar = q(".vsl-progress-fill")[0];
      const veil = q(".vsl-veil")[0];

      /* opening frame: a photograph as a small object in a dark room */
      const startClip = isMobile
        ? "inset(25% 11% 31% 11% round 14px)"
        : "inset(20% 35% 22% 35% round 18px)";
      tl.fromTo(
        fullA,
        { clipPath: startClip },
        { clipPath: "inset(0% 0% 0% 0% round 0px)", duration: 0.24, ease: "power2.inOut" },
        0.05
      );
      tl.fromTo(imgA, { scale: 1.3 }, { scale: 1.05, duration: 0.3, ease: "power1.out" }, 0.02);
      tl.to(imgA, { scale: 1.62, duration: 0.2, ease: "power1.in" }, 0.3);

      /* match cut into the second photograph's close-up */
      tl.fromTo(
        fullB,
        { clipPath: "inset(0% 0% 0% 100% round 0px)" },
        { clipPath: "inset(0% 0% 0% 0% round 0px)", duration: 0.17, ease: "power3.inOut" },
        0.37
      );
      tl.fromTo(imgB, { scale: 1.24 }, { scale: 1.04, duration: 0.24, ease: "power1.out" }, 0.37);
      tl.to(imgB, { scale: 1.14, duration: 0.36, ease: "power1.inOut" }, 0.61);

      /* foreground typography drifts across the photographs */
      tl.fromTo(ghost, { xPercent: 6, opacity: 0.28 }, { xPercent: -14, opacity: 0.5, duration: 0.55 }, 0.0);
      tl.to(ghost, { xPercent: -30, opacity: 0.16, duration: 0.36 }, 0.55);
      tl.fromTo(scrim, { opacity: 0.2 }, { opacity: 1, duration: 0.2 }, 0.1);

      tl.to(head, { autoAlpha: 0, duration: 0.05 }, 0.42);
      tl.fromTo(copyA, { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.09, ease: "power3.out" }, 0.14);
      tl.to(copyA, { autoAlpha: 0, y: -26, duration: 0.06, ease: "power1.in" }, 0.36);
      tl.fromTo(copyB, { autoAlpha: 0, y: 42 }, { autoAlpha: 1, y: 0, duration: 0.09, ease: "power3.out" }, 0.55);
      tl.fromTo(caption, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.05 }, 0.58);
      tl.fromTo(bar, { scaleX: 0 }, { scaleX: 1, duration: 0.92 }, 0.05);

      tl.fromTo(veil, { opacity: 0 }, { opacity: 1, duration: 0.055, ease: "power1.in" }, 0.95);
    };

    /* ---------- phase B: vertical scroll → horizontal gallery ---------- */
    const buildGallery = () => {
      const track = gq(".vsl-track")[0];
      if (!track) return;
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: gal,
          start: "top top",
          end: "+=260%",
          scrub: 0.6,
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });
      tl.to({}, { duration: 1 }, 0);
      tl.to(track, { x: () => -(track.scrollWidth - window.innerWidth), duration: 1 }, 0);
      tl.fromTo(gq(".vsl-gbar-fill"), { scaleX: 0 }, { scaleX: 1, duration: 1 }, 0);
      gq(".vsl-card-media img").forEach((img, index) => {
        const dir = index % 2 === 0 ? 1 : -1;
        tl.fromTo(img, { yPercent: -4.5 * dir }, { yPercent: 4.5 * dir, duration: 1 }, 0);
      });
    };

    const mmMain = gsap.matchMedia(root);
    mmMain.add("(min-width: 768px)", () => buildStage(false));
    mmMain.add("(max-width: 767px)", () => buildStage(true));

    const mmGal = gsap.matchMedia(gal);
    mmGal.add("(min-width: 1024px)", () => buildGallery());

    return () => {
      mmMain.revert();
      mmGal.revert();
    };
  }, []);

  const [a, b] = VISUALS;

  return (
    <>
      <section id="visuals" className="vsl" ref={rootRef} aria-label="影像 — 从局部到全屏">
        <div className="vsl-stage">
          <div className="vsl-head">
            <p className="eyebrow">SCENE 03 — 影像 / VISUALS</p>
            <p className="eyebrow">03 / 05</p>
          </div>

          <div className="vsl-ghost" aria-hidden="true">
            Visuals
          </div>

          <div className="vsl-full vsl-full--a" aria-hidden="true">
            <div className="vsl-full-inner">
              <img className="vsl-img vsl-img--a" src={asset(a.cover)} alt="" decoding="async" />
            </div>
          </div>
          <div className="vsl-full vsl-full--b" aria-hidden="true">
            <div className="vsl-full-inner">
              <img className="vsl-img vsl-img--b" src={asset(b.cover)} alt="" decoding="async" />
            </div>
          </div>

          <div className="vsl-scrim" aria-hidden="true" />

          <div className="vsl-copy">
            <article className="vsl-feature vsl-feature--a">
              <p className="eyebrow">01 / 02 — PHOTOGRAPHS</p>
              <h2 className="vsl-title">
                <Link href={`/works/${a.slug}`} data-cursor="view">
                  <span className="vsl-title-zh">{a.title}</span>
                  <span className="vsl-title-en">{a.titleEn}</span>
                </Link>
              </h2>
              <p className="vsl-desc">{a.summary}</p>
              <dl className="vsl-meta">
                <div>
                  <dt className="eyebrow">YEAR</dt>
                  <dd>{a.year}</dd>
                </div>
                <div>
                  <dt className="eyebrow">MEDIUM</dt>
                  <dd>{a.medium}</dd>
                </div>
              </dl>
            </article>

            <article className="vsl-feature vsl-feature--b">
              <p className="eyebrow">02 / 02 — PHOTOGRAPHS</p>
              <h2 className="vsl-title">
                <Link href={`/works/${b.slug}`} data-cursor="view">
                  <span className="vsl-title-zh">{b.title}</span>
                  <span className="vsl-title-en">{b.titleEn}</span>
                </Link>
              </h2>
              <p className="vsl-desc">{b.summary}</p>
              <dl className="vsl-meta">
                <div>
                  <dt className="eyebrow">YEAR</dt>
                  <dd>{b.year}</dd>
                </div>
                <div>
                  <dt className="eyebrow">MEDIUM</dt>
                  <dd>{b.medium}</dd>
                </div>
              </dl>
            </article>
          </div>

          <div className="vsl-caption">
            <p className="eyebrow">SELECTED PHOTOGRAPHS — {a.titleEn} / {b.titleEn}</p>
          </div>

          <div className="vsl-progress" aria-hidden="true">
            <span className="eyebrow">SCROLL</span>
            <span className="vsl-progress-bar">
              <i className="vsl-progress-fill" />
            </span>
            <span className="eyebrow">01 / 02</span>
          </div>

          <div className="vsl-veil" aria-hidden="true" />
        </div>
      </section>

      <section className="vsl-gallery-sec" ref={galleryRef} aria-label="影像作品横向序列">
        <div className="vsl-gallery-stage">
          <div className="vsl-gallery-head">
            <div className="vsl-gallery-head-main">
              <p className="eyebrow">SELECTED FRAMES — 影像序列</p>
              <p className="eyebrow vsl-gear">{site.visuals.gear}</p>
            </div>
            <p className="eyebrow">{site.visuals.strap}</p>
          </div>
          <div className="vsl-track">
            {VISUALS.map((work, index) => (
              <Link
                key={work.slug}
                href={`/works/${work.slug}`}
                className="vsl-card vsl-card--work"
                data-cursor="view"
              >
                <div className="vsl-card-media">
                  <img src={asset(work.cover)} alt={work.coverAlt} loading="lazy" decoding="async" />
                </div>
                <div className="vsl-card-meta">
                  <span className="eyebrow">W.0{index + 1}</span>
                  <span className="vsl-card-zh">{work.title}</span>
                  <span className="vsl-card-en">{work.titleEn}</span>
                </div>
              </Link>
            ))}
            {PLATES.map((plate, index) => (
              <figure
                className="vsl-card vsl-card--plate"
                key={plate.src}
                style={{ ["--ratio" as string]: plate.ratio }}
              >
                <div className="vsl-card-media">
                  <img src={asset(plate.src)} alt={plate.alt} loading="lazy" decoding="async" />
                </div>
                <figcaption className="vsl-card-meta">
                  <span className="eyebrow">P.0{index + 1}</span>
                  <span className="vsl-card-cap">{plate.cap}</span>
                </figcaption>
              </figure>
            ))}
          </div>
          <div className="vsl-gallery-bar" aria-hidden="true">
            <i className="vsl-gbar-fill" />
          </div>
        </div>
      </section>
    </>
  );
}
