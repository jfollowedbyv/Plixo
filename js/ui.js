// Shared layout and components: header, footer, product cards, toasts,
// scroll reveals and the Figma shader background loader.
import { CATEGORIES, ERAS, PRODUCTS, CONDITIONS, formatINR, eraLabel, getProduct } from "./data.js";
import { cart, likes } from "./store.js";

export const ICONS = {
  arrow: `<svg class="svg-inline" width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  chevron: `<svg class="chev" width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m6 9 6 6 6-6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  menu: `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
  close: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>`,
  check: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="m5 12.5 4.2 4.2L19 7" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  shield: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 3 4.5 6v5.5c0 4.6 3.2 8.4 7.5 9.5 4.3-1.1 7.5-4.9 7.5-9.5V6L12 3Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="m8.8 12 2.2 2.2 4.2-4.4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  truck: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M3 6.5h11v9H3zM14 10h4l3 3v2.5h-7" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><circle cx="7" cy="17.5" r="1.8" stroke="currentColor" stroke-width="1.8"/><circle cx="17.5" cy="17.5" r="1.8" stroke="currentColor" stroke-width="1.8"/></svg>`,
  return: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M9 14 4 9l5-5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,
  cash: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><rect x="3" y="6" width="18" height="12" rx="2.5" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="2.6" stroke="currentColor" stroke-width="1.8"/></svg>`,
  tested: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M9 3v6.5L4.5 18a2 2 0 0 0 1.8 3h11.4a2 2 0 0 0 1.8-3L15 9.5V3M8 3h8" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M7 15h10" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,
};

const page = document.body.dataset.page;
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

/* ---------------- Header ---------------- */
function headerHTML() {
  const cur = (p) => (page === p ? ' aria-current="page"' : "");
  const catLinks = CATEGORIES.map((c) => `<a href="shop.html?cat=${c.id}"><span class="icon icon--${c.id}"></span>${c.label}</a>`).join("");
  const eraLinks = ERAS.map((e) => `<a href="shop.html?era=${e.id}">${e.title}<small>${PRODUCTS.filter((p) => p.era === e.id).length} pieces</small></a>`).join("");
  return `
  <div class="container">
    <nav class="nav-bar" aria-label="Main">
      <a class="nav-logo" href="index.html" aria-label="PLIXO home"><img src="assets/figma/logo-plixo.svg" alt="PLIXO" width="274" height="34"></a>
      <ul class="nav-links">
        <li class="nav-item">
          <a class="nav-link" href="shop.html"${cur("shop")} aria-haspopup="true">Shop ${ICONS.chevron}</a>
          <div class="dropdown">${catLinks}<a href="shop.html"><span class="icon icon--search"></span>Shop everything</a></div>
        </li>
        <li class="nav-item">
          <a class="nav-link" href="collections.html"${cur("collections")} aria-haspopup="true">Collections ${ICONS.chevron}</a>
          <div class="dropdown">${eraLinks}</div>
        </li>
        <li><a class="nav-link" href="about.html"${cur("about")}>About</a></li>
        <li><a class="nav-link" href="journal.html"${cur("journal")}>Journal</a></li>
      </ul>
      <div class="nav-actions">
        <form class="search" action="shop.html" role="search">
          <button class="search__btn" type="submit" aria-label="Search"><span class="icon icon--search"></span></button>
          <label class="sr-only" for="q">Search retro treasures</label>
          <input id="q" name="q" type="search" placeholder="Search retro treasures…" autocomplete="off">
        </form>
        <div class="icon-btns">
          <button class="icon-btn mobile-search-btn" type="button" aria-label="Search" data-open-drawer><span class="icon icon--search"></span></button>
          <a class="icon-btn account-btn" href="account.html" aria-label="Account"><span class="icon icon--user"></span></a>
          <span class="icon-sep" aria-hidden="true"></span>
          <a class="icon-btn bag-btn" href="cart.html" aria-label="Cart"><span class="icon icon--bag"></span><span class="bag-count" data-bag-count>0</span></a>
          <button class="icon-btn menu-toggle" type="button" aria-label="Open menu" aria-expanded="false" data-open-drawer>${ICONS.menu}</button>
        </div>
      </div>
    </nav>
  </div>`;
}

