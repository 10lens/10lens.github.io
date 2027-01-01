"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { gsap } from "@/lib/gsap";
import { asset } from "@/lib/asset";
import { musicTracks } from "@/lib/music";
import { latestAlbum } from "@/lib/discography";
import { works } from "@/lib/works";

const MUSIC_WORKS = works.filter((work) => work.category === "music");
const PROJECTS = works.filter((work) => work.category === "projects");
const TRACK = musicTracks[0];

const fmt = (seconds: number) => {
  if (!Number.isFinite(seconds) || seconds < 0) return "0:00";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${String(s).padStart(2, "0")}`;
};

export default function CraftScene() {
  const musicRef = useRef<HTMLElement>(null);
  const projRef = useRef<HTMLElement>(null);

  /* ---------- real audio player state ---------- */
  const audioRef = useRef<HTMLAudioElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const progressRef = useRef(0);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [dur, setDur] = useState(0);
  const [error, setError] = useState("");

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const onMeta = () => setDur(Number.isFinite(audio.duration) ? audio.duration : 0);
    const onTime = () => setTime(audio.currentTime || 0);
    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    const onEnd = () => {
      setPlaying(false);
      setTime(0);
      audio.currentTime = 0;
    };
    const onErr = () => setError("音讯无法加载，请检查 public/audio 下的文件。");
    audio.addEventListener("loadedmetadata", onMeta);
    audio.addEventListener("timeupdate", onTime);
    audio.addEventListener("play", onPlay);
    audio.addEventListener("pause", onPause);
    audio.addEventListener("ended", onEnd);
    audio.addEventListener("error", onErr);
    if (audio.readyState >= 1) onMeta();
    return () => {
      audio.removeEventListener("loadedmetadata", onMeta);
      audio.removeEventListener("timeupdate", onTime);
      audio.removeEventListener("play", onPlay);
      audio.removeEventListener("pause", onPause);
      audio.removeEventListener("ended", onEnd);
      audio.removeEventListener("error", onErr);
    };
  }, []);

  useEffect(() => {
    return () => {
      audioCtxRef.current?.close().catch(() => undefined);
      audioCtxRef.current = null;
      analyserRef.current = null;
    };
  }, []);

  const togglePlay = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;
    try {
      if (audio.paused) {
        if (!analyserRef.current) {
          const AC: typeof AudioContext | undefined =
            window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
          if (AC) {
            const ctx = new AC();
            const source = ctx.createMediaElementSource(audio);
            const analyser = ctx.createAnalyser();
            analyser.fftSize = 128;
            analyser.smoothingTimeConstant = 0.82;
            source.connect(analyser);
            analyser.connect(ctx.destination);
            audioCtxRef.current = ctx;
            analyserRef.current = analyser;
          }
        }
        if (audioCtxRef.current?.state === "suspended") await audioCtxRef.current.resume();
        await audio.play();
        setError("");
      } else {
        audio.pause();
      }
    } catch {
      setError("播放失败，请再点一次或检查音频文件。");
    }
  }, []);

  const onSeek = (event: React.ChangeEvent<HTMLInputElement>) => {
    const audio = audioRef.current;
    if (!audio) return;
    const next = Number(event.target.value);
    audio.currentTime = next;
    setTime(next);
  };

  /* ---------- waveform canvas: real analyser when playing, quiet line when idle ---------- */
  useEffect(() => {
    const canvas = canvasRef.current;
    const c = canvas?.getContext("2d");
    if (!canvas || !c) return;
    const BARS = 46;
    let raf = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(2, Math.round(rect.width * dpr));
      canvas.height = Math.max(2, Math.round(rect.height * dpr));
    };

    const paint = (vals: number[]) => {
      const W = canvas.width;
      const H = canvas.height;
      c.clearRect(0, 0, W, H);
      const step = W / BARS;
      const bw = Math.max(1.5, step * 0.4);
      const base = H * 0.74;
      for (let i = 0; i < BARS; i++) {
        const v = Math.max(0.04, Math.min(1, vals[i] ?? 0));
        const h = v * H * 0.64;
        c.fillStyle = i % 7 === 3 ? "rgba(206, 131, 92, 0.9)" : "rgba(236, 231, 218, 0.6)";
        c.fillRect(i * step + (step - bw) / 2, base - h, bw, h);
      }
    };

    const idle = () => {
      const vals = Array.from({ length: BARS }, (_, i) => {
        const wave = 0.16 + 0.2 * Math.abs(Math.sin(i * 0.34 + progressRef.current * 4.2));
        return i % 5 === 0 ? wave + 0.14 : wave;
      });
      paint(vals);
    };

    const tick = () => {
      const analyser = analyserRef.current;
      if (analyser) {
        const data = new Uint8Array(analyser.frequencyBinCount);
        analyser.getByteFrequencyData(data);
        const vals = Array.from({ length: BARS }, (_, i) => {
          const idx = Math.min(data.length - 1, Math.floor(Math.pow(i / BARS, 1.55) * data.length * 0.82));
          return Math.pow(data[idx] / 255, 1.15) * 0.95 + 0.05;
        });
        paint(vals);
      } else {
        idle();
      }
      if (playing) raf = requestAnimationFrame(tick);
    };

    resize();
    idle();
    if (playing) tick();
    const ro = new ResizeObserver(() => {
      resize();
      if (!playing) idle();
    });
    ro.observe(canvas);
    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
    };
  }, [playing]);

  /* ---------- scroll storytelling for MUSIC ---------- */
  useEffect(() => {
    const root = musicRef.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const build = (isMobile: boolean) => {
      const q = gsap.utils.selector(root);
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: isMobile ? "+=280%" : "+=340%",
          scrub: 0.6,
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            progressRef.current = self.progress;
          },
        },
      });
      tl.to({}, { duration: 1 }, 0);

      const lines = q(".music-line");
      const ghost = q(".music-ghost")[0];
      const score = q(".music-score")[0];
      const wash = q(".music-wash")[0];
      const washImg = q(".music-wash-img")[0];
      const copy = q(".music-copy")[0];
      const deck = q(".music-deck")[0];
      const links = q(".music-links")[0];
      const head = q(".music-head")[0];
      const veil = q(".music-veil")[0];

      tl.fromTo(lines, { yPercent: 114 }, { yPercent: 0, duration: 0.12, stagger: 0.045, ease: "power3.out" }, 0.02);
      tl.fromTo(ghost, { xPercent: 8, opacity: 0.16 }, { xPercent: -14, opacity: 0.34, duration: 0.6 }, 0);
      tl.fromTo(
        score,
        { yPercent: 16, rotate: -7, scale: 0.9 },
        { yPercent: -4, rotate: 0, scale: 1.02, duration: 0.55, ease: "power2.out" },
        0.02
      );
      tl.to(score, { yPercent: -12, rotate: 2, scale: 1.06, duration: 0.45, ease: "power1.inOut" }, 0.55);

      if (wash) {
        tl.fromTo(
          wash,
          { clipPath: "inset(100% 0% 0% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 0.17, ease: "power3.inOut" },
          0.3
        );
      }
      if (washImg) {
        tl.fromTo(washImg, { scale: 1.26 }, { scale: 1.02, duration: 0.7, ease: "power1.out" }, 0.3);
      }

      tl.fromTo(deck, { autoAlpha: 0, y: 44 }, { autoAlpha: 1, y: 0, duration: 0.1, ease: "power2.out" }, 0.54);
      tl.fromTo(links, { autoAlpha: 0, y: 26 }, { autoAlpha: 1, y: 0, duration: 0.085, ease: "power2.out" }, 0.72);
      tl.to([copy, head], { opacity: 0, duration: 0.05, ease: "power1.in" }, 0.88);
      tl.to(score, { opacity: 0, duration: 0.05, ease: "power1.in" }, 0.9);
      if (veil) tl.fromTo(veil, { opacity: 0 }, { opacity: 1, duration: 0.05, ease: "power1.in" }, 0.95);
    };

    const mm = gsap.matchMedia(root);
    mm.add("(min-width: 768px)", () => build(false));
    mm.add("(max-width: 767px)", () => build(true));
    return () => mm.revert();
  }, []);

  /* ---------- scroll storytelling for PROJECTS ---------- */
  useEffect(() => {
    const root = projRef.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const build = (isMobile: boolean) => {
      const q = gsap.utils.selector(root);
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: isMobile ? "+=240%" : "+=300%",
          scrub: 0.6,
          pin: true,
          pinSpacing: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });
      tl.to({}, { duration: 1 }, 0);

      const ghost = q(".projects-ghost")[0];
      const head = q(".projects-head")[0];
      const slides = q(".proj-slide");
      const s0 = slides[0];
      const s1 = slides[1];
      const veil = q(".proj-veil")[0];

      tl.fromTo(ghost, { xPercent: 6, opacity: 0.2 }, { xPercent: -12, opacity: 0.32, duration: 0.7 }, 0);
      if (!s0 || !s1) return;

      tl.fromTo(s0, { autoAlpha: 0, yPercent: 4 }, { autoAlpha: 1, yPercent: 0, duration: 0.07, ease: "power2.out" }, 0.02);
      tl.fromTo(
        q(".proj-slide--0 .proj-media")[0],
        { clipPath: "inset(0% 0% 100% 0%)" },
        { clipPath: "inset(0% 0% 0% 0%)", duration: 0.18, ease: "power3.inOut" },
        0.02
      );
      tl.fromTo(q(".proj-slide--0 .proj-img")[0], { scale: 1.26 }, { scale: 1.0, duration: 0.45, ease: "power1.out" }, 0.02);
      tl.fromTo(
        q(".proj-line--0"),
        { autoAlpha: 0, y: 34 },
        { autoAlpha: 1, y: 0, duration: 0.075, stagger: 0.03, ease: "power2.out" },
        0.09
      );

      tl.to(s0, { autoAlpha: 0, yPercent: -10, duration: 0.07, ease: "power1.in" }, 0.47);

      tl.fromTo(s1, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.03 }, 0.49);
      tl.fromTo(
        q(".proj-slide--1 .proj-media")[0],
        { clipPath: "inset(100% 0% 0% 0%)" },
        { clipPath: "inset(0% 0% 0% 0%)", duration: 0.16, ease: "power3.inOut" },
        0.49
      );
      tl.fromTo(q(".proj-slide--1 .proj-img")[0], { scale: 1.22 }, { scale: 1.04, duration: 0.28, ease: "power1.out" }, 0.49);
      tl.to(q(".proj-slide--1 .proj-img")[0], { scale: 1.12, duration: 0.22, ease: "none" }, 0.77);
      tl.fromTo(
        q(".proj-line--1"),
        { autoAlpha: 0, y: 34 },
        { autoAlpha: 1, y: 0, duration: 0.075, stagger: 0.03, ease: "power2.out" },
        0.58
      );
      tl.to([head], { opacity: 0, duration: 0.04, ease: "power1.in" }, 0.9);
      if (veil) tl.fromTo(veil, { opacity: 0 }, { opacity: 1, duration: 0.055, ease: "power1.in" }, 0.945);
    };

    const mm = gsap.matchMedia(root);
    mm.add("(min-width: 768px)", () => build(false));
    mm.add("(max-width: 767px)", () => build(true));
    return () => mm.revert();
  }, []);

  return (
    <>
      {/* ================= SCENE 04 · MUSIC ================= */}
      <section id="craft" className="music" ref={musicRef} aria-label="音乐 — 声音的方向">
        <div className="music-stage">
          <div className="music-head">
            <p className="eyebrow">SCENE 04 — 声音 / MUSIC &amp; PROJECTS</p>
            <p className="eyebrow">04 / 05</p>
          </div>
          <div className="music-ghost" aria-hidden="true">
            Listen
          </div>

          <div className="music-wash" aria-hidden="true">
            <img
              className="music-wash-img"
              src={asset("/images/work-aerial-3.jpg")}
              alt=""
              loading="lazy"
              decoding="async"
            />
          </div>

          <div className="music-copy">
            <p className="eyebrow">LISTEN — 声音的方向</p>
            <h2 className="music-title">
              <span className="line-mask">
                <span className="music-line">夏日的片刻，</span>
              </span>
              <span className="line-mask">
                <span className="music-line">雨落之前的空气。</span>
              </span>
            </h2>
            <p className="music-sub">
              钢琴、木吉他、弦乐与柔和编曲。九张专辑陆续发布，关于夏日、雨前、片刻，以及一些还在打磨的歌。
            </p>
            <Link href="/music/" className="music-all-inline" data-cursor="view">
              <span>全部专辑 · Discography 09</span>
              <span aria-hidden="true">→</span>
            </Link>
          </div>

          <figure className="music-score">
            <img
              src={asset(latestAlbum.cover)}
              alt={`《${latestAlbum.title}》专辑封面`}
              loading="lazy"
              decoding="async"
            />
            <figcaption className="eyebrow">
              LATEST — {latestAlbum.title} / {latestAlbum.date.slice(0, 4)}
            </figcaption>
          </figure>

          <div className="music-deck">
            <div className="music-player">
              <button
                type="button"
                className="music-play"
                onClick={togglePlay}
                aria-label={playing ? "暂停试听" : "播放试听"}
                aria-pressed={playing}
              >
                <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true" focusable="false">
                  {playing ? (
                    <g fill="currentColor">
                      <rect x="6" y="4" width="4" height="16" />
                      <rect x="14" y="4" width="4" height="16" />
                    </g>
                  ) : (
                    <path fill="currentColor" d="M7 4v16l13-8z" />
                  )}
                </svg>
              </button>

              <div className="music-player-main">
                <div className="music-player-top">
                  <span className="music-track-zh">{TRACK.title}</span>
                  <span className="music-track-en">{TRACK.titleEn}</span>
                  <span className="music-track-year eyebrow">{TRACK.year}</span>
                </div>
                <div className="music-track-line">
                  <input
                    className="music-seek"
                    type="range"
                    min={0}
                    max={dur || 0}
                    step={0.05}
                    value={Math.min(time, dur || 0)}
                    onChange={onSeek}
                    disabled={!dur}
                    aria-label="播放进度"
                  />
                  <span className="music-time">
                    {fmt(time)} / {fmt(dur)}
                  </span>
                </div>
                <div className="music-wave">
                  <canvas ref={canvasRef} aria-hidden="true" />
                </div>
              </div>
            </div>
            <p className="music-player-note eyebrow">{TRACK.note}</p>
            {error ? (
              <p className="music-player-err eyebrow" role="status">
                {error}
              </p>
            ) : null}
            <audio ref={audioRef} src={TRACK.src} preload="metadata" />
          </div>

          <ul className="music-links">
            {MUSIC_WORKS.map((work, index) => (
              <li key={work.slug}>
                <Link href={`/works/${work.slug}`} className="music-link" data-cursor="view">
                  <span className="eyebrow">M.0{index + 1}</span>
                  <span className="music-link-zh">{work.title}</span>
                  <span className="music-link-en">{work.titleEn}</span>
                </Link>
              </li>
            ))}
            <li className="music-links-all">
              <Link href="/music/" className="music-link music-link--all" data-cursor="view">
                <span className="eyebrow">ALL</span>
                <span className="music-link-zh">全部专辑</span>
                <span className="music-link-en">Discography · 09</span>
              </Link>
            </li>
          </ul>

          <div className="music-veil" aria-hidden="true" />
        </div>
      </section>

      {/* ================= SCENE 04 · PROJECTS ================= */}
      <section className="projects" ref={projRef} aria-label="项目 — 把想到的做出来">
        <div className="projects-stage">
          <div className="projects-head">
            <p className="eyebrow">SCENE 04 — 创造 / PROJECTS</p>
            <p className="eyebrow">04 / 05</p>
          </div>
          <div className="projects-ghost" aria-hidden="true">
            Build
          </div>

          {PROJECTS.map((work, index) => (
            <article className={`proj-slide proj-slide--${index}`} key={work.slug}>
              <div className="proj-media">
                <img
                  className="proj-img"
                  src={asset(work.cover)}
                  alt={work.coverAlt}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="proj-info">
                <p className={`eyebrow proj-line proj-line--${index}`}>PROJECT 0{index + 1} / 02</p>
                <h2 className={`proj-title proj-line proj-line--${index}`}>
                  <Link href={`/works/${work.slug}`} data-cursor="view">
                    <span>{work.title}</span>
                    <span className="proj-title-en">{work.titleEn}</span>
                  </Link>
                </h2>
                <p className={`proj-desc proj-line proj-line--${index}`}>{work.summary}</p>
                <p className={`proj-meta eyebrow proj-line proj-line--${index}`}>
                  {[work.year, work.medium].filter((v) => v && v !== "—").join(" — ")}
                </p>
              </div>
            </article>
          ))}

          <div className="proj-veil" aria-hidden="true" />
        </div>
      </section>
    </>
  );
}
