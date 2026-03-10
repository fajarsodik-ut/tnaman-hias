import './styles/index.css';
import { matchRoute } from './router.js';
import { renderHeader, initHeader, updateCartBadge, updateActiveNav } from './components/header.js';
import { renderFooter } from './components/footer.js';
import { renderCartSidebar, initCartSidebar, refreshCartSidebar } from './components/cartSidebar.js';
import { showToast } from './components/toast.js';
import { products } from './data/products.js';
import { addToCart } from './utils/cart.js';

// Expose cart functions for product detail page
window.__cart = { addToCart: handleAddToCart };

const app = document.getElementById('app');

function handleAddToCart(product, quantity = 1) {
    addToCart(product, quantity);
    updateCartBadge();
    refreshCartSidebar();
    showToast(`${product.name} ditambahkan ke keranjang!`, 'success');
}

function navigate() {
    const { route, params } = matchRoute(window.location.hash);

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'instant' });

    // Render layout
    app.innerHTML = `
    ${renderHeader()}
    ${renderCartSidebar()}
    <main class="main-content">
      ${route.render(params)}
    </main>
    ${renderFooter()}
  `;

    // Init components
    initHeader();
    initCartSidebar();
    if (route.init) route.init();

    // Handle nav links
    attachLinkHandlers();
    attachAddToCartHandlers();

    // Update active nav
    updateActiveNav();
}

function attachLinkHandlers() {
    document.querySelectorAll('[data-link]').forEach(el => {
        el.addEventListener('click', (e) => {
            e.preventDefault();
            const hash = el.getAttribute('data-link');
            window.location.hash = hash;
        });
    });
}

function attachAddToCartHandlers() {
    document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const id = parseInt(btn.dataset.productId);
            const product = products.find(p => p.id === id);
            if (product) handleAddToCart(product);
        });
    });
}

// Listen for cart updates to refresh UI
window.addEventListener('cart-updated', () => {
    updateCartBadge();
    refreshCartSidebar();
});

// Listen for page-rendered to re-attach events (e.g., after filter)
window.addEventListener('page-rendered', () => {
    attachLinkHandlers();
    attachAddToCartHandlers();
});

// Router
window.addEventListener('hashchange', navigate);

// Initial render
if (!window.location.hash) {
    window.location.hash = '#/';
} else {
    navigate();
}
