# Deal India — E-Commerce & Advisory Ecosystem

> **Statement of Work (SOW) Implementation & Documentation**  
> **Prepared For:** Mr. Manoj Lalwani  
> **Prepared By:** Taldar Tech Consultancy Pvt. Ltd.  
> **Date:** August 2026 | **Location:** Udaipur, Rajasthan  

---

## 📌 Project Overview

**Deal India** is a premier retail e-commerce platform and advisory ecosystem designed specifically for the electronics retail market in Udaipur, Rajasthan. Spearheaded by **Mr. Manoj Lalwani** (25+ years electronics domain expert), the platform combines traditional retail trust with a modern digital shopping experience.

The ecosystem features a **sleek, high-performance customer e-commerce store** paired with a modular design architecture, built-in advisory features (*Manoj Ji Ki Salah*), technician booking capabilities, reward points management, and a comprehensive specification roadmap for the Admin CMS.

---

## 🎨 Design System & Aesthetics

- **Typography**: Google Font **Plus Jakarta Sans** (Modern, clean, scalable)
- **Color Palette**:
  - `Primary Accent`: Electric Blue (`#0057FF`) — Hover: `#003FCC`, Light BG: `#EEF3FF`
  - `Surface`: Pure White (`#FFFFFF`) & Crisp Light Surface (`#F7F7F8`)
  - `Dark Elements`: Deep Ink (`#0D0D0D`)
  - `Badges & Indicators`: Gold (`#F59E0B`), Emerald Success (`#18A854`), Crimson Danger (`#E53E3E`)
- **Shared Component Engine**: Standardized topbar, header, navbar, breadcrumbs, footer, and floating WhatsApp support injected via central `assets/js/layout.js`.

---

## 🚀 Key Modules & Implemented Features

### 1. E-Commerce Customer Storefront

#### 🏠 Homepage (`index.html`)
- **Clickable Full Promotional Hero Banner Carousel**: High-converting e-commerce banner fold featuring sale badges (`FREEDOM SALE`), headline & discount callouts, bank instant discount pill (`SBI / ICICI / HDFC Card 10% Instant Discount*`), 3D pedestal product showcase, side navigation arrows (`<` and `>`), and bottom page control dots (`— • •`). Entire banner is 100% clickable.
- **USP Strip**: 0% Interest EMI, Express Same-day Udaipur Delivery, Free Professional Installation, and 100% Brand Warranty indicators.
- **Clean Shop by Category Grid**: Quick access to Televisions, Air Conditioners, Refrigerators, Washing Machines, Microwaves, and Geysers with clean category titles and icons.
- **Best Sellers Grid & Dedicated Listing**: Automated showcase of top-rated appliances with ratings, discounts, and compact right-aligned icon buttons (`Eye` & `Cart`). Clicking **"See all"** navigates to `category.html?bestsellers=1` opening the dedicated Best Sellers listing view.
- **Manoj Ji Ki Salah Section**: Dedicated advisory section showcasing 25+ years of trust, statistics, quote, and direct links to buying guides & technician consultation.
- **Clean Official Brand Partners Grid**: Minimalist visual brand cards for Samsung, LG, Voltas, Daikin, Whirlpool, and IFB with brand logo badges.
- **Today's Deals Grid & Live Countdown Timers**: Limited-time offer cards featuring padded live countdown timers (`deal-timer`), discount tags, and compact right-aligned icon buttons. Clicking **"See all deals"** navigates to `category.html?deal=1` displaying all deal products with live countdown timers and tags intact.
- **Doorstep Technician Spotlight**: Direct highlight for Udaipur certified technicians (*Hiran Magri*, *Pratap Nagar*, *Ambamata*) with instant booking CTA to `technicians.html`.
- **Deal India Rewards Banner**: Loyalty program spotlight introducing 500 welcome bonus points and instant redemptions (`rewards.html`).
- **Verified Customer Testimonials**: Local Udaipur customer reviews from *Hiran Magri*, *Pratap Nagar*, and *Sector 4*.

