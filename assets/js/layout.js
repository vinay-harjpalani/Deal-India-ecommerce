/* ============================================================
   DEAL INDIA — LAYOUT.JS
   Shared header, navbar, breadcrumb, footer — injected on every page
   ============================================================ */

window.DI = window.DI || {};

DI.Layout = (() => {

  // ─── TOPBAR ─────────────────────────────────────────────
  function topbar() {
    return `
    <div class="topbar">
      <div class="container">
        <div class="topbar__inner">
          <div class="topbar__left">
            <span><i class="bi bi-geo-alt"></i> Udaipur, Rajasthan</span>
            <span class="topbar__sep">·</span>
            <a href="technicians.html" class="topbar-link">Call Installation</a>
          </div>
          <div class="topbar__center">
            <strong>FREE DELIVERY</strong> on orders above ₹5,000 &nbsp;·&nbsp; <strong>0% EMI</strong> up to 24 months
          </div>
          <div class="topbar__right">
            <div class="topbar-dropdown-wrap">
              <a href="login.html" class="topbar-link"><i class="bi bi-person"></i> Sign In / Register</a>
              <div class="account-dropdown-menu">
                <a href="login.html" class="account-dropdown-item"><i class="bi bi-box-arrow-in-right"></i> Sign In</a>
                <a href="register.html" class="account-dropdown-item"><i class="bi bi-person-plus"></i> Register</a>
                <a href="account.html#profile" class="account-dropdown-item"><i class="bi bi-person"></i> Profile</a>
                <a href="account.html#orders" class="account-dropdown-item"><i class="bi bi-bag"></i> Orders</a>
                <a href="wishlist.html" class="account-dropdown-item"><i class="bi bi-heart"></i> Wishlist</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>`;
  }

  // ─── HEADER ─────────────────────────────────────────────
  function header() {
    return `
    <header class="site-header" id="siteHeaderEl">
      <div class="container">
        <div class="header-inner">
          <a href="index.html" class="logo">Deal<em>India</em></a>

          <div class="header-search" id="headerSearchWrap">
            <input
              type="text"
              class="header-search-input"
              id="headerSearchInput"
              placeholder="Search for TVs, ACs, Refrigerators, brands…"
              autocomplete="off"
            />
            <button class="header-search-btn" id="headerSearchBtn">
              <i class="bi bi-search"></i>
            </button>
            <div class="search-dropdown hidden" id="searchDropdown"></div>
          </div>

          <div class="header-actions">
            <a href="wishlist.html" class="header-action" title="Saved">
              <i class="bi bi-heart"></i>
              <span class="header-action-label">Saved</span>
              <span class="header-badge hidden" id="wishlist-count">0</span>
            </a>
            <a href="cart.html" class="header-action" title="Cart">
              <i class="bi bi-bag"></i>
              <span class="header-action-label">Cart</span>
              <span class="header-badge hidden" id="cart-count">0</span>
            </a>
            <div class="header-action-dropdown-wrap">
              <a href="login.html" class="header-action header-action--account" title="Account">
                <i class="bi bi-person-circle"></i>
                <span class="header-action-label">Account</span>
              </a>
              <div class="account-dropdown-menu">
                <a href="login.html" class="account-dropdown-item"><i class="bi bi-box-arrow-in-right"></i> Sign In</a>
                <a href="register.html" class="account-dropdown-item"><i class="bi bi-person-plus"></i> Register</a>
                <a href="account.html#profile" class="account-dropdown-item"><i class="bi bi-person"></i> Profile</a>
                <a href="account.html#orders" class="account-dropdown-item"><i class="bi bi-bag"></i> Orders</a>
                <a href="wishlist.html" class="account-dropdown-item"><i class="bi bi-heart"></i> Wishlist</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>`;
  }

  // ─── NAVBAR ─────────────────────────────────────────────
  function navbar() {
    const page = window.location.pathname.split('/').pop() || 'index.html';
    const links = [
      { href: 'index.html', label: 'Home' },
      { href: 'category.html', label: 'All Categories' },
      { href: 'brand-detail.html', label: 'Brand Directory' },
      { href: 'compare.html', label: 'Product Compare' },
      { href: 'expert-salah.html', label: 'Manoj Ji Ki Salah', cls: 'nav-link--gold', icon: 'bi bi-star-fill' },
      { href: 'rewards.html', label: 'Reward Points' },
      { href: 'technicians.html', label: 'Call Technicians' },
      { href: 'account.html', label: 'Account', isDropdown: true },
    ];
    return `
    <nav class="navbar">
      <div class="container">
        <div class="navbar-inner">
          ${links.map(l => {
      const active = page === l.href ? ' active' : '';
      const cls = l.cls || '';
      if (l.isDropdown) {
        return `<div class="nav-item nav-item-dropdown-wrap">
                <a href="${l.href}" class="nav-link ${cls}${active}">
                  Account
                </a>
                <div class="account-dropdown-menu">
                  <a href="login.html" class="account-dropdown-item"><i class="bi bi-box-arrow-in-right"></i> Sign In</a>
                  <a href="register.html" class="account-dropdown-item"><i class="bi bi-person-plus"></i> Register</a>
                  <a href="account.html#profile" class="account-dropdown-item"><i class="bi bi-person"></i> Profile</a>
                  <a href="account.html#orders" class="account-dropdown-item"><i class="bi bi-bag"></i> Orders</a>
                  <a href="wishlist.html" class="account-dropdown-item"><i class="bi bi-heart"></i> Wishlist</a>
                </div>
              </div>`;
      }
      return `<div class="nav-item">
              <a href="${l.href}${l.extra || ''}" class="nav-link ${cls}${active}">
                ${l.icon ? `<i class="${l.icon}" style="font-size:.7rem;color:var(--gold);"></i> ` : ''}
                ${l.label}
              </a>
            </div>`;
    }).join('')}
        </div>
      </div>
    </nav>`;
  }

  // ─── BREADCRUMB ─────────────────────────────────────────
  function breadcrumb() {
    let crumbs = window.PAGE_BREADCRUMB;

    if (!crumbs) {
      const page = window.location.pathname.split('/').pop() || 'index.html';
      const params = new URLSearchParams(window.location.search);

      if (page === 'index.html' || page === '') {
        return '';
      } else if (page === 'category.html') {
        const catId = params.get('cat');
        const cat = window.DI && DI.categories ? DI.categories.find(c => c.id === catId) : null;
        crumbs = [
          { label: 'Home', href: 'index.html' },
          { label: cat ? cat.name : 'All Categories', href: null }
        ];
      } else if (page === 'product-detail.html') {
        const id = params.get('id') || 'prod-001';
        const p = window.DI && DI.getProductById ? DI.getProductById(id) : null;
        crumbs = [
          { label: 'Home', href: 'index.html' },
          { label: p ? p.categoryName : 'Categories', href: p ? 'category.html?cat=' + p.category : 'category.html' },
          { label: p ? (p.name.length > 40 ? p.name.substring(0, 40) + '…' : p.name) : 'Product Detail', href: null }
        ];
      } else if (page === 'brand-detail.html') {
        const brandId = params.get('brand');
        const b = window.DI && DI.brands ? DI.brands.find(x => x.id === brandId) : null;
        crumbs = [
          { label: 'Home', href: 'index.html' },
          { label: 'Brand Directory', href: b ? 'brand-detail.html' : null },
          ...(b ? [{ label: b.name, href: null }] : [])
        ];
      } else if (page === 'cart.html') {
        crumbs = [{ label: 'Home', href: 'index.html' }, { label: 'Shopping Cart', href: null }];
      } else if (page === 'checkout.html') {
        crumbs = [{ label: 'Home', href: 'index.html' }, { label: 'Cart', href: 'cart.html' }, { label: 'Checkout', href: null }];
      } else if (page === 'account.html') {
        crumbs = [{ label: 'Home', href: 'index.html' }, { label: 'My Account', href: null }];
      } else if (page === 'wishlist.html') {
        crumbs = [{ label: 'Home', href: 'index.html' }, { label: 'Saved Items', href: null }];
      } else if (page === 'compare.html') {
        crumbs = [{ label: 'Home', href: 'index.html' }, { label: 'Compare Products', href: null }];
      } else if (page === 'rewards.html') {
        crumbs = [{ label: 'Home', href: 'index.html' }, { label: 'Reward Points', href: null }];
      } else if (page === 'technicians.html') {
        crumbs = [{ label: 'Home', href: 'index.html' }, { label: 'Book Technician', href: null }];
      } else if (page === 'expert-salah.html') {
        crumbs = [{ label: 'Home', href: 'index.html' }, { label: 'Manoj Ji Ki Salah', href: null }];
      } else if (page === 'faqs.html') {
        crumbs = [{ label: 'Home', href: 'index.html' }, { label: 'General FAQs', href: null }];
      }
    }

    if (!crumbs || crumbs.length === 0) return '';
    const items = crumbs.map((c, i) => {
      const last = i === crumbs.length - 1;
      return `<li class="breadcrumb-item${last ? ' active' : ''}">
        ${i > 0 ? '<span class="bc-sep">›</span>' : ''}
        ${last ? `<span>${c.label}</span>` : `<a href="${c.href}">${c.label}</a>`}
      </li>`;
    }).join('');
    return `<div class="breadcrumb-bar"><div class="container"><ol class="breadcrumb-list">${items}</ol></div></div>`;
  }

  // ─── FOOTER ─────────────────────────────────────────────
  function footer() {
    return `
    <footer class="site-footer">
      <div class="container">
        <div class="footer-grid">
          <div class="footer-brand-col">
            <div class="footer-brand-name">Deal<em>India</em></div>
            <p class="footer-tagline">Udaipur's most trusted electronics retailer. Expert advice by Manoj Ji, genuine products, hassle-free service since 2010.</p>
            <div class="footer-socials">
              <a href="#" class="footer-social-btn" title="Facebook"><i class="bi bi-facebook"></i></a>
              <a href="#" class="footer-social-btn" title="Instagram"><i class="bi bi-instagram"></i></a>
              <a href="#" class="footer-social-btn" title="YouTube"><i class="bi bi-youtube"></i></a>
              <a href="https://wa.me/919876543210" target="_blank" class="footer-social-btn" title="WhatsApp"><i class="bi bi-whatsapp"></i></a>
            </div>
          </div>

          <div>
            <div class="footer-col-title">Pages</div>
            <ul class="footer-links">
              <li><a href="index.html" class="footer-link">Home</a></li>
              <li><a href="category.html" class="footer-link">All Categories</a></li>
              <li><a href="brand-detail.html" class="footer-link">Brand Directory</a></li>
              <li><a href="compare.html" class="footer-link">Compare Products</a></li>
              <li><a href="expert-salah.html" class="footer-link">Manoj Ji Ki Salah</a></li>
              <li><a href="rewards.html" class="footer-link">Reward Points</a></li>
              <li><a href="technicians.html" class="footer-link">Call Technicians</a></li>
              <li><a href="faqs.html" class="footer-link">General FAQs & Help</a></li>
            </ul>
          </div>

          <div>
            <div class="footer-col-title">Categories</div>
            <ul class="footer-links">
              <li><a href="category.html?cat=tv" class="footer-link">Televisions</a></li>
              <li><a href="category.html?cat=ac" class="footer-link">Air Conditioners</a></li>
              <li><a href="category.html?cat=fridge" class="footer-link">Refrigerators</a></li>
              <li><a href="category.html?cat=wm" class="footer-link">Washing Machines</a></li>
              <li><a href="category.html?cat=microwave" class="footer-link">Microwaves</a></li>
              <li><a href="category.html?cat=geyser" class="footer-link">Geysers</a></li>
            </ul>
          </div>

          <div>
            <div class="footer-col-title">Contact Us</div>
            <div class="footer-contact">
              <div class="footer-contact-item"><i class="bi bi-geo-alt-fill"></i><span>123, Main Market, Udaipur, Rajasthan 313001</span></div>
              <div class="footer-contact-item"><i class="bi bi-telephone-fill"></i><span>+91 98765 43210</span></div>
              <div class="footer-contact-item"><i class="bi bi-envelope-fill"></i><span>hello@dealindia.in</span></div>
              <div class="footer-contact-item"><i class="bi bi-clock-fill"></i><span>Mon – Sat: 10 AM – 8 PM</span></div>
            </div>
          </div>
        </div>

        <div class="footer-bottom">
          <span>© 2026 Deal India. All rights reserved. Powered by Taldar Tech Consultancy.</span>
          <span>GST: 08AAAAA0000A1ZA</span>
        </div>
      </div>
    </footer>
    <a href="https://wa.me/919876543210" class="wa-float" target="_blank" title="Chat on WhatsApp">
      <i class="bi bi-whatsapp"></i>
    </a>`;
  }

  // ─── TOAST CONTAINER ────────────────────────────────────
  function toastContainer() {
    return '<div class="toast-wrap" id="toastWrap"></div>';
  }

  // ─── INIT ────────────────────────────────────────────────
  function init() {
    const hEl = document.getElementById('site-header');
    const fEl = document.getElementById('site-footer');
    if (hEl) hEl.innerHTML = header() + navbar() + breadcrumb();
    if (fEl) fEl.innerHTML = footer() + toastContainer();

    // Sticky header shadow
    const hd = document.getElementById('siteHeaderEl');
    if (hd) {
      window.addEventListener('scroll', () => {
        hd.classList.toggle('scrolled', window.scrollY > 8);
      }, { passive: true });
    }

    // Search overlay
    _initSearch();

    // Account dropdown — close on item click
    _initAccountDropdown();

    // Cart counts
    if (window.DI && DI.Cart) DI.Cart.refresh();
  }

  // ─── ACCOUNT DROPDOWN ───────────────────────────────────
  function _initAccountDropdown() {
    // Blur the clicked item immediately so :focus-within is released
    // and the dropdown doesn't stay open after navigation
    document.addEventListener('click', (e) => {
      const item = e.target.closest('.account-dropdown-item');
      if (item) {
        item.blur();
        const wrap = item.closest('.header-action-dropdown-wrap, .topbar-dropdown-wrap, .nav-item-dropdown-wrap');
        if (wrap) wrap.blur();
        document.activeElement && document.activeElement.blur();
      }
    });
  }

  // ─── SEARCH ─────────────────────────────────────────────
  const _RECENT_KEY = 'di_recent_searches';

  const _CAT_KEYWORDS = {
    tv: ['tv', 'television', 'televisions', 'smart tv', 'oled', 'qled', '4k'],
    ac: ['ac', 'air conditioner', 'air conditioning', 'aircon', 'split ac', 'window ac', 'inverter ac'],
    fridge: ['fridge', 'refrigerator', 'refrigerators', 'freezer', 'double door'],
    wm: ['washing machine', 'washer', 'wm', 'front load', 'top load', 'semi automatic'],
    microwave: ['microwave', 'oven', 'convection', 'microwave oven'],
    geyser: ['geyser', 'water heater', 'heater', 'instant geyser'],
  };

  function _getRecent() {
    try { return JSON.parse(localStorage.getItem(_RECENT_KEY)) || []; } catch (e) { return []; }
  }

  function _saveRecent(q) {
    if (!q || !q.trim()) return;
    let list = _getRecent().filter(x => x.toLowerCase() !== q.trim().toLowerCase());
    list.unshift(q.trim());
    localStorage.setItem(_RECENT_KEY, JSON.stringify(list.slice(0, 5)));
  }

  function _doSmartNavigate(q) {
    const ql = q.trim();
    if (!ql) return;
    _saveRecent(ql);
    window.location.href = `category.html?q=${encodeURIComponent(ql)}`;
  }

  function _buildSearchDropdown(q, dd, input) {
    const ql = q.toLowerCase().trim();

    // ── Empty input: show recent searches ──
    if (!ql) {
      const recent = _getRecent();
      if (!recent.length) { dd.classList.add('hidden'); return; }
      dd.innerHTML = `
        <div class="search-dd-header">
          <span class="search-dd-label" style="padding:0">Recent Searches</span>
          <button class="search-dd-clear-btn" id="searchClearBtn">Clear all</button>
        </div>
        ${recent.map(r => `
          <a href="#" class="search-dd-item search-dd-recent-item" data-q="${r.replace(/"/g, '&quot;')}">
            <i class="bi bi-clock-history search-dd-recent-icon"></i>
            <span class="search-dd-name">${r}</span>
            <i class="bi bi-arrow-up-left search-dd-recent-fill"></i>
          </a>
        `).join('')}
      `;
      dd.classList.remove('hidden');

      document.getElementById('searchClearBtn')?.addEventListener('click', (e) => {
        e.preventDefault(); e.stopPropagation();
        localStorage.removeItem(_RECENT_KEY);
        dd.classList.add('hidden');
      });
      dd.querySelectorAll('.search-dd-recent-item').forEach(el => {
        el.addEventListener('click', (e) => {
          e.preventDefault();
          input.value = el.dataset.q;
          _doSmartNavigate(el.dataset.q);
        });
      });
      return;
    }

    // ── Live search: match categories / brands / products ──
    const matchedCats = DI.categories.filter(c => {
      const kws = _CAT_KEYWORDS[c.id] || [];
      return c.name.toLowerCase().includes(ql) || kws.some(kw => kw.includes(ql) || ql.includes(kw));
    }).slice(0, 2);

    const matchedBrands = DI.brands.filter(b =>
      b.name.toLowerCase().includes(ql) || b.id.includes(ql)
    ).slice(0, 2);

    const matchedProducts = DI.products.filter(p =>
      p.name.toLowerCase().includes(ql) ||
      p.brand.toLowerCase().includes(ql) ||
      p.categoryName.toLowerCase().includes(ql)
    ).slice(0, 4);

    if (!matchedCats.length && !matchedBrands.length && !matchedProducts.length) {
      dd.classList.add('hidden'); return;
    }

    let html = '';

    if (matchedCats.length) {
      html += `<div class="search-dd-label">Categories</div>`;
      html += matchedCats.map(c => `
        <a href="category.html?cat=${c.id}" class="search-dd-item">
          <span class="search-dd-cat-icon">${c.icon}</span>
          <div class="search-dd-meta">
            <div class="search-dd-name">${c.name}</div>
            <div class="search-dd-price">${c.count} products</div>
          </div>
          <i class="bi bi-chevron-right search-dd-arrow"></i>
        </a>
      `).join('');
    }

    if (matchedBrands.length) {
      html += `<div class="search-dd-label">Brands</div>`;
      html += matchedBrands.map(b => `
        <a href="brand-detail.html?brand=${b.id}" class="search-dd-item">
          <span class="search-dd-brand-dot" style="background:${b.color}"></span>
          <div class="search-dd-meta">
            <div class="search-dd-name">${b.name}</div>
            <div class="search-dd-price">${b.products} products · ${b.country}</div>
          </div>
          <i class="bi bi-chevron-right search-dd-arrow"></i>
        </a>
      `).join('');
    }

    if (matchedProducts.length) {
      html += `<div class="search-dd-label">Products</div>`;
      html += matchedProducts.map(p => `
        <a href="product-detail.html?id=${p.id}" class="search-dd-item">
          <img src="${p.image}" class="search-dd-img" alt="${p.name}" />
          <div class="search-dd-meta">
            <div class="search-dd-name">${p.name}</div>
            <div class="search-dd-price">${DI.formatPrice(p.price)}</div>
          </div>
        </a>
      `).join('');
    }

    dd.innerHTML = html;
    dd.classList.remove('hidden');
  }

  function _initSearch() {
    const input = document.getElementById('headerSearchInput');
    const dropdown = document.getElementById('searchDropdown');
    if (!input || !dropdown) return;

    let timer;

    input.addEventListener('input', () => {
      clearTimeout(timer);
      timer = setTimeout(() => _buildSearchDropdown(input.value.trim(), dropdown, input), 180);
    });

    input.addEventListener('focus', () => {
      _buildSearchDropdown(input.value.trim(), dropdown, input);
    });

    document.addEventListener('click', (e) => {
      if (!e.target.closest('#headerSearchWrap')) dropdown.classList.add('hidden');
    });

    // Save recent when navigating via dropdown link click
    dropdown.addEventListener('click', (e) => {
      const link = e.target.closest('a[href]:not([href="#"])');
      if (link && input.value.trim()) _saveRecent(input.value.trim());
    });

    document.getElementById('headerSearchBtn').addEventListener('click', () => {
      const q = input.value.trim();
      if (q) _doSmartNavigate(q);
    });

    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const q = input.value.trim();
        if (q) _doSmartNavigate(q);
      }
    });

    // Start typewriter on placeholder
    _initTypewriter(input);
  }

  // ─── TYPEWRITER PLACEHOLDER ──────────────────────────────
  function _initTypewriter(input) {
    const phrases = [
      'Search for TVs, ACs, Refrigerators…',
      'Try "Samsung 65 inch TV"',
      'Try "LG Inverter AC"',
      'Try "Whirlpool Double Door Fridge"',
      'Try "Front Load Washing Machine"',
      'Try "Daikin Split AC 1.5 Ton"',
      'Try "Apple iPhone 17"',
      'Try "Sony 4K Smart TV"',
    ];

    let phraseIdx = 0;
    let charIdx = 0;
    let isDeleting = false;
    let twTimer = null;
    let paused = false;

    function tick() {
      if (paused) return;
      const phrase = phrases[phraseIdx];

      if (isDeleting) {
        charIdx--;
        input.placeholder = phrase.substring(0, charIdx);
        if (charIdx === 0) {
          isDeleting = false;
          phraseIdx = (phraseIdx + 1) % phrases.length;
          twTimer = setTimeout(tick, 420);
          return;
        }
        twTimer = setTimeout(tick, 35);
      } else {
        charIdx++;
        input.placeholder = phrase.substring(0, charIdx);
        if (charIdx === phrase.length) {
          isDeleting = true;
          twTimer = setTimeout(tick, 1800);
          return;
        }
        twTimer = setTimeout(tick, 70);
      }
    }

    // Pause on focus — show clean placeholder
    input.addEventListener('focus', () => {
      paused = true;
      clearTimeout(twTimer);
      input.placeholder = 'Search for products…';
    });

    // Resume on blur only if field is still empty
    input.addEventListener('blur', () => {
      if (!input.value.trim()) {
        paused = false;
        twTimer = setTimeout(tick, 800);
      }
    });

    // Kick off after a short delay on page load
    twTimer = setTimeout(tick, 1200);
  }

  return { init, refresh: () => DI.Cart && DI.Cart.refresh() };
})();

// ─── BOOT ────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', DI.Layout.init);
