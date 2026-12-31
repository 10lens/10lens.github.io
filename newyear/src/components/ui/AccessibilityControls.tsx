import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Accessibility, RotateCcw, X } from "lucide-react";
import type { ExperienceSettings } from "../../hooks/useSettings";

interface AccessibilityControlsProps {
  settings: ExperienceSettings;
}

/**
 * Fixed bottom-left accessibility entry.
 * Exposes real, persisted controls: motion override and contrast enhancement.
 */
export function AccessibilityControls({ settings }: AccessibilityControlsProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const panelId = "accessibility-panel";

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const canReset = !settings.motionIsSystem || settings.highContrast;

  return (
    <div className="a11y-wrap" ref={rootRef}>
      <AnimatePresence>
        {open && (
          <motion.div
            id={panelId}
            className="a11y-panel"
            role="dialog"
            aria-label="Accessibility settings"
            initial={{ opacity: 0, y: 10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.26, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="a11y-panel__head">
              <span className="kicker">Accessibility</span>
              <button
                type="button"
                className="a11y-panel__close"
                aria-label="Close accessibility settings"
                onClick={() => setOpen(false)}
              >
                <X size={15} strokeWidth={1.5} />
              </button>
            </div>

            <div className="a11y-row">
              <div>
                <div className="a11y-row__label" id="a11y-motion-label">
                  Reduce motion
                </div>
                <p className="a11y-row__desc">
                  Calms parallax, blurs and particles. Content and controls stay complete.
                </p>
              </div>
              <button
                type="button"
                role="switch"
                className="switch"
                aria-checked={settings.reduceMotion}
                aria-labelledby="a11y-motion-label"
                onClick={() => settings.setReduceMotion(!settings.reduceMotion)}
              />
            </div>

            <div className="a11y-row">
              <div>
                <div className="a11y-row__label" id="a11y-contrast-label">
                  Higher contrast
                </div>
                <p className="a11y-row__desc">
                  Strengthens text, scrims and outlines against the imagery.
                </p>
              </div>
              <button
                type="button"
                role="switch"
                className="switch"
                aria-checked={settings.highContrast}
                aria-labelledby="a11y-contrast-label"
                onClick={() => settings.setHighContrast(!settings.highContrast)}
              />
            </div>

            <div className="a11y-panel__foot">
              <span>
                {settings.motionIsSystem ? "Motion follows your system setting." : "Motion set manually."}{" "}
                Saved on this device.
              </span>
              {canReset && (
                <button type="button" className="a11y-panel__reset" onClick={settings.reset}>
                  <RotateCcw size={11} strokeWidth={1.6} />
                  Reset
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        className={`icon-btn a11y-trigger ${open ? "is-active" : ""}`}
        aria-label={open ? "Close accessibility settings" : "Open accessibility settings"}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen((value) => !value)}
      >
        <Accessibility size={19} strokeWidth={1.5} />
      </button>
    </div>
  );
}
