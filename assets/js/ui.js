/* ============================================================
   DEAL INDIA — UI.JS
   Toast, accordion, tabs, modal, scroll animations
   ============================================================ */

window.DI = window.DI || {};

// ─── TOAST ─────────────────────────────────────────────────
DI.UI = {
  toast(msg, type = 'default', duration = 3000) {
    const wrap = document.getElementById('toastWrap');
    if (!wrap) return;
    const t = document.createElement('div');
    t.className = `toast${type !== 'default' ? ' ' + type : ''}`;
    t.innerHTML = msg;
    wrap.appendChild(t);
    setTimeout(() => { t.style.opacity = '0'; t.style.transform = 'translateX(100%)'; t.style.transition = '300ms'; setTimeout(() => t.remove(), 300); }, duration);
  },

  // ─── MODAL ─────────────────────────────────────────────
  openModal(contentHtml, title = '') {
    const overlay = document.createElement('div');
    overlay.className = 'modal-overlay';
    overlay.innerHTML = `
      <div class="modal-box">
        <div class="modal-head">
          <span class="modal-title">${title}</span>
          <button class="modal-close" id="modalCloseBtn"><i class="bi bi-x"></i></button>
        </div>
        <div class="modal-body">${contentHtml}</div>
      </div>`;
    document.body.appendChild(overlay);
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = 'hidden';
    document.body.style.paddingRight = scrollbarWidth + 'px';
    overlay.querySelector('#modalCloseBtn').addEventListener('click', () => DI.UI.closeModal(overlay));
    overlay.addEventListener('click', (e) => { if (e.target === overlay) DI.UI.closeModal(overlay); });
    return overlay;
  },

  closeModal(overlay) {
    if (!overlay) return;
    overlay.style.opacity = '0';
    overlay.style.transition = '200ms';
    setTimeout(() => { overlay.remove(); document.body.style.overflow = ''; document.body.style.paddingRight = ''; }, 200);
  },

  // ─── ACCORDION ─────────────────────────────────────────
  initAccordions(root = document) {
    root.querySelectorAll('.accordion-trigger').forEach(btn => {
      btn.addEventListener('click', () => {
        const body = btn.nextElementSibling;
        const icon = btn.querySelector('.accordion-icon');
        const isOpen = btn.classList.contains('open');
        btn.classList.toggle('open', !isOpen);
        body && body.classList.toggle('open', !isOpen);
      });
    });
  },

  // ─── TABS ───────────────────────────────────────────────
  initTabs(root = document) {
    root.querySelectorAll('.tab-nav').forEach(nav => {
      nav.querySelectorAll('.tab-btn').forEach((btn, i) => {
        btn.addEventListener('click', () => {
          const panel = document.getElementById(btn.dataset.tab);
          nav.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
          document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
          btn.classList.add('active');
          if (panel) panel.classList.add('active');
        });
      });
    });
  },

  // ─── SCROLL REVEAL ─────────────────────────────────────
  initScrollReveal() {
    const els = document.querySelectorAll('[data-reveal]');
    if (!els.length) return;
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          e.target.classList.add('animate-fadeUp');
          obs.unobserve(e.target);
        }
      });
    }, { threshold: 0.1 });
    els.forEach(el => { el.style.opacity = '0'; obs.observe(el); });
  },

  // ─── COUNTDOWN TIMER ───────────────────────────────────
  countdown(el, expiry) {
    if (!el || !expiry) return;
    function tick() {
      const diff = Math.max(0, expiry - Date.now());
      const h = Math.floor(diff / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const s = Math.floor((diff % 60000) / 1000);
      el.textContent = `${String(h).padStart(2,'0')}:${String(m).padStart(2,'0')}:${String(s).padStart(2,'0')}`;
      if (diff > 0) requestAnimationFrame(tick);
    }
    tick();
  },

  // ─── PRODUCT CARD BUILDER ───────────────────────────────
  buildProductCard(p, extraClass = '') {
    const disc = DI.getDiscount(p.price, p.mrp);
    const badge = p.badge
      ? `<span class="badge badge-${p.badgeType}">${p.badge}</span>` : '';
    const wlActive = DI.Cart && DI.Cart.wishlist.has(p.id) ? ' active' : '';
    return `
    <div class="product-card${extraClass ? ' ' + extraClass : ''}">
      <div class="product-card__img-wrap">
        ${badge ? `<div class="product-card__badges">${badge}</div>` : ''}
        <button class="product-card__wl-btn${wlActive}" data-wl-id="${p.id}" onclick="DI.Cart.wishlist.toggle('${p.id}');this.classList.toggle('active');" title="Save">
          <i class="bi bi-heart${wlActive ? '-fill' : ''}"></i>
        </button>
        <img src="${p.image}" alt="${p.name}" class="product-card__img" loading="lazy" />
      </div>
      <div class="product-card__body">
        <div class="product-card__brand">${p.brand}</div>
        <div class="product-card__name">${p.name}</div>
        <div class="product-card__rating">
          <span class="product-card__stars">${DI.getStars(p.rating)}</span>
          <span class="product-card__rating-count">${p.rating} (${p.reviews})</span>
        </div>
        <div class="product-card__price-row">
          <span class="product-card__price">${DI.formatPrice(p.price)}</span>
          <span class="product-card__mrp">${DI.formatPrice(p.mrp)}</span>
          <span class="product-card__off">${disc}% off</span>
        </div>
        <div class="product-card__actions">
          <a href="product-detail.html?id=${p.id}" class="btn btn-outline btn-sm" title="View Details"><i class="bi bi-eye"></i></a>
          <button class="btn btn-primary btn-sm" onclick="DI.Cart.add('${p.id}')" title="Add to Cart"><i class="bi bi-cart-plus"></i></button>
        </div>
      </div>
    </div>`;
  },
};

// ─── BOOT ─────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  DI.UI.initAccordions();
  DI.UI.initTabs();
  DI.UI.initScrollReveal();
});