#### 📦 Category Module (`category.html`)
- **Category Cards Landing Grid**: Interactive landing view showing rich category cards (Televisions, Air Conditioners, Refrigerators, Washing Machines, Microwaves, Geysers) with icons, banner images, product counts, descriptions, and feature tags.
- **Selected Category Product View**: Selecting any category card (or opening via `?cat=id`, `?deal=1`, `?bestsellers=1`, or `?q=query`) displays the product listing with an active category header banner, category icon, description, and an `← All Categories` quick toggle.
- **Interactive Filter Sidebar**:
  - Dynamic Category checkboxes with live product counts
  - Brand filters (Samsung, LG, Voltas, Daikin, Whirlpool, IFB)
  - Price Range Slider (₹5,000 – ₹2,00,000)
  - Minimum Rating filters (4★ & above, 3★ & above, All)
  - Special flags (Today's Deals Only, In Stock Only)
- **Product Grid & Sorting**: Responsive product grid supporting sorting by Popularity, Price Low to High, Price High to Low, Rating, and Highest Discount. Live countdown timers are displayed on deal items.
- **Mobile Responsiveness & Slide-Over Filter Drawer**: Dedicated mobile filter trigger button with an active filter badge and a smooth slide-out offcanvas filter drawer with backdrop overlay for smaller screens.
- **Paginated Product Listing**: Clean pagination bar with page numbers, `Prev`/`Next` controls, product range counter (`Showing 1–9 of X products`), and smooth auto-scroll on page changes.

#### 🔍 Product Detail Module (`product-detail.html`)
- **Fullscreen Image Lightbox**: High-res gallery viewer featuring a dark modal overlay, side navigation arrows (`‹` / `›`), close button (`✕`), counter pill (`1 / 3`), interactive bottom thumbnail strip, and smooth slide animation.
- **Compact Icon-Only CTAs**: Sized round icon-only buttons for *Add to Cart* (electric blue) and *Save to Wishlist* (crimson heart) with hover tooltips and single non-duplicate toast notifications (green for added, black for removed).
- **Product Comparison Bar & Picker**: Same-category comparison selector with category validation overlay and an inline side-by-side specs/pricing table.
- **Manoj Ji Video Review Player**: Video facade with a red play button overlay. Plays inline on hosted environments (or opens in same tab on `file://`), with a direct **"Watch on YouTube"** action link.
- **Horizontal Reviews Scrollview**: Touch-friendly horizontal scroll track displaying up to **5 customer reviews max** featuring verified buyer badges, local Udaipur locations, and inline **"See More"** / **"See Less"** text expansion toggles for reviews exceeding 4 lines.
- **Smart "View All" Button**: Header button displaying plain text **"View All"** (visible only when review count exceeds 5) that navigates directly to `reviews.html?id=<productId>`.
- **Interactive Product Tabs**: Specifications, Key Features, Customer Reviews, and Manoj Ji Says advisory tab.
- **Related Products Grid**: Automated cross-category recommendations.

#### ⭐ Customer Reviews Module (`reviews.html`)
- **Dedicated All Reviews Page**: Product summary hero with back navigation, overall rating breakdown (5★ to 1★ progress bars), verified buyer stats, local Udaipur customer reviews (*Hiran Magri*, *Pratap Nagar*, *Sector 4*, etc.), and inline **"See More"** / **"See Less"** text expansion toggles.

#### 🛒 Cart & Checkout (`cart.html`, `checkout.html`)
- **Cart Management**: Real-time quantity increment/decrement, item removal, free delivery threshold indicator, reward points earnings calculator, live order summary with discount calculation.
- **Confirmation Modals (theme-matched)**: Clicking *Remove* on any cart item opens a branded confirmation modal showing the exact **product name** before deletion. Clicking *Clear Cart* opens a separate warning modal — both use the shared `DI.UI.openModal()` system with glassmorphic overlay and danger-styled action buttons.
- **Promo Code System**: Supports 4 valid codes (`WELCOME10` 10%, `DEAL500` ₹500 flat, `SAVE20` 20%, `INDIA15` 15%). On valid code — green success toast fires, input is **disabled** with the code visible, and button switches to a red **Remove**. On invalid code — red danger toast fires with suggestions. Removing the code re-enables the input and restores the Apply button. Quick-apply hint badges for popular codes shown when no code is active. Enter key also triggers Apply.
- **Discount Row in Order Summary**: Dedicated *Discount* row always shown — displays `₹0` when no code is applied, or `-₹[amount]` highlighted in green with the active code badge inline. Total, free-delivery threshold, and reward points recalculate from the post-discount amount.
- **Modal UX Fix — No Scrollbar Jump**: When any confirmation modal opens, the exact scrollbar width (`window.innerWidth - documentElement.clientWidth`) is measured and applied as `padding-right` to `<body>` before `overflow: hidden` is set, preventing the page from shifting. Padding is cleared on modal close. Fix lives in the shared `ui.js` and applies site-wide to all modals.
- **Multi-step Checkout**: Delivery address form, preferred delivery time slot selection, free technician installation toggle, payment options (UPI, Credit/Debit Cards, Net Banking, EMI, COD), and SSL-secured order summary.

#### 👤 User Account & Orders (`account.html`, `wishlist.html`)
- **User Profile & Address Book**: Personal info management and saved delivery addresses.
- **Order Tracking**: Visual step-by-step order timeline (Placed → Confirmed → Shipped → Delivered) with tax invoice downloads.
- **Saved Wishlist**: Persistent wishlist saved across browser sessions using `localStorage`.

#### ⚖️ Product Comparison (`compare.html`)
- **Side-by-Side Comparison**: Compare up to 3 products across pricing, star ratings, and key technical specifications with best-value highlights.

#### 🛠️ Certified Technicians (`technicians.html`)
- **Technician Directory**: Udaipur-based certified service technician listing with area filter, specialization filter, availability status, experience, and direct call/WhatsApp functionality.

#### 🎁 Reward Points Module (`rewards.html`)
- **Rewards Dashboard**: Available points balance, lifetime earnings, redemption value calculator, earning rules, and transaction history.

#### 🌟 Manoj Ji Ki Salah (`expert-salah.html`)
- **Dedicated Advisory & Review Hub**: Standalone expert buying advisory page by Manoj Ji (25+ years electronics domain expert in Udaipur).
- **Compact Header Title**: Clean header title styled with `cat-page-header` matching `category.html` layout.
- **Manoj Ji Spotlight & Trust Banner**: High-impact founder spotlight card placed prominently above the filter bar, featuring Manoj Ji's verified avatar, advisory quote, and trust stats (`10,000+ Homes Advised`, `4.9/5 Rating`, `Zero Commission / 0% Brand Bias`).
- **Dual Dropdown Filter Controls**: Clean dropdown selectors replacing button pills:
  - *Appliance Category Dropdown*: Filter by `All Appliances`, `Televisions`, `Air Conditioners`, `Refrigerators`, `Washing Machines`, `Geysers`.
  - *Review Format Dropdown*: Filter by `All Reviews (Video & Text)`, `Video Reviews Only`, `Text Guides Only`.
- **Interactive Video Reviews**: Video grid with play overlay buttons, duration tags, view counters, and an interactive pop-up video modal player (`openVideoModal`).
- **In-Depth Text Guides & Verdicts**: Written buying guides with room tonnage calculators, TV viewing distance formulas, pros & cons, and highlighted "Manoj Ji Verdict" callouts.
- **Empty State Handling (`#noReviewsState`)**: Clean empty state container shown when filter selections yield 0 matching items, featuring a reset filter button and direct WhatsApp consultation CTA.

#### ❓ General FAQs (`faqs.html`)
- **Operational Customer FAQs**: Standalone support page for general e-commerce inquiries.
- **Compact Header Title**: Styled with `cat-page-header` matching `category.html` layout standards.
- **Topic Filter Dropdown**: Dropdown selector replacing horizontal button pills to filter topics by *All Topics*, *Orders & Shipping*, *0% EMI & Discounts*, *Returns & Warranty*, *Installation & Service*, and *Reward Points*.
- **Footer-Only Navigation Placement**: Kept permanently in footer links and main menu while cleanly removed from topbar.

---

## 🛠️ Tech Stack & Directory Structure

```
deal-india-ecommerce/
├── assets/
│   ├── css/
│   │   ├── tokens.css       # Design System Tokens (colors, typography, spacing, shadows)
│   │   ├── base.css         # CSS Reset, typography base, layout utility classes
│   │   ├── components.css   # Buttons, cards, badges, inputs, tabs, modal, accordions
│   │   ├── layout.css       # Header, topbar, navbar, breadcrumbs, footer, float WA
│   │   └── pages.css        # Page-specific layout styles
│   └── js/
│       ├── data.js          # Mock database (products, categories, brands, technicians)
│       ├── cart.js          # Cart, wishlist, and compare state management (localStorage)
│       ├── layout.js        # Shared header/footer/breadcrumb auto-injection engine
│       └── ui.js            # Toast notifications, modals, accordions, tabs, timers; scrollbar-jump fix on modal open/close
├── index.html               # Homepage
├── category.html            # Category & product listing with filters
├── product-detail.html      # Product detail view with specs, Manoj Ji video & horizontal reviews
├── reviews.html             # Dedicated customer reviews & ratings page
├── cart.html                # Shopping cart
├── checkout.html            # Checkout & payment workflow
├── account.html             # User account, order history & tracking
├── wishlist.html            # Saved items
├── compare.html             # Side-by-side product comparison
├── rewards.html             # Reward points dashboard
├── technicians.html         # Technician booking directory
├── expert-salah.html        # Manoj Ji Ki Salah expert advice, text reviews & video guides
├── faqs.html                # General customer FAQs (orders, 0% EMI, returns, warranty, delivery)
├── brand-detail.html        # Brand directory & individual brand showcase
└── README.md                # Project documentation
```

---

## 💻 Running the Project Locally

No node build step or compilation required! The project uses standard HTML5, Vanilla CSS3, and JavaScript (ES6+).

1. Clone or navigate to the project directory:
   ```bash
   cd /Users/vinaymacbookpro/Desktop/deal-india-ecommerce
   ```
2. Start a local HTTP server:
   ```bash
   # Using Python 3
   python3 -m http.server 8085

   # OR using Node npx http-server
   npx http-server -p 8085
   ```
3. Open your browser and navigate to:
   ```
   http://localhost:8085/index.html
   ```

---

## 📋 Statement of Work (SOW) Deliverables Status

| SOW Module | Description | Status |
| :--- | :--- | :---: |
| **2.1 Homepage** | Promotional slider, featured categories, brands, offers, Manoj Ji section, footer | ✅ Completed |
| **2.2 Category Module** | Category listing, filters, sorting, detail views | ✅ Completed |
| **2.3 Brands Module** | Brand directory, brand detail showcases | ✅ Completed |
| **2.4 Product Module** | Specifications, inquiry, WhatsApp, Manoj Ji Salah, comparison table | ✅ Completed |
| **2.5 Search Module** | Global search bar with instant dropdown & criteria matching | ✅ Completed |
| **2.6 FAQs** | Category, product, warranty, EMI, installation, return FAQs | ✅ Completed |
| **2.7 - 2.10 My Account** | Profile, addresses, order history, tracking timeline, wishlist | ✅ Completed |
| **2.11 - 2.12 Shopping Cart & Checkout** | Qty updates, confirmation modals (item remove & clear cart), promo code system with success/failure toasts, discount row in order summary, address, payment methods (UPI/Card/EMI/COD) | ✅ Completed |
| **2.18 Reward Points Module** | Balance dashboard, earn/redeem criteria, transaction log | ✅ Completed |
| **2.19 Technicians Module** | Technician directory & booking system | ✅ Completed |
| **3. Admin Panel (CMS)** | CMS Architecture, dashboard analytics & management specifications | 📋 Roadmap Ready |

---

## 🤝 Contact & Credits

- **Client:** Mr. Manoj Lalwani — Deal India, Udaipur
- **Consultancy & Implementation:** Taldar Tech Consultancy Pvt. Ltd. (CIN: `U74999RJ2017PTC058154`)
- **Email:** team@taldartechconsultancy.com | **Phone:** +91 90010 10007
- **Address:** 242, Hiran Magri Sec-4 Chanakyapuri, Udaipur (Rajasthan)
