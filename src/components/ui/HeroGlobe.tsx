"use client";

import { useEffect, useRef, useState } from "react";
import { drawGlobe } from "@/lib/hero-globe";

const storageKey = "nv-motion-paused";

export default function HeroGlobe() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const angle = useRef(0);
  const drag = useRef<number | null>(null);
  const [paused, setPaused] = useState(true);
  const [canMove, setCanMove] = useState(false);

  useEffect(() => {
    let saved = false;
    try { saved = localStorage.getItem(storageKey) === "1"; } catch {}
    setPaused(saved);
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setCanMove(!media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const element = canvas.current;
    const ctx = element?.getContext("2d");
    if (!element || !ctx) return;
    drawGlobe(ctx, angle.current);
    if (paused || !canMove) return;

    let frame = 0, last = 0;
    const tick = (now: number) => {
      const elapsed = now - last;
      if (elapsed >= 32) {
        if (drag.current === null) {
          angle.current += Math.min(elapsed, 64) * .00018;
          drawGlobe(ctx, angle.current);
        }
        last = now;
      }
      frame = requestAnimationFrame(tick);
    };
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) frame = requestAnimationFrame(tick);
    });
    observer.observe(element);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [paused, canMove]);

  function rotate(delta: number) {
    const ctx = canvas.current?.getContext("2d");
    angle.current += delta;
    if (ctx) drawGlobe(ctx, angle.current);
  }

  function toggle() {
    setPaused(!paused);
    try { localStorage.setItem(storageKey, paused ? "0" : "1"); } catch {}
  }

  return <figure className="nv-globe">
    <canvas ref={canvas} width={1200} height={1050} aria-hidden="true"
      onPointerDown={event => {
        if (!event.isPrimary) return;
        event.currentTarget.setPointerCapture(event.pointerId);
        drag.current = event.clientX;
      }}
      onPointerMove={event => {
        if (!event.isPrimary || drag.current === null) return;
        rotate((event.clientX - drag.current) * Math.PI * 2 / event.currentTarget.clientWidth);
        drag.current = event.clientX;
      }}
      onLostPointerCapture={() => { drag.current = null; }}
    />
    <figcaption>
      <span>Arraste para rodar</span>
      <button type="button" aria-label="Rodar para a esquerda" onClick={() => rotate(-.35)}>←</button>
      <button type="button" aria-label="Rodar para a direita" onClick={() => rotate(.35)}>→</button>
      {canMove && <button type="button" className="nv-pause" onClick={toggle}>
        {paused ? "Retomar animação" : "Pausar animação"}
      </button>}
    </figcaption>
  </figure>;
}
