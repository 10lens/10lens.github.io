import { useEffect, useRef } from "react";
import { asset } from "../../lib/asset";
import { gsap } from "../../lib/scroll";
import { ScrollCue } from "../ui/ScrollCue";

interface ReflectionProps {
  reduceMotion: boolean;
}

/**
 * CHAPTER 01 — THE LAST MOMENTS.
 * Sticky full-screen landscape with slow cinematic parallax. The title is
 * present as soon as the entrance lifts; scrolling reveals the supporting copy
 * and then lets the whole message sink into the dark.
 */
export function Reflection({ reduceMotion }: ReflectionProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (reduceMotion) return;

    const ctx = gsap.context(() => {
      // Explicit starting states: CSS/default DOM stays visible if JS or motion is off.
      gsap.set(".reflection__media", { scale: 1.12, yPercent: -1.5 });
      gsap.set(".reflection__overlay", { opacity: 0.5 });
      gsap.set(".reflection__rule", { scaleX: 0, transformOrigin: "left center" });
      gsap.set(".reflection__sub", { opacity: 0, y: 18 });
      gsap.set(".reflection__body-line", { opacity: 0, y: 18 });

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.7,
          invalidateOnRefresh: true,
        },
      });

      tl.to(".reflection__media", { scale: 1.02, yPercent: 2.5, duration: 1 }, 0)
        .to(".reflection__overlay", { opacity: 1, duration: 1 }, 0)
        .to(".reflection__cue", { opacity: 0, duration: 0.05 }, 0.03)
        .to(".reflection__rule", { scaleX: 1, duration: 0.2, ease: "power2.out" }, 0.16)
        .to(".reflection__sub", { opacity: 1, y: 0, duration: 0.18, ease: "power2.out" }, 0.19)
        .to(
          ".reflection__body-line",
          { opacity: 1, y: 0, duration: 0.17, stagger: 0.055, ease: "power2.out" },
          0.24,
        )
        // hold, then let the message fall away before the countdown rises
        .to(".reflection__content", { opacity: 0, y: -46, duration: 0.14, ease: "power1.in" }, 0.87);
    }, section);

    return () => ctx.revert();
  }, [reduceMotion]);

  return (
    <section
      ref={sectionRef}
      id="chapter-moments"
      data-chapter="1"
      className="scene-reflection"
      aria-labelledby="reflection-title"
    >
      <div className="reflection__sticky">
        <div className="reflection__media" aria-hidden="true">
          <img
            src={asset("images/reflection.webp")}
            alt=""
            fetchPriority="high"
            decoding="async"
          />
        </div>
        <div className="reflection__overlay" aria-hidden="true" />
        <div className="reflection__vignette" aria-hidden="true" />

        <div className="reflection__content">
          <div className="reflection__eyebrow">
            <span className="kicker">Chapter 01 — The Last Moments</span>
            <span className="reflection__eyebrow-rule" aria-hidden="true" />
            <span className="kicker reflection__eyebrow-zh cn">最后时刻</span>
          </div>

          <h2 id="reflection-title" className="reflection__title">
            <span className="line-mask">
              <span className="line-inner">Every ending</span>
            </span>
            <span className="line-mask">
              <span className="line-inner">
                holds a <em>beginning.</em>
              </span>
            </span>
          </h2>

          <div className="reflection__foot">
            <div className="reflection__rule" aria-hidden="true" />
            <div className="reflection__sub">
              <p>Before we move forward, let’s take a moment.</p>
              <p className="reflection__sub-cn cn">在继续向前之前，先停留片刻。</p>
            </div>
            <div className="reflection__body cn">
              <p className="reflection__body-line">有些日子平淡无奇，有些瞬间却值得反复想起。</p>
              <p className="reflection__body-line">
                我们走过不同的道路，遇见不同的人，也在不知不觉中成为了新的自己。
              </p>
              <p className="reflection__body-line reflection__body-line--last">这一年，至此告一段落。</p>
            </div>
          </div>
        </div>

        <div className="reflection__cue">
          <ScrollCue label="Scroll" />
        </div>
      </div>
    </section>
  );
}
