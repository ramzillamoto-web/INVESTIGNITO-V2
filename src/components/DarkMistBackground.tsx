import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  phase: number;
  speed: number;
  size: number;
  alphaBucket: number;
}

interface MistCloud {
  x: number;
  y: number;
  radius: number;
  vx: number;
  vy: number;
  alpha: number;
  spriteIndex: number;
}

interface CreepyWisp {
  x: number;
  y: number;
  targetX: number;
  targetY: number;
  alpha: number;
  fadeSpeed: number;
  size: number;
  life: number;
  maxLife: number;
}

/**
 * Creates a pre-rendered offscreen radial gradient sprite once at startup.
 * Drawing with drawImage() is GPU-accelerated and avoids allocating dozens of
 * CanvasGradient objects every single animation frame.
 */
function createRadialSprite(
  size: number,
  stops: Array<[number, string]>
): HTMLCanvasElement {
  const sprite = document.createElement('canvas');
  sprite.width = size;
  sprite.height = size;
  const sCtx = sprite.getContext('2d');
  if (sCtx) {
    const half = size * 0.5;
    const grad = sCtx.createRadialGradient(half, half, 0, half, half, half);
    for (const [offset, color] of stops) {
      grad.addColorStop(offset, color);
    }
    sCtx.fillStyle = grad;
    sCtx.fillRect(0, 0, size, size);
  }
  return sprite;
}

