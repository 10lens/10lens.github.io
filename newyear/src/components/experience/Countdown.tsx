import { Fragment, type CSSProperties } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { asset } from "../../lib/asset";
import { useCountdown } from "../../hooks/useCountdown";
import { localClock, localDateLabel, pad2, timezoneLabel } from "../../lib/time";
import { ScrollCue } from "../ui/ScrollCue";

interface CountdownProps {
  target: number;
  reduceMotion: boolean;
  onMidnight: () => void;
}

interface RollingDigitsProps {
  value: string;
  reduceMotion: boolean;
}

/** One rolling digit; fixed width keeps the countdown rock-solid while it flips. */
function RollingDigits({ value, reduceMotion }: RollingDigitsProps) {
  const chars = value.split("");
  return (
    <span className="cd-number" aria-hidden="true">
      {chars.map((char, index) => (
        <span className="cd-digit" key={index}>
          {reduceMotion ? (
            <span className="cd-digit__face">{char}</span>
          ) : (
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={char}
                className="cd-digit__face"
                initial={{ y: "-84%", opacity: 0 }}
                animate={{ y: "0%", opacity: 1 }}
                exit={{ y: "84%", opacity: 0 }}
                transition={{ duration: 0.56, ease: [0.22, 1, 0.36, 1] }}
              >
                {char}
              </motion.span>
            </AnimatePresence>
          )}
        </span>
      ))}
    </span>
  );
}

/**
 * CHAPTER 02 — THE COUNTDOWN.
 * Uses the visitor's local midnight (1 Jan 2027 00:00:00). In the final minutes
 * secondary copy recedes while the rings pull toward the centre; at zero the
 * controller receives a single onMidnight event.
 */
export function Countdown({ target, reduceMotion, onMidnight }: CountdownProps) {
  const { now, remaining, parts, isNewYear } = useCountdown(target, onMidnight);

  const imminence = Math.min(1, Math.max(0, 1 - remaining / 600000)); // final 10 minutes
  const isFinal = remaining > 0 && remaining <= 60000;
  const { zone, offset } = timezoneLabel(now);
  const clock = localClock(now);
  const dateLabel = localDateLabel(now);

  const units = [
    { label: "Days", value: pad2(parts.days), word: "days" },
    { label: "Hours", value: pad2(parts.hours), word: "hours" },
    { label: "Minutes", value: pad2(parts.minutes), word: "minutes" },
    { label: "Seconds", value: pad2(parts.seconds), word: "seconds" },
  ];

  const accessibleTime = isNewYear
    ? "The new year has arrived."
    : `${parts.days} days, ${parts.hours} hours, ${parts.minutes} minutes, ${parts.seconds} seconds until 2027 in your local time.`;

  return (
    <section
      id="chapter-countdown"
      data-chapter="2"
      className={`countdown ${isFinal ? "is-final" : ""}`}
      style={
        {
          "--pull": imminence.toFixed(4),
          "--s1": (1.2 - 0.84 * imminence).toFixed(4),
          "--s2": (1.28 - 0.94 * imminence).toFixed(4),
          "--s3": (1.36 - 1.04 * imminence).toFixed(4),
          "--ro": (0.36 + 0.56 * imminence).toFixed(4),
          "--ro2": imminence.toFixed(4),
          "--ps": (0.5 + 1.8 * imminence).toFixed(4),
        } as CSSProperties
      }
      aria-labelledby="countdown-title"
    >
      <div className="countdown__bg" aria-hidden="true">
        <img
          src={asset("images/midnight.webp")}
          alt=""
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className="countdown__scrim" aria-hidden="true" />

      <div className="countdown__rings" aria-hidden="true">
        <span className="countdown__ring countdown__ring--1" />
        <span className="countdown__ring countdown__ring--2" />
        <span className="countdown__ring countdown__ring--3" />
        <span className="countdown__pulse" />
      </div>

      <div className="countdown__content">
        <div className="countdown__meta">
          <span className="kicker">Chapter 02 — The Countdown</span>
          <span className="countdown__clock">
            Local time <b>{clock}</b>
            <span className="countdown__clock-sep">·</span>
            {zone}
            <span className="countdown__clock-sep">·</span>
            {offset}
          </span>
        </div>

        <h2 id="countdown-title" className="countdown__title">
          A moment before
          <br />
          <span>everything changes.</span>
        </h2>

        <div
          className="countdown__digits"
          role="timer"
          aria-live="off"
          aria-label={accessibleTime}
        >
          {units.map((unit, index) => (
            <Fragment key={unit.label}>
              {index > 0 && (
                <span className="cd-colon" aria-hidden="true">
                  :
                </span>
              )}
              <div className="cd-unit">
                <div className="cd-value">
                  <RollingDigits value={unit.value} reduceMotion={reduceMotion} />
                </div>
                <div className="cd-label">{unit.label}</div>
              </div>
            </Fragment>
          ))}
        </div>

        <div className="countdown__foot">
          <span>
            Your local time <span className="countdown__dot">·</span> {dateLabel} — 2027.01.01
          </span>
          <span className="countdown__foot-note">
            {isFinal
              ? "Stay — the next chapter is about to begin."
              : "2027 arrives at 00:00:00 on this device."}
          </span>
        </div>
      </div>

      <div className="countdown__cue">
        <ScrollCue label={isFinal ? "Almost" : "Wait"} />
      </div>
    </section>
  );
}
