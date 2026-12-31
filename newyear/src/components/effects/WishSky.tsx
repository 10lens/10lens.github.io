import { useEffect, useRef } from "react";

export interface WishSignal {
  id: number;
  text: string;
  launch: boolean;
}

interface WishSkyProps {
  wish: WishSignal | null;
  reduceMotion: boolean;
}

interface SkyStar {
  x: number;
  y: number;
  size: number;
  alpha: number;
  phase: number;
  speed: number;
  ice: boolean;
}

interface WishStarState {
  fx: number;
  fy: number;
  launch: boolean;
  start: number;
}

function hashString(text: string): number {
  let h = 2166136261;
  for (let i = 0; i < text.length; i += 1) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

/**
 * Canvas 2D star field for Chapter 05.
 * A submitted wish is released as a slow comet from the form into the sky,
 * where it settles as a brighter star. All processing is local to the browser.
 */
export function WishSky({ wish, reduceMotion }: WishSkyProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const apiRef = useRef<{ setWish: (signal: WishSignal | null) => void } | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let stars: SkyStar[] = [];
    let wishStar: WishStarState | null = null;
    let sprite: HTMLCanvasElement | null = null;

    const buildSprite = () => {
      sprite = document.createElement("canvas");
      sprite.width = 64;
      sprite.height = 64;
      const sctx = sprite.getContext("2d");
      if (!sctx) return;
      const g = sctx.createRadialGradient(32, 32, 0, 32, 32, 32);
      g.addColorStop(0, "rgba(250,252,255,1)");
      g.addColorStop(0.2, "rgba(224,235,250,0.85)");
      g.addColorStop(0.55, "rgba(170,188,211,0.22)");
      g.addColorStop(1, "rgba(170,188,211,0)");
      sctx.fillStyle = g;
      sctx.fillRect(0, 0, 64, 64);
    };

    const seedStars = () => {
      const compact = width < 700;
      const count = compact ? 64 : 130;
      let seed = 20270101;
      const rand = () => {
        seed = (seed * 1664525 + 1013904223) % 4294967296;
        return seed / 4294967296;
      };
      stars = Array.from({ length: count }, () => ({
        x: rand(),
        y: rand() * 0.86,
        size: 0.55 + Math.pow(rand(), 2.2) * 1.9,
        alpha: 0.25 + rand() * 0.65,
        phase: rand() * Math.PI * 2,
        speed: 0.25 + rand() * 0.8,
        ice: rand() < 0.4,
      }));
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (width < 700 && stars.length > 70) seedStars();
      if (width >= 700 && stars.length < 100) seedStars();
    };

    buildSprite();
    resize();
    seedStars();

    const drawWishStar = (now: number) => {
      if (!wishStar || !sprite) return;
      const x = wishStar.fx * width;
      const y = wishStar.fy * height;
      const pulse = 0.84 + 0.16 * Math.sin(now / 760);
      const base = Math.min(width, height) * (width < 700 ? 0.045 : 0.036);

      ctx.globalCompositeOperation = "lighter";
      ctx.globalAlpha = 0.9 * pulse;
      const glowSize = base * 11 * pulse;
      ctx.drawImage(sprite, x - glowSize / 2, y - glowSize / 2, glowSize, glowSize);

      // four-point glint
      const ray = base * (3.1 + 0.35 * pulse);
      const gradH = ctx.createLinearGradient(x - ray, y, x + ray, y);
      gradH.addColorStop(0, "rgba(210,225,245,0)");
      gradH.addColorStop(0.5, "rgba(244,248,255,0.85)");
      gradH.addColorStop(1, "rgba(210,225,245,0)");
      ctx.globalAlpha = 0.75 * pulse;
      ctx.fillStyle = gradH;
      ctx.fillRect(x - ray, y - 0.6, ray * 2, 1.2);

      const rayV = ray * 0.58;
      const gradV = ctx.createLinearGradient(x, y - rayV, x, y + rayV);
      gradV.addColorStop(0, "rgba(210,225,245,0)");
      gradV.addColorStop(0.5, "rgba(244,248,255,0.75)");
      gradV.addColorStop(1, "rgba(210,225,245,0)");
      ctx.fillStyle = gradV;
      ctx.fillRect(x - 0.6, y - rayV, 1.2, rayV * 2);

      ctx.globalAlpha = 1;
      ctx.drawImage(sprite, x - base * 1.4, y - base * 1.4, base * 2.8, base * 2.8);
      ctx.globalCompositeOperation = "source-over";
    };

    const drawComet = (now: number) => {
      if (!wishStar || !wishStar.launch || !sprite) return;
      const duration = width < 700 ? 1500 : 1900;
      const t = Math.min(1, (now - wishStar.start) / duration);
      if (t >= 1) {
        wishStar.launch = false;
        return;
      }
      const eased = 1 - Math.pow(1 - t, 2.4);
      const p0 = { x: width * 0.5, y: height * 0.56 };
      const p1 = { x: width * 0.57, y: height * 0.3 };
      const p2 = { x: wishStar.fx * width, y: wishStar.fy * height };
      const bez = (u: number) => {
        const inv = 1 - u;
        return {
          x: inv * inv * p0.x + 2 * inv * u * p1.x + u * u * p2.x,
          y: inv * inv * p0.y + 2 * inv * u * p1.y + u * u * p2.y,
        };
      };

      ctx.globalCompositeOperation = "lighter";
      const steps = 18;
      for (let i = 0; i < steps; i += 1) {
        const u = eased - i * 0.016;
        if (u < 0) break;
        const pt = bez(u);
        const a = (1 - i / steps) * 0.55 * (1 - t * 0.35);
        const s = (1 - i / steps) * 8 + 2;
        ctx.globalAlpha = a;
        ctx.drawImage(sprite, pt.x - s / 2, pt.y - s / 2, s, s);
      }
      const head = bez(eased);
      const hs = 26 + 10 * Math.sin(t * Math.PI);
      ctx.globalAlpha = 0.95;
      ctx.drawImage(sprite, head.x - hs / 2, head.y - hs / 2, hs, hs);
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";
    };

    const render = (now: number) => {
      if (!sprite) return;
      ctx.clearRect(0, 0, width, height);

      // twinkling background stars
      for (const s of stars) {
        const twinkle = 0.58 + 0.42 * Math.sin((now / 1000) * s.speed + s.phase);
        const alpha = s.alpha * twinkle;
        const size = s.size * 5.4;
        ctx.globalAlpha = alpha;
        ctx.drawImage(sprite, s.x * width - size / 2, s.y * height - size / 2, size, size);
      }
      ctx.globalAlpha = 1;

      drawComet(now);

      // the wish star fades in once the comet arrives
      if (wishStar && !wishStar.launch) {
        drawWishStar(now);
      } else if (wishStar && wishStar.launch) {
        const duration = width < 700 ? 1500 : 1900;
        if (now - wishStar.start >= duration) {
          wishStar.launch = false;
          drawWishStar(now);
        }
      }
    };

    apiRef.current = {
      setWish: (signal) => {
        if (!signal) {
          wishStar = null;
        } else {
          const h = hashString(signal.text);
          // Settle in the open upper-left sky, clear of the headline and progress ticks.
          const fx = 0.15 + ((h >> 3) % 130) / 1000; // 0.15 – 0.279
          const fy = 0.075 + ((h >> 11) % 80) / 1000; // 0.075 – 0.154
          wishStar = {
            fx,
            fy,
            launch: signal.launch && !reduceMotion,
            start: performance.now(),
          };
        }
        if (reduceMotion) {
          render(performance.now());
        }
      },
    };

    if (reduceMotion) {
      render(0);
      const roStatic = new ResizeObserver(() => {
        resize();
        render(0);
      });
      roStatic.observe(canvas);
      return () => {
        roStatic.disconnect();
        apiRef.current = null;
      };
    }

    const ro = new ResizeObserver(() => resize());
    ro.observe(canvas);

    let onScreen = true;
    const io = new IntersectionObserver(
      (entries) => {
        onScreen = entries[0]?.isIntersecting ?? true;
      },
      { rootMargin: "120px 0px" },
    );
    io.observe(canvas);

    let raf = 0;
    let last = performance.now();
    let carry = 0;
    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (document.hidden || !onScreen) {
        last = now;
        return;
      }
      const dt = (now - last) / 1000;
      last = now;
      carry += dt * 1000;
      const hasActiveComet = Boolean(wishStar && wishStar.launch);
      const minFrame = hasActiveComet ? 0 : 1000 / 30;
      if (carry < minFrame) return;
      carry = 0;
      render(now);
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      apiRef.current = null;
    };
  }, [reduceMotion]);

  useEffect(() => {
    apiRef.current?.setWish(wish);
  }, [wish]);

  return <canvas ref={canvasRef} className="wish__canvas" aria-hidden="true" />;
}
