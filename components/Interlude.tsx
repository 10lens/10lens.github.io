"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { site } from "@/lib/site";
import { asset } from "@/lib/asset";

const layers = [
  { src: "/images/hero-bg.jpg", alt: "" },
  { src: "/images/work-mist-2.jpg", alt: "" },
  { src: "/images/work-city-2.jpg", alt: "" },
];

export default function Interlude() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const mm = gsap.matchMedia();
    mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      const layer2 = root.querySelector<HTMLElement>(".il-layer--2");
      const layer3 = root.querySelector<HTMLElement>(".il-layer--3");
      const inner1 = root.querySelector<HTMLElement>(".il-layer--1 .il-layer-inner");
      const inner2 = root.querySelector<HTMLElement>(".il-layer--2 .il-layer-inner");
      const inner3 = root.querySelector<HTMLElement>(".il-layer--3 .il-layer-inner");
      const copy = root.querySelector<HTMLElement>(".il-copy");
      const wash = root.querySelector<HTMLElement>(".il-wash");
      const lines = Array.from(root.querySelectorAll<HTMLElement>(".il-line"));
      if (!layer2 || !layer3 || !inner1 || !inner2 || !inner3 || !copy || !wash) return;

      gsap.set(layer2, { clipPath: "inset(0% 0% 0% 100%)" });
      gsap.set(layer3, { clipPath: "inset(100% 0% 0% 0%)" });
      gsap.set(lines, { yPercent: 110, opacity: 0 });
      gsap.set(copy, { opacity: 0 });
      gsap.set(wash, { opacity: 0 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
          invalidateOnRefresh: true,
        },
      });

      tl.fromTo(
        inner1,
        { yPercent: -3, scale: 1.04 },
        { yPercent: 4, scale: 1.14, duration: 1, ease: "none" },
        0
      )
        .to(copy, { opacity: 1, duration: 0.08, ease: "none" }, 0.06)
        .to(lines[0], { yPercent: 0, opacity: 1, duration: 0.2, ease: "expo.out" }, 0.12)
        .fromTo(inner2, { scale: 1.25 }, { scale: 1.02, duration: 0.8, ease: "none" }, 0.2)
        .to(layer2, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.28, ease: "power2.inOut" }, 0.22)
        .to(lines[1], { yPercent: 0, opacity: 1, duration: 0.2, ease: "expo.out" }, 0.34)
        .fromTo(inner3, { scale: 1.22 }, { scale: 1.03, duration: 0.8, ease: "none" }, 0.5)
        .to(layer3, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.28, ease: "power2.inOut" }, 0.5)
        .to(copy, { yPercent: -6, duration: 0.26, ease: "none" }, 0.86)
        .to(wash, { opacity: 1, duration: 0.14, ease: "power1.inOut" }, 0.86);
    });

    return () => mm.revert();
  }, []);

  return (
    <section ref={rootRef} className="interlude" aria-label="影像过渡">
      <div className="il-sticky">
        <div className="il-layers" aria-hidden="true">
          {layers.map((layer, index) => (
            <div className={`il-layer il-layer--${index + 1}`} key={layer.src}>
              <div className="il-layer-inner">
                <Image src={asset(layer.src)} alt={layer.alt} fill sizes="100vw" quality={86} />
              </div>
            </div>
          ))}
          <div className="il-vignette" />
          <div className="grain-layer" />
        </div>

        <div className="il-copy container">
          <div className="il-meta">
            <span className="eyebrow">{site.interlude.eyebrow}</span>
            <span className="eyebrow">{site.interlude.eyebrowRight}</span>
          </div>

          <p className="il-quote">
            {site.interlude.lines.map((line, index) => (
              <span
                className={`line-mask${index === 1 ? " il-line2" : ""}`}
                key={line}
              >
                <span className="rise il-line">{line}</span>
              </span>
            ))}
          </p>

          <div className="il-foot">
            <span className="eyebrow">{site.interlude.footLeft}</span>
            <span className="eyebrow">
              {site.nameEn} — {site.volume}
            </span>
          </div>
        </div>

        <div className="il-wash" aria-hidden="true" />
      </div>
    </section>
  );
}
