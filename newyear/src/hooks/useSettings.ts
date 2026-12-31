import { useCallback, useEffect, useMemo, useState } from "react";
import { useSystemReducedMotion } from "./useReducedMotion";

const STORAGE_KEY = "anc:prefs:v1";

interface StoredPrefs {
  motion?: "reduce" | "full";
  contrast?: boolean;
}

function readPrefs(): StoredPrefs {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw) as StoredPrefs;
    return {
      motion: parsed.motion === "reduce" || parsed.motion === "full" ? parsed.motion : undefined,
      contrast: typeof parsed.contrast === "boolean" ? parsed.contrast : undefined,
    };
  } catch {
    return {};
  }
}

export interface ExperienceSettings {
  reduceMotion: boolean;
  highContrast: boolean;
  motionIsSystem: boolean;
  setReduceMotion: (value: boolean) => void;
  setHighContrast: (value: boolean) => void;
  reset: () => void;
}

/**
 * Accessibility preferences are stored locally only.
 * Motion defaults to the operating-system preference until the visitor overrides it.
 */
export function useSettings(): ExperienceSettings {
  const systemReduce = useSystemReducedMotion();
  const [prefs, setPrefs] = useState<StoredPrefs>(() => readPrefs());

  const reduceMotion = prefs.motion ? prefs.motion === "reduce" : systemReduce;
  const highContrast = prefs.contrast ?? false;
  const motionIsSystem = prefs.motion === undefined;

  useEffect(() => {
    const root = document.documentElement;
    root.dataset.motion = reduceMotion ? "reduced" : "full";
    root.dataset.contrast = highContrast ? "high" : "normal";
  }, [reduceMotion, highContrast]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
    } catch {
      /* storage can be unavailable in private mode — the UI still works in memory */
    }
  }, [prefs]);

  const setReduceMotion = useCallback((value: boolean) => {
    setPrefs((prev) => ({ ...prev, motion: value ? "reduce" : "full" }));
  }, []);

  const setHighContrast = useCallback((value: boolean) => {
    setPrefs((prev) => ({ ...prev, contrast: value }));
  }, []);

  const reset = useCallback(() => {
    setPrefs({});
  }, []);

  return useMemo(
    () => ({
      reduceMotion,
      highContrast,
      motionIsSystem,
      setReduceMotion,
      setHighContrast,
      reset,
    }),
    [reduceMotion, highContrast, motionIsSystem, setReduceMotion, setHighContrast, reset],
  );
}