function drawerHTML() {
  return `
  <div class="drawer__scrim" data-close-drawer></div>
  <div class="drawer__panel" role="dialog" aria-modal="true" aria-label="Menu">
    <div class="drawer__head">
      <img src="assets/figma/logo-plixo.svg" alt="PLIXO" width="130" height="16">
      <button class="icon-btn" type="button" aria-label="Close menu" data-close-drawer>${ICONS.close}</button>
    </div>
    <form class="search" action="shop.html" role="search">
      <button class="search__btn" type="submit" aria-label="Search"><span class="icon icon--search"></span></button>
      <label class="sr-only" for="q-mobile">Search retro treasures</label>
      <input id="q-mobile" name="q" type="search" placeholder="Search retro treasures…">
    </form>
    <nav class="drawer__nav" aria-label="Mobile">
      <a href="index.html">Home</a><a href="shop.html">Shop all</a><a href="collections.html">Collections</a>
      <a href="about.html">About</a><a href="journal.html">Journal</a><a href="account.html">Account</a>
    </nav>
    <p class="drawer__label">Categories</p>
    <div class="drawer__cats">${CATEGORIES.map((c) => `<a href="shop.html?cat=${c.id}"><span class="icon icon--${c.id}"></span>${c.label}</a>`).join("")}</div>
  </div>`;
}

/* ---------------- Footer ---------------- */
function footerHTML() {
  return `
  <div class="container">
    <div class="footer-top">
      <div class="newsletter">
        <h2>Join the <span class="text-lime">Time Travel</span> Club</h2>
        <p>New drops every Friday, restoration stories and first dibs on one-of-a-kind finds. No spam, just good stuff.</p>
        <form data-newsletter novalidate>
          <label class="sr-only" for="nl-email">Email address</label>
          <input id="nl-email" type="email" placeholder="you@example.com" required>
          <button class="btn btn--solid" type="submit">Subscribe</button>
        </form>
      </div>
      <div class="footer-col"><h3>Shop</h3>${CATEGORIES.map((c) => `<a href="shop.html?cat=${c.id}">${c.label}</a>`).join("")}</div>
      <div class="footer-col"><h3>Help</h3><a href="about.html#grading">Condition grading</a><a href="about.html#shipping">Shipping & returns</a><a href="about.html#sell">Sell your retro</a><a href="account.html">My account</a></div>
      <div class="footer-col"><h3>Company</h3><a href="about.html">About PLIXO</a><a href="journal.html">Journal</a><a href="collections.html">Collections</a><a href="mailto:hello@plixo.example">Contact</a></div>
    </div>
    <img class="footer-word" src="assets/figma/logo-plixo.svg" alt="" width="274" height="34" loading="lazy">
    <div class="footer-bottom">
      <span>© 2026 PLIXO. Play outside time.</span>
      <div class="pay-list" aria-label="Payment methods"><span>UPI</span><span>Cards</span><span>Net banking</span><span>Cash on delivery</span></div>
    </div>
  </div>`;
}

/* ---------------- Product card (Figma 1494:458) ---------------- */
function badgeHTML(p) {
  if (cart.has(p.id)) return `<span class="badge">In your cart</span>`;
  if (!p.badge) return `<span></span>`;
  const mod = p.badge === "New" ? " badge--new" : p.badge === "Rare" ? " badge--rare" : "";
  return `<span class="badge${mod}">${p.badge}</span>`;
}

