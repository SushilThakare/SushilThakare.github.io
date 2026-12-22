import { useEffect, useRef } from "react";

/**
 * Original dot-lattice field behind the contact section. Dots breathe in a
 * soft radial wave and lean toward the pointer. Pauses offscreen/hidden and
 * renders a still frame under reduced motion.
 */
export default function DotLatticeCanvas({
  className,
}: {
  className?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0;
    let height = 0;
    let frame = 0;
    let visible = true;
    let startedAt = performance.now();
    let hasStarted = false;
    const pointer = { x: -9999, y: -9999, active: false };

    const draw = (now: number) => {
      const reduce = motionQuery.matches;
      if (!reduce && !hasStarted) {
        startedAt = now;
        hasStarted = true;
      }
      const t = reduce ? 1.2 : (now - startedAt) * 0.00036;

      ctx.clearRect(0, 0, width, height);

      const spacing = width < 640 ? 24 : 30;
      const cols = Math.ceil(width / spacing) + 2;
      const rows = Math.ceil(height / spacing) + 2;
      const originX = width * 0.72;
      const originY = height * 0.42;

      for (let row = 0; row < rows; row += 1) {
        for (let col = 0; col < cols; col += 1) {
          const baseX = col * spacing;
          const baseY = row * spacing;
          const dxOrigin = baseX - originX;
          const dyOrigin = baseY - originY;
          const distOrigin = Math.sqrt(
            dxOrigin * dxOrigin + dyOrigin * dyOrigin,
          );

          const wave = Math.sin(distOrigin * 0.028 - t * 1.6);
          const driftX = Math.sin(baseY * 0.011 + t * 0.5) * 3.2;
          const driftY = Math.cos(baseX * 0.012 - t * 0.4) * 2.4;

          let x = baseX + driftX;
          let y = baseY + driftY;
          let boost = 0;

          if (pointer.active && !reduce) {
            const dx = baseX - pointer.x;
            const dy = baseY - pointer.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            const influence = Math.exp(-(dist * dist) / (2 * 130 * 130));
            x -= dx * influence * 0.16;
            y -= dy * influence * 0.16;
            boost = influence * 0.55;
          }

          const radius = 0.75 + (wave * 0.5 + 0.5) * 0.85 + boost * 0.9;
          const alpha = 0.1 + (wave * 0.5 + 0.5) * 0.16 + boost * 0.32;

          ctx.beginPath();
          ctx.arc(x, y, radius, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(244,244,242,${Math.min(alpha, 0.72).toFixed(3)})`;
          ctx.fill();
        }
      }
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      hasStarted = false;
      draw(performance.now());
    };

    const loop = (now: number) => {
      if (visible && !document.hidden && !motionQuery.matches) {
        draw(now);
      }
      frame = window.requestAnimationFrame(loop);
    };

    const onPointerMove = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.active =
        event.clientX > rect.left &&
        event.clientX < rect.right &&
        event.clientY > rect.top &&
        event.clientY < rect.bottom;
      pointer.x = event.clientX - rect.left;
      pointer.y = event.clientY - rect.top;
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    const onMotionChange = () => {
      hasStarted = false;
      draw(performance.now());
    };

    const onVisibility = () => {
      if (!document.hidden) {
        hasStarted = false;
        draw(performance.now());
      }
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0 },
    );
    intersectionObserver.observe(canvas);

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("blur", onPointerLeave);
    document.addEventListener("pointerleave", onPointerLeave);
    document.addEventListener("visibilitychange", onVisibility);
    motionQuery.addEventListener("change", onMotionChange);

    resize();
    frame = window.requestAnimationFrame(loop);

    return () => {
      window.cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("blur", onPointerLeave);
      document.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("visibilitychange", onVisibility);
      motionQuery.removeEventListener("change", onMotionChange);
    };
  }, []);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
}
