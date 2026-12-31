import { useSyncExternalStore } from "react";
import { audioEngine, type AudioSnapshot } from "../lib/audio";

/** Subscribes a component (the music player) to the single shared audio engine. */
export function useAudio(): AudioSnapshot {
  return useSyncExternalStore(audioEngine.subscribe, audioEngine.getSnapshot, audioEngine.getSnapshot);
}
