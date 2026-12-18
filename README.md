# Aether & Clay — Spatial Skincare, Scent & Clay E-Commerce

A 2026 spatial e-commerce web application built with React 19, React Router 7 (Declarative Mode), Axios v1, and TanStack React-Query v5 — strictly without react-busser.

# Features

- Guest product browsing across curated skincare, scent, candle, vase, and clay products
- Category filtering (Serums, Clay & Ceramics, Candles, Scent, Vases & Scent)
- Product detail page with category-specific size variants and live price multipliers
- Slide-out Cart Drawer with add/remove and live subtotal
- Automatic 70% discount applied in cart and checkout
- Delivery/shipping address form
- Fictitious payment flow with Order Confirmation screen
- Live 3D spatial clay vessel (React Three Fiber)
- Framer Motion page/drawer/card animations
- Responsive luxury design using Espresso #3B241B, Cream #F2E8DA, Baby Blue #8EC5FF

# Tech Stack

- Node.js v22
- React 19
- React Router 7 (Declarative Mode)
- Axios 1
- TanStack React-Query 5
- Framer Motion
- Three.js / React Three Fiber / Drei
- Vite bundler

# Folder Structure

```text
aether-and-clay/
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── src/
    ├── main.jsx                 # Entry point + providers
    ├── App.jsx                  # Declarative routes
    ├── index.css                # Global styles & color palette
    ├── components/
    │   ├── Navbar.jsx           # Sticky navbar + cart badge
    │   ├── CartDrawer.jsx       # Animated sliding bag
    │   └── Product3D.jsx        # Live 3D clay vessel
    ├── context/
    │   └── CartContext.jsx      # useReducer cart + 70% math
    ├── services/
    │   └── products.js          # Axios v1 instance + curated products
    ├── Home.jsx                 # Landing page
    ├── Shop.jsx                 # Product catalog + filters
    ├── ProductDetail.jsx        # Single product & sizes
    └── Checkout.jsx             # Address + fictitious payment