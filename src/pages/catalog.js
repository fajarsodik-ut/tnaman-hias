import { products, categories, getProductsByCategory } from '../data/products.js';
import { renderProductCard } from '../components/productCard.js';

let currentCategory = 'all';
let currentSort = 'default';

export function renderCatalog() {
    const filtered = getFilteredProducts();

    return `
    <section class="section" style="padding-top: var(--space-3xl);">
      <div class="container">
        <div class="section-header">
          <div class="section-header__subtitle">Koleksi Kami</div>
          <h2 class="section-header__title">Katalog Kaktus Hias</h2>
          <div class="divider"></div>
          <p class="section-header__desc">Jelajahi seluruh koleksi kaktus hias premium kami. Temukan yang paling pas untuk Anda!</p>
        </div>

        <div class="catalog-filters">
          <div class="catalog-filters__tabs" id="catalog-tabs">
            ${categories.map(c => `
              <button class="catalog-filter-tab ${c.id === currentCategory ? 'active' : ''}" data-category="${c.id}">${c.label}</button>
            `).join('')}
          </div>
          <select class="catalog-sort" id="catalog-sort">
            <option value="default" ${currentSort === 'default' ? 'selected' : ''}>Urutkan</option>
            <option value="price-low" ${currentSort === 'price-low' ? 'selected' : ''}>Harga: Rendah → Tinggi</option>
            <option value="price-high" ${currentSort === 'price-high' ? 'selected' : ''}>Harga: Tinggi → Rendah</option>
            <option value="name" ${currentSort === 'name' ? 'selected' : ''}>Nama: A → Z</option>
          </select>
        </div>

        <div class="product-grid" id="catalog-grid">
          ${filtered.map((p, i) => renderProductCard(p, i)).join('')}
        </div>
      </div>
    </section>
  `;
}

function getFilteredProducts() {
    let list = getProductsByCategory(currentCategory);

    switch (currentSort) {
        case 'price-low': list.sort((a, b) => a.price - b.price); break;
        case 'price-high': list.sort((a, b) => b.price - a.price); break;
        case 'name': list.sort((a, b) => a.name.localeCompare(b.name)); break;
    }

    return list;
}

export function initCatalog() {
    // Category tabs
    document.querySelectorAll('.catalog-filter-tab').forEach(tab => {
        tab.addEventListener('click', () => {
            currentCategory = tab.dataset.category;
            updateCatalogGrid();
            document.querySelectorAll('.catalog-filter-tab').forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
        });
    });

    // Sort select
    const sortEl = document.getElementById('catalog-sort');
    sortEl?.addEventListener('change', () => {
        currentSort = sortEl.value;
        updateCatalogGrid();
    });
}

function updateCatalogGrid() {
    const grid = document.getElementById('catalog-grid');
    const filtered = getFilteredProducts();
    if (grid) {
        grid.innerHTML = filtered.map((p, i) => renderProductCard(p, i)).join('');
        // Re-attach add-to-cart events
        window.dispatchEvent(new CustomEvent('page-rendered'));
    }
}
