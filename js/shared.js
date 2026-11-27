// Small render helpers and effects shared by several pages.
import { PRODUCTS } from "./data.js";

export function eraTileHTML(e, i = 0) {
  const n = PRODUCTS.filter((p) => p.era === e.id).length;
  return `
  <a class="era-tile reveal" style="--d:${i * 90}ms" href="shop.html?era=${e.id}">
    <img src="${e.image}" alt="" loading="lazy">
    <span class="era-tile__year">${e.label}</span>
    <span class="era-tile__meta">${e.title}<span class="era-tile__count">${n} ${n === 1 ? "piece" : "pieces"}</span></span>
  </a>`;
}

export function postHTML(a, i = 0) {
  return `
  <article class="post reveal" style="--d:${i * 100}ms">
    <div class="post__media"><img src="${a.image}" alt="" loading="lazy"><span class="badge post__tag">${a.tag}</span></div>
    <div class="post__meta"><span>${a.date}</span><span>${a.read}</span></div>
    <h3 class="post__title"><a href="article.html?id=${a.id}">${a.title}</a></h3>
  </article>`;
}

// Gentle pointer tilt + scroll drift for hero products. Skipped for reduced motion and touch.
export function initTilt(el) {
  if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches || !matchMedia("(hover: hover)").matches) return;
  const host = el.closest("section") ?? document.body;
  let rx = 0, ry = 0, tx = 0, ty = 0, raf = 0;
  const loop = () => {
    rx += (tx - rx) * 0.08;
    ry += (ty - ry) * 0.08;
    el.style.translate = `${ry * 10}px ${rx * -8 + window.scrollY * -0.06}px`;
    el.style.rotate = `${ry * 4}deg`;
    raf = Math.abs(tx - rx) + Math.abs(ty - ry) > 0.001 ? requestAnimationFrame(loop) : 0;
  };
  const kick = () => { if (!raf) raf = requestAnimationFrame(loop); };
  host.addEventListener("pointermove", (e) => {
    const r = host.getBoundingClientRect();
    tx = (e.clientY - r.top) / r.height - 0.5;
    ty = (e.clientX - r.left) / r.width - 0.5;
    kick();
  });
  host.addEventListener("pointerleave", () => { tx = 0; ty = 0; kick(); });
  window.addEventListener("scroll", kick, { passive: true });
}
