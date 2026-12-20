import { useCallback } from "react";

export function useAccentDrift<T extends HTMLElement>() {
  return useCallback((layer: T | null) => {
    if (!layer) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let previous = 0;
    let visible = false;
    let particles: { node: SVGSVGElement; x: number; y: number; dx: number; dy: number; vx: number; vy: number; maxX: number; maxY: number }[] = [];
    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      previous = 0;
    };
    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      if (!previous) previous = now;
      if (now - previous < 32) return;
      const dt = Math.min((now - previous) / 1000, 0.15);
      previous = now;
      for (const p of particles) {
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        if (p.x < 0 || p.x > p.maxX) {
          p.x = Math.max(0, Math.min(p.maxX, p.x));
          p.vx *= -1;
        }
        if (p.y < 0 || p.y > p.maxY) {
          p.y = Math.max(0, Math.min(p.maxY, p.y));
          p.vy *= -1;
        }
        p.node.style.translate = `${p.x - p.dx}px ${p.y - p.dy}px`;
      }
    };
    const sync = () => {
      // Embedded previews can report the document as hidden even while the layer is onscreen.
      if (visible && particles.length && !motion.matches) {
        if (!frame) frame = requestAnimationFrame(tick);
      } else stop();
    };
    const measure = () => {
      stop();
      for (const { node } of particles) node.style.removeProperty("translate");
      const bounds = layer.getBoundingClientRect();
      particles = motion.matches ? [] : Array.from(layer.querySelectorAll(":scope > svg")).flatMap((element, i) => {
        const node = element as SVGSVGElement;
        const rect = node.getBoundingClientRect();
        const maxX = bounds.width - rect.width;
        const maxY = bounds.height - rect.height;
        if (!rect.width || !rect.height || maxX <= 0 || maxY <= 0) return [];
        const dx = rect.left - bounds.left;
        const dy = rect.top - bounds.top;
        const angle = i * 2.39996 + 0.65;
        const speed = 5 + (i % 5) * 1.3;
        return [{ node, dx, dy, x: dx, y: dy, maxX, maxY, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed }];
      });
      sync();
    };
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    const resize = new ResizeObserver(measure);
    const mutations = new MutationObserver(measure);
    intersection.observe(layer);
    resize.observe(layer);
    mutations.observe(layer, { childList: true });
    motion.addEventListener("change", measure);
    measure();
    return () => {
      stop();
      intersection.disconnect();
      resize.disconnect();
      mutations.disconnect();
      motion.removeEventListener("change", measure);
      for (const { node } of particles) node.style.removeProperty("translate");
    };
  }, []);
}
