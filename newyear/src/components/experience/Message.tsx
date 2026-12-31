import { useEffect, useRef } from "react";
import { asset } from "../../lib/asset";
import { gsap } from "../../lib/scroll";

interface MessageProps {
  reduceMotion: boolean;
}

/**
 * CHAPTER 04 — A MESSAGE TO EVERYONE.
 * A quiet sticky scene: lines arrive one by one over a low-contrast river,
 * the closing line lingers, then the whole message dissolves into the next chapter.
 */
export function Message({ reduceMotion }: MessageProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      if (reduceMotion) {
        gsap.set(
          [".message__kicker", ".message__title .line-inner", ".message__line", ".message__ending"],
          { opacity: 0 },
        );
        gsap.to(
          [".message__kicker", ".message__title .line-inner", ".message__line", ".message__ending"],
          {
            opacity: 1,
            duration: 0.6,
            stagger: 0.06,
            ease: "power2.out",
            scrollTrigger: { trigger: section, start: "top 70%", once: true },
          },
        );
        return;
      }

      // Explicit initial states for every element (staggered fromTo tweens only
      // initialise their first target while a scrubbed timeline sits at 0).
      gsap.set(".message__media", { yPercent: -2.5, scale: 1.14 });
      gsap.set(".message__overlay", { opacity: 0.86 });
      gsap.set(".message__kicker", { opacity: 0, y: 14 });
      gsap.set(".message__title .line-inner", { yPercent: 114 });
      gsap.set(".message__line", { opacity: 0, y: 20, filter: "blur(6px)" });
      gsap.set(".message__ending", { opacity: 0, y: 18, filter: "blur(5px)" });
      gsap.set(".message__content", { opacity: 1, y: 0 });

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom bottom",
          scrub: 0.75,
          invalidateOnRefresh: true,
        },
      });

      tl.to(".message__media", { yPercent: 2.5, scale: 1.02, duration: 1 }, 0)
        .to(".message__overlay", { opacity: 1, duration: 1 }, 0)
        .to(".message__kicker", { opacity: 1, y: 0, duration: 0.12, ease: "power2.out" }, 0.04)
        .to(
          ".message__title .line-inner",
          { yPercent: 0, duration: 0.26, stagger: 0.065, ease: "power3.out" },
          0.075,
        )
        .to(
          ".message__line",
          { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.15, stagger: 0.055, ease: "power2.out" },
          0.28,
        )
        .to(
          ".message__ending",
          { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.16, ease: "power2.out" },
          0.65,
        )
        // hold, then let the message fade out before the next chapter rises
        .to(".message__content", { opacity: 0, y: -34, duration: 0.1, ease: "power1.in" }, 0.9);
    }, section);

    return () => ctx.revert();
  }, [reduceMotion]);

  return (
    <section
      ref={sectionRef}
      id="chapter-message"
      data-chapter="4"
      className="scene-message"
      aria-labelledby="message-title"
    >
      <div className="message__sticky">
        <div className="message__media" aria-hidden="true">
          <img
            src={asset("images/message.webp")}
            alt=""
            loading="lazy"
            decoding="async"
          />
        </div>
        <div className="message__overlay" aria-hidden="true" />
        <div className="message__vignette" aria-hidden="true" />

        <div className="message__content">
          <p className="kicker message__kicker">Chapter 04 — A Message to Everyone</p>

          <h2 id="message-title" className="message__title">
            <span className="line-mask">
              <span className="line-inner">Make this year</span>
            </span>
            <span className="line-mask">
              <span className="line-inner">
                <em>yours.</em>
              </span>
            </span>
          </h2>

          <div className="message__copy cn">
            <div className="message__stanza">
              <p className="message__line">不必急着抵达某个地方。</p>
              <p className="message__line">不必让每一天都意义非凡。</p>
            </div>
            <div className="message__stanza">
              <p className="message__line">希望你有勇气开始，也有耐心坚持；</p>
              <p className="message__line">有机会遇见惊喜，也有能力面对未知。</p>
            </div>
            <div className="message__stanza">
              <p className="message__line">愿新的一年，</p>
              <p className="message__line">你依然热爱生活，也依然期待明天。</p>
            </div>
          </div>

          <p className="message__ending">May 2027 be a year worth remembering.</p>
        </div>
      </div>
    </section>
  );
}
