"use client";

import type { CSSProperties } from "react";
import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import { asset } from "@/lib/asset";

type SeqSet = { dir: string; total: number; sw: number; sh: number };

const SETS = {
  desktop: { dir: "intro", total: 60, sw: 1920, sh: 1080 } as SeqSet,
  // portrait frames rendered for < 1024px so the canvas crops less and stays sharp
  mobile: { dir: "intro-m", total: 36, sw: 720, sh: 1280 } as SeqSet,
};

const depth = (value: number) => ({ "--depth": value }) as unknown as CSSProperties;

const frameSrc = (set: SeqSet, i: number) =>
  asset(`/images/sequence/${set.dir}/${String(i).padStart(3, "0")}.webp`);

export default function IntroScene() {
  const rootRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const veilRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const dustRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    if (!root || !canvas) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mobileMq = window.matchMedia("(max-width: 1023px)");
    let active = mobileMq.matches ? SETS.mobile : SETS.desktop;
    let images: (HTMLImageElement | undefined)[] = [];
    let token = 0;
    let drawRaf = 0;
    let queued = -1;
    let ready = false;
    let drawnFrame = -1;
    let drawnImg = -1;
    let lastRequested = 0;

    const c2d = canvas.getContext("2d", { alpha: false });
    if (c2d) c2d.imageSmoothingQuality = "high";

    const nearestIndex = (i: number, n: number) => {
      if (images[i]) return i;
      for (let d = 1; d < n; d++) {
        if (i - d >= 0 && images[i - d]) return i - d;
        if (i + d < n && images[i + d]) return i + d;
      }
      return -1;
    };

    const draw = (idx: number) => {
      if (!ready || !c2d) return;
      const n = active.total;
      const target = Math.min(n - 1, Math.max(0, idx));
      const ni = nearestIndex(target, n);
      if (ni < 0) return;
      drawnFrame = target;
      if (ni === drawnImg && canvas.classList.contains("is-ready")) return;
      const img = images[ni];
      if (!img || !img.naturalWidth) return;
      const cw = canvas.width;
      const ch = canvas.height;
      if (!cw || !ch) return;
      const s = Math.max(cw / img.naturalWidth, ch / img.naturalHeight);
      const dw = img.naturalWidth * s;
      const dh = img.naturalHeight * s;
      c2d.drawImage(img, (cw - dw) / 2, (ch - dh) / 2, dw, dh);
      drawnImg = ni;
      canvas.dataset.frame = String(target);
      canvas.classList.add("is-ready");
    };

    const queueDraw = (frame: number) => {
      const idx = Math.min(active.total - 1, Math.max(0, Math.round(frame)));
      lastRequested = idx;
      if (ready) {
        const ni = nearestIndex(idx, active.total);
        if (ni === drawnImg && idx === drawnFrame) return;
      }
      queued = idx;
      if (drawRaf) return;
      drawRaf = requestAnimationFrame(() => {
        drawRaf = 0;
        const next = queued;
        queued = -1;
        if (next >= 0) draw(next);
      });
    };

    const sizeCanvas = () => {
      if (!c2d) return;
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const dpr = Math.min(window.devicePixelRatio || 1, mobileMq.matches ? 1.9 : 1.55);
      const w = Math.max(2, Math.round(rect.width * dpr));
      const h = Math.max(2, Math.round(rect.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        drawnImg = -1;
      }
      if (ready) draw(drawnFrame < 0 ? 0 : drawnFrame);
    };

    const loadSet = (set: SeqSet) => {
      const myToken = ++token;
      active = set;
      images = new Array(set.total);
      ready = false;
      drawnFrame = -1;
      drawnImg = -1;
      lastRequested = 0;
      canvas.classList.remove("is-ready");
      root.classList.remove("is-fallback");
      let next = 0;
      let inFlight = 0;
      const CONCURRENCY = 4;
      const pump = () => {
        if (myToken !== token) return;
        while (inFlight < CONCURRENCY && next < set.total) {
          const i = next++;
          inFlight++;
          const img = new Image();
          img.decoding = "async";
          img.src = frameSrc(set, i);
          img
            .decode()
            .then(() => {
              if (myToken !== token) return;
              images[i] = img;
              inFlight--;
              if (i === 0 && !ready) {
                ready = true;
                sizeCanvas();
                draw(lastRequested);
              } else if (ready) {
                /* closer frame may now be available for the current request */
                queueDraw(lastRequested);
              }
              if (next < set.total) pump();
            })
            .catch(() => {
              if (myToken !== token) return;
              inFlight--;
              if (i === 0) root.classList.add("is-fallback");
              if (next < set.total) pump();
            });
        }
      };
      pump();
    };

    let ro: ResizeObserver | undefined;
    let mm: gsap.MatchMedia | undefined;

    if (!reduce) {
      loadSet(active);
      ro = new ResizeObserver(() => sizeCanvas());
      ro.observe(canvas);
      window.addEventListener("resize", sizeCanvas);

      const q = gsap.utils.selector(root);
      const chars = q(".intro-char-in");
      const subIn = q(".intro-sub-in");
      const metas = q(".intro-meta");
      const cues = q(".intro-cue");
      const ghost = q(".intro-ghost")[0];
      const figure = q(".intro-figure")[0];
      const sign = q(".intro-sign")[0];
      const signIn = q(".intro-sign-in")[0];
      const veil = veilRef.current;
      const glow = glowRef.current;
      const dust = dustRef.current;

      const build = (isMobile: boolean) => {
        let tl: gsap.core.Timeline | null = null;

        tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: root,
            start: "top top",
            end: isMobile ? "+=320%" : "+=420%",
            scrub: 0.6,
            pin: true,
            pinSpacing: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        /* every timeline tick (scrub catch-up and reverse included) paints the frame */
        tl.eventCallback("onUpdate", () => {
          if (tl) queueDraw(tl.progress() * (active.total - 1));
        });

        /* pad the timeline to a normalised 0..1 range */
        tl.to({}, { duration: 1 }, 0);

        /* UI chrome is visible on load, out before the whiteout */
        tl.to(metas, { opacity: 0, duration: 0.055, ease: "power1.in" }, 0.885);
        tl.to(cues, { opacity: 0, duration: 0.05, ease: "power1.in" }, 0.115);

        /* outline ghost recedes while solid characters rise from their mask */
        tl.fromTo(
          ghost,
          { opacity: 0.5, scale: 1.015 },
          { opacity: 0.1, scale: 1.035, duration: 0.22, ease: "power1.out" },
          0.02
        );
        tl.fromTo(
          chars,
          { yPercent: 118, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.13, stagger: 0.05, ease: "power3.out" },
          0.05
        );
        /* subline is present on load (muted) and resolves as the scroll starts */
        tl.fromTo(
          subIn,
          { yPercent: 14, opacity: 0.42 },
          { yPercent: 0, opacity: 1, duration: 0.13, stagger: 0.035, ease: "power2.out" },
          0.05
        );

        /* camera push-in: the name breathes with the lens, then retreats */
        tl.fromTo(figure, { scale: 1 }, { scale: 1.045, duration: 0.36, ease: "sine.inOut" }, 0.16);
        tl.to(
          figure,
          {
            scale: isMobile ? 0.5 : 0.38,
            xPercent: isMobile ? -40 : -58,
            yPercent: isMobile ? -118 : -66,
            opacity: 0.8,
            duration: 0.26,
            ease: "power2.inOut",
          },
          0.5
        );
        tl.to(figure, { opacity: 0, duration: 0.085, ease: "power1.in" }, 0.8);

        /* signature rises into the light, then leaves upward */
        tl.fromTo(
          signIn,
          { yPercent: 122, opacity: 0 },
          { yPercent: 0, opacity: 1, duration: 0.12, ease: "power3.out" },
          0.575
        );
        /* fade the whole block so its soft backdrop leaves with the text */
        if (sign) tl.to(sign, { opacity: 0, duration: 0.09, ease: "power1.in" }, 0.8);
        tl.to(signIn, { yPercent: -38, duration: 0.09, ease: "power1.in" }, 0.8);

        /* independent atmosphere layers */
        if (glow) {
          tl.fromTo(
            glow,
            { opacity: 0.1, scale: 0.86, yPercent: 8 },
            { opacity: 0.62, scale: 1.24, yPercent: -7, duration: 1, ease: "sine.inOut" },
            0
          );
        }
        if (dust) {
          tl.fromTo(
            dust,
            { opacity: 0.05, yPercent: 18 },
            { opacity: 0.6, yPercent: -26, duration: 1, ease: "sine.inOut" },
            0
          );
        }

        /* paper veil closes the first transition (and covers any frame gap) */
        if (veil) {
          tl.fromTo(veil, { opacity: 0 }, { opacity: 1, duration: 0.085, ease: "power1.in" }, 0.915);
        }

        queueDraw(tl.progress() * (active.total - 1));

        return () => {
          tl = null;
        };
      };

      mm = gsap.matchMedia(root);
      mm.add("(min-width: 768px)", () => build(false));
      mm.add("(max-width: 767px)", () => build(true));
    }

    /* switch frame sets if the viewport crosses the mobile breakpoint */
    const onBreakpoint = (event: MediaQueryListEvent) => {
      const nextSet = event.matches ? SETS.mobile : SETS.desktop;
      if (nextSet.dir !== active.dir) loadSet(nextSet);
    };
    if (!reduce) mobileMq.addEventListener("change", onBreakpoint);

    return () => {
      if (!reduce) mobileMq.removeEventListener("change", onBreakpoint);
      window.removeEventListener("resize", sizeCanvas);
      ro?.disconnect();
      if (drawRaf) cancelAnimationFrame(drawRaf);
      token++;
      mm?.revert();
    };
  }, []);

  return (
    <section id="intro" className="intro" ref={rootRef} aria-label="初见 — 旷淡 · Personal Space">
      <div className="intro-stage">
        <div className="intro-bg" aria-hidden="true">
          <div className="intro-canvas-wrap" data-mouse-depth style={depth(-9)}>
            <canvas ref={canvasRef} className="intro-canvas" />
          </div>
          <img
            className="intro-poster"
            src={asset("/images/sequence/intro-poster.webp")}
            alt=""
            loading="eager"
            decoding="async"
          />
          <div className="intro-glow" ref={glowRef} />
          <div className="intro-dust" ref={dustRef} />
          <div className="intro-vignette" />
          <div className="intro-grain" />
        </div>

        <div className="intro-meta intro-meta--top">
          <p className="eyebrow intro-meta-block">
            <span>SCENE 01</span>
            <span className="intro-meta-hide"> — 初见 / THE INTRODUCTION</span>
          </p>
          <p className="eyebrow intro-meta-block intro-meta-hide">
            <span>旷淡</span>
            <span className="intro-meta-dot" />
            <span>A PERSONAL SPACE</span>
          </p>
        </div>

        <div className="intro-title-wrap" data-mouse-depth style={depth(5)}>
          <div className="intro-figure">
            <div className="intro-title">
              <span className="intro-ghost" aria-hidden="true">
                旷淡
              </span>
              <h1 className="intro-name" aria-label="旷淡 — KUANGDAN，A PERSONAL SPACE">
                <span className="intro-char">
                  <span className="intro-char-in">旷</span>
                </span>
                <span className="intro-char">
                  <span className="intro-char-in">淡</span>
                </span>
              </h1>
            </div>
            <div className="intro-sub" aria-hidden="true">
              <span className="intro-sub-line">
                <span className="intro-sub-in">KUANGDAN</span>
              </span>
              <span className="intro-sub-dot" />
              <span className="intro-sub-line">
                <span className="intro-sub-in">A PERSONAL SPACE</span>
              </span>
            </div>
          </div>
        </div>

        <div className="intro-sign">
          <p className="intro-sign-line">
            <span className="intro-sign-in">旷而不远，淡而有味。</span>
          </p>
        </div>

        <div className="intro-meta intro-meta--bottom">
          <p className="eyebrow">VOL. 01 — 2026</p>
          <a href="#about" className="intro-cue" aria-label="向下滚动，进入关于">
            <span className="eyebrow">SCROLL</span>
            <span className="intro-cue-line" aria-hidden="true">
              <i />
            </span>
          </a>
          <p className="eyebrow">01 / 05</p>
        </div>

        <div className="intro-veil" ref={veilRef} aria-hidden="true" />
      </div>
    </section>
  );
}
