import { useEffect, useRef } from "react";

/**
 * Original contour-line field for the hero. Lines drift slowly and bend around
 * the pointer. Pauses offscreen and when the tab is hidden; draws one static
 * frame when reduced motion is requested.
 */
export default function ContourCanvas({ className }: { className?: string }) {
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
      const t = reduce ? 0.6 : (now - startedAt) * 0.000055;

      ctx.clearRect(0, 0, width, height);

      const lineCount = Math.max(16, Math.min(32, Math.round(height / 26)));
      const spacing = height / (lineCount + 1.6);
      const step = width > 900 ? 12 : 16;
      const pointerRadius = Math.max(150, Math.min(width, height) * 0.26);

      for (let i = 1; i <= lineCount; i += 1) {
        const baseY = i * spacing + spacing * 0.2;
        ctx.beginPath();

        for (let x = -60; x <= width + 60; x += step) {
          const nx = x / Math.max(width, 1);
          const ny = baseY / Math.max(height, 1);

          const wave =
            Math.sin(nx * 6.4 + ny * 5.2 + t * 2.1) * 0.58 +
            Math.sin(nx * 13.5 - ny * 3.4 - t * 1.15) * 0.27 +
            Math.sin(ny * 9.5 + nx * 2.8 + t * 0.8) * 0.2;

          let y = baseY + wave * spacing * 1.75;

          if (pointer.active && !reduce) {
            const dx = x - pointer.x;
            const dy = baseY - pointer.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            const influence = Math.exp(
              -(dist * dist) / (2 * pointerRadius * pointerRadius),
            );
            y += influence * Math.sin(dist * 0.038 - t * 4.2) * 15;
          }

          if (x === -60) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }

        const emphasis =
          i === Math.round(lineCount * 0.3) ||
          i === Math.round(lineCount * 0.7);
        const baseAlpha = 0.058 + 0.035 * Math.abs(Math.sin(i * 0.73 + 0.4));
        ctx.strokeStyle = emphasis
          ? "rgba(244,244,242,0.17)"
          : `rgba(244,244,242,${baseAlpha.toFixed(3)})`;
        ctx.lineWidth = emphasis ? 1.15 : 0.85;
        ctx.stroke();
      }

      // Small index ticks along the right edge give the field a measured feel.
      ctx.fillStyle = "rgba(244,244,242,0.2)";
      ctx.font = "10px 'IBM Plex Mono', monospace";
      ctx.textAlign = "right";
      ctx.textBaseline = "middle";
      const ticks = 4;
      for (let i = 1; i <= ticks; i += 1) {
        const y = (height / (ticks + 1)) * i;
        ctx.fillRect(width - 28, y, 10, 1);
        ctx.fillText(String(i * 100).padStart(3, "0"), width - 36, y);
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
      const inside =
        event.clientX > rect.left - 40 &&
        event.clientX < rect.right + 40 &&
        event.clientY > rect.top - 40 &&
        event.clientY < rect.bottom + 40;
      pointer.active = inside;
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
