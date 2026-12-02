# BÔN BAR

Static HTML / CSS / JavaScript. No build step.

## Local preview
Run `python -m http.server 8000` in this directory, then open http://localhost:8000. Internet access is required for existing Tailwind CDN and Google Fonts.

## Cloudflare Pages
Production branch: main; Framework preset: None; Build command: empty; Build output directory: repository root. Upload the contents of this folder, not the ZIP itself.

## Structure
- index.html: markup
- css/site.css: existing styles in original cascade order, plus Experience redesign
- js/tailwind-config.js: Tailwind configuration
- js/data/cocktails.js: product data
- js/app.js: menu, cart, checkout and interaction logic (classic scripts retained for inline handlers)
- js/calendar.js: calendar dialog
- assets/images: local hero and three newly generated Experience illustrations

Cocktail SVGs remain inline in the rendering logic to preserve object-level animation. The new Experience images are original AI-generated interpretations, not copies of the reference artworks.
