/* ============================================================
   DEAL INDIA — CART
   Cart & Wishlist state management with localStorage
   ============================================================ */

window.DI = window.DI || {};

DI.Cart = (() => {
  const CART_KEY     = 'di_cart';
  const WISHLIST_KEY = 'di_wishlist';
  const COMPARE_KEY  = 'di_compare';

  // ─── CART ──────────────────────────────────────────────
  const getCart = () => {
    try { return JSON.parse(localStorage.getItem(CART_KEY) || '[]'); } catch { return []; }
  };
  const saveCart = (cart) => {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    _updateCounts();
  };

  const addItem = (productId, qty = 1) => {
    const product = DI.getProductById(productId);
    if (!product) return;
    const cart = getCart();
    const existing = cart.find(i => i.id === productId);
    if (existing) {
      existing.qty = Math.min(existing.qty + qty, 10);
    } else {
      cart.push({
        id: product.id, name: product.name, brand: product.brand,
        price: product.price, image: product.image, qty
      });
    }
    saveCart(cart);
    DI.UI.toast(`<i class="bi bi-bag-check-fill"></i> Added to cart`, 'success');
  };

  const removeItem = (productId) => {
    saveCart(getCart().filter(i => i.id !== productId));
  };

  const updateQty = (productId, qty) => {
    const cart = getCart();
    const item = cart.find(i => i.id === productId);
    if (item) { item.qty = Math.max(1, Math.min(qty, 10)); }
    saveCart(cart);
  };

  const getCount = () => getCart().reduce((s, i) => s + i.qty, 0);
  const getTotal = () => getCart().reduce((s, i) => s + i.price * i.qty, 0);
  const clearCart = () => saveCart([]);

  // ─── WISHLIST ───────────────────────────────────────────
  const getWishlist = () => {
    try { return JSON.parse(localStorage.getItem(WISHLIST_KEY) || '[]'); } catch { return []; }
  };
  const saveWishlist = (list) => {
    localStorage.setItem(WISHLIST_KEY, JSON.stringify(list));
    _updateCounts();
  };

  const toggleWishlist = (productId) => {
    const list = getWishlist();
    const idx = list.indexOf(productId);
    if (idx === -1) {
      list.push(productId);
      DI.UI.toast(`<i class="bi bi-heart-fill"></i> Saved to wishlist`, 'success');
    } else {
      list.splice(idx, 1);
      DI.UI.toast(`<i class="bi bi-heart"></i> Removed from saved`);
    }
    saveWishlist(list);
    return idx === -1;
  };

  const isInWishlist = (productId) => getWishlist().includes(productId);

  // ─── COMPARE ────────────────────────────────────────────
  const getCompare = () => {
    try { return JSON.parse(localStorage.getItem(COMPARE_KEY) || '[]'); } catch { return []; }
  };
  const saveCompare = (list) => localStorage.setItem(COMPARE_KEY, JSON.stringify(list));

  const clearCompare = () => saveCompare([]);

  const getCompareCategory = () => {
    const list = getCompare();
    if (!list.length) return null;
    const p = DI.getProductById(list[0]);
    return p ? p.category : null;
  };

  const toggleCompare = (productId, silent = false) => {
    const list = getCompare();
    const idx = list.indexOf(productId);
    if (idx === -1) {
      if (list.length >= 3) {
        if (!silent) DI.UI.toast(`<i class="bi bi-info-circle"></i> Max 3 products to compare`, 'danger');
        return false;
      }
      if (list.length > 0) {
        const firstProd = DI.getProductById(list[0]);
        const newProd = DI.getProductById(productId);
        if (firstProd && newProd && firstProd.category !== newProd.category) {
          const cat1 = firstProd.categoryName || firstProd.category;
          const cat2 = newProd.categoryName || newProd.category;
          if (!silent) DI.UI.toast(`<i class="bi bi-exclamation-triangle-fill"></i> Cannot compare! Product 1 (${cat1}) and Product 2 (${cat2}) belong to different categories.`, 'danger');
          return false;
        }
      }
      list.push(productId);
      if (!silent) DI.UI.toast(`<i class="bi bi-arrow-left-right"></i> Added to compare`);
    } else {
      list.splice(idx, 1);
      if (!silent) DI.UI.toast(`<i class="bi bi-x-circle"></i> Removed from compare`);
    }
    saveCompare(list);
    return true;
  };

  const isInCompare = (productId) => getCompare().includes(productId);

  // ─── INTERNAL ───────────────────────────────────────────
  const _updateCounts = () => {
    const cartEl = document.getElementById('cart-count');
    if (cartEl) {
      const n = getCount();
      cartEl.textContent = n;
      cartEl.classList.toggle('hidden', n === 0);
    }
    const wlEl = document.getElementById('wishlist-count');
    if (wlEl) {
      const n = getWishlist().length;
      wlEl.textContent = n;
      wlEl.classList.toggle('hidden', n === 0);
    }
    // sync wishlist button states
    document.querySelectorAll('[data-wl-id]').forEach(btn => {
      btn.classList.toggle('active', isInWishlist(btn.dataset.wlId));
    });
  };

  return {
    get: getCart, add: addItem, remove: removeItem,
    updateQty, getCount, getTotal, clear: clearCart,
    wishlist: { get: getWishlist, toggle: toggleWishlist, has: isInWishlist },
    compare:  { get: getCompare,  toggle: toggleCompare,  has: isInCompare, clear: clearCompare, getCategory: getCompareCategory },
    refresh: _updateCounts,
  };
})();