export function cardHTML(p) {
  const liked = likes.has(p.id);
  const inCart = cart.has(p.id);
  return `
  <article class="card" data-id="${p.id}">
    <div class="card__media">
      <div class="card__top">
        ${badgeHTML(p)}
        <button class="like${liked ? " is-liked" : ""}" type="button" data-like="${p.id}" aria-pressed="${liked}" aria-label="Save ${esc(p.name)}"><span class="icon icon--heart"></span></button>
      </div>
      <img class="card__img" src="${p.image}" alt="${esc(p.name)}" loading="lazy" decoding="async">
    </div>
    <div class="card__info">
      <div class="card__text">
        <div>
          <h3 class="card__name"><a href="product.html?id=${p.id}">${esc(p.name)}</a></h3>
          <p class="card__meta"><span class="cond cond--${p.condition}">${CONDITIONS[p.condition].label}</span> · ${p.year}</p>
        </div>
        <p class="card__price">${formatINR(p.price)}${p.compareAt ? `<s>${formatINR(p.compareAt)}</s>` : ""}</p>
      </div>
      <button class="add-cart${inCart ? " is-added" : ""}" type="button" data-add="${p.id}" aria-label="${inCart ? "In cart" : "Add to cart"}: ${esc(p.name)}">
        ${inCart ? ICONS.check : '<span class="icon icon--cart-add"></span>'}
      </button>
    </div>
  </article>`;
}

/* ---------------- Toast ---------------- */
let toastWrap;
export function toast(html, img) {
  toastWrap ??= Object.assign(document.body.appendChild(document.createElement("div")), { className: "toast-wrap" });
  toastWrap.setAttribute("role", "status");
  const t = document.createElement("div");
  t.className = "toast";
  t.innerHTML = `${img ? `<img src="${img}" alt="">` : ""}<span>${html}</span>`;
  toastWrap.appendChild(t);
  setTimeout(() => { t.classList.add("is-leaving"); t.addEventListener("animationend", () => t.remove()); }, 3200);
}

/* ---------------- Behaviour ---------------- */
function updateBag(bump = false) {
  document.querySelectorAll("[data-bag-count]").forEach((el) => {
    const n = cart.count();
    el.textContent = n;
    el.classList.toggle("has-items", n > 0);
    if (bump) { el.closest(".bag-btn")?.classList.remove("bag-bump"); void el.offsetWidth; el.closest(".bag-btn")?.classList.add("bag-bump"); }
  });
}

export function addToCart(id) {
  const p = getProduct(id);
  if (!p) return;
  if (cart.add(id)) {
    updateBag(true);
    toast(`<b>${esc(p.name)}</b> added to your cart.<a href="cart.html">View cart</a>`, p.image);
  } else {
    toast(`That one's already in your cart — it's one of a kind.<a href="cart.html">View cart</a>`, p.image);
  }
  refreshCards(id);
}

function refreshCards(id) {
  document.querySelectorAll(`.card[data-id="${id}"]`).forEach((card) => {
    const tmp = document.createElement("div");
    tmp.innerHTML = cardHTML(getProduct(id));
    const fresh = tmp.firstElementChild;
    fresh.classList.add("reveal", "is-in");
    card.replaceWith(fresh);
  });
}

function bindGlobalClicks() {
  document.addEventListener("click", (e) => {
    const add = e.target.closest("[data-add]");
    if (add) { e.preventDefault(); addToCart(add.dataset.add); return; }
    const like = e.target.closest("[data-like]");
    if (like) {
      e.preventDefault();
      const on = likes.toggle(like.dataset.like);
      document.querySelectorAll(`[data-like="${like.dataset.like}"]`).forEach((b) => {
        b.classList.toggle("is-liked", on);
        b.setAttribute("aria-pressed", on);
        b.classList.remove("pop"); void b.offsetWidth; b.classList.add("pop");
      });
      toast(on ? "Saved to your wishlist." : "Removed from your wishlist.");
    }
  });
}

function bindDrawer() {
  const drawer = document.querySelector(".drawer");
  const toggle = document.querySelector(".menu-toggle");
  const open = () => { drawer.classList.add("is-open"); toggle.setAttribute("aria-expanded", "true"); drawer.querySelector("input")?.focus(); document.body.style.overflow = "hidden"; };
  const close = () => { drawer.classList.remove("is-open"); toggle.setAttribute("aria-expanded", "false"); document.body.style.overflow = ""; };
  document.querySelectorAll("[data-open-drawer]").forEach((b) => b.addEventListener("click", open));
  drawer.addEventListener("click", (e) => { if (e.target.closest("[data-close-drawer]")) close(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && drawer.classList.contains("is-open")) close(); });
}

