import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useAccentDrift } from "./useAccentDrift";

const motifs = [
  "M8 1q0 7 7 7-7 0-7 7 0-7-7-7 7 0 7-7Z",
  "M8 5C3-1-3 7 8 14 19 7 13-1 8 5Z",
  "M8 3v10M3 8h10",
  "M4 12q5-2 8-8",
];
const solid = "a, button, input, select, textarea, img, svg, video, iframe, [role='button']";
type Mark = { x: number; y: number; size: number; angle: number; motif: number; clearance: number; jitter: number };

export function TinyAccents() {
  const drift = useAccentDrift<HTMLDivElement>();
  const anchor = useRef<HTMLSpanElement>(null);
  const [scatter, setScatter] = useState<{ host: HTMLElement; marks: Mark[] } | null>(null);

  useEffect(() => {
    const origin = anchor.current;
    const host = origin?.closest<HTMLElement>("section, main");
    if (!host) return;
    const needsPosition = getComputedStyle(host).position === "static";
    if (needsPosition) host.classList.add("relative");
    let frame = 0;

    function measure() {
      if (!host) return;
      const area = host.getBoundingClientRect();
      const width = host.clientWidth;
      const height = host.clientHeight;
      const inset = width < 600 ? 17 : 25;
      if (width <= inset * 2 || height <= inset * 2) return setScatter(null);
      const boxes: DOMRect[] = [];
      host.querySelectorAll(solid).forEach((element) => {
        if (!element.closest("[data-section-scatter]")) boxes.push(element.getBoundingClientRect());
      });
      const walker = document.createTreeWalker(host, NodeFilter.SHOW_TEXT);
      const range = document.createRange();
      while (walker.nextNode()) {
        const node = walker.currentNode;
        if (!node.textContent?.trim() || node.parentElement?.closest(`${solid}, script, style, [data-section-scatter]`)) continue;
        range.selectNodeContents(node);
        boxes.push(...Array.from(range.getClientRects()));
      }
      const occupied = boxes.filter((box) => box.width > 0 && box.height > 0)
        .map((box) => ({
          left: box.left - area.left - host.clientLeft,
          right: box.right - area.left - host.clientLeft,
          top: box.top - area.top - host.clientTop,
          bottom: box.bottom - area.top - host.clientTop,
        }));

      let seed = 41879;
      const random = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296);
      const candidates: Mark[] = [];
      // Sample the whole section, then prefer clear pockets that are far from existing marks.
      for (let i = 0; i < 720; i++) {
        const x = inset + random() * (width - 2 * inset);
        const y = inset + random() * (height - 2 * inset);
        const size = (width < 600 ? 11 : 14) + random() * 8;
        let clearance = 180;
        const margin = size * 0.72 + (width < 600 ? 9 : 15);
        for (const box of occupied) {
          const dx = Math.max(box.left - x, x - box.right, 0);
          const dy = Math.max(box.top - y, y - box.bottom, 0);
          if (dx < clearance && dy < clearance) clearance = Math.min(clearance, Math.hypot(dx, dy));
          if (clearance < margin) break;
        }
        if (clearance >= margin) candidates.push({ x, y, size, clearance, jitter: 0.86 + random() * 0.28, angle: random() * 50 - 25, motif: Math.floor(random() * motifs.length) });
      }
      const spacing = width < 600 ? 55 : 74;
      const openArea = (width - 2 * inset) * (height - 2 * inset) * candidates.length / 720;
      const count = Math.min(34, Math.max(2, Math.round(openArea / (width < 600 ? 7100 : 13500))));
      const marks: Mark[] = [];
      for (let i = 0; i < count; i++) {
        let best: Mark | undefined;
        let bestScore = 0;
        for (const candidate of candidates) {
          let distance = 240;
          for (const mark of marks) distance = Math.min(distance, Math.hypot(mark.x - candidate.x, mark.y - candidate.y));
          if (distance < spacing) continue;
          const score = Math.min(distance, candidate.clearance * 2.6) * candidate.jitter;
          if (score > bestScore) {
            best = candidate;
            bestScore = score;
          }
        }
        if (!best) break;
        marks.push(best);
      }
      setScatter({ host, marks });
    }

    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(measure);
    };
    const resize = new ResizeObserver(schedule);
    resize.observe(host);
    const mutations = new MutationObserver((records) => {
      if (records.some(({ target, addedNodes, removedNodes, type }) => {
        if (target instanceof Element && target.closest("[data-section-scatter]")) return false;
        return type !== "childList" || [...addedNodes, ...removedNodes].some((node) =>
          !(node instanceof Element && node.hasAttribute("data-section-scatter")));
      })) schedule();
    });
    mutations.observe(host, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ["class", "hidden", "open", "src"] });
    window.addEventListener("resize", schedule);
    host.addEventListener("load", schedule, true);
    document.fonts.addEventListener("loadingdone", schedule);
    schedule();
    return () => {
      resize.disconnect();
      mutations.disconnect();
      window.removeEventListener("resize", schedule);
      host.removeEventListener("load", schedule, true);
      document.fonts.removeEventListener("loadingdone", schedule);
      cancelAnimationFrame(frame);
      if (needsPosition) host.classList.remove("relative");
    };
  }, []);

  return (
    <>
      <span ref={anchor} hidden />
      {scatter && createPortal(
        <div ref={drift} data-section-scatter aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden opacity-45">
          {scatter.marks.map(({ x, y, size, angle, motif }) => (
            <svg key={x} viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" className="absolute" style={{ left: x, top: y, width: size, height: size, transform: `translate(-50%, -50%) rotate(${angle}deg)` }}>
              <path d={motifs[motif]} />
            </svg>
          ))}
        </div>,
        scatter.host,
      )}
    </>
  );
}
