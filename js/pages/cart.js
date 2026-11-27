import { PRODUCTS, CONDITIONS, formatINR, FREE_SHIPPING_AT, categoryLabel } from "../data.js";
import { initLayout, cardHTML, observeReveals, toast, esc, ICONS } from "../ui.js";
import { cart } from "../store.js";

initLayout();

const root = document.querySelector("[data-cart]");
const COUPONS = { RETRO10: 0.1, TIMETRAVEL15: 0.15 };
let coupon = sessionStorageGet("plixo.coupon");

function sessionStorageGet(k) { try { return sessionStorage.getItem(k); } catch { return null; } }
function sessionStorageSet(k, v) { try { v ? sessionStorage.setItem(k, v) : sessionStorage.removeItem(k); } catch { /* ignore */ } }

function render() {
  const items = cart.items();
  if (!items.length) {
    root.innerHTML = `
      <div class="empty reveal">
        <p class="display h2">Your cart is empty</p>
        <p style="margin:10px 0 28px">Every piece is one of a kind. Find yours before someone else does.</p>
        <a class="btn btn--primary" href="shop.html">Explore collection <span class="btn__arrow">${ICONS.arrow}</span></a>
      </div>`;
    observeReveals(root);
    return;
  }
  const rate = COUPONS[coupon] ?? 0;
  const t = cart.totals(rate);
  const toFree = Math.max(0, FREE_SHIPPING_AT - (t.subtotal - t.discount));
  const pct = Math.min(100, ((t.subtotal - t.discount) / FREE_SHIPPING_AT) * 100);

  root.innerHTML = `
  <div class="cart-layout">
    <div>
      <p class="note" style="margin-bottom:14px">${items.length} ${items.length === 1 ? "piece" : "pieces"} · each one is one of a kind and reserved for you while it's in your cart.</p>
      <ul class="cart-list">
        ${items.map((p) => `
        <li class="line" data-line="${p.id}">
          <a class="line__img" href="product.html?id=${p.id}"><img src="${p.image}" alt="${esc(p.name)}" loading="lazy"></a>
          <div>
            <a class="line__name" href="product.html?id=${p.id}">${esc(p.name)}</a>
            <div class="line__meta"><span>${categoryLabel(p.category)}</span><span>${p.year}</span><span class="cond cond--${p.condition}">${CONDITIONS[p.condition].label}</span><span>Qty 1 · one of a kind</span></div>
          </div>
          <div class="line__side">
            <span class="line__price">${formatINR(p.price)}</span>
            <button class="remove" type="button" data-remove="${p.id}">Remove</button>
          </div>
        </li>`).join("")}
      </ul>
    </div>

    <aside class="summary" aria-label="Order summary">
      <h2>Order summary</h2>
      <div class="ship-progress">${toFree > 0 ? `Add <b style="color:var(--lime)">${formatINR(toFree)}</b> more for free shipping` : `<b style="color:var(--lime)">You've unlocked free shipping</b>`}<div class="bar"><i style="width:${pct}%"></i></div></div>
      <div class="sum-row"><span>Subtotal</span><span>${formatINR(t.subtotal)}</span></div>
      ${t.discount ? `<div class="sum-row"><span>Discount (${coupon})</span><span style="color:var(--lime)">−${formatINR(t.discount)}</span></div>` : ""}
      <div class="sum-row"><span>Shipping</span><span>${t.shipping ? formatINR(t.shipping) : "Free"}</span></div>
      <div class="sum-row sum-row--total"><span>Total</span><span>${formatINR(t.total)}</span></div>
      <form class="coupon" data-coupon>
        <label class="sr-only" for="code">Coupon code</label>
        <input class="input" id="code" placeholder="Coupon code" value="${coupon ?? ""}" autocomplete="off">
        <button class="btn btn--ghost" type="submit" style="min-height:48px;padding:10px 18px;font-size:14px">${coupon ? "Remove" : "Apply"}</button>
      </form>
      <p class="note">Try <b>RETRO10</b> for 10% off.</p>
      <a class="btn btn--solid btn--block" href="checkout.html">Checkout securely</a>
      <p class="note" style="text-align:center">UPI · Cards · Net banking · Cash on delivery</p>
    </aside>
  </div>`;
}

root.addEventListener("click", (e) => {
  const b = e.target.closest("[data-remove]");
  if (!b) return;
  const line = b.closest(".line");
  line.classList.add("is-removing");
  setTimeout(() => { cart.remove(b.dataset.remove); render(); renderRecs(); toast("Removed from your cart."); }, 260);
});
root.addEventListener("submit", (e) => {
  if (!e.target.matches("[data-coupon]")) return;
  e.preventDefault();
  if (coupon) { coupon = null; sessionStorageSet("plixo.coupon", null); render(); return; }
  const code = e.target.querySelector("input").value.trim().toUpperCase();
  if (COUPONS[code]) { coupon = code; sessionStorageSet("plixo.coupon", code); toast(`Coupon ${code} applied.`); render(); }
  else toast("That code doesn't exist — try RETRO10.");
});

function renderRecs() {
  const inCart = cart.items();
  const cats = new Set(inCart.map((p) => p.category));
  const recs = PRODUCTS.filter((p) => !cart.has(p.id)).sort((a, b) => (cats.has(b.category) ? 1 : 0) - (cats.has(a.category) ? 1 : 0)).slice(0, 4);
  const wrap = document.querySelector("[data-recs]");
  wrap.innerHTML = recs.map(cardHTML).join("");
  wrap.querySelectorAll(".card").forEach((c, i) => { c.classList.add("reveal"); c.style.setProperty("--d", `${i * 70}ms`); });
  observeReveals(wrap);
}

window.addEventListener("store:change", () => { render(); });
render();
renderRecs();
observeReveals();
