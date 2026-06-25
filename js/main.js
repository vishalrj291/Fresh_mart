
// =============================================
// FreshMart — Shared UI Utilities
// =============================================

// ---- Active nav link ----
function setActiveNav() {
  const page = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.remove('active');
    const href = link.getAttribute('href') || '';
    if (href === page || (page === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });
}

// ---- Render star rating ----
function renderStars(rating) {
  const full  = Math.floor(rating);
  const half  = rating % 1 >= 0.5 ? 1 : 0;
  const empty = 5 - full - half;
  return `${'<i class="fas fa-star"></i>'.repeat(full)}${'<i class="fas fa-star-half-alt"></i>'.repeat(half)}${'<i class="far fa-star"></i>'.repeat(empty)}`;
}

// ---- Render a product card ----
function renderProductCard(product, containerEl) {
  const discount = getDiscount(product.price, product.mrp);
  const card = document.createElement('div');
  card.className = 'product-card';
  card.innerHTML = `
    ${product.badge ? `<span class="product-badge">${product.badge}</span>` : ''}
    ${discount > 0 ? `<span class="discount-badge">${discount}% OFF</span>` : ''}
    <a href="product.html?id=${product.id}" class="product-img-link">
      <img src="${product.image}" alt="${product.name}" loading="lazy" onerror="this.src='https://placehold.co/300x300/e8f5e9/28a745?text=Product'">
    </a>
    <div class="product-info">
      <a href="product.html?id=${product.id}" class="product-name">${product.name}</a>
      <div class="product-unit">${product.unit}</div>
      <div class="product-rating">
        <span class="stars">${renderStars(product.rating)}</span>
        <span class="review-count">(${product.reviews})</span>
      </div>
      <div class="product-price-row">
        <span class="product-price">₹${product.price}</span>
        ${product.mrp > product.price ? `<span class="product-mrp">₹${product.mrp}</span>` : ''}
      </div>
      <button class="btn-add-cart" onclick="handleAddToCart(${product.id}, this)" id="add-btn-${product.id}">
        <i class="fas fa-shopping-cart"></i> Add to Cart
      </button>
    </div>
  `;
  if (containerEl) containerEl.appendChild(card);
  return card;
}

// ---- Handle add to cart with qty management ----
function handleAddToCart(productId, btn) {
  Cart.addItem(productId);
  btn.innerHTML = `<i class="fas fa-check"></i> Added!`;
  btn.classList.add('added');
  setTimeout(() => {
    btn.innerHTML = `<i class="fas fa-shopping-cart"></i> Add to Cart`;
    btn.classList.remove('added');
  }, 1500);
}

// ---- Search ----
function initSearch() {
  const searchForms = document.querySelectorAll('.search-form');
  searchForms.forEach(form => {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const q = form.querySelector('.search-input').value.trim();
      if (q) window.location.href = `shop.html?search=${encodeURIComponent(q)}`;
    });
  });
}

// ---- Mobile menu toggle ----
function initMobileMenu() {
  const toggle = document.getElementById('mobile-menu-toggle');
  const navMenu = document.getElementById('main-nav-menu');
  if (toggle && navMenu) {
    toggle.addEventListener('click', () => {
      navMenu.classList.toggle('open');
      toggle.classList.toggle('open');
    });
  }
}

// ---- Sticky header ----
function initStickyHeader() {
  const header = document.getElementById('site-header');
  if (!header) return;
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 60);
  });
}

// ---- Scroll animations ----
function initScrollAnimations() {
  const els = document.querySelectorAll('.animate-on-scroll');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });
  els.forEach(el => observer.observe(el));
}

// ---- Init on every page ----
document.addEventListener('DOMContentLoaded', () => {
  setActiveNav();
  initSearch();
  initMobileMenu();
  initStickyHeader();
  initScrollAnimations();
  Cart.updateCartBadge();
});
