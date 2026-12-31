import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check } from "lucide-react";
import { audioEngine } from "../../lib/audio";
import { ScrollTrigger, scrollToChapter } from "../../lib/scroll";
import { newYearTarget } from "../../lib/time";
import { useSettings } from "../../hooks/useSettings";
import { AccessibilityControls } from "../ui/AccessibilityControls";
import { MusicPlayer } from "../ui/MusicPlayer";
import { ProgressIndicator } from "../ui/ProgressIndicator";
import { Countdown } from "./Countdown";
import { Ending } from "./Ending";
import { Entrance } from "./Entrance";
import { Message } from "./Message";
import { NewYear } from "./NewYear";
import { Reflection } from "./Reflection";
import { Wish } from "./Wish";

type Stage = "entrance" | "entering" | "live";

interface ToastState {
  id: number;
  message: string;
}

/**
 * EXPERIENCE CONTROLLER
 * Owns the single source of truth for:
 *  - stage: entrance → entering → live (replay returns to entrance)
 *  - yearState: pre-New-Year vs after local midnight on 1 Jan 2027
 *  - the one-off midnight celebration token (never repeats)
 *  - current chapter for the fixed progress indicator
 *  - global chrome: accessibility, music player, toast, zero flash
 */
export function Experience() {
  const settings = useSettings();
  const reduceMotion = settings.reduceMotion;

  const [target] = useState<number>(() => newYearTarget());
  const initialIsNewYearRef = useRef<boolean>(Date.now() >= target);
  const [isNewYear, setIsNewYear] = useState<boolean>(initialIsNewYearRef.current);

  const [stage, setStage] = useState<Stage>("entrance");
  const stageRef = useRef<Stage>("entrance");

  const [chapter, setChapter] = useState(0);
  const [celebrateToken, setCelebrateToken] = useState(0);
  const [flash, setFlash] = useState(false);
  const [flashKey, setFlashKey] = useState(0);
  const [toast, setToast] = useState<ToastState | null>(null);

  /** True once the midnight event has been spent (also true for first-time visitors after midnight). */
  const celebratedRef = useRef<boolean>(initialIsNewYearRef.current);
  /** Set when midnight strikes while the visitor is still on the entrance card. */
  const pendingBurstRef = useRef(false);
  const toastTimerRef = useRef<number | null>(null);

  const setStageSafe = useCallback((next: Stage) => {
    stageRef.current = next;
    setStage(next);
  }, []);

  const triggerFlash = useCallback(() => {
    setFlashKey((value) => value + 1);
    setFlash(true);
  }, []);

  const notify = useCallback((message: string) => {
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    setToast({ id: Date.now(), message });
    toastTimerRef.current = window.setTimeout(() => setToast(null), 3000);
  }, []);

  // Lock page scroll while the entrance title card is in front.
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("is-locked", stage !== "live");
    return () => root.classList.remove("is-locked");
  }, [stage]);

  useEffect(
    () => () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    },
    [],
  );

  // ---------------- entrance flow ----------------
  const handleEnter = useCallback(() => {
    if (stageRef.current !== "entrance") return;
    setStageSafe("entering");
    // This call happens inside the click gesture → browsers allow playback.
    audioEngine.play();
  }, [setStageSafe]);

  const handleEntered = useCallback(() => {
    const pending = pendingBurstRef.current;
    pendingBurstRef.current = false;

    // Unlock immediately so the programmatic scroll below is never swallowed.
    document.documentElement.classList.remove("is-locked");
    setStageSafe("live");
    setChapter(pending ? 3 : 1);

    if (pending && !celebratedRef.current) {
      celebratedRef.current = true;
      setCelebrateToken((value) => value + 1);
      triggerFlash();
      requestAnimationFrame(() => {
        scrollToChapter("chapter-new-year", false);
        window.setTimeout(() => ScrollTrigger.refresh(), 80);
      });
    } else {
      window.scrollTo({ top: 0, behavior: "auto" });
      requestAnimationFrame(() => ScrollTrigger.refresh());
    }
  }, [setStageSafe, triggerFlash]);

  // ---------------- midnight event ----------------
  const handleMidnight = useCallback(() => {
    setIsNewYear(true);
    triggerFlash();

    if (stageRef.current !== "live") {
      // Still on the entrance card: celebrate the moment as soon as they enter.
      pendingBurstRef.current = true;
      return;
    }
    if (celebratedRef.current) return;

    celebratedRef.current = true;
    setCelebrateToken((value) => value + 1);

    // Let React swap the threshold for the live chapter before scrolling.
    window.setTimeout(() => {
      scrollToChapter("chapter-new-year", true);
      window.setTimeout(() => ScrollTrigger.refresh(), 900);
    }, 160);
  }, [triggerFlash]);

  // ---------------- replay ----------------
  const handleReplay = useCallback(() => {
    pendingBurstRef.current = false;
    window.scrollTo({ top: 0, behavior: "auto" });
    setChapter(0);
    setStageSafe("entrance");
  }, [setStageSafe]);

  // ---------------- chapter tracking ----------------
  useEffect(() => {
    if (stage !== "live") {
      setChapter(0);
      return;
    }
    const sections = Array.from(document.querySelectorAll<HTMLElement>("[data-chapter]"));
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        if (visible.length === 0) return;
        visible.sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        const value = Number(visible[0].target.getAttribute("data-chapter"));
        if (Number.isFinite(value)) setChapter(value);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [stage, isNewYear]);

  // Keep ScrollTrigger measurements honest when layout/content changes.
  useEffect(() => {
    if (stage !== "live") return;
    let cancelled = false;
    const refresh = () => {
      if (!cancelled) ScrollTrigger.refresh();
    };
    const raf = requestAnimationFrame(refresh);
    const timer = window.setTimeout(refresh, 420);
    window.addEventListener("load", refresh);
    if (document.fonts?.ready) {
      document.fonts.ready.then(refresh).catch(() => undefined);
    }
    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      window.clearTimeout(timer);
      window.removeEventListener("load", refresh);
    };
  }, [stage, isNewYear, reduceMotion]);

  // Keyboard shortcut: M mutes / unmutes once inside the experience.
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey) return;
      const el = event.target as HTMLElement | null;
      if (el && (el.tagName === "INPUT" || el.tagName === "TEXTAREA" || el.isContentEditable)) return;
      if (event.key.toLowerCase() === "m" && stageRef.current === "live") {
        audioEngine.toggleMute();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const live = stage === "live";
  const flashPeak = reduceMotion ? 0.45 : 0.86;

  return (
    <div className="app" data-stage={stage} data-year={isNewYear ? "newyear" : "pre"}>
      <div className="site-layer" inert={!live ? true : undefined}>
        <ProgressIndicator chapter={chapter} visible={live} />

        <main id="main">
          <h1 className="sr-only">A New Chapter — 2027 New Year Experience</h1>
          <Reflection reduceMotion={reduceMotion} />

          {!isNewYear && (
            <Countdown target={target} reduceMotion={reduceMotion} onMidnight={handleMidnight} />
          )}

          <NewYear isNewYear={isNewYear} celebrateToken={celebrateToken} reduceMotion={reduceMotion} />
          <Message reduceMotion={reduceMotion} />
          <Wish reduceMotion={reduceMotion} />
          <Ending reduceMotion={reduceMotion} onReplay={handleReplay} onNotify={notify} />
        </main>

        <MusicPlayer enabled={live} />
      </div>

      <AccessibilityControls settings={settings} />

      {stage !== "live" && (
        <Entrance reduceMotion={reduceMotion} onEnter={handleEnter} onExited={handleEntered} />
      )}

      <AnimatePresence>
        {flash && (
          <motion.div
            key={flashKey}
            className="zero-flash"
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, flashPeak, flashPeak * 0.5, 0] }}
            transition={{
              duration: reduceMotion ? 0.9 : 2.4,
              times: [0, 0.1, 0.36, 1],
              ease: "easeOut",
            }}
            onAnimationComplete={() => setFlash(false)}
          />
        )}
      </AnimatePresence>

      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            className="toast"
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          >
            <Check size={14} strokeWidth={1.8} aria-hidden="true" />
            <span>{toast.message}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="grain" aria-hidden="true" />
    </div>
  );
}
