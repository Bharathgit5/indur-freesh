# Indur Freesh — Fruits & Vegetables Delivery

A full marketing-style website for a local produce delivery business: hero
section, categories, product catalog with real photos, a slide-in cart, and
an order flow that sends to WhatsApp and (optionally) a Google Sheet. No
login, no payment gateway.

## What's included

```
indur-freesh/
├── index.html
├── package.json
├── vite.config.js
├── src/
│   ├── main.jsx
│   ├── App.jsx
│   ├── config.js                  # <-- paste your API URL & WhatsApp number here
│   ├── index.css                  # all styling
│   ├── data/products.js           # edit this to change what you sell
│   └── components/
│       ├── Navbar.jsx
│       ├── Hero.jsx
│       ├── TrustBar.jsx
│       ├── Categories.jsx
│       ├── Products.jsx
│       ├── WhyUs.jsx
│       ├── HowItWorks.jsx
│       ├── Testimonials.jsx
│       ├── Footer.jsx
│       ├── CartDrawer.jsx
│       ├── OrderModal.jsx
│       └── WhatsAppFloat.jsx
└── google-apps-script/
    └── Code.gs                    # optional backend that logs to a Sheet
```

## 1. Run it locally

You need [Node.js](https://nodejs.org) installed (v18+).

```bash
cd indur-freesh
npm install
npm run dev
```

Open the local URL it prints (usually `http://localhost:5173`).

To build for production:

```bash
npm run build
```

This creates a `dist/` folder — deploy it anywhere static (Netlify, Vercel,
GitHub Pages, your own hosting).

## 2. Where to paste your API URL and WhatsApp number

Everything is in **one file** now: `src/config.js`

```js
export const GOOGLE_SCRIPT_URL = 'PASTE_YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE'
export const WHATSAPP_NUMBER = 'PASTE_YOUR_WHATSAPP_NUMBER_HERE' // e.g. 919876543210
```

- **`GOOGLE_SCRIPT_URL`** — the Web App URL from deploying the Apps Script
  (see step 3). Looks like `https://script.google.com/macros/s/AKfycb..../exec`.
- **`WHATSAPP_NUMBER`** — your business WhatsApp number, digits only, no `+`.
  Example: `+91 98765 43210` → `919876543210`.

This number is used in two places automatically: the "Place Order" flow, and
the floating WhatsApp button in the corner of the site.

## 3. Setting up the Google Apps Script (optional but recommended)

1. Create a Google Sheet, copy its ID from the URL (between `/d/` and `/edit`).
2. Go to [script.google.com](https://script.google.com) → New project.
3. Paste in `google-apps-script/Code.gs`.
4. Replace `SHEET_ID` at the top with your Sheet's ID.
5. Deploy → New deployment → Web app. Execute as **Me**, access **Anyone**.
6. Copy the deployment URL into `GOOGLE_SCRIPT_URL` in `src/config.js`.

## 4. About the product photos

Product and hero images currently come from **LoremFlickr**
(`loremflickr.com`) — real photography, free to use for building and
prototyping, pulled in by keyword so you get relevant fruit/vegetable
photos without sourcing your own yet. Each image URL has a `?lock=` number
so it stays consistent across reloads.

**Before you go live**, swap these for your own product photos:

1. Put your images in `public/images/` (e.g. `public/images/tomato.jpg`).
2. In `src/data/products.js`, change the `image` field for that product to
   `/images/tomato.jpg` instead of the LoremFlickr URL.
3. Same idea for the hero photo in `src/components/Hero.jsx` and the
   category photos in `src/components/Categories.jsx`.

This keeps load times fast and means your site isn't depending on a
third-party image service long-term.

## 5. Editing the brand, copy, and contact details

- **Brand name / tagline**: `src/config.js` (`BRAND_NAME`), and the literal
  text in `Navbar.jsx`, `Hero.jsx`, and `Footer.jsx`.
- **Contact info / hours**: `src/components/Footer.jsx`.
- **Testimonials**: `src/components/Testimonials.jsx` — these are placeholder
  quotes, replace with real customer feedback once you have it.
- **Products, prices, categories**: `src/data/products.js`.

## How the order flow works

1. Visitor browses categories and products, adds items to cart (cart lives
   in `App.jsx` state).
2. Clicking the cart button opens a slide-in drawer with line items, a flat
   delivery fee, and the total.
3. "Proceed to checkout" opens a modal with name / phone / address fields.
4. On **Place Order**:
   - Order JSON is POSTed to `GOOGLE_SCRIPT_URL`.
   - A success screen appears in the modal.
   - WhatsApp opens in a new tab with the order pre-filled, addressed to
     `WHATSAPP_NUMBER`.

## Notes

- All styling is plain CSS in `src/index.css` — colors, spacing, radii, and
  shadows are CSS variables at the top of the file, so retheming is a
  find-and-replace away.
- The delivery fee (₹20) is set in `CartDrawer.jsx`.
- Phone validation expects a 10-digit number — adjust the regex in
  `OrderModal.jsx` if you need a different format.
- The site is responsive down to mobile, but is designed desktop-first —
  check both sizes after any layout changes.
