# PLIXO — retro products, modern store

A responsive, multi-page e-commerce front end built from the Figma design
(Training › PLIXO, node `1460:1187`). Plain HTML, CSS and JavaScript modules: no build step.

## Run it

ES modules need a web server (opening the files directly won't work):

```bash
cd plixo
python -m http.server 5173
```

Then open http://localhost:5173. It deploys to Vercel or Netlify as a static site.

## Pages

| Page | File |
|---|---|
| Home (your Figma frame + extra sections) | `index.html` |
| Shop with filters, sort and search | `shop.html` (`?cat=`, `?era=`, `?q=`) |
| Product detail | `product.html?id=…` |
| Collections by era | `collections.html` |
| About, grading, shipping, sell | `about.html` |
| Journal + article | `journal.html`, `article.html?id=…` |
| Cart, checkout (demo), account | `cart.html`, `checkout.html`, `account.html` |
| Not found | `404.html` |

## Where things live

- `css/styles.css` — design tokens from Figma at the top (`--lime #D8F43B`, `--orange #FF6039`, `--cream #E9E3D9`, `--black #171717`), then components and breakpoints (1280 / 1080 / 680 px).
- `js/data.js` — every product, era and article. Edit this to change the catalogue.
- `js/store.js` — cart and wishlist in localStorage.
- `js/ui.js` — header, footer, product card, toasts, reveals.
- `assets/figma/` — logo, icons, ellipse, curve and texture exported from Figma.
- `assets/img/` — product cut-outs and scenes generated with Magnific (unbranded).

## Figma shader

The hero background uses Figma's "Moving blobs" refraction effect through
`@figma/expressive-components`. It needs WebGPU **and** the experimental
HTML-in-Canvas API, which most browsers don't ship yet, so the site only loads
`js/vendor/shader-bg.js` where both exist and otherwise shows the static
gradient. The effect module is kept verbatim in `shader/src/lib/custom-effects/`.
To rebuild the bundle: `cd shader && npm install && npm run build`.

## Before going live

- **Equalize font licence**: the headline font came from your installed fonts. Check its licence allows web embedding for commercial use (or swap it in `@font-face`).
- **Checkout is a demo**: nothing is charged or sent. Connect a payment gateway (Razorpay, Cashfree, Stripe) and a backend for orders and accounts.
- Replace placeholder reviews, stats and the sample coupon (`RETRO10`) with real ones.
