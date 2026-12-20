import type { Product } from "./data";
import { findShape } from "./shapes";

export async function flyToCart(product: Product, from: HTMLElement) {
  const to = document.querySelector<HTMLElement>("[data-cart-flight-target]");
  if (!to || window.matchMedia("(prefers-reduced-motion: reduce)").matches || !from.animate) return;

  const start = from.getBoundingClientRect();
  const end = to.getBoundingClientRect();
  if (!start.width || !end.width || end.bottom <= 0 || end.top >= window.innerHeight) return;
  const x = start.left + start.width / 2;
  const y = start.top + start.height / 2;
  const dx = end.left + end.width / 2 - x;
  const dy = end.top + end.height / 2 - y;
  const token = document.createElement("span");
  token.setAttribute("aria-hidden", "true");
  token.className = `pointer-events-none fixed z-[100] grid size-8 place-items-center rounded-full text-ink shadow-md ring-1 ring-ink/40 ${product.type === "unique" ? "bg-[#e8dba6]" : "bg-linen"}`;
  token.style.left = `${x - 16}px`;
  token.style.top = `${y - 16}px`;
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("width", "20");
  svg.setAttribute("height", "20");
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "1.5");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");
  const path = document.createElementNS(svg.namespaceURI, "path");
  path.setAttribute("d", findShape(product.shape)?.icon ?? product.icon ?? "M5 7h14l-2 10q-5 4-10 0Z");
  svg.append(path);
  token.append(svg);
  document.body.append(token);
  try {
    await token.animate([
      { transform: "translate(0, 0) scale(.85)" },
      { transform: `translate(${dx * .48}px, ${dy * .45 - 26}px) scale(1)`, offset: .5 },
      { transform: `translate(${dx}px, ${dy}px) scale(.4)` },
    ], { duration: 320, easing: "cubic-bezier(.25,.65,.35,1)", fill: "forwards" }).finished;
  } finally {
    token.remove();
  }
}
