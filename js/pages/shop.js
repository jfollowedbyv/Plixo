import { PRODUCTS, CATEGORIES, ERAS, CONDITIONS, formatINR, categoryLabel } from "../data.js";
import { initLayout, cardHTML, observeReveals, esc } from "../ui.js";
import { cart } from "../store.js";

initLayout();

const params = new URLSearchParams(location.search);
const state = {
  cat: params.get("cat") || "all",
  eras: new Set(params.get("era") ? [params.get("era")] : []),
  conds: new Set(),
  max: 15000,
  hideInCart: false,
  sort: "featured",
  q: (params.get("q") || "").trim().toLowerCase(),
};

const $ = (s) => document.querySelector(s);
const grid = $("[data-grid]");
const chips = $("[data-cat-chips]");

chips.innerHTML = [{ id: "all", label: "All" }, ...CATEGORIES].map((c) => `
  <button class="chip chip--sm" type="button" data-cat="${c.id}" aria-pressed="false">
    ${c.id === "all" ? "" : `<span class="icon icon--${c.id}"></span>`}${c.label}
  </button>`).join("");

$("[data-era-list]").innerHTML = ERAS.map((e) => `
  <label class="check"><input type="checkbox" value="${e.id}" data-era> ${e.title}<small>${PRODUCTS.filter((p) => p.era === e.id).length}</small></label>`).join("");
$("[data-cond-list]").innerHTML = Object.entries(CONDITIONS).map(([id, c]) => `
  <label class="check"><input type="checkbox" value="${id}" data-cond> <span class="cond cond--${id}">${c.label}</span><small>${PRODUCTS.filter((p) => p.condition === id).length}</small></label>`).join("");

function matches(p) {
  if (state.cat !== "all" && p.category !== state.cat) return false;
  if (state.eras.size && !state.eras.has(p.era)) return false;
  if (state.conds.size && !state.conds.has(p.condition)) return false;
  if (p.price > state.max) return false;
  if (state.hideInCart && cart.has(p.id)) return false;
  if (state.q) {
    const hay = `${p.name} ${p.tagline} ${p.category} ${p.era} ${p.year} ${p.description}`.toLowerCase();
    if (!state.q.split(/\s+/).every((w) => hay.includes(w))) return false;
  }
  return true;
}

const sorters = {
  featured: () => 0,
  "price-asc": (a, b) => a.price - b.price,
  "price-desc": (a, b) => b.price - a.price,
  "year-asc": (a, b) => a.year - b.year,
  "year-desc": (a, b) => b.year - a.year,
};

function render() {
  const list = PRODUCTS.filter(matches).sort(sorters[state.sort]);

  chips.querySelectorAll("[data-cat]").forEach((b) => {
    const on = b.dataset.cat === state.cat;
    b.classList.toggle("is-active", on);
    b.setAttribute("aria-pressed", on);
  });
  document.querySelectorAll("[data-era]").forEach((i) => (i.checked = state.eras.has(i.value)));
  document.querySelectorAll("[data-cond]").forEach((i) => (i.checked = state.conds.has(i.value)));

  const catName = state.cat === "all" ? null : categoryLabel(state.cat);
  const soloEra = !catName && state.eras.size === 1 ? ERAS.find((e) => e.id === [...state.eras][0]) : null;
  $("[data-title]").innerHTML = state.q
    ? `Results for <span class="text-lime">"${esc(state.q)}"</span>`
    : catName ? `Shop <span class="text-lime">${catName.toLowerCase()}</span>`
    : soloEra ? `Shop the <span class="text-lime">${soloEra.label}</span>` : `Shop <span class="text-lime">everything</span>`;
  if (soloEra) $("[data-subtitle]").textContent = soloEra.blurb;
  document.title = `${state.q ? `"${state.q}"` : catName ?? (soloEra ? `The ${soloEra.label}` : "Shop all")} · PLIXO`;
  if (catName) $("[data-subtitle]").textContent = CATEGORIES.find((c) => c.id === state.cat).blurb + ". Tested, graded and one of a kind.";

  $("[data-count]").textContent = `${list.length} ${list.length === 1 ? "piece" : "pieces"}`;

  const active = [];
  if (state.q) active.push(["q", "", `Search: ${state.q}`]);
  state.eras.forEach((e) => active.push(["era", e, ERAS.find((x) => x.id === e).title]));
  state.conds.forEach((c) => active.push(["cond", c, CONDITIONS[c].label]));
  if (state.max < 15000) active.push(["max", "", `Under ${formatINR(state.max)}`]);
  $("[data-active]").innerHTML = active.map(([k, v, label]) => `<button type="button" data-remove="${k}" data-value="${v}">${esc(label)} ✕</button>`).join("");

  grid.innerHTML = list.length
    ? list.map(cardHTML).join("")
    : `<div class="empty" style="grid-column:1/-1"><p class="display h3">Nothing here… yet</p><p>Try removing a filter — or check back Friday for new drops.</p></div>`;
  grid.querySelectorAll(".card").forEach((c, i) => { c.classList.add("reveal"); c.style.setProperty("--d", `${(i % 8) * 50}ms`); });
  observeReveals(grid);

  const url = new URLSearchParams();
  if (state.cat !== "all") url.set("cat", state.cat);
  if (state.eras.size === 1) url.set("era", [...state.eras][0]);
  if (state.q) url.set("q", state.q);
  history.replaceState(null, "", `${location.pathname}${url.toString() ? "?" + url : ""}`);
}

chips.addEventListener("click", (e) => {
  const b = e.target.closest("[data-cat]");
  if (b) { state.cat = b.dataset.cat; render(); }
});
document.addEventListener("change", (e) => {
  const t = e.target;
  if (t.matches("[data-era]")) { t.checked ? state.eras.add(t.value) : state.eras.delete(t.value); render(); }
  if (t.matches("[data-cond]")) { t.checked ? state.conds.add(t.value) : state.conds.delete(t.value); render(); }
  if (t.matches("[data-sort]")) { state.sort = t.value; render(); }
  if (t.matches("[data-instock]")) { state.hideInCart = t.checked; render(); }
});
const price = $("[data-price]");
price.addEventListener("input", () => {
  state.max = Number(price.value);
  $("[data-price-out]").textContent = formatINR(state.max);
  render();
});
$("[data-active]").addEventListener("click", (e) => {
  const b = e.target.closest("[data-remove]");
  if (!b) return;
  const { remove: k, value: v } = b.dataset;
  if (k === "era") state.eras.delete(v);
  if (k === "cond") state.conds.delete(v);
  if (k === "max") { state.max = 15000; price.value = 15000; $("[data-price-out]").textContent = formatINR(15000); }
  if (k === "q") { state.q = ""; document.querySelectorAll('input[name="q"]').forEach((i) => (i.value = "")); }
  render();
});
$("[data-clear]").addEventListener("click", () => {
  Object.assign(state, { cat: "all", max: 15000, hideInCart: false, q: "" });
  state.eras.clear(); state.conds.clear();
  price.value = 15000; $("[data-price-out]").textContent = formatINR(15000);
  $("[data-instock]").checked = false;
  render();
});
window.addEventListener("store:change", () => { if (state.hideInCart) render(); });

// Mobile filter sheet
const sheet = $("[data-filters]");
$("[data-open-filters]").addEventListener("click", () => { sheet.classList.add("is-open"); sheet.querySelector("input")?.focus(); });
$("[data-close-filters]").addEventListener("click", () => sheet.classList.remove("is-open"));
document.addEventListener("keydown", (e) => { if (e.key === "Escape") sheet.classList.remove("is-open"); });

render();
observeReveals();
