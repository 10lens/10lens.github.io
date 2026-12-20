"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { works } from "@/lib/works";
import { asset } from "@/lib/asset";
import type { Work } from "@/lib/works";

type Slide =
  | { kind: "work"; work: Work; no: string; speed: number }
  | { kind: "frame"; src: string; alt: string; caption: string; no: string; speed: number };

const mist = works.find((work) => work.slug === "landscape-in-mist")!;
const city = works.find((work) => work.slug === "city-breathing")!;

const slides: Slide[] = [
  { kind: "work", work: mist, no: "01", speed: 5 },
  {
    kind: "frame",
    src: mist.images[1].src,
    alt: mist.images[1].alt,
    caption: mist.images[1].caption,
    no: "—",
    speed: 9,
  },
  { kind: "work", work: city, no: "02", speed: 7 },
  {
    kind: "frame",
    src: city.images[1].src,
    alt: city.images[1].alt,
    caption: city.images[1].caption,
    no: "—",
    speed: 4,
  },
  {
    kind: "frame",
    src: mist.images[2].src,
    alt: mist.images[2].alt,
    caption: mist.images[2].caption,
    no: "—",
    speed: 8,
  },
];

export default function Visuals() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const back = section.querySelector<HTMLElement>(".visuals-back");
      const bar = section.querySelector<HTMLElement>(".visuals-progress-fill");
      const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (bar) bar.style.transform = `scaleX(${self.progress})`;
          },
        },
      });

      tl.to(track, { x: () => -distance(), ease: "none" }, 0);

      if (back) {
        tl.fromTo(
          back,
          { xPercent: 0, scale: 1 },
          { xPercent: -16, scale: 1.05, ease: "none" },
          0
        );
      }

      section.querySelectorAll<HTMLElement>(".v-media-inner").forEach((el) => {
        const speed = parseFloat(el.dataset.vspeed || "5");
        tl.fromTo(
          el,
          { xPercent: -speed },
          { xPercent: speed, ease: "none" },
          0
        );
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      id="visuals"
      ref={sectionRef}
      className="visuals chapter chapter--dark"
      aria-label="视觉作品：摄影与影像"
    >
      <div className="visuals-viewport">
        <div className="visuals-top">
          <div className="container">
            <div className="section-head">
              <span className="section-head-no">03</span>
              <span className="section-head-label eyebrow">VISUALS — 摄影与影像</span>
              <span className="section-head-rule" aria-hidden="true" />
              <span className="section-head-label eyebrow">03 / 07</span>
            </div>
          </div>
        </div>

        <div className="visuals-back" aria-hidden="true">
          Visuals
        </div>

        <div className="visuals-track" ref={trackRef}>
          {slides.map((slide) =>
            slide.kind === "work" ? (
              <figure className="v-slide" key={slide.work.slug}>
                <div className="v-slide-inner">
                  <Link
                    href={`/works/${slide.work.slug}`}
                    className="v-card"
                    data-cursor="view"
                    aria-label={`查看作品：${slide.work.title} ${slide.work.titleEn}`}
                  >
                    <div className="v-media">
                      <div
                        className="v-media-inner"
                        data-vspeed={slide.speed}
                        aria-hidden="true"
                      >
                        <Image
                          src={asset(slide.work.cover)}
                          alt={slide.work.coverAlt}
                          fill
                          sizes="(max-width: 1023px) 92vw, 42vw"
                          quality={86}
                        />
                      </div>
                    </div>
                    <figcaption className="v-meta">
                      <span className="eyebrow v-no">{slide.no}</span>
                      <div className="v-meta-text">
                        <h3 className="v-title">
                          <span className="v-title-zh">{slide.work.title}</span>
                          <span className="v-title-en">{slide.work.titleEn}</span>
                        </h3>
                        <p className="v-summary">{slide.work.summary}</p>
                      </div>
                      <span className="v-cta eyebrow">
                        查看作品
                        <span className="v-cta-arrow" aria-hidden="true">
                          ↗
                        </span>
                      </span>
                    </figcaption>
                  </Link>
                </div>
              </figure>
            ) : (
              <figure className="v-slide" key={slide.src}>
                <div className="v-slide-inner">
                  <div className="v-frame">
                    <div className="v-media">
                      <div
                        className="v-media-inner"
                        data-vspeed={slide.speed}
                        aria-hidden="true"
                      >
                        <Image
                          src={asset(slide.src)}
                          alt={slide.alt}
                          fill
                          sizes="(max-width: 1023px) 80vw, 34vw"
                          quality={86}
                        />
                      </div>
                    </div>
                    <figcaption className="v-cap">
                      <span className="eyebrow">{slide.no}</span>
                      <span>{slide.caption}</span>
                    </figcaption>
                  </div>
                </div>
              </figure>
            )
          )}
        </div>

        <div className="visuals-bottom">
          <div className="container">
            <div className="visuals-bottom-row">
              <span className="eyebrow">Scroll — 横向浏览</span>
              <div className="visuals-progress" aria-hidden="true">
                <span className="visuals-progress-fill" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
