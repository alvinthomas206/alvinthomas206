"use client";

import { useEffect, useRef } from "react";

export function Firefly() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const surface = canvas.current;
    const marker = ring.current;
    const ctx = surface?.getContext("2d");
    if (!surface || !marker || !ctx) return;

    const motion = matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    const trail = Array.from({ length: 21 }, () => ({ x: 0, y: 0 }));
    const bursts: { x: number; y: number; time: number }[] = [];
    const pointer = { x: 0, y: 0 };
    let lastMove = -Infinity;
    let visible = false;
    let frame = 0;
    let previous = 0;
    let width = 0;
    let height = 0;

    function resize() {
      if (!surface || !ctx) return;
      const scale = Math.min(devicePixelRatio, 1.5);
      width = innerWidth;
      height = innerHeight;
      surface.width = Math.round(width * scale);
      surface.height = Math.round(height * scale);
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
    }

    function draw(time: number) {
      frame = 0;
      if (!ctx || !marker || !motion.matches || document.hidden) return;
      const dt = previous ? Math.min(0.04, (time - previous) / 1000) : 1 / 60;
      previous = time;
      const ease = 1 - Math.exp(-dt * 31);
      const strength = Math.max(0, Math.min(1, 1 - (time - lastMove - 220) / 900));
      ctx.clearRect(0, 0, width, height);
      trail.forEach((point, index) => {
        const target = index ? trail[index - 1] : pointer;
        point.x += (target.x - point.x) * ease;
        point.y += (target.y - point.y) * ease;
      });

      const head = trail[0];
      marker.style.setProperty("--cursor-x", head.x + "px");
      marker.style.setProperty("--cursor-y", head.y + "px");

      if (strength > 0) {
        ctx.lineCap = "round";
        for (let i = 1; i < trail.length; i++) {
          const point = trail[i - 1];
          const end = trail[i];
          const taper = 1 - i / trail.length;
          ctx.beginPath();
          ctx.moveTo(point.x, point.y);
          ctx.lineTo(end.x, end.y);
          ctx.lineWidth = 9 * taper;
          ctx.strokeStyle = "rgba(50,125,255," + 0.11 * strength * taper + ")";
          ctx.stroke();
          ctx.lineWidth = 1.5 * taper;
          ctx.strokeStyle = "rgba(131,188,255," + 0.42 * strength * taper + ")";
          ctx.stroke();
        }
        const heading = Math.atan2(head.y - trail[4].y, head.x - trail[4].x);
        ctx.save();
        ctx.translate(head.x, head.y);
        ctx.rotate(heading);
        ctx.scale(1.3 + 0.12 * Math.sin(time / 220), 0.68);
        const glow = ctx.createRadialGradient(0, 0, 0, 0, 0, 32);
        glow.addColorStop(0, "rgba(124,191,255," + 0.30 * strength + ")");
        glow.addColorStop(0.35, "rgba(65,128,255," + 0.17 * strength + ")");
        glow.addColorStop(1, "rgba(40,95,255,0)");
        ctx.fillStyle = glow;
        ctx.fillRect(-32, -32, 64, 64);
        ctx.restore();
      }

      for (let index = bursts.length - 1; index >= 0; index--) {
        const burst = bursts[index];
        const age = (time - burst.time) / 520;
        if (age >= 1) {
          bursts.splice(index, 1);
          continue;
        }
        for (let ray = 0; ray < 6; ray++) {
          const angle = ray * Math.PI / 3 + 0.15;
          const radius = 7 + age * 33;
          ctx.beginPath();
          ctx.arc(burst.x + Math.cos(angle) * radius, burst.y + Math.sin(angle) * radius, 1.8 - age, 0, Math.PI * 2);
          ctx.fillStyle = "rgba(147,205,255," + (1 - age) * 0.85 + ")";
          ctx.fill();
        }
      }
      if (strength > 0 || bursts.length) wake();
    }

    function wake() {
      if (!frame && motion.matches && !document.hidden) frame = requestAnimationFrame(draw);
    }

    function move(event: PointerEvent) {
      if (!motion.matches || event.pointerType === "touch" || !marker) return;
      const now = performance.now();
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      if (!visible || now - lastMove > 1200) {
        trail.forEach((point) => Object.assign(point, pointer));
        previous = 0;
      }
      lastMove = now;
      visible = true;
      marker.classList.add("visible");
      marker.classList.toggle("interactive", event.target instanceof Element && Boolean(event.target.closest("a, button, input, textarea")));
      wake();
    }

    function click(event: PointerEvent) {
      if (event.button !== 0 || event.pointerType === "touch" || !motion.matches) return;
      bursts.push({ x: event.clientX, y: event.clientY, time: performance.now() });
      if (bursts.length > 6) bursts.shift();
      wake();
    }

    function leave() {
      visible = false;
      marker?.classList.remove("visible");
    }

    function reset() {
      leave();
      cancelAnimationFrame(frame);
      frame = 0;
      bursts.length = 0;
      ctx?.clearRect(0, 0, width, height);
    }

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", click, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    document.addEventListener("visibilitychange", reset);
    motion.addEventListener("change", reset);
    return () => {
      reset();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", click);
      document.documentElement.removeEventListener("pointerleave", leave);
      document.removeEventListener("visibilitychange", reset);
      motion.removeEventListener("change", reset);
    };
  }, []);

  return <><canvas className="firefly-canvas" ref={canvas} aria-hidden="true" /><div className="firefly-ring" ref={ring} aria-hidden="true" /></>;
}
