"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { asset } from "@/lib/asset";

const frames = [
  { src: "/images/work-mist-2.jpg", alt: "雾中的山影，层层退远", caption: "雾退到山背后" },
  { src: "/images/work-city-2.jpg", alt: "失焦的城市灯光，横向铺开", caption: "雨把灯拉长" },
  { src: "/images/work-trails-2.jpg", alt: "暖色长曝光光轨穿过画面", caption: "一段旋律经过房间" },
  { src: "/images/work-space-2.jpg", alt: "极简的暖白色画面与细线", caption: "纸和留白" },
  { src: "/images/work-grid-2.jpg", alt: "透视网格线汇向远处的光点", caption: "线条走向消失点" },
];

export default function HorizontalFrames() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const mm = gsap.matchMedia();
    mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
      const distance = () => Math.max(0, track.scrollWidth - window.innerWidth);
      const bar = section.querySelector<HTMLElement>(".frames-progress-fill");
      const tween = gsap.to(track, {
        x: () => -distance(),
        ease: "none",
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
      return () => {
        tween.kill();
      };
    });

    return () => mm.revert();
  }, []);

  return (
    <section ref={sectionRef} className="frames" aria-label="影像片段">
      <div className="frames-sticky">
        <div className="frames-top container">
          <span className="eyebrow">INTERLUDE — 影像片段</span>
          <span className="eyebrow">05 FRAMES / 2025—2026</span>
        </div>

        <div className="frames-track" ref={trackRef}>
          {frames.map((frame, index) => (
            <figure className="frame-card" key={frame.src}>
              <div className="frame-card-media">
                <Image
                  src={asset(frame.src)}
                  alt={frame.alt}
                  fill
                  sizes="(max-width: 899px) 74vw, 44vw"
                  quality={86}
                />
              </div>
              <figcaption className="frame-card-cap">
                <span className="eyebrow">{String(index + 1).padStart(2, "0")}</span>
                <span>{frame.caption}</span>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="frames-bottom container">
          <span className="eyebrow">Scroll — 横向浏览</span>
          <div className="frames-progress" aria-hidden="true">
            <span className="frames-progress-fill" />
          </div>
        </div>
      </div>
    </section>
  );
}
