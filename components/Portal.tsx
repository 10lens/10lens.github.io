"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";
import { gsap } from "@/lib/gsap";
import { site } from "@/lib/site";
import { asset } from "@/lib/asset";

const depth = (value: number) =>
  ({ "--depth": value }) as unknown as CSSProperties;

const portalLines = ["旷而不远，", "淡而有味。"];

export default function Portal() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();
    mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
      const media = section.querySelector<HTMLElement>(".portal-media");
      const inner = section.querySelector<HTMLElement>(".portal-media-inner");
      const copy = section.querySelector<HTMLElement>(".portal-copy");
      const quote = section.querySelector<HTMLElement>(".portal-quote");
      const wash = section.querySelector<HTMLElement>(".portal-wash");
      if (!media || !inner || !copy || !quote || !wash) return;

      gsap.set(media, { clipPath: "inset(17% 25% 17% 25%)" });
      gsap.set(inner, { scale: 1.35 });
      gsap.set(copy, { opacity: 0, y: 40 });
      gsap.set(wash, { opacity: 0 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom bottom",
          scrub: true,
          invalidateOnRefresh: true,
        },
      });

      tl.to(media, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.62, ease: "power2.inOut" }, 0)
        .to(inner, { scale: 1.04, duration: 0.92, ease: "power1.out" }, 0)
        .to(quote, { scale: 1.055, transformOrigin: "0% 100%", duration: 0.78, ease: "none" }, 0)
        .to(copy, { opacity: 1, y: 0, duration: 0.26, ease: "power2.out" }, 0.18)
        .to(inner, { scale: 1.1, duration: 0.2, ease: "none" }, 0.8)
        .to(copy, { opacity: 0, y: -50, duration: 0.16, ease: "power1.in" }, 0.82)
        .to(wash, { opacity: 1, duration: 0.18, ease: "power1.inOut" }, 0.82);
    });

    return () => mm.revert();
  }, []);

  return (
    <section id="portal" ref={sectionRef} className="portal" aria-label="过场影像：光慢慢展开">
      <div className="portal-sticky">
        <div className="portal-media" data-mouse-depth style={depth(-8)} aria-hidden="true">
          <div className="portal-media-inner">
            <Image src={asset("/images/portal.jpg")} alt="" fill sizes="100vw" quality={86} />
          </div>
          <div className="portal-shade" />
        </div>

        <div className="portal-copy container">
          <div className="portal-copy-top">
            <span className="eyebrow">02 / 07 — 过渡</span>
            <span className="eyebrow">A TRACE OF LIGHT</span>
          </div>

          <p className="portal-quote">
            {portalLines.map((line, index) => (
              <span
                className={`line-mask${index === 1 ? " portal-line2" : ""}`}
                key={line}
              >
                <span className="rise">{line}</span>
              </span>
            ))}
          </p>

          <div className="portal-foot">
            <span className="eyebrow">KEEP SCROLLING — 光慢慢展开</span>
            <span className="eyebrow">
              {site.nameEn} — {site.volume}
            </span>
          </div>
        </div>

        <div className="portal-wash" aria-hidden="true" />
      </div>
    </section>
  );
}
