import { useEffect, useRef, useState } from "react";
import { getTimeParts, type TimeParts } from "../lib/time";

export interface CountdownState {
  now: number;
  remaining: number;
  parts: TimeParts;
  isNewYear: boolean;
}

/**
 * Real-time countdown against an absolute local timestamp.
 * - recalculates from Date.now() on every tick (never decrements blindly)
 * - wakes up instantly on visibility/focus changes after background throttling
 * - calls onMidnight exactly once per mount when the target is reached
 */
export function useCountdown(target: number, onMidnight?: () => void): CountdownState {
  const [now, setNow] = useState<number>(() => Date.now());
  const firedRef = useRef(false);
  const callbackRef = useRef(onMidnight);
  callbackRef.current = onMidnight;

  useEffect(() => {
    firedRef.current = false;
    let timer = 0;
    let stopped = false;

    const fire = () => {
      if (firedRef.current) return;
      firedRef.current = true;
      callbackRef.current?.();
    };

    const check = () => {
      const current = Date.now();
      setNow(current);
      if (current >= target) {
        fire();
        return true;
      }
      return false;
    };

    const tick = () => {
      if (stopped) return;
      if (check()) return;
      const left = target - Date.now();
      // Aim for ~4 updates/sec; tighten to hit zero promptly in the final seconds.
      const delay = left <= 1200 ? Math.max(40, left + 16) : Math.min(250, left);
      timer = window.setTimeout(tick, delay);
    };

    tick();

    const onWake = () => {
      if (document.hidden || stopped) return;
      if (check()) {
        window.clearTimeout(timer);
        return;
      }
      window.clearTimeout(timer);
      timer = window.setTimeout(tick, Math.min(250, Math.max(40, target - Date.now())));
    };

    document.addEventListener("visibilitychange", onWake);
    window.addEventListener("focus", onWake);
    window.addEventListener("pageshow", onWake);

    return () => {
      stopped = true;
      window.clearTimeout(timer);
      document.removeEventListener("visibilitychange", onWake);
      window.removeEventListener("focus", onWake);
      window.removeEventListener("pageshow", onWake);
    };
  }, [target]);

  const remaining = Math.max(0, target - now);
  const parts = getTimeParts(remaining);
  return { now, remaining, parts, isNewYear: remaining <= 0 };
}