function bindHeaderScroll() {
  const header = document.querySelector(".site-header");
  let last = window.scrollY;
  const onScroll = () => {
    const y = window.scrollY;
    header.classList.toggle("is-scrolled", y > 40);
    header.classList.toggle("is-hidden", y > 320 && y > last && !document.querySelector(".drawer.is-open"));
    last = y;
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

export function observeReveals(root = document) {
  const els = root.querySelectorAll(".reveal:not(.is-in)");
  if (!("IntersectionObserver" in window)) { els.forEach((el) => el.classList.add("is-in")); return; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); } });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
  els.forEach((el) => io.observe(el));
}

function bindNewsletter() {
  document.querySelectorAll("[data-newsletter]").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = form.querySelector("input");
      if (!input.checkValidity()) { input.focus(); toast("Please enter a valid email address."); return; }
      input.value = "";
      toast("You're in! Welcome to the Time Travel Club.");
    });
  });
}

// Equalize is very wide (lowercase ≈ 1.1em per letter), so one long word like
// "collectibles" can outgrow a phone. Shrink a display heading only when its
// longest word doesn't fit; short headings keep their full CSS size.
const FIT_SELECTOR = ".display, .hero__title, .pdp__title, .era-tile__year, .newsletter h2, .cta-card strong, .countdown b";
const FIT_MIN = 12;

function fitHeading(el) {
  el.style.fontSize = "";
  if (!el.clientWidth || el.scrollWidth <= el.clientWidth + 1) return;
  let size = parseFloat(getComputedStyle(el).fontSize);
  while (size > FIT_MIN && el.scrollWidth > el.clientWidth + 1) {
    size -= 1;
    el.style.fontSize = `${size}px`;
  }
}

let fitQueued = false;
export function fitHeadings() {
  if (fitQueued) return;
  fitQueued = true;
  requestAnimationFrame(() => {
    fitQueued = false;
    document.querySelectorAll(FIT_SELECTOR).forEach(fitHeading);
  });
}

function bindHeadingFit() {
  document.fonts?.ready.then(fitHeadings);
  window.addEventListener("resize", fitHeadings, { passive: true });
  // Pages render headings after load (shop titles, product page, articles), so refit on DOM changes.
  new MutationObserver(fitHeadings).observe(document.querySelector("main") ?? document.body, { childList: true, subtree: true, characterData: true });
  fitHeadings();
}

// The Figma "Moving blobs" shader needs WebGPU and HTML-in-Canvas, so the
// bundle (React + ShaderEffect) only downloads where it can actually run.
function loadShader() {
  const supported = "gpu" in navigator && typeof HTMLCanvasElement !== "undefined" && "requestPaint" in HTMLCanvasElement.prototype;
  if (supported && document.querySelector("[data-shader-bg]")) import("./vendor/shader-bg.js").catch(() => {});
}

export function initLayout() {
  document.documentElement.classList.remove("no-js");
  const header = document.querySelector(".site-header");
  header.innerHTML = headerHTML();
  const drawer = document.createElement("div");
  drawer.className = "drawer";
  drawer.innerHTML = drawerHTML();
  document.body.appendChild(drawer);
  const footer = document.querySelector(".site-footer");
  if (footer) footer.innerHTML = footerHTML();

  const q = new URLSearchParams(location.search).get("q");
  if (q) document.querySelectorAll('input[name="q"]').forEach((i) => (i.value = q));

  updateBag();
  bindGlobalClicks();
  bindDrawer();
  bindHeaderScroll();
  bindNewsletter();
  bindHeadingFit();
  loadShader();
  window.addEventListener("store:change", () => updateBag());
  window.addEventListener("storage", () => updateBag());
}

export { esc, eraLabel };
