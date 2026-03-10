import { formatPrice } from '../utils/formatter.js';

export function renderProductCard(product, index = 0) {
    return `
    <div class="product-card animate-fade-in-up delay-${(index % 7) + 1}" id="product-card-${product.id}">
      <div class="product-card__image-wrap">
        ${product.badge ? `<span class="product-card__badge">${product.badge}</span>` : ''}
        <img class="product-card__image" src="${product.image}" alt="${product.name}" loading="lazy" />
      </div>
      <div class="product-card__body">
        <div class="product-card__category">${product.latinName}</div>
        <h3 class="product-card__name">${product.name}</h3>
        <div class="product-card__price">${formatPrice(product.price)}</div>
        <div class="product-card__actions">
          <a class="btn btn-secondary btn-sm" data-link="#/product/${product.id}">Detail</a>
          <button class="btn btn-primary btn-sm add-to-cart-btn" data-product-id="${product.id}">🛒 Tambah</button>
        </div>
      </div>
    </div>
  `;
}
