
// =============================================
// FreshMart — Cart Management
// =============================================

const Cart = (() => {
  const CART_KEY = 'freshmart_cart';

  function getCart() {
    return JSON.parse(localStorage.getItem(CART_KEY) || '[]');
  }

  function saveCart(cart) {
    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    updateCartBadge();
    document.dispatchEvent(new CustomEvent('cartUpdated', { detail: cart }));
  }

  function addItem(productId, qty = 1) {
    const cart = getCart();
    const existing = cart.find(i => i.id === productId);
    if (existing) {
      existing.qty += qty;
    } else {
      const product = getProductById(productId);
      if (!product) return;
      cart.push({ id: product.id, name: product.name, price: product.price, mrp: product.mrp, image: product.image, unit: product.unit, qty });
    }
    saveCart(cart);
    showCartToast();
  }

  function removeItem(productId) {
    const cart = getCart().filter(i => i.id !== productId);
    saveCart(cart);
  }

  function updateQty(productId, qty) {
    const cart = getCart();
    const item = cart.find(i => i.id === productId);
    if (item) {
      item.qty = Math.max(1, qty);
      saveCart(cart);
    }
  }

  function clearCart() {
    saveCart([]);
  }

  function getCount() {
    return getCart().reduce((sum, i) => sum + i.qty, 0);
  }

  function getSubtotal() {
    return getCart().reduce((sum, i) => sum + i.price * i.qty, 0);
  }

  function getDelivery() {
    const subtotal = getSubtotal();
    return subtotal >= 499 ? 0 : 49;
  }

  function getTotal() {
    return getSubtotal() + getDelivery();
  }

  function updateCartBadge() {
    const count = getCount();
    document.querySelectorAll('.cart-badge').forEach(el => {
      el.textContent = count;
      el.style.display = count > 0 ? 'flex' : 'none';
    });
  }

  function showCartToast() {
    let toast = document.getElementById('cart-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'cart-toast';
      toast.className = 'cart-toast';
      toast.innerHTML = '<i class="fas fa-check-circle"></i> Added to cart!';
      document.body.appendChild(toast);
    }
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2000);
  }

  return { getCart, addItem, removeItem, updateQty, clearCart, getCount, getSubtotal, getDelivery, getTotal, updateCartBadge };
})();
