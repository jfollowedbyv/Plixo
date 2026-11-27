// Cart and wishlist kept in localStorage. Every read and write is guarded so
// the site still works in private windows or with storage blocked.
import { getProduct, FREE_SHIPPING_AT, SHIPPING_FEE } from "./data.js";

const CART_KEY = "plixo.cart";
const LIKES_KEY = "plixo.likes";
const memory = {};

function read(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return memory[key] ?? fallback;
  }
}
function write(key, value) {
  memory[key] = value;
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* storage unavailable */ }
  window.dispatchEvent(new CustomEvent("store:change", { detail: { key } }));
}

// Vintage pieces are one of a kind, so the cart holds each product id once.
export const cart = {
  ids: () => read(CART_KEY, []).filter((id) => getProduct(id)),
  items: () => cart.ids().map(getProduct),
  has: (id) => cart.ids().includes(id),
  add(id) {
    if (cart.has(id)) return false;
    write(CART_KEY, [...cart.ids(), id]);
    return true;
  },
  remove(id) { write(CART_KEY, cart.ids().filter((x) => x !== id)); },
  clear() { write(CART_KEY, []); },
  count: () => cart.ids().length,
  totals(discountRate = 0) {
    const subtotal = cart.items().reduce((sum, p) => sum + p.price, 0);
    const discount = Math.round(subtotal * discountRate);
    const shipping = subtotal === 0 || subtotal - discount >= FREE_SHIPPING_AT ? 0 : SHIPPING_FEE;
    return { subtotal, discount, shipping, total: subtotal - discount + shipping };
  },
};

export const likes = {
  ids: () => read(LIKES_KEY, []),
  has: (id) => likes.ids().includes(id),
  toggle(id) {
    const ids = likes.ids();
    const next = ids.includes(id) ? ids.filter((x) => x !== id) : [...ids, id];
    write(LIKES_KEY, next);
    return next.includes(id);
  },
};
