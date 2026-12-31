import { useEffect, useRef, useState } from "react";
import { motion, type Variants } from "framer-motion";
import { gsap } from "../../lib/scroll";
import { CelebrationCanvas } from "../effects/CelebrationCanvas";
import { ScrollCue } from "../ui/ScrollCue";

interface NewYearProps {
  isNewYear: boolean;
  /** 0 on a first visit after midnight (static); increments once if midnight happens live. */
  celebrateToken: number;
  reduceMotion: boolean;
}

interface RevealCustom {
  burst: boolean;
  reduce: boolean;
}

const parentVariants: Variants = {
  hidden: { opacity: 1 },
  hiddenBurst: { opacity: 1 },
  visible: (c?: RevealCustom) => {
    const burst = c?.burst ?? false;
    return {
      opacity: 1,
      transition: {
        delayChildren: burst ? 0.42 : 0.06,
        staggerChildren: burst ? 0.34 : 0.14,
      },
    };
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 22 },
  hiddenBurst: { opacity: 0, y: 24, filter: "blur(10px)" },
  visible: (c?: RevealCustom) => {
    const burst = c?.burst ?? false;
    const reduce = c?.reduce ?? false;
    return {
      opacity: 1,
      y: 0,
      filter: "blur(0px)",
      transition: {
        duration: reduce ? 0.25 : burst ? 1.5 : 1.0,
        ease: [0.16, 1, 0.3, 1],
      },
    };
  },
};

const yearVariants: Variants = {
  hidden: { opacity: 0, y: 26, scale: 0.96 },
  hiddenBurst: { opacity: 0, y: "4vh", scale: 1.22, filter: "blur(24px)" },
  visible: (c?: RevealCustom) => {
    const burst = c?.burst ?? false;
    const reduce = c?.reduce ?? false;
    if (reduce) {
      return {
        opacity: 1,
        y: 0,
        scale: 1,
        filter: "blur(0px)",
        transition: { duration: 0.25 },
      };
    }
    return {
      opacity: 1,
      y: 0,
      scale: 1,
      filter: "blur(0px)",
      transition: {
        duration: burst ? 2.7 : 1.25,
        ease: [0.16, 1, 0.3, 1],
        delay: burst ? 0.2 : 0,
      },
    };
  },
};

/** Pre-midnight state of Chapter 03: a quiet threshold, intentionally uncelebrated. */
function Threshold() {
  return (
    <section
      id="chapter-new-year"
      data-chapter="3"
      className="threshold"
      aria-label="The New Beginning — waiting for midnight"
    >
      <div className="threshold__glow" aria-hidden="true" />
      <div className="threshold__ghost" aria-hidden="true">
        2027
      </div>
      <div className="threshold__content">
        <span className="kicker">Chapter 03 — The New Beginning</span>
        <h2 className="threshold__title">Almost time.</h2>
        <p className="threshold__text">
          The next chapter begins the moment the countdown reaches zero.
        </p>
        <p className="threshold__zh cn">零点之后，这一页会为你翻开。</p>
      </div>
    </section>
  );
}

/**
 * CHAPTER 03 — THE NEW BEGINNING.
 * - Live midnight: one silver-white light pulse, particles radiate outward, 2027
 *   emerges from the distance and the greeting arrives. Fires once, never repeats.
 * - First visit after midnight: the same chapter is already open, static.
 */
export function NewYear({ isNewYear, celebrateToken, reduceMotion }: NewYearProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [bursting, setBursting] = useState(false);

  const hasBurst = celebrateToken > 0 && !reduceMotion;

  useEffect(() => {
    if (!isNewYear || celebrateToken <= 0 || reduceMotion) {
      setBursting(false);
      return;
    }
    setBursting(true);
    const timer = window.setTimeout(() => setBursting(false), 8200);
    return () => window.clearTimeout(timer);
  }, [isNewYear, celebrateToken, reduceMotion]);

  useEffect(() => {
    if (!isNewYear || reduceMotion) return;
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.set(".newyear__bg", { scale: 1.07, yPercent: -2 });
      gsap.set(".newyear__parallax", { yPercent: 5 });
      gsap.set(".newyear__year-wrap", { scale: 1 });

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
      tl.to(".newyear__bg", { scale: 1.0, yPercent: 2, duration: 1 }, 0)
        .to(".newyear__parallax", { yPercent: -5, duration: 1 }, 0)
        .to(".newyear__year-wrap", { scale: 1.035, duration: 1 }, 0);
    }, section);

    return () => ctx.revert();
  }, [isNewYear, reduceMotion]);

  if (!isNewYear) return <Threshold />;

  const custom: RevealCustom = { burst: hasBurst, reduce: reduceMotion };

  return (
    <section
      ref={sectionRef}
      id="chapter-new-year"
      data-chapter="3"
      className={`newyear ${bursting ? "is-bursting" : ""} ${hasBurst ? "has-burst" : ""}`}
      aria-labelledby="newyear-title"
    >
      <div className="newyear__sticky">
        <div className="newyear__bg" aria-hidden="true">
          <div className="newyear__halo" />
          <div className="newyear__disc" />
          <div className="newyear__orbit" />
          <div className="newyear__beam" />
          <div className="newyear__horizon" />
        </div>

        <CelebrationCanvas burstToken={celebrateToken} ambient={isNewYear} reduceMotion={reduceMotion} />

        <div className="newyear__parallax">
          <motion.div
            key={`newyear-${celebrateToken}`}
            className="newyear__inner"
            custom={custom}
            variants={parentVariants}
            initial={hasBurst ? "hiddenBurst" : "hidden"}
            animate={hasBurst || reduceMotion ? "visible" : undefined}
            whileInView={!hasBurst && !reduceMotion ? "visible" : undefined}
            viewport={!hasBurst && !reduceMotion ? { once: true, amount: 0.35 } : undefined}
          >
            <motion.div className="newyear__topline" custom={custom} variants={itemVariants}>
              <span className="newyear__line" aria-hidden="true" />
              <span className="newyear__happy">Happy New Year</span>
              <span className="newyear__line" aria-hidden="true" />
            </motion.div>

            <div className="newyear__year-wrap">
              <motion.h2 id="newyear-title" className="newyear__year" custom={custom} variants={yearVariants}>
                2027
              </motion.h2>
            </div>

            <motion.p className="newyear__sub" custom={custom} variants={itemVariants}>
              A whole new world of possibilities.
            </motion.p>
            <motion.p className="newyear__zh cn" custom={custom} variants={itemVariants}>
              新年快乐。愿新的一章，由你亲手写下。
            </motion.p>
          </motion.div>
        </div>

        <div className="newyear__cue">
          <ScrollCue label="Continue" />
        </div>
      </div>
    </section>
  );
}
