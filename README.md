# AQUA PURE — Mineral Water Landing Page

A responsive, RTL-first landing page for a fictional mineral water brand.  
This project presents **AQUA PURE / آکواپیور** as a clean, premium, health-focused brand with product cards, trust badges, mineral analysis, FAQ, promotional sections, contact details, and lightweight interactive behaviour.

> This is a **portfolio project**. AQUA PURE is used as a fictional/demo brand and is not presented as a real commercial website.

---

## Preview

![AQUA PURE Landing Page Screenshot](./assets/images/preview.webp)

**Live Demo:** [View Project](https://aquapure-zeta.vercel.app)

---

## About the Project

This project started from nothing.

I handled the full process end-to-end:

- **Customer thinking** — defining what a mineral water brand would need from a landing page
- **Project management** — deciding the structure, sections, features, and priorities
- **Need definition** — separating what belongs in a landing page from what belongs in a full e-commerce flow
- **UX design** — organising the page around user trust, product discovery, and contact conversion
- **UI design** — creating the visual direction, spacing, cards, promotions, and responsive layout
- **Development** — building the page with semantic HTML, CSS, and JavaScript
- **Debugging** — fixing interaction, modal, layout, and responsiveness issues
- **Testing** — checking different screen widths, heights, mobile states, and edge cases
- **AI-assisted refinement** — using AI as a review and debugging assistant while making the final design and implementation decisions myself

The goal was not to build a full online shop.  
A mineral water brand landing page usually works as a **brand and product presentation page**, then directs customers to contact, distributors, or external purchase channels.

For that reason, the cart interaction in this project is intentionally demo-like: it shows product interaction without pretending to be a complete e-commerce system.

---

## Features

### Core Landing Page Sections

- Full-screen hero section with premium brand messaging
- RTL/Farsi layout
- Trust badges for:
  - balanced pH
  - natural source
  - quality control
- About/source section
- Mineral composition table
- Product cards
- Promotional image sections
- FAQ section using native HTML `<details>`
- Footer with contact information and quick links

### Interactions

- Fixed navigation bar with scroll styling
- Mobile hamburger menu
- Accessible `aria-expanded` state for the sidebar menu
- Demo cart counter
- Cart status message
- Product details modal
- Modal overlay
- Close modal by:
  - close button
  - overlay click
  - `Escape` key

### Responsive Behaviour

- Responsive product grid
- Mobile navigation
- Adaptive hero layout
- Short-height viewport adjustments
- Full-bleed hero and promotional imagery
- RTL-friendly spacing and alignment

### Accessibility Considerations

- Semantic HTML structure
- `lang="fa"` and `dir="rtl"`
- Accessible hamburger button
- `aria-controls`
- `aria-expanded`
- `aria-live` cart status
- Product modal with `role="dialog"`
- Keyboard Escape support
- Screen-reader-only heading utility
- Decorative footer image hidden from assistive technology

---

## Tech Stack

This project is intentionally built without a framework.

| Area              | Technology                                         |
| ----------------- | -------------------------------------------------- |
| Structure         | HTML5                                              |
| Styling           | CSS3                                               |
| Interactivity     | Vanilla JavaScript                                 |
| Data              | JavaScript module                                  |
| Fonts             | Local WOFF2 fonts                                  |
| Layout            | CSS Grid, Flexbox, media queries                   |
| Direction         | RTL / Farsi-first                                  |
| Deployment target | Static hosting, e.g. Vercel, Netlify, GitHub Pages |

---

## Project Structure

project-root/
│
├── index.html
│
├── assets/
│ ├── styles/
│ │ └── style.css
│ │
│ ├── scripts/
│ │ ├── script.js
│ │ └── data.js
│ │
│ ├── images/
│ │ ├── hero.webp
│ │ ├── source.webp
│ │ ├── promo1.webp
│ │ ├── promo2.webp
│ │ ├── logo.webp
│ │ ├── logo-dark.webp
│ │ └── product images...
│ │
│ ├── icons/
│ │ └── svg icons...
│ │
│ └── fonts/
│ ├── Vazirmatn-Regular.woff2
│ └── MMITRABDMRT4.woff2
│
└── README.md

---

## Key Implementation Details

### RTL-First Markup

The page is built for Persian content from the start:

```html
<html lang="fa" dir="rtl"></html>
```

This affects text flow, navigation, spacing, and visual hierarchy.

---

### Mobile Navigation

The mobile sidebar is controlled through JavaScript and keeps its accessibility state in sync:

```html
<button
  class="hamburger-icon"
  id="hamburger-icon"
  type="button"
  aria-label="باز کردن منو"
  aria-controls="sidebar"
  aria-expanded="false"
></button>
```

When the menu opens, `aria-expanded` changes to `true`.  
When it closes, it returns to `false`.

---

### Product Data Separation

Product modal content is kept in a separate JavaScript module:

```js
import { products } from './data.js';
```

This keeps the content easier to maintain and separates product text from interaction logic.

---

### Product Details Modal

Each product card has a “details” button.  
Clicking it opens a modal and fills it with content from `data.js`.

The modal supports:

- overlay click close
- close button
- Escape key close
- `hidden` attribute toggling
- CSS-based transition classes

---

### Demo Cart Behaviour

The project includes a lightweight cart interaction to make the product section feel more dynamic.

However, because this is a landing page rather than a full e-commerce application, the cart does not process orders or payments.

If products are added, the cart shows a demo message:

این سایت دمو است و فعلاً خرید آنلاین ندارد.

---

## Design Direction

The visual direction is based on:

- clean water-inspired colours
- soft blue tones
- glass-like cards
- rounded components
- smooth shadows
- premium but calm brand feeling
- product-first layout
- large visual promotional sections

The design goal was to make the page feel like a real brand landing page, not just a technical exercise.

---

## What I Learned

This project helped me practise the full frontend workflow, not just coding isolated components.

Key lessons included:

- planning page sections based on business purpose
- designing for RTL from the beginning
- balancing visuals and responsiveness
- handling fixed navigation overlap issues
- improving accessibility with ARIA attributes
- using native HTML features like `<details>`
- building modals with proper open/close behaviour
- debugging mobile and short-height viewport edge cases
- understanding the difference between a landing page and an e-commerce flow
- making practical trade-offs for a portfolio project

---

## Portfolio Notes

This project demonstrates:

- semantic HTML
- responsive CSS
- RTL layout development
- vanilla JavaScript DOM interaction
- accessibility awareness
- component-like thinking without a framework
- design-to-code execution
- debugging and iteration
- product thinking for a realistic landing page

It is not intended to demonstrate:

- payment processing
- real shopping cart persistence
- backend integration
- user authentication
- CMS management
- real brand certification or legal claims

---

## Running Locally

Because this project uses JavaScript modules, it should be served through a local server rather than opened directly with `file://`.

### Option 1: VS Code Live Server

1. Install the **Live Server** extension.
2. Right-click `index.html`.
3. Select **Open with Live Server**.

### Option 2: Using Node.js

If you have Node.js installed:

```bash
npx serve .
```

Then open the local URL shown in the terminal.

### Option 3: Using Python

```bash
python -m http.server 8000
```

Then open:

http://localhost:8000

---

## Possible Future Improvements

If this project were expanded further, possible improvements could include:

- real distributor/location section
- product filtering
- order enquiry form
- WhatsApp/Telegram contact integration
- CMS-powered product data
- improved image optimisation
- structured data for SEO
- stronger modal focus management
- React or Astro version
- multi-page brand website
- real deployment analytics

---

## Disclaimer

AQUA PURE / آکواپیور is used here as a fictional portfolio brand.
Any product details, certifications, mineral values, locations, or contact details are demo content unless replaced with verified real-world information.

---

## Credits

Designed and developed as a portfolio project by **Navid Shirandasht**.

AI tools were used as an assistant for review, debugging, and refinement, but the project direction, implementation decisions, design choices, and final code ownership are mine.
