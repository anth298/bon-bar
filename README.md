# BÔN BAR — Home Party

**Craft cocktails. Good company. Delivered to your door.**

![Version](https://img.shields.io/badge/version-4.2-287D78?style=flat-square) ![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white) ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white) ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black) ![Vercel](https://img.shields.io/badge/Deployment-Vercel-000000?style=flat-square&logo=vercel)

---

## Overview

BÔN BAR is a Vietnamese-language, mobile-friendly landing page for a delivery-only cocktail and home-party service. It combines an illustrated drinks catalogue, an interactive shopping cart and a lightweight order-request experience in a single static website.

The visual identity is inspired by soft retro editorial posters: muted colours, expressive typography, hand-drawn-style SVG illustrations and subtle paper textures.

## Features

- **Interactive menu:** six signature cocktails, with filters for couple dates, casual gatherings and group parties.
- **Shopping cart:** quantity controls, live item counts and estimated totals in Vietnamese đồng (VND).
- **Delivery booking:** custom delivery-area dropdown, date and time selection, customer details and optional notes.
- **Order requests:** client-side validation and formatted order messages for Zalo or email.
- **Responsive design:** mobile-friendly layouts, sticky mobile cart and desktop navigation.
- **Brand experience:** original inline SVG artwork, custom favicon, scroll reveals and subtle motion effects.

## Service information

| | Details |
| --- | --- |
| Model | Delivery only |
| Core delivery areas | Vinhomes Grand Park and Linh Xuân (Thủ Đức), Ho Chi Minh City |
| Listed service hours | 18:00–02:00 |
| Menu starting price | 89,000 VND |
| Order channels | Zalo and email |

## Technology stack

| Technology | Purpose |
| --- | --- |
| HTML5 | Page structure and content |
| Tailwind CSS (CDN) | Responsive layout and utility styling |
| Custom CSS | Design tokens, textures, animations and component states |
| Vanilla JavaScript | Menu rendering, cart, booking and validation |
| Inline SVG | Brand logo, favicon and illustrations |
| Google Fonts | Cormorant Garamond, Plus Jakarta Sans, Caveat and Space Mono |
| Vercel | Static website hosting |

No application framework, database or build pipeline is required for the current implementation.

## Getting started

### Project structure

```text
bon-bar/
├── index.html    # Landing page, styles, artwork and application logic
└── README.md     # Project documentation
```

Place the latest HTML source in the repository root as `index.html`.

### Run locally

Open `index.html` in a modern browser, or serve the directory using VS Code Live Server. Alternatively, if Python 3 is installed:

```bash
python -m http.server 8000
```

Visit [http://localhost:8000](http://localhost:8000).

Internet access is required to load Tailwind CSS and Google Fonts from their CDNs. A local HTTP server is recommended for development and clipboard testing.

## Deployment

The project is designed for static deployment on Vercel.

1. Push `index.html` and `README.md` to a GitHub repository.
2. Import the repository from the [Vercel dashboard](https://vercel.com/dashboard).
3. Configure the project as follows:

   | Setting | Value |
   | --- | --- |
   | Framework Preset | Other |
   | Root Directory | Repository root (`./`) |
   | Build Command | None |
   | Output Directory | `.` |
   | Install Command | None |
   | Environment Variables | Not required |

4. Deploy the project. Subsequent commits to the connected production branch trigger new deployments.

## Application flow

```mermaid
flowchart TD
    A[Browse cocktail menu] --> B[Select products and quantities]
    B --> C[Review estimated total]
    C --> D[Enter delivery details]
    D --> E{Client-side validation}
    E -->|Invalid| D
    E -->|Valid| F[Build order message]
    F --> G[Copy message and open Zalo]
    F --> H[Open email composer]
```

## Customisation

The current implementation keeps all configuration in `index.html`.

| Area | Where to edit |
| --- | --- |
| Product names, prices and categories | `menuItems` array |
| Menu and product card layout | `renderMenu()` |
| Cart state and totals | `cart`, `updateCart()`, `renderCart()` |
| Delivery areas and time slots | Checkout markup and selection handlers |
| Form validation | `validateOrderForm()` |
| Order message | `buildOrderMessage()` |
| Zalo and email destinations | `submitViaZalo()`, `submitViaEmail()` and footer links |
| Brand styling | `tailwind.config` and the custom `<style>` block |
| Favicon | `<link rel="icon">` in the document head |

## Current scope & production readiness

This is a frontend-only order-request website, not a complete e-commerce backend. Cart state is held in memory and resets on reload. Orders are not automatically submitted to a server, stored in a database or confirmed by the business.

Before a commercial launch:

- Replace the generic `https://zalo.me/` links with the official business contact and verify the configured email address (`bonbar.homeparty@gmail.com`).
- Test clipboard permissions, email handlers, mobile layouts and delivery time selection, including midnight boundaries.
- Replace the Tailwind development CDN with compiled production CSS for a more reliable production setup.
- Add appropriate age-related notices, privacy information and applicable delivery and alcohol-sale compliance measures.
- Verify hosting-plan suitability for commercial use.

## Contact

**BÔN BAR — Home Party Mixology**  
Email: [bonbar.homeparty@gmail.com](mailto:bonbar.homeparty@gmail.com) (configured in the current source)

## License

No open-source license has been specified. Contact the project owner before redistributing or reusing the source code or brand artwork.

---

*BÔN BAR — Good drinks. Good company.*
