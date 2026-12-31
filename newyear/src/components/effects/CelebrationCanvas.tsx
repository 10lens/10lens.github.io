import { useEffect, useRef } from "react";

interface CelebrationCanvasProps {
  /** Increment (starting at 1) to fire the one-off New Year burst. 0 = static. */
  burstToken: number;
  /** Gentle ambient stardust while the chapter is live. */
  ambient: boolean;
  reduceMotion: boolean;
}

interface BurstParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  drag: number;
  ice: boolean;
  seed: number;
}

interface DustParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  phase: number;
  speed: number;
  ice: boolean;
}

function makeSprite(rgb: [number, number, number]): HTMLCanvasElement {
  const sprite = document.createElement("canvas");
  sprite.width = 64;
  sprite.height = 64;
  const ctx = sprite.getContext("2d");
  if (!ctx) return sprite;
  const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, `rgba(${rgb[0]},${rgb[1]},${rgb[2]},1)`);
  g.addColorStop(0.22, `rgba(${rgb[0]},${rgb[1]},${rgb[2]},0.72)`);
  g.addColorStop(0.55, `rgba(${rgb[0]},${rgb[1]},${rgb[2]},0.18)`);
  g.addColorStop(1, `rgba(${rgb[0]},${rgb[1]},${rgb[2]},0)`);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  return sprite;
}

/**
 * Canvas 2D light field for Chapter 03.
 * - the midnight burst radiates from the centre, slows with drag and dissolves
 *   over ~7 seconds (silver + ice-blue, screen-blended, no harsh strobe)
 * - particle counts scale with viewport area / device class
 * - fully cleaned up on unmount and skipped entirely for reduced motion
 */