export const DarkMistBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const touchPointRef = useRef<{ x: number; y: number; active: boolean }>({
    x: -1000,
    y: -1000,
    active: false,
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false, desynchronized: true });
    if (!ctx) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let animationFrameId = 0;
    let isRunning = true;

    // Render mist/snow at 1x CSS pixel resolution (soft atmospheric backdrop looks identical
    // while reducing pixel fill cost by 4x-9x on Retina/HiDPI mobile and desktop displays).
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Pre-render static dark vignette background onto an offscreen canvas
    const bgCanvas = document.createElement('canvas');
    const bgCtx = bgCanvas.getContext('2d', { alpha: false });
    const paintStaticBackground = () => {
      bgCanvas.width = Math.max(1, width);
      bgCanvas.height = Math.max(1, height);
      if (!bgCtx) return;
      bgCtx.fillStyle = '#060608';
      bgCtx.fillRect(0, 0, width, height);
      const darkGradient = bgCtx.createRadialGradient(
        width * 0.5,
        height * 0.4,
        width * 0.1,
        width * 0.5,
        height * 0.5,
        Math.max(width, height) * 0.85
      );
      darkGradient.addColorStop(0, '#0c0d12');
      darkGradient.addColorStop(0.5, '#07070a');
      darkGradient.addColorStop(1, '#020203');
      bgCtx.fillStyle = darkGradient;
      bgCtx.fillRect(0, 0, width, height);
    };
    paintStaticBackground();

    // Pre-rendered radial sprites (created once, zero per-frame gradient allocation)
    const mistSprites = [
      createRadialSprite(256, [
        [0, 'rgba(70, 15, 20, 1)'],
        [0.5, 'rgba(70, 15, 20, 0.5)'],
        [1, 'rgba(70, 15, 20, 0)'],
      ]),
      createRadialSprite(256, [
        [0, 'rgba(25, 30, 45, 1)'],
        [0.5, 'rgba(25, 30, 45, 0.5)'],
        [1, 'rgba(25, 30, 45, 0)'],
      ]),
    ];

    const wispSprite = createRadialSprite(192, [
      [0, 'rgba(180, 20, 30, 0.9)'],
      [0.45, 'rgba(15, 20, 30, 0.55)'],
      [1, 'rgba(0, 0, 0, 0)'],
    ]);

    const touchSprite = createRadialSprite(256, [
      [0, 'rgba(185, 28, 28, 0.08)'],
      [0.5, 'rgba(59, 130, 246, 0.04)'],
      [1, 'rgba(0, 0, 0, 0)'],
    ]);

    // Debounced resize to avoid mid-resize stutter
    let resizeTimer: ReturnType<typeof setTimeout> | null = null;
    const handleResize = () => {
      if (resizeTimer) clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        if (!canvas) return;
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
        paintStaticBackground();
      }, 120);
    };

    window.addEventListener('resize', handleResize, { passive: true });

    const isMobile = width < 768;
    const flakeCount = isMobile ? 28 : 56;
    const mistCloudCount = isMobile ? 5 : 9;

    const flakes: Particle[] = Array.from({ length: flakeCount }, (_, idx) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.45) * 0.75,
      vy: Math.random() * 1.15 + 0.35,
      phase: Math.random() * Math.PI * 2,
      speed: Math.random() * 0.02 + 0.005,
      size: Math.random() * 2.2 + 1.1,
      alphaBucket: idx % 4,
    }));

    const mistClouds: MistCloud[] = Array.from({ length: mistCloudCount }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: (Math.random() * 220 + 170) * (isMobile ? 0.75 : 1),
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.2,
      alpha: Math.random() * 0.075 + 0.035,
      spriteIndex: i % 3 === 0 ? 0 : 1,
    }));

    const wisps: CreepyWisp[] = [];
    let lastWispTime = performance.now();

    const spawnWisp = () => {
      const side = Math.random() > 0.5 ? 0 : width;
      wisps.push({
        x: side === 0 ? -50 : width + 50,
        y: Math.random() * height * 0.8 + height * 0.1,
        targetX: side === 0 ? width + 100 : -100,
        targetY: Math.random() * height,
        alpha: 0,
        fadeSpeed: 0.004,
        size: Math.random() * 75 + 55,
        life: 0,
        maxLife: Math.random() * 380 + 280,
      });
    };

    const handlePointerMove = (e: MouseEvent | TouchEvent) => {
      const clientX = 'touches' in e ? e.touches[0]?.clientX : e.clientX;
      const clientY = 'touches' in e ? e.touches[0]?.clientY : e.clientY;
      if (clientX !== undefined && clientY !== undefined) {
        touchPointRef.current.x = clientX;
        touchPointRef.current.y = clientY;
        touchPointRef.current.active = true;
      }
    };

    const handlePointerLeave = () => {
      touchPointRef.current.active = false;
    };

    window.addEventListener('mousemove', handlePointerMove, { passive: true });
    window.addEventListener('touchmove', handlePointerMove, { passive: true });
    window.addEventListener('touchend', handlePointerLeave, { passive: true });
    window.addEventListener('mouseleave', handlePointerLeave, { passive: true });

    let time = 0;
    let lastTs = performance.now();

    const FLAKES_ALPHA_STYLES = [
      'rgba(215, 225, 245, 0.22)',
      'rgba(215, 225, 245, 0.38)',
      'rgba(215, 225, 245, 0.54)',
      'rgba(215, 225, 245, 0.72)',
    ];

    const render = (now: number) => {
      if (!isRunning) return;

      // Skip background work if tab is hidden
      if (document.visibilityState === 'hidden') {
        lastTs = now;
        animationFrameId = requestAnimationFrame(render);
        return;
      }

      // Delta-time normalized step (keeps speed consistent on 60Hz, 120Hz, 144Hz displays)
      const dtScale = Math.min(2.5, Math.max(0.4, (now - lastTs) / 16.6667));
      lastTs = now;
      time += 0.015 * dtScale;

      // 1. Blit pre-rendered dark background vignette in one call
      ctx.globalAlpha = 1;
      ctx.drawImage(bgCanvas, 0, 0);

      // 2. Render Drifting Mist Clouds via fast pre-rendered sprite stamps
      for (let i = 0; i < mistClouds.length; i++) {
        const cloud = mistClouds[i];
        cloud.x += cloud.vx * dtScale;
        cloud.y += cloud.vy * dtScale;

        if (cloud.x < -cloud.radius) cloud.x = width + cloud.radius;
        if (cloud.x > width + cloud.radius) cloud.x = -cloud.radius;
        if (cloud.y < -cloud.radius) cloud.y = height + cloud.radius;
        if (cloud.y > height + cloud.radius) cloud.y = -cloud.radius;

        const pulse = Math.max(0.01, Math.sin(time * 0.5 + i) * 0.02 + cloud.alpha);
        ctx.globalAlpha = pulse * 1.4;
        const d = cloud.radius * 2;
        ctx.drawImage(
          mistSprites[cloud.spriteIndex],
          cloud.x - cloud.radius,
          cloud.y - cloud.radius,
          d,
          d
        );
      }

      // 3. Eerie shadow wisps
      if (now - lastWispTime > 4500 && wisps.length < 3) {
        spawnWisp();
        lastWispTime = now;
      }

      for (let i = wisps.length - 1; i >= 0; i--) {
        const wisp = wisps[i];
        wisp.life += dtScale;
        wisp.x += (wisp.targetX - wisp.x) * 0.003 * dtScale;
        wisp.y += Math.sin(time + i) * 0.4 * dtScale;

        if (wisp.life < wisp.maxLife * 0.4) {
          wisp.alpha = Math.min(0.09, wisp.alpha + wisp.fadeSpeed * dtScale);
        } else {
          wisp.alpha = Math.max(0, wisp.alpha - wisp.fadeSpeed * dtScale);
        }

        if (wisp.alpha > 0.002) {
          ctx.globalAlpha = wisp.alpha;
          const wW = wisp.size * 3.4;
          const wH = wisp.size * 1.6;
          ctx.drawImage(wispSprite, wisp.x - wW * 0.5, wisp.y - wH * 0.5, wW, wH);
        }

        if (wisp.life >= wisp.maxLife || (wisp.alpha <= 0 && wisp.life > 50)) {
          wisps.splice(i, 1);
        }
      }

      // 4. Reactive Touch / Mouse Fog Dispersal Ripple
      if (touchPointRef.current.active) {
        ctx.globalAlpha = 1;
        ctx.drawImage(
          touchSprite,
          touchPointRef.current.x - 160,
          touchPointRef.current.y - 160,
          320,
          320
        );
      }

      // 5. Batched Snow Flurries (4 bucketed fill passes, zero string allocations)
      ctx.globalAlpha = 1;
      for (let i = 0; i < flakes.length; i++) {
        const f = flakes[i];
        f.x += (f.vx + Math.sin(f.phase + time) * 0.35) * dtScale;
        f.y += f.vy * dtScale;
        f.phase += f.speed * dtScale;

        if (f.y > height + 10) {
          f.y = -10;
          f.x = Math.random() * width;
        }
        if (f.x < -10) f.x = width + 10;
        if (f.x > width + 10) f.x = -10;
      }

      for (let bucket = 0; bucket < 4; bucket++) {
        ctx.fillStyle = FLAKES_ALPHA_STYLES[bucket];
        ctx.beginPath();
        for (let i = 0; i < flakes.length; i++) {
          const f = flakes[i];
          if (f.alphaBucket === bucket) {
            ctx.rect(f.x, f.y, f.size, f.size);
          }
        }
        ctx.fill();
      }

      if (!prefersReducedMotion) {
        animationFrameId = requestAnimationFrame(render);
      }
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      isRunning = false;
      if (resizeTimer) clearTimeout(resizeTimer);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handlePointerMove);
      window.removeEventListener('touchmove', handlePointerMove);
      window.removeEventListener('touchend', handlePointerLeave);
      window.removeEventListener('mouseleave', handlePointerLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none"
      style={{ contain: 'strict' }}
    >
      {/* Hardware-composited Dark Mist Canvas */}
      <canvas
        ref={canvasRef}
        className="w-full h-full block opacity-95 transform-gpu"
      />

      {/* Lightweight static vignette overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/60 pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-red-950/15 via-transparent to-transparent pointer-events-none" />
    </div>
  );
};
