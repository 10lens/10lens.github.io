import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, RotateCcw, Sparkles } from "lucide-react";
import { asset } from "../../lib/asset";
import { WishSky, type WishSignal } from "../effects/WishSky";

interface WishProps {
  reduceMotion: boolean;
}

type Phase = "idle" | "offering" | "granted";

const STORAGE_KEY = "anc:wish:2027";

function readStoredWish(): string | null {
  try {
    const value = window.localStorage.getItem(STORAGE_KEY);
    if (!value) return null;
    const text = value.trim().slice(0, 120);
    return text.length > 0 ? text : null;
  } catch {
    return null;
  }
}

/**
 * CHAPTER 05 — MAKE A WISH.
 * Entirely local: the wish is never sent anywhere. It rises as a slow comet
 * into the Canvas star field and settles as a brighter star, remembered only
 * in this browser's localStorage.
 */
export function Wish({ reduceMotion }: WishProps) {
  const [initialWish] = useState<string | null>(() => readStoredWish());
  const [phase, setPhase] = useState<Phase>(initialWish ? "granted" : "idle");
  const [wish, setWish] = useState<string>(initialWish ?? "");
  const [draft, setDraft] = useState("");
  const [skyWish, setSkyWish] = useState<WishSignal | null>(
    initialWish ? { id: 0, text: initialWish, launch: false } : null,
  );

  const timerRef = useRef<number | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(
    () => () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    },
    [],
  );

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (phase !== "idle") return;
    const text = draft.trim().replace(/\s+/g, " ").slice(0, 120);
    if (!text) return;

    if (timerRef.current) window.clearTimeout(timerRef.current);
    setWish(text);
    setDraft("");
    setPhase("offering");
    setSkyWish({ id: Date.now(), text, launch: true });
    try {
      window.localStorage.setItem(STORAGE_KEY, text);
    } catch {
      /* private mode: the wish still lives in this session */
    }

    timerRef.current = window.setTimeout(
      () => setPhase("granted"),
      reduceMotion ? 650 : 2300,
    );
  };

  const handleAnother = () => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* ignore */
    }
    setSkyWish(null);
    setWish("");
    setDraft("");
    setPhase("idle");
    timerRef.current = window.setTimeout(() => inputRef.current?.focus(), 120);
  };

  const offeringAnimate = reduceMotion
    ? { opacity: [0, 1, 0.9, 0] }
    : {
        opacity: [0, 1, 1, 0],
        y: [18, 0, -18, -76],
        scale: [0.98, 1, 0.97, 0.9],
        filter: ["blur(8px)", "blur(0px)", "blur(0.5px)", "blur(10px)"],
      };

  return (
    <section id="chapter-wish" data-chapter="5" className="wish" aria-labelledby="wish-title">
      <div className="wish__bg" aria-hidden="true">
        <img src={asset("images/wish-sky.webp")} alt="" loading="lazy" decoding="async" />
      </div>
      <div className="wish__scrim" aria-hidden="true" />
      <WishSky wish={skyWish} reduceMotion={reduceMotion} />

      <div className="wish__content">
        <p className="kicker">Chapter 05 — Make a Wish</p>
        <h2 id="wish-title" className="wish__title">
          What do you wish for in <em>2027</em>?
        </h2>
        <p className="wish__sub">
          Take a moment. Think of something worth looking forward to.
        </p>

        <div className="wish__stage">
          <AnimatePresence mode="wait" initial={false}>
            {phase === "idle" && (
              <motion.form
                key="wish-form"
                className="wish__form"
                onSubmit={handleSubmit}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12, filter: "blur(6px)" }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                noValidate
              >
                <label className="sr-only" htmlFor="wish-input">
                  Write your wish for 2027
                </label>
                <div className="wish__field">
                  <input
                    ref={inputRef}
                    id="wish-input"
                    className="wish__input"
                    type="text"
                    name="wish"
                    value={draft}
                    onChange={(event) => setDraft(event.target.value)}
                    placeholder="Write your wish here..."
                    maxLength={120}
                    autoComplete="off"
                    autoCorrect="off"
                    spellCheck={false}
                    enterKeyHint="send"
                    aria-describedby="wish-privacy"
                  />
                  <span className="wish__field-line" aria-hidden="true" />
                </div>
                <button type="submit" className="pill pill--solid wish__submit" disabled={!draft.trim()}>
                  <span>Make a Wish</span>
                  <ArrowRight size={15} strokeWidth={1.7} />
                </button>
                <p id="wish-privacy" className="wish__privacy">
                  Kept in this browser only — nothing is uploaded or collected.
                </p>
              </motion.form>
            )}

            {phase === "offering" && (
              <motion.p
                key="wish-offering"
                className="wish__offering"
                role="status"
                initial={{ opacity: 0 }}
                animate={offeringAnimate}
                transition={{
                  duration: reduceMotion ? 0.6 : 2.15,
                  times: reduceMotion ? [0, 0.2, 0.7, 1] : [0, 0.16, 0.6, 1],
                  ease: "easeInOut",
                }}
              >
                「{wish}」
              </motion.p>
            )}

            {phase === "granted" && (
              <motion.div
                key="wish-granted"
                className="wish__granted"
                role="status"
                aria-live="polite"
                initial={{ opacity: 0, y: 16, filter: "blur(8px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ duration: reduceMotion ? 0.45 : 0.95, ease: [0.16, 1, 0.3, 1] }}
              >
                <Sparkles className="wish__spark" size={20} strokeWidth={1.3} aria-hidden="true" />
                <p className="wish__granted-line">May it find its way to you.</p>
                <p className="wish__saved cn">「{wish}」</p>
                <p className="wish__privacy">
                  Your wish is now part of this sky — saved only in this browser.
                </p>
                <button type="button" className="wish__again" onClick={handleAnother}>
                  <RotateCcw size={12} strokeWidth={1.6} />
                  <span>Make another wish</span>
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