export function CelebrationCanvas({ burstToken, ambient, reduceMotion }: CelebrationCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const apiRef = useRef<{ burst: () => void } | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    if (reduceMotion) {
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      apiRef.current = null;
      return;
    }

    let width = 0;
    let height = 0;
    let dpr = 1;
    const particles: BurstParticle[] = [];
    const dust: DustParticle[] = [];
    const silverSprite = makeSprite([236, 240, 248]);
    const iceSprite = makeSprite([176, 198, 228]);
    let ringStart = -1;
    let ringDuration = 2200;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const seedDust = () => {
      dust.length = 0;
      const compact = width < 700;
      const count = compact ? 22 : 40;
      for (let i = 0; i < count; i += 1) {
        dust.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 5,
          vy: -(2 + Math.random() * 5),
          size: 0.8 + Math.random() * 1.8,
          alpha: 0.12 + Math.random() * 0.34,
          phase: Math.random() * Math.PI * 2,
          speed: 0.25 + Math.random() * 0.5,
          ice: Math.random() < 0.4,
        });
      }
    };

    const burst = () => {
      const cx = width * 0.5;
      const cy = height * 0.455;
      const area = width * height;
      const count = Math.round(area < 420000 ? 96 : area < 900000 ? 150 : area < 1900000 ? 230 : 300);
      const maxSpeed = Math.hypot(width, height) * (width < 700 ? 0.44 : 0.4);
      const sizeScale = Math.min(1.35, Math.max(0.72, Math.min(width, height) / 800));

      for (let i = 0; i < count; i += 1) {
        const angle = Math.random() * Math.PI * 2;
        const speed = (0.08 + Math.pow(Math.random(), 1.7) * 0.92) * maxSpeed;
        const offset = 4 + Math.random() * 18;
        const life = 3.6 + Math.random() * 3.8;
        particles.push({
          x: cx + Math.cos(angle) * offset,
          y: cy + Math.sin(angle) * offset * 0.86,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed * 0.88 - maxSpeed * 0.03,
          life,
          maxLife: life,
          size: (1.4 + Math.pow(Math.random(), 2.1) * 9.5) * sizeScale,
          drag: 0.85 + Math.random() * 0.9,
          ice: Math.random() < 0.42,
          seed: Math.random() * Math.PI * 2,
        });
      }
      ringStart = performance.now();
      ringDuration = width < 700 ? 1900 : 2400;
    };

    apiRef.current = { burst };
    resize();
    seedDust();

    const ro = new ResizeObserver(() => {
      resize();
      if (dust.length === 0) seedDust();
    });
    ro.observe(canvas);

    // Skip all painting while the chapter is off-screen or the tab is hidden.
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
    let frameCarry = 0;

    const draw = (now: number) => {
      raf = requestAnimationFrame(draw);
      if (document.hidden || !onScreen) {
        last = now;
        return;
      }
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      // ambient dust can run at ~30fps to stay light on the battery
      const hasBurst = particles.length > 0 || ringStart > 0;
      const minFrame = hasBurst ? 0 : 1000 / 30;
      frameCarry += dt * 1000;
      if (frameCarry < minFrame) return;
      const step = frameCarry / 1000;
      frameCarry = 0;

      ctx.clearRect(0, 0, width, height);
      ctx.globalCompositeOperation = "lighter";

      // ---- ambient stardust -------------------------------------------------
      if (ambient) {
        for (const d of dust) {
          d.x += d.vx * step;
          d.y += d.vy * step;
          if (d.y < -12) {
            d.y = height + 12;
            d.x = Math.random() * width;
          }
          if (d.x < -12) d.x = width + 12;
          if (d.x > width + 12) d.x = -12;
          const twinkle = 0.55 + 0.45 * Math.sin(now / 1000 * d.speed * 2 + d.phase);
          const a = d.alpha * twinkle;
          const sprite = d.ice ? iceSprite : silverSprite;
          const s = d.size * 5.2;
          ctx.globalAlpha = a;
          ctx.drawImage(sprite, d.x - s / 2, d.y - s / 2, s, s);
        }
      }

      // ---- burst particles --------------------------------------------------
      for (let i = particles.length - 1; i >= 0; i -= 1) {
        const p = particles[i];
        p.life -= step;
        if (p.life <= 0) {
          particles.splice(i, 1);
          continue;
        }
        const damping = Math.exp(-p.drag * step);
        p.vx *= damping;
        p.vy = p.vy * damping + 9 * step;
        p.x += p.vx * step;
        p.y += p.vy * step;

        const age = p.maxLife - p.life;
        const fadeIn = Math.min(1, age / 0.18);
        const fadeOut = Math.pow(p.life / p.maxLife, 1.35);
        const twinkle = 0.82 + 0.18 * Math.sin(age * 3.2 + p.seed);
        const alpha = fadeIn * fadeOut * twinkle * 0.92;
        const s = p.size * (2.6 + (1 - fadeOut) * 1.8);
        ctx.globalAlpha = alpha;
        ctx.drawImage(p.ice ? iceSprite : silverSprite, p.x - s / 2, p.y - s / 2, s, s);

        // bright core for the larger shards
        if (p.size > 5.4) {
          ctx.globalAlpha = alpha * 0.85;
          ctx.drawImage(silverSprite, p.x - s * 0.16, p.y - s * 0.16, s * 0.32, s * 0.32);
        }
      }

      // ---- expanding shock ring --------------------------------------------
      if (ringStart > 0) {
        const elapsed = now - ringStart;
        const t = elapsed / ringDuration;
        if (t >= 1) {
          ringStart = -1;
        } else {
          const eased = 1 - Math.pow(1 - t, 3);
          const radius = Math.hypot(width, height) * 0.54 * eased;
          const alpha = Math.pow(1 - t, 2.1) * 0.55;
          ctx.globalAlpha = alpha;
          ctx.strokeStyle = "rgba(208,222,242,1)";
          ctx.lineWidth = Math.max(0.8, 2.4 * (1 - t));
          ctx.beginPath();
          ctx.arc(width * 0.5, height * 0.455, Math.max(1, radius), 0, Math.PI * 2);
          ctx.stroke();

          const innerAlpha = Math.pow(1 - Math.min(1, t * 1.6), 2.4) * 0.55;
          const glowRadius = Math.min(width, height) * (0.12 + eased * 0.52);
          const glow = ctx.createRadialGradient(
            width * 0.5,
            height * 0.455,
            0,
            width * 0.5,
            height * 0.455,
            glowRadius,
          );
          glow.addColorStop(0, `rgba(240,245,255,${innerAlpha * 0.7})`);
          glow.addColorStop(0.55, `rgba(184,204,232,${innerAlpha * 0.28})`);
          glow.addColorStop(1, "rgba(184,204,232,0)");
          ctx.globalAlpha = 1;
          ctx.fillStyle = glow;
          ctx.fillRect(0, 0, width, height);
        }
      }

      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = "source-over";
    };

    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      apiRef.current = null;
      particles.length = 0;
      dust.length = 0;
    };
  }, [ambient, reduceMotion]);

  useEffect(() => {
    if (burstToken > 0) apiRef.current?.burst();
  }, [burstToken]);

  if (reduceMotion) return null;

  return <canvas ref={canvasRef} className="celebration-canvas" aria-hidden="true" />;
}
