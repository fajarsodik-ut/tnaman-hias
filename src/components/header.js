import { getCartCount } from '../utils/cart.js';

export function renderHeader() {
    const count = getCartCount();
    return `
    <header class="header" id="main-header">
      <div class="header__inner">
        <a class="header__logo" data-link="#/">
          <span class="header__logo-icon">🌵</span>
          <span>Kaktus Hias</span>
        </a>

        <nav class="header__nav" id="main-nav">
          <a class="header__nav-link" data-link="#/" data-page="home">Beranda</a>
          <a class="header__nav-link" data-link="#/catalog" data-page="catalog">Katalog</a>
          <a class="header__nav-link" data-link="#/about" data-page="about">Tentang</a>
        </nav>

        <div class="header__actions">
          <button class="header__cart-btn" id="cart-toggle-btn" aria-label="Buka keranjang">
            🛒
            <span class="header__cart-badge" id="cart-badge" style="display:${count > 0 ? 'flex' : 'none'}">${count}</span>
          </button>
          <button class="header__mobile-toggle" id="mobile-toggle" aria-label="Toggle menu">
            <span></span><span></span><span></span>
          </button>
        </div>
      </div>
    </header>
  `;
}

export function initHeader() {
    const header = document.getElementById('main-header');
    const mobileToggle = document.getElementById('mobile-toggle');
    const nav = document.getElementById('main-nav');
    const cartBtn = document.getElementById('cart-toggle-btn');

    // Scroll effect
    window.addEventListener('scroll', () => {
        header.classList.toggle('scrolled', window.scrollY > 50);
    });

    // Mobile toggle
    mobileToggle?.addEventListener('click', () => {
        nav.classList.toggle('open');
    });

    // Close mobile nav on link click
    nav?.querySelectorAll('.header__nav-link').forEach(link => {
        link.addEventListener('click', () => nav.classList.remove('open'));
    });

    // Cart toggle
    cartBtn?.addEventListener('click', () => {
        document.getElementById('cart-overlay')?.classList.toggle('open');
        document.getElementById('cart-sidebar')?.classList.toggle('open');
    });

    // Update active nav link
    updateActiveNav();
}

export function updateCartBadge() {
    const count = getCartCount();
    const badge = document.getElementById('cart-badge');
    if (badge) {
        badge.textContent = count;
        badge.style.display = count > 0 ? 'flex' : 'none';
    }
}

export function updateActiveNav() {
    const hash = window.location.hash || '#/';
    document.querySelectorAll('.header__nav-link').forEach(link => {
        const linkHash = link.getAttribute('data-link');
        link.classList.toggle('active', hash === linkHash || (hash.startsWith(linkHash) && linkHash !== '#/') || (linkHash === '#/' && hash === '#/'));
    });
}
