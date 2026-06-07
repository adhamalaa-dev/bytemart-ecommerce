# ByteMart 🛒

ByteMart is a sleek, modern, and feature-rich **Vanilla Frontend E-Commerce Web Application**. It provides a premium shopping experience with features such as real-time product catalogs, filtering and sorting, interactive cart management, dynamic dark/light themes, and automatic geolocation detection.

## 🚀 Live Demo / Getting Started

Since the application uses absolute root paths (e.g., `/css/...`, `/js/...`), running it directly from the filesystem (using `file://`) will prevent styles and scripts from loading. **You must serve the project from a local web server.**

### Quick Start with Node.js
If you have Node.js installed, you can start a local server using `npx`:
```bash
# In the project root directory:
npx serve
```
Alternatively, if you have Python installed:
```bash
python -m http.server 8000
```
Open `http://localhost:3000` (or `http://localhost:8000`) in your browser to view the application.

---

## ✨ Key Features

- **🌐 Dynamic Product Catalog**: Fetches real-time product data from the [FakeStore API](https://fakestoreapi.com/) and dynamically populates the catalog. It converts prices from USD to EGP (Egyptian Pounds) automatically using an approximate conversion rate.
- **🔍 Advanced Search & Filter**:
  - Filter products by category: *Electronics, Jewelry, Men's Clothing, and Women's Clothing*.
  - Sort products dynamically by Price (Low to High / High to Low) and alphabetically (A-Z).
  - Real-time search query matching.
- **🛒 Persistent Shopping Cart**: Add, edit quantity, or remove items from your cart. All cart states are saved dynamically in browser `localStorage`, ensuring items persist across page reloads.
- **❤️ Wishlist & Favorites**: Save products you like to your favorites list with single-click persistence.
- **🌗 Custom Dark Mode / Light Mode**: Includes an interactive theme toggle. Theme preferences are persisted locally so the choice is remembered next time you visit.
- **📍 Geolocation Location Detection**: Uses the browser's Geolocation API paired with OpenStreetMap's Nominatim Reverse Geocoding API to resolve and display the user's current city and country code directly on the navigation bar.
- **🔐 User Authentication Layouts**: Fully styled login and sign-up flows with local storage-based persistence for simulating real user registration and authentication states.
- **📱 Responsive Design**: A tailored mobile-friendly navigation layout incorporating a bottom navigation bar for small screens.

---

## 📁 Project Structure

```
├── css/
│   ├── theme.css          # Color tokens, fonts, and dark mode configuration
│   ├── style.css          # Main layout and components styles
│   └── bottom-nav.css     # Mobile-responsive bottom navigation styles
├── html/
│   ├── index.html         # Login page (App Entry Point)
│   ├── signup.html        # Account registration
│   ├── home.html          # Main storefront / product catalog
│   ├── product-details.html # Detailed view of individual items
│   ├── cart.html          # Cart review and summary page
│   ├── favorites.html     # User wishlist
│   ├── profile.html       # User profile details and settings
│   └── about.html         # About ByteMart page
├── js/
│   ├── auth.js            # Sign-in and sign-up handler
│   ├── home.js            # Home catalog renderer and sort/filter coordinator
│   ├── product-details.js # Product details viewer and local history tracer
│   ├── cart.js            # Core shopping cart storage engine
│   ├── cart-page.js       # UI rendering for the cart page
│   ├── favorite.js        # Core favorites management engine
│   ├── favorites-page.js  # UI rendering for the favorites page
│   ├── theme.js           # Theme switching controller
│   ├── geo.js             # Geolocation reverse geocoding API caller
│   ├── bottom-nav.js      # Responsive navigation script
│   └── (utilities)...     # Cookie, models, storage helper files
├── data/
│   ├── products.js        # Product fetching layer from FakeStore API
│   ├── Images/            # Logotypes and assets
│   └── components/        # React/TSX references (reference components)
├── lib/
│   └── utils.ts           # Shared TypeScript utility helpers
├── package.json           # Project dependencies
└── .gitignore             # Git ignore configurations
```

---

## 🛠️ Built With

- **HTML5**: Semantic document structure.
- **CSS3**: Variable-driven themes, flexbox/grid layout, and transition micro-animations.
- **JavaScript (ES6+)**: Dynamic DOM manipulation, API integrations, and local state sync.
- **APIs**:
  - [FakeStore API](https://fakestoreapi.com/) for mock product data.
  - [Nominatim OpenStreetMap API](https://nominatim.openstreetmap.org/) for location lookup.
