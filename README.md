# STEPUP — Sneaker Store

A multi-page online sneaker store built with HTML, CSS and vanilla JavaScript.

![STEPUP home page with the WebGL background](docs/preview.jpg)

## Features

- **Catalog.** Product cards are rendered from a data file and show the price and stock status.
- **Search.** The search field in the header filters the catalog by name as you type.
- **Product page.** Each sneaker has its own page (`product.html?id=...`) with a photo gallery (side, front and rear views), a quantity picker and a live total.
- **Stock tracking.** Buying reduces the available stock. You cannot buy more pairs than are left.
- **Cart.** Lists the purchased pairs with quantities and the total price. Items can be removed.
- **Saved state.** Purchases are stored in `localStorage`, so the cart and stock survive a page reload.
- **Animated background.** A WebGL shader background that reacts to the mouse and clicks.
- **Motion.** GSAP entrance animations and Lenis smooth scrolling. Both are turned off when the user prefers reduced motion.
- **Accessibility.** Skip links, ARIA labels and a status message after each purchase.

## Tech stack

- HTML5, CSS3
- Vanilla JavaScript, no frameworks
- WebGL 2 (background shader)
- GSAP and Lenis (loaded from a CDN)

## Getting started

No build step is needed.

1. Clone or download the project.
2. Open `index.html` in a browser.

You can also use a local server such as the Live Server extension in VS Code.

## Project structure

```
shoe-store/
├── index.html        # Home page and catalog
├── product.html      # Product page
├── cart.html         # Cart
├── css/              # Page styles and background styles
├── js/
│   ├── data.js       # Product catalog
│   ├── store.js      # Shared logic: purchases, stock, cart badge, search toggle
│   ├── catalog.js    # Catalog rendering and search filter
│   ├── product.js    # Product page
│   ├── cart.js       # Cart page
│   ├── heatwave.js   # WebGL background effect
│   ├── background.js # Background settings shared by all pages
│   └── motion.js     # Entrance animations and smooth scrolling
└── images/           # Product photos and icons
```

## Note

This is a portfolio project. No real orders or payments are made.
