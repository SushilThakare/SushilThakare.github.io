import { useEffect, useRef } from "react";

interface RidgePeak {
  /** Horizontal position, 0–1 across the canvas. */
  x: number;
  /** Gaussian width, 0–1. */
  width: number;
  /** Lift as a fraction of canvas height. */
  height: number;
  phase: number;
  depth: number;
  speed: number;
}

const PEAKS: RidgePeak[] = [
  { x: 0.12, width: 0.085, height: 0.11, phase: 0.4, depth: 0.7, speed: 0.05 },
  { x: 0.33, width: 0.105, height: 0.19, phase: 1.9, depth: 0.9, speed: 0.04 },
  { x: 0.55, width: 0.08, height: 0.25, phase: 3.2, depth: 0.8, speed: 0.055 },
  { x: 0.74, width: 0.12, height: 0.15, phase: 4.7, depth: 1.0, speed: 0.035 },
  { x: 0.92, width: 0.09, height: 0.21, phase: 5.8, depth: 0.75, speed: 0.045 },
];

const LINE_RGB = "242, 241, 237";

export default function RidgeLineCanvas({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduceQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    let width = 0;
    let height = 0;
    let dpr = 1;
    let reduced = reduceQuery.matches;
    let visible = true;
    let running = false;
    let rafId = 0;
    let last = 0;
    let time = 0;
    let scrollY = window.scrollY;

    const pointer = { x: 0, y: 0 };
    const target = { x: 0, y: 0 };

    const draw = (t: number) => {
      if (width === 0 || height === 0) return;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      const lineCount = Math.max(22, Math.min(46, Math.round(height / 20)));
      const top = height * 0.3;
      const bottom = height * 1.04;
      const span = bottom - top;
      const steps = Math.max(72, Math.min(200, Math.round(width / 8)));

      const px = reduced ? 0 : pointer.x;
      const py = reduced ? 0 : pointer.y;
      const scrollShift = reduced ? 0 : Math.min(scrollY, 600) * 0.035;

      for (let i = 0; i < lineCount; i += 1) {
        const depth = i / (lineCount - 1);
        const baseY = top + span * depth;

        ctx.beginPath();

        for (let s = 0; s <= steps; s += 1) {
          const xNorm = s / steps;
          let lift = 0;

          for (const peak of PEAKS) {
            const drift =
              Math.sin(t * peak.speed + peak.phase) * 0.012 +
              px * peak.depth * 0.012;
            const dx = (xNorm - (peak.x + drift)) / peak.width;
            const gaussian = Math.exp(-0.5 * dx * dx);
            const modulation =
              0.58 +
              0.42 *
                Math.sin(
                  depth * Math.PI * 1.25 + peak.phase + t * 0.11,
                );
            const breathe = 0.92 + 0.08 * Math.sin(t * 0.09 + peak.phase);
            lift += peak.height * gaussian * modulation * breathe;
          }

          const ripple =
            Math.sin(xNorm * 7.8 + t * 0.22 + depth * 4.4) * 0.0045 +
            Math.sin(xNorm * 3.4 - t * 0.12 + depth * 2.1) * 0.007;

          const y =
            baseY -
            lift * height +
            ripple * height +
            py * height * 0.012 +
            scrollShift;

          if (s === 0) {
            ctx.moveTo(xNorm * width, y);
          } else {
            ctx.lineTo(xNorm * width, y);
          }
        }

        const alpha = Math.min(
          0.22,
          (0.05 + depth * 0.085) * (i % 5 === 0 ? 1.35 : 1),
        );
        ctx.strokeStyle = `rgba(${LINE_RGB}, ${alpha.toFixed(3)})`;
        ctx.lineWidth = i % 7 === 0 ? 1.1 : 0.9;
        ctx.stroke();
      }
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;

      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;

      const nextW = Math.max(1, Math.round(width * dpr));
      const nextH = Math.max(1, Math.round(height * dpr));
      if (canvas.width !== nextW || canvas.height !== nextH) {
        canvas.width = nextW;
        canvas.height = nextH;
      }

      draw(time);
    };

    const frame = (now: number) => {
      if (!running) return;
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      time += dt;
      pointer.x += (target.x - pointer.x) * 0.05;
      pointer.y += (target.y - pointer.y) * 0.05;
      draw(time);
      rafId = window.requestAnimationFrame(frame);
    };

    const start = () => {
      if (running || reduced || !visible || document.hidden) return;
      running = true;
      last = performance.now();
      rafId = window.requestAnimationFrame(frame);
    };

    const stop = () => {
      running = false;
      window.cancelAnimationFrame(rafId);
    };

    const onPointerMove = (event: PointerEvent) => {
      target.x = Math.max(
        -1,
        Math.min(1, (event.clientX / window.innerWidth - 0.5) * 2),
      );
      target.y = Math.max(
        -1,
        Math.min(1, (event.clientY / window.innerHeight - 0.5) * 2),
      );
    };

    const onPointerLeave = () => {
      target.x = 0;
      target.y = 0;
    };

    const onScroll = () => {
      scrollY = window.scrollY;
    };

    const onVisibilityChange = () => {
      if (document.hidden) {
        stop();
      } else {
        start();
      }
    };

    const onReduceChange = () => {
      reduced = reduceQuery.matches;
      if (reduced) {
        stop();
        time = 0;
        pointer.x = 0;
        pointer.y = 0;
        target.x = 0;
        target.y = 0;
        scrollY = 0;
        draw(time);
      } else {
        start();
      }
    };

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
        if (visible) {
          start();
        } else {
          stop();
        }
      },
      { threshold: 0.01 },
    );
    intersectionObserver.observe(canvas);

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", onVisibilityChange);
    reduceQuery.addEventListener("change", onReduceChange);

    resize();
    start();

    return () => {
      stop();
      intersectionObserver.disconnect();
      resizeObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      reduceQuery.removeEventListener("change", onReduceChange);
    };
  }, []);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
}
