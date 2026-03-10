import { getCart, removeFromCart, updateQuantity, getCartTotal } from '../utils/cart.js';
import { formatPrice } from '../utils/formatter.js';

export function renderCartSidebar() {
    return `
    <div class="cart-overlay" id="cart-overlay"></div>
    <aside class="cart-sidebar" id="cart-sidebar">
      <div class="cart-sidebar__header">
        <h3 class="cart-sidebar__title">🛒 Keranjang</h3>
        <button class="cart-sidebar__close" id="cart-close-btn">✕</button>
      </div>
      <div class="cart-sidebar__items" id="cart-items-container">
        ${renderCartItems()}
      </div>
      <div class="cart-sidebar__footer" id="cart-footer">
        ${renderCartFooter()}
      </div>
    </aside>
  `;
}

function renderCartItems() {
    const cart = getCart();
    if (cart.length === 0) {
        return `
      <div class="cart-sidebar__empty">
        <div class="cart-sidebar__empty-icon">🌵</div>
        <p>Keranjang kosong</p>
        <p style="font-size: var(--fs-xs);">Yuk mulai belanja kaktus!</p>
      </div>
    `;
    }

    return cart.map(item => `
    <div class="cart-item" data-item-id="${item.id}">
      <img class="cart-item__image" src="${item.image}" alt="${item.name}" />
      <div class="cart-item__info">
        <div class="cart-item__name">${item.name}</div>
        <div class="cart-item__price">${formatPrice(item.price)}</div>
        <div class="cart-item__controls">
          <button class="cart-item__qty-btn cart-qty-minus" data-id="${item.id}">−</button>
          <span class="cart-item__qty">${item.quantity}</span>
          <button class="cart-item__qty-btn cart-qty-plus" data-id="${item.id}">+</button>
          <button class="cart-item__remove cart-remove-btn" data-id="${item.id}">🗑️</button>
        </div>
      </div>
    </div>
  `).join('');
}

function renderCartFooter() {
    const cart = getCart();
    const total = getCartTotal();

    if (cart.length === 0) {
        return `
      <button class="btn btn-primary cart-sidebar__checkout-btn" disabled>Checkout</button>
    `;
    }

    return `
    <div class="cart-sidebar__total">
      <span class="cart-sidebar__total-label">Total</span>
      <span class="cart-sidebar__total-value">${formatPrice(total)}</span>
    </div>
    <a class="btn btn-primary cart-sidebar__checkout-btn" data-link="#/checkout" id="cart-checkout-btn">Checkout →</a>
  `;
}

export function refreshCartSidebar() {
    const container = document.getElementById('cart-items-container');
    const footer = document.getElementById('cart-footer');
    if (container) container.innerHTML = renderCartItems();
    if (footer) footer.innerHTML = renderCartFooter();
    initCartEvents();
}

export function initCartSidebar() {
    const overlay = document.getElementById('cart-overlay');
    const closeBtn = document.getElementById('cart-close-btn');
    const sidebar = document.getElementById('cart-sidebar');

    function closeCart() {
        overlay?.classList.remove('open');
        sidebar?.classList.remove('open');
    }

    overlay?.addEventListener('click', closeCart);
    closeBtn?.addEventListener('click', closeCart);

    // Checkout button closes cart
    const checkoutBtn = document.getElementById('cart-checkout-btn');
    checkoutBtn?.addEventListener('click', closeCart);

    initCartEvents();
}

function initCartEvents() {
    document.querySelectorAll('.cart-qty-minus').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = parseInt(btn.dataset.id);
            const cart = getCart();
            const item = cart.find(i => i.id === id);
            if (item && item.quantity > 1) {
                updateQuantity(id, item.quantity - 1);
            } else {
                removeFromCart(id);
            }
        });
    });

    document.querySelectorAll('.cart-qty-plus').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = parseInt(btn.dataset.id);
            const cart = getCart();
            const item = cart.find(i => i.id === id);
            if (item) updateQuantity(id, item.quantity + 1);
        });
    });

    document.querySelectorAll('.cart-remove-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            removeFromCart(parseInt(btn.dataset.id));
        });
    });
}
