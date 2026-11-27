// Demo checkout: validates the form and shows a confirmation. No payment is
// processed and nothing is sent anywhere — wire a real gateway in before launch.
import { formatINR } from "../data.js";
import { initLayout, ICONS, esc } from "../ui.js";
import { cart } from "../store.js";

initLayout();

const root = document.querySelector("[data-checkout]");
const COUPONS = { RETRO10: 0.1, TIMETRAVEL15: 0.15 };
let coupon = null;
try { coupon = sessionStorage.getItem("plixo.coupon"); } catch { /* ignore */ }

const STATES = ["Andhra Pradesh", "Delhi", "Goa", "Gujarat", "Karnataka", "Kerala", "Maharashtra", "Punjab", "Rajasthan", "Tamil Nadu", "Telangana", "Uttar Pradesh", "West Bengal", "Other"];

function field(id, label, attrs = "", span = false) {
  return `<div class="field${span ? " span-2" : ""}"><label for="${id}">${label}</label><input class="input" id="${id}" name="${id}" ${attrs}><span class="field-error" data-err="${id}"></span></div>`;
}

function render() {
  const items = cart.items();
  if (!items.length) {
    root.innerHTML = `<div class="empty"><p class="display h2">Nothing to check out</p><p style="margin:10px 0 28px">Your cart is empty.</p><a class="btn btn--solid" href="shop.html">Back to the shop</a></div>`;
    return;
  }
  const t = cart.totals(COUPONS[coupon] ?? 0);
  root.innerHTML = `
  <form class="cart-layout" data-form novalidate>
    <div>
      <div class="form-card">
        <h2><span class="step-num">1</span>Contact</h2>
        <div class="form-grid">
          ${field("email", "Email", 'type="email" autocomplete="email" required placeholder="you@example.com"')}
          ${field("phone", "Mobile number", 'type="tel" autocomplete="tel" required pattern="[6-9][0-9]{9}" inputmode="numeric" maxlength="10" placeholder="10-digit mobile"')}
        </div>
      </div>
      <div class="form-card">
        <h2><span class="step-num">2</span>Delivery address</h2>
        <div class="form-grid">
          ${field("name", "Full name", 'autocomplete="name" required', true)}
          ${field("address", "House, street, area", 'autocomplete="street-address" required', true)}
          ${field("city", "City", 'autocomplete="address-level2" required')}
          ${field("pin", "PIN code", 'autocomplete="postal-code" required pattern="[1-9][0-9]{5}" inputmode="numeric" maxlength="6"')}
          <div class="field span-2"><label for="state">State</label><select class="input select" id="state" name="state" required><option value="">Select state</option>${STATES.map((s) => `<option>${s}</option>`).join("")}</select><span class="field-error" data-err="state"></span></div>
        </div>
      </div>
      <div class="form-card">
        <h2><span class="step-num">3</span>Payment</h2>
        <div class="pay-options" role="radiogroup" aria-label="Payment method">
          <label class="pay-option"><input type="radio" name="pay" value="upi" checked><span>UPI<small>Google Pay, PhonePe, Paytm or any UPI app</small></span></label>
          <label class="pay-option"><input type="radio" name="pay" value="card"><span>Credit or debit card<small>Visa, Mastercard, RuPay</small></span></label>
          <label class="pay-option"><input type="radio" name="pay" value="cod"><span>Cash on delivery<small>Pay when your parcel arrives</small></span></label>
        </div>
        <p class="note" style="margin-top:14px">This is a demo store: no payment is taken and no details are sent anywhere.</p>
      </div>
    </div>

    <aside class="summary" aria-label="Order summary">
      <h2>Order summary</h2>
      ${items.map((p) => `<div class="sum-row" style="align-items:center;gap:12px"><span style="display:flex;align-items:center;gap:12px"><img src="${p.image}" alt="" style="width:44px;height:44px;object-fit:contain;border-radius:10px;background:var(--card-bg);padding:4px">${esc(p.name)}</span><span>${formatINR(p.price)}</span></div>`).join("")}
      <div class="sum-row" style="padding-top:12px;border-top:1px solid var(--line)"><span>Subtotal</span><span>${formatINR(t.subtotal)}</span></div>
      ${t.discount ? `<div class="sum-row"><span>Discount (${coupon})</span><span style="color:var(--lime)">−${formatINR(t.discount)}</span></div>` : ""}
      <div class="sum-row"><span>Shipping</span><span>${t.shipping ? formatINR(t.shipping) : "Free"}</span></div>
      <div class="sum-row sum-row--total"><span>Total</span><span>${formatINR(t.total)}</span></div>
      <button class="btn btn--solid btn--block" type="submit">Place order · ${formatINR(t.total)}</button>
      <p class="note" style="text-align:center">${ICONS.shield.replace('width="22" height="22"', 'width="14" height="14" style="display:inline;vertical-align:-2px"')} Secure checkout · 7-day returns</p>
    </aside>
  </form>`;
}

const messages = {
  email: "Enter a valid email address.",
  phone: "Enter a 10-digit Indian mobile number.",
  name: "Enter your full name.",
  address: "Enter your street address.",
  city: "Enter your city.",
  pin: "Enter a 6-digit PIN code.",
  state: "Select your state.",
};

root.addEventListener("input", (e) => {
  const el = e.target;
  if (el.classList.contains("is-invalid") && el.checkValidity()) {
    el.classList.remove("is-invalid");
    root.querySelector(`[data-err="${el.name}"]`).textContent = "";
  }
});

root.addEventListener("submit", (e) => {
  e.preventDefault();
  const form = e.target;
  let first = null;
  form.querySelectorAll("input[required], select[required]").forEach((el) => {
    const ok = el.checkValidity();
    el.classList.toggle("is-invalid", !ok);
    el.setAttribute("aria-invalid", !ok);
    root.querySelector(`[data-err="${el.name}"]`).textContent = ok ? "" : messages[el.name];
    if (!ok && !first) first = el;
  });
  if (first) { first.focus(); return; }

  const name = form.name.value.trim().split(" ")[0];
  const order = "PLX-" + Math.random().toString(36).slice(2, 8).toUpperCase();
  const pay = form.pay.value;
  cart.clear();
  try { sessionStorage.removeItem("plixo.coupon"); } catch { /* ignore */ }
  document.querySelector("[data-heading]").innerHTML = `Order <span class="text-lime">placed</span>`;
  root.innerHTML = `
    <div class="success">
      <div class="success__badge">${ICONS.check.replace('width="22" height="22"', 'width="40" height="40"')}</div>
      <p class="display h2">Thank you, ${esc(name)}!</p>
      <p class="lede" style="margin:14px auto 8px">Your order <b style="color:var(--lime)">${order}</b> is confirmed${pay === "cod" ? " — pay in cash when it arrives" : ""}. We'll pack it within 24 hours.</p>
      <p class="note" style="margin-bottom:28px">(Demo store: no order was actually placed.)</p>
      <a class="btn btn--primary" href="shop.html">Keep exploring <span class="btn__arrow">${ICONS.arrow}</span></a>
    </div>`;
  window.scrollTo({ top: 0, behavior: "smooth" });
});

render();
