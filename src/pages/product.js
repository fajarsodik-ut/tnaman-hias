import { getProductById, products } from '../data/products.js';
import { formatPrice } from '../utils/formatter.js';
import { renderProductCard } from '../components/productCard.js';

export function renderProduct(id) {
    const product = getProductById(id);

    if (!product) {
        return `
      <section class="section">
        <div class="container" style="text-align: center;">
          <h2>Produk tidak ditemukan</h2>
          <p>Maaf, produk yang Anda cari tidak tersedia.</p>
          <a class="btn btn-primary" data-link="#/catalog" style="margin-top: var(--space-xl);">Kembali ke Katalog</a>
        </div>
      </section>
    `;
    }

    const related = products.filter(p => p.id !== product.id).slice(0, 3);

    return `
    <section class="product-detail">
      <div class="container">
        <div class="breadcrumb">
          <a data-link="#/">Beranda</a>
          <span class="breadcrumb__sep">›</span>
          <a data-link="#/catalog">Katalog</a>
          <span class="breadcrumb__sep">›</span>
          <span>${product.name}</span>
        </div>

        <div class="product-detail__grid">
          <div class="product-detail__image-wrap animate-fade-in-left">
            <img class="product-detail__image" src="${product.image}" alt="${product.name}" />
          </div>
          <div class="product-detail__info animate-fade-in-right">
            <div class="product-detail__category">${product.latinName}</div>
            <h1 class="product-detail__name">${product.name}</h1>
            <div class="product-detail__price">${formatPrice(product.price)}</div>
            <p class="product-detail__desc">${product.description}</p>

            <div class="product-detail__care">
              <h4 class="product-detail__care-title">🌿 Panduan Perawatan</h4>
              <div class="product-detail__care-list">
                ${product.care.map(c => `<div class="product-detail__care-item">${c}</div>`).join('')}
              </div>
            </div>

            <div class="product-detail__actions">
              <div class="quantity-control" id="qty-control">
                <button class="qty-minus">−</button>
                <div class="quantity-control__value" id="qty-value">1</div>
                <button class="qty-plus">+</button>
              </div>
              <button class="btn btn-primary btn-lg add-to-cart-detail-btn" data-product-id="${product.id}">
                🛒 Tambah ke Keranjang
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Related Products -->
    <section class="section" style="background: var(--color-bg-alt);">
      <div class="container">
        <div class="section-header">
          <div class="section-header__subtitle">Rekomendasi</div>
          <h2 class="section-header__title">Produk Lainnya</h2>
          <div class="divider"></div>
        </div>
        <div class="product-grid">
          ${related.map((p, i) => renderProductCard(p, i)).join('')}
        </div>
      </div>
    </section>
  `;
}

export function initProduct() {
    let qty = 1;
    const qtyValue = document.getElementById('qty-value');

    document.querySelector('.qty-minus')?.addEventListener('click', () => {
        if (qty > 1) {
            qty--;
            if (qtyValue) qtyValue.textContent = qty;
        }
    });

    document.querySelector('.qty-plus')?.addEventListener('click', () => {
        qty++;
        if (qtyValue) qtyValue.textContent = qty;
    });

    // Detail page add to cart button
    const detailBtn = document.querySelector('.add-to-cart-detail-btn');
    if (detailBtn) {
        detailBtn.addEventListener('click', () => {
            const productId = parseInt(detailBtn.dataset.productId);
            const product = getProductById(productId);
            if (product) {
                const { addToCart } = window.__cart;
                addToCart(product, qty);
            }
        });
    }
}
