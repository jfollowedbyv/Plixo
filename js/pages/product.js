import { PRODUCTS, CONDITIONS, getProduct, formatINR, categoryLabel, eraLabel, FREE_SHIPPING_AT } from "../data.js";
import { initLayout, cardHTML, observeReveals, addToCart, ICONS, esc } from "../ui.js";
import { cart, likes } from "../store.js";

initLayout();

const id = new URLSearchParams(location.search).get("id");
const p = getProduct(id) ?? PRODUCTS[0];
const root = document.querySelector("[data-pdp]");

document.title = `${p.name} · PLIXO`;
document.querySelector('meta[name="description"]').content = `${p.name} (${p.year}) — ${p.tagline}. ${CONDITIONS[p.condition].label} condition, tested and working.`;
document.querySelector("[data-crumbs]").insertAdjacentHTML("beforeend",
  `<li><a href="shop.html?cat=${p.category}">${categoryLabel(p.category)}</a></li><li aria-current="page">${esc(p.name)}</li>`);

function render() {
  const inCart = cart.has(p.id);
  const liked = likes.has(p.id);
  const badgeMod = p.badge === "New" ? " badge--new" : p.badge === "Rare" ? " badge--rare" : "";
  root.innerHTML = `
  <div class="pdp">
    <div class="pdp__stage reveal" data-stage>
      <div class="card__top">${p.badge ? `<span class="badge${badgeMod}">${p.badge}</span>` : "<span></span>"}<span class="badge" style="background:rgba(23,23,23,.6);color:var(--cream)">${p.year}</span></div>
      <img src="${p.image}" alt="${esc(p.name)}" width="1000" height="1000">
    </div>

    <div class="pdp__info">
      <div class="reveal">
        <p class="eyebrow">${categoryLabel(p.category)} · ${eraLabel(p.era)}</p>
        <h1 class="pdp__title" style="margin-top:14px">${esc(p.name)}</h1>
        <p class="pdp__tagline">${esc(p.tagline)}</p>
      </div>

      <div class="pdp__price reveal">${formatINR(p.price)}${p.compareAt ? `<s style="font-size:16px;color:var(--muted)">${formatINR(p.compareAt)}</s>` : ""}<small>Incl. GST</small></div>

      <ul class="spec-pills reveal">
        <li><span class="cond cond--${p.condition}">${CONDITIONS[p.condition].label} condition</span></li>
        <li>Made in ${p.year}</li>
        <li>Tested &amp; working</li>
      </ul>

      <p class="stock reveal">${inCart ? "Reserved in your cart — check out soon, it's the only one" : "Only 1 in stock — one of a kind"}</p>

      <div class="pdp__actions reveal">
        <button class="btn btn--solid" type="button" data-buy>${inCart ? `${ICONS.check} In your cart — checkout` : `<span class="icon icon--cart-add"></span> Add to cart`}</button>
        <button class="like${liked ? " is-liked" : ""}" type="button" data-like="${p.id}" aria-pressed="${liked}" aria-label="Save ${esc(p.name)}"><span class="icon icon--heart"></span></button>
      </div>

      <ul class="perks reveal">
        <li>${ICONS.truck}${p.price >= FREE_SHIPPING_AT ? "Free shipping" : `Free shipping over ${formatINR(FREE_SHIPPING_AT)}`} · 2–4 days</li>
        <li>${ICONS.return}7-day easy returns</li>
        <li>${ICONS.cash}UPI, cards or cash on delivery</li>
        <li>${ICONS.shield}30-day working guarantee</li>
      </ul>

      <div class="accordion reveal">
        <details open><summary>About this piece</summary><div class="acc-body"><p>${esc(p.description)}</p></div></details>
        <details><summary>Specifications</summary><div class="acc-body"><table class="spec-table">${Object.entries(p.specs).map(([k, v]) => `<tr><th scope="row">${esc(k)}</th><td>${esc(v)}</td></tr>`).join("")}<tr><th scope="row">Year</th><td>${p.year}</td></tr></table></div></details>
        <details><summary>Condition report</summary><div class="acc-body"><p><span class="cond cond--${p.condition}">${CONDITIONS[p.condition].label}</span> — ${CONDITIONS[p.condition].text}</p><p style="margin-top:10px">Cleaned, serviced and tested by our workshop in Bengaluru before listing.</p></div></details>
        <details><summary>Shipping &amp; returns</summary><div class="acc-body"><p>Packed in recycled, padded boxes and shipped across India in 2–4 working days. Not happy? Return it within 7 days of delivery for a full refund.</p></div></details>
      </div>
    </div>
  </div>`;
  observeReveals(root);
  bindStage();
}

function bindStage() {
  const stage = root.querySelector("[data-stage]");
  const img = stage.querySelector("img");
  if (matchMedia("(prefers-reduced-motion: reduce)").matches || !matchMedia("(hover: hover)").matches) return;
  stage.addEventListener("pointermove", (e) => {
    const r = stage.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    img.style.transform = `perspective(900px) rotateY(${x * 10}deg) rotateX(${y * -8}deg) scale(1.03)`;
  });
  stage.addEventListener("pointerleave", () => (img.style.transform = ""));
}

root.addEventListener("click", (e) => {
  if (!e.target.closest("[data-buy]")) return;
  if (cart.has(p.id)) { location.href = "cart.html"; return; }
  addToCart(p.id);
  render();
});

render();

// Related: same category first, then same era
const related = [
  ...PRODUCTS.filter((x) => x.id !== p.id && x.category === p.category),
  ...PRODUCTS.filter((x) => x.id !== p.id && x.category !== p.category && x.era === p.era),
].slice(0, 4);
const relWrap = document.querySelector("[data-related]");
relWrap.innerHTML = related.map(cardHTML).join("");
relWrap.querySelectorAll(".card").forEach((c, i) => { c.classList.add("reveal"); c.style.setProperty("--d", `${i * 80}ms`); });
document.querySelector("[data-related-cat]").textContent = categoryLabel(p.category).toLowerCase() + " shelf";
document.querySelector("[data-related-link]").href = `shop.html?cat=${p.category}`;
observeReveals();
