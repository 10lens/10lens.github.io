import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let registered = false;
if (typeof window !== "undefined" && !registered) {
  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });
  registered = true;
}

export { gsap, ScrollTrigger };

/** Native smooth scroll that respects the user's motion preference. */
export function scrollToChapter(id: string, smooth = true): void {
  const el = document.getElementById(id);
  if (!el) return;
  const reduce =
    typeof document !== "undefined" && document.documentElement.dataset.motion === "reduced";
  const top = el.getBoundingClientRect().top + window.scrollY;
  window.scrollTo({ top, behavior: smooth && !reduce ? "smooth" : "auto" });
}

export function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}
