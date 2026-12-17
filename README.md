# UrbanVibe — Streetwear Store HTML Template

Thank you for your purchase! UrbanVibe is a 9-page, responsive streetwear storefront built with plain HTML, CSS and JavaScript. No build step, no framework, no installation.

## Quick start
1. Unzip the download.
2. Open `index.html` in your browser to preview.
3. Edit `config.js` (store name, products, policies, FAQ) and refresh.
4. Upload the whole folder to any static host (Netlify, Vercel, GitHub Pages, cPanel, etc.).

An internet connection is required: the template loads Tailwind CSS, GSAP, ScrollTrigger, Lenis and Google Fonts from CDNs.

## What's included
- Pages: Home, Shop, Product, Cart, Checkout, Lookbook, About, Policies & FAQ, Contact
- Shop filters (category, size, color, price) and sorting
- Product page with color/size selectors, size guide, related products
- Slide-in cart drawer and full cart page (cart is saved in the visitor's browser)
- Lookbook gallery with lightbox and collection filter
- Word-by-word title animation (GSAP ScrollTrigger) and smooth scrolling (Lenis)
- Responsive layout, keyboard-friendly focus states, reduced-motion support

## Customize
**Store content — `config.js`**
- `brand`: name, tagline, hero text, contact info, social links, `shippingFee`, currency and locale
- `products`: name, category, price, `salePrice`, colors, sizes, description, images, `featured`
- `lookbookImages`, `sizeGuide`, `policies`, `faq`

**Look and feel — top of `styles.css` (`:root`)**
- Colors: `--base`, `--paper`, `--ink`, `--accent`, `--tag`
- Fonts: `--font-display`, `--font-body`
- Shape: `--radius`, `--border-width`, `--hard-shadow`

**Animations — `animations.js`**
- Change which titles animate with `TITLE_SELECTOR`
- Adjust smooth-scroll feel with `duration` / `easing` in `initSmoothScroll()`
- To turn animations off, remove the `<script src="animations.js">` tag from the pages

**Static text:** Some text on About, Policies, Contact and the footer is written directly in the HTML files. Search for "UrbanVibe" and replace it with your own brand.

## Important notes
- **Checkout and forms are front-end demos.** The cart, checkout, contact and newsletter forms do not process payments or send email. Connect your own payment provider and form/email service before going live.
- **Demo images are placeholders.** Product and lookbook photos are loaded from Unsplash for preview only. Replace them with your own images (or images you have the license to use) before publishing.
- **Fonts and libraries** are loaded from third-party CDNs. Download and host them locally if you need to work offline.

## License
One purchase = one project or website. Please do not resell or redistribute the template files. Need it for multiple client sites? Purchase an extended license.

## Support
Message us through Etsy with your order number and we'll help with setup questions.
