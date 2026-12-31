import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { asset } from "../../lib/asset";

interface EntranceProps {
  reduceMotion: boolean;
  /** Called inside the click gesture so audio playback is allowed. */
  onEnter: () => void;
  /** Called after the exit transition has finished. */
  onExited: () => void;
}

/**
 * CHAPTER 00 — THE ENTRANCE.
 * A full-viewport title card. Clicking ENTER EXPERIENCE unlocks audio and
 * reveals the first scene beneath; no Fullscreen API, no autoplay.
 */
export function Entrance({ reduceMotion, onEnter, onExited }: EntranceProps) {
  const [leaving, setLeaving] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(
    () => () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    },
    [],
  );

  const handleEnter = () => {
    if (leaving) return;
    setLeaving(true);
    onEnter();
    const total = reduceMotion ? 520 : 1320;
    timerRef.current = window.setTimeout(() => onExited(), total);
  };

  return (
    <motion.div
      className="entrance"
      role="dialog"
      aria-modal="true"
      aria-label="A New Chapter — 2026 to 2027"
      initial={false}
      animate={
        leaving
          ? {
              opacity: 0,
              transition: {
                duration: reduceMotion ? 0.32 : 0.95,
                delay: reduceMotion ? 0.1 : 0.34,
                ease: [0.65, 0, 0.35, 1],
              },
            }
          : { opacity: 1 }
      }
    >
      <motion.div
        className="entrance__media"
        aria-hidden="true"
        style={{ backgroundImage: `url(${asset("images/hero.webp")})` }}
        initial={reduceMotion ? { opacity: 0.52, scale: 1.04 } : { opacity: 0, scale: 1.09 }}
        animate={
          leaving
            ? {
                opacity: 0,
                scale: 1.12,
                transition: { duration: reduceMotion ? 0.3 : 1.15, ease: [0.22, 1, 0.36, 1] },
              }
            : {
                opacity: 0.52,
                scale: 1.04,
                transition: { duration: reduceMotion ? 0.3 : 2.2, ease: [0.22, 1, 0.36, 1] },
              }
        }
      />
      <div className="entrance__scrim" aria-hidden="true" />
      <div className="entrance__halo" aria-hidden="true" />

      <div className="entrance__orbit" aria-hidden="true">
        <svg viewBox="0 0 900 900" fill="none">
          <g className="entrance__orbit-spin">
            <circle cx="450" cy="450" r="336" stroke="rgba(232,233,236,0.14)" strokeWidth="1" strokeDasharray="1 10" />
            <ellipse
              cx="450"
              cy="450"
              rx="410"
              ry="132"
              transform="rotate(-19 450 450)"
              stroke="rgba(232,233,236,0.16)"
              strokeWidth="1"
            />
            <circle cx="450" cy="114" r="3" fill="rgba(170,188,211,0.9)" />
          </g>
        </svg>
      </div>

      <div className="entrance__top">
        <div className="brand brand--static">
          <span className="brand__dot" aria-hidden="true" />
          <span>A NEW CHAPTER.</span>
        </div>
        <div className="entrance__range">2026 <span aria-hidden="true">→</span> 2027</div>
      </div>

      <motion.div
        className="entrance__center"
        initial={reduceMotion ? false : { opacity: 0, y: 16 }}
        animate={
          leaving
            ? {
                opacity: 0,
                y: reduceMotion ? 0 : -18,
                transition: {
                  duration: reduceMotion ? 0.26 : 0.6,
                  delay: reduceMotion ? 0.02 : 0.1,
                  ease: [0.22, 1, 0.36, 1],
                },
              }
            : {
                opacity: 1,
                y: 0,
                transition: { duration: reduceMotion ? 0.3 : 1.2, delay: reduceMotion ? 0 : 0.12, ease: [0.22, 1, 0.36, 1] },
              }
        }
      >
        <motion.h1
          className="entrance__year"
          animate={
            leaving
              ? {
                  y: reduceMotion ? 0 : -14,
                  scale: reduceMotion ? 1 : 1.035,
                  filter: reduceMotion ? "blur(0px)" : "blur(5px)",
                }
              : { y: 0, scale: 1, filter: "blur(0px)" }
          }
          transition={{ duration: reduceMotion ? 0.25 : 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          2026
        </motion.h1>

        <p className="entrance__tagline">One more moment before the next.</p>
        <p className="entrance__tagline-cn cn">在下一章开始之前，再停留一刻。</p>

        <motion.div
          className="entrance__cta"
          animate={
            leaving
              ? { opacity: 0, y: reduceMotion ? 0 : 10, transition: { duration: 0.35 } }
              : { opacity: 1, y: 0 }
          }
        >
          <button
            type="button"
            className="enter-btn"
            onClick={handleEnter}
            disabled={leaving}
            aria-label="Enter the experience and begin the music"
          >
            <span className="enter-btn__label">Enter Experience</span>
            <span className="enter-btn__arrow" aria-hidden="true">
              <ArrowRight size={17} strokeWidth={1.6} />
            </span>
          </button>
          <p className="entrance__sound">Sound on · Best with headphones</p>
        </motion.div>
      </motion.div>

      <div className="entrance__bottom">
        <span>An interactive New Year experience</span>
        <span>Sound on · Headphones recommended</span>
      </div>
    </motion.div>
  );
}
