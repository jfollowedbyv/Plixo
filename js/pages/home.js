import { CATEGORIES, PRODUCTS, ERAS, CONDITIONS, ARTICLES } from "../data.js";
import { initLayout, cardHTML, observeReveals, ICONS } from "../ui.js";
import { initTilt, eraTileHTML, postHTML } from "../shared.js";

initLayout();

// Category tabs filter the picks row; Audio is selected first, as in the design.
const tabs = document.querySelector("[data-tabs]");
const picks = document.querySelector("[data-picks]");
const viewAll = document.querySelector("[data-view-all]");

tabs.innerHTML = CATEGORIES.map((c, i) => `
  <button class="chip${i === 0 ? " is-active" : ""}" role="tab" id="tab-${c.id}" aria-selected="${i === 0}" aria-controls="picks" tabindex="${i === 0 ? 0 : -1}" data-cat="${c.id}">
    <span class="icon icon--${c.id}"></span>${c.label}
  </button>`).join("");
picks.id = "picks";

function showCategory(id) {
  tabs.querySelectorAll(".chip").forEach((b) => {
    const on = b.dataset.cat === id;
    b.classList.toggle("is-active", on);
    b.setAttribute("aria-selected", on);
    b.tabIndex = on ? 0 : -1;
  });
  picks.setAttribute("aria-labelledby", `tab-${id}`);
  const items = PRODUCTS.filter((p) => p.category === id);
  const label = CATEGORIES.find((c) => c.id === id).label;
  picks.innerHTML = items.map(cardHTML).join("") + `
    <a class="cta-card" href="shop.html?cat=${id}">
      <span class="icon icon--${id}" style="width:40px;height:40px"></span>
      <strong>All ${label.toLowerCase()}</strong>
      <span class="link-arrow" style="color:var(--lime)">Browse ${label} ${ICONS.arrow}</span>
    </a>`;
  picks.querySelectorAll(".card, .cta-card").forEach((el, i) => {
    el.classList.add("reveal");
    el.style.setProperty("--d", `${i * 70}ms`);
  });
  viewAll.href = `shop.html?cat=${id}`;
  observeReveals(picks);
}

tabs.addEventListener("click", (e) => {
  const b = e.target.closest("[data-cat]");
  if (b) showCategory(b.dataset.cat);
});
tabs.addEventListener("keydown", (e) => {
  if (!["ArrowRight", "ArrowLeft"].includes(e.key)) return;
  const all = [...tabs.querySelectorAll(".chip")];
  const i = all.indexOf(document.activeElement);
  const next = all[(i + (e.key === "ArrowRight" ? 1 : -1) + all.length) % all.length];
  next.focus();
  showCategory(next.dataset.cat);
});
showCategory("audio");

// Trust bar
const trust = [
  [ICONS.tested, "Tested & working", "Every piece is cleaned, repaired and tested end to end."],
  [ICONS.shield, "Honest grading", "Mint, Excellent or Good — with flaws photographed."],
  [ICONS.return, "7-day returns", "Not what you hoped? Send it back, no fuss."],
  [ICONS.cash, "Cash on delivery", "Pay by UPI, card or cash when it arrives."],
];
document.querySelector("[data-trust]").innerHTML = trust.map(([icon, h, p]) => `
  <div class="trust-item"><span class="trust-item__icon">${icon}</span><div><h3>${h}</h3><p>${p}</p></div></div>`).join("");

// Eras, grades, journal
document.querySelector("[data-eras]").innerHTML = ERAS.map((e, i) => eraTileHTML(e, i)).join("");
const gradeColors = { mint: "var(--lime)", excellent: "#7ad9ff", good: "var(--orange)" };
document.querySelector("[data-grades]").innerHTML = Object.entries(CONDITIONS).map(([id, c], i) => `
  <div class="grade reveal" style="--d:${i * 100}ms"><h3><span class="grade__dot" style="background:${gradeColors[id]}"></span>${c.label}</h3><p>${c.text}</p></div>`).join("");
document.querySelector("[data-journal]").innerHTML = ARTICLES.map((a, i) => postHTML(a, i)).join("");

// Friday 8 PM IST drop countdown
function nextDrop() {
  const now = new Date();
  const ist = new Date(now.getTime() + (now.getTimezoneOffset() + 330) * 60000);
  const target = new Date(ist);
  target.setHours(20, 0, 0, 0);
  const add = (5 - ist.getDay() + 7) % 7;
  target.setDate(ist.getDate() + add);
  if (target <= ist) target.setDate(target.getDate() + 7);
  return now.getTime() + (target - ist);
}
const dropAt = nextDrop();
const cd = document.querySelector("[data-countdown]");
const pad = (n) => String(n).padStart(2, "0");
function tick() {
  const s = Math.max(0, Math.floor((dropAt - Date.now()) / 1000));
  cd.querySelector("[data-d]").textContent = pad(Math.floor(s / 86400));
  cd.querySelector("[data-h]").textContent = pad(Math.floor((s % 86400) / 3600));
  cd.querySelector("[data-m]").textContent = pad(Math.floor((s % 3600) / 60));
  cd.querySelector("[data-s]").textContent = pad(s % 60);
}
tick();
setInterval(tick, 1000);

initTilt(document.querySelector("[data-tilt]"));
observeReveals();
