import { useEffect, useRef } from "react";
import { ArrowUp, RotateCcw } from "lucide-react";
import { asset } from "../../lib/asset";
import { gsap, scrollToChapter } from "../../lib/scroll";
import { ShareButton } from "../ui/ShareButton";

interface EndingProps {
  reduceMotion: boolean;
  onReplay: () => void;
  onNotify: (message: string) => void;
}

/**
 * CHAPTER 06 — THE END IS ANOTHER BEGINNING.
 * Closing title, three functional actions (replay / share / back to top) and colophon.
 */
export function Ending({ reduceMotion, onReplay, onNotify }: EndingProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray<HTMLElement>("[data-ending-reveal]", section);

      if (reduceMotion) {
        gsap.set(items, { opacity: 0 });
        gsap.to(items, {
          opacity: 1,
          duration: 0.55,
          stagger: 0.06,
          ease: "power2.out",
          scrollTrigger: { trigger: section, start: "top 70%", once: true },
        });
        return;
      }

      gsap.set(items, { opacity: 0, y: 40 });
      gsap.to(items, {
        opacity: 1,
        y: 0,
        duration: 1.05,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: { trigger: section, start: "top 58%", once: true },
      });

      gsap.set(".ending__media img", { scale: 1.13, yPercent: -2 });
      gsap.to(".ending__media img", {
        scale: 1.02,
        yPercent: 2,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.8,
          invalidateOnRefresh: true,
        },
      });
    }, section);

    return () => ctx.revert();
  }, [reduceMotion]);

  return (
    <section
      ref={sectionRef}
      id="chapter-ending"
      data-chapter="6"
      className="ending"
      aria-labelledby="ending-title"
    >
      <div className="ending__media">
        <img
          src={asset("images/ending.webp")}
          alt="蓝调时刻的湖畔，一个人撑着伞坐在岸边，望着对岸的灯火与倒影"
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className="ending__gradient" aria-hidden="true" />

      <div className="ending__inner">
        <div className="ending__copy">
          <p className="kicker ending__kicker" data-ending-reveal>
            Chapter 06 — The End Is Another Beginning
          </p>

          <h2 id="ending-title" className="ending__title" data-ending-reveal>
            <span>A New</span>
            <span>Chapter.</span>
          </h2>

          <div className="ending__subwrap" data-ending-reveal>
            <p className="ending__sub">The story continues.</p>
            <p className="ending__sub-cn cn">故事还在继续。</p>
          </div>

          <div className="ending__actions" data-ending-reveal>
            <button type="button" className="pill pill--solid" onClick={onReplay}>
              <RotateCcw size={14} strokeWidth={1.7} />
              <span>Replay Experience</span>
            </button>
            <ShareButton onNotify={onNotify} />
            <button
              type="button"
              className="ending__back"
              onClick={() => scrollToChapter("chapter-moments", true)}
            >
              <span className="ending__back-icon" aria-hidden="true">
                <ArrowUp size={14} strokeWidth={1.6} />
              </span>
              <span>Back to the Beginning</span>
            </button>
          </div>

          <p className="ending__credit" data-ending-reveal>
            Photography, original score &amp; build — 旷淡 · KUANGDAN / 10Lens
          </p>
        </div>
      </div>

      <footer className="ending__footer" data-ending-reveal>
        <span>Designed for the moments that matter.</span>
        <span className="ending__footer-years">2026 — 2027</span>
      </footer>
    </section>
  );
}
