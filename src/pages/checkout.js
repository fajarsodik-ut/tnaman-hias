import { getCart, getCartTotal, clearCart } from '../utils/cart.js';
import { formatPrice } from '../utils/formatter.js';

export function renderCheckout() {
    const cart = getCart();
    const total = getCartTotal();
    const shipping = total > 300000 ? 0 : 25000;

    if (cart.length === 0) {
        return `
      <section class="section" style="padding-top: var(--space-3xl);">
        <div class="container" style="text-align: center; min-height: 50vh; display: flex; flex-direction: column; align-items: center; justify-content: center;">
          <div style="font-size: 4rem; margin-bottom: var(--space-lg);">🛒</div>
          <h2>Keranjang Anda Kosong</h2>
          <p style="color: var(--color-text-light); margin-top: var(--space-md);">Silakan pilih kaktus favorit Anda terlebih dahulu.</p>
          <a class="btn btn-primary btn-lg" data-link="#/catalog" style="margin-top: var(--space-xl);">Mulai Belanja →</a>
        </div>
      </section>
    `;
    }

    return `
    <section class="checkout">
      <div class="container">
        <div class="breadcrumb">
          <a data-link="#/">Beranda</a>
          <span class="breadcrumb__sep">›</span>
          <span>Checkout</span>
        </div>
        <h1 style="margin-bottom: var(--space-2xl);">Checkout</h1>

        <div class="checkout__grid">
          <div class="checkout__form-card">
            <h3 class="checkout__form-title">📋 Informasi Pengiriman</h3>
            <form id="checkout-form">
              <div class="form-group">
                <label class="form-label">Nama Lengkap *</label>
                <input class="form-input" type="text" id="checkout-name" placeholder="Masukkan nama lengkap" required />
              </div>
              <div class="form-group">
                <label class="form-label">Nomor WhatsApp *</label>
                <input class="form-input" type="tel" id="checkout-phone" placeholder="+62 xxx xxx xxx" required />
              </div>
              <div class="form-group">
                <label class="form-label">Email</label>
                <input class="form-input" type="email" id="checkout-email" placeholder="email@example.com" />
              </div>
              <div class="form-group">
                <label class="form-label">Alamat Lengkap *</label>
                <textarea class="form-input" id="checkout-address" placeholder="Jalan, RT/RW, Kelurahan, Kecamatan, Kota, Kode Pos" required></textarea>
              </div>
              <div class="form-group">
                <label class="form-label">Catatan (Opsional)</label>
                <textarea class="form-input" id="checkout-notes" placeholder="Catatan tambahan untuk pesanan..." style="min-height: 80px;"></textarea>
              </div>
              <button class="btn btn-primary btn-lg" type="submit" style="width: 100%;">Pesan Sekarang via WhatsApp →</button>
            </form>
          </div>

          <div class="checkout__summary">
            <h3 class="checkout__summary-title">🛍️ Ringkasan Pesanan</h3>
            ${cart.map(item => `
              <div class="checkout__summary-item">
                <span class="checkout__summary-item--name">${item.name} × ${item.quantity}</span>
                <span>${formatPrice(item.price * item.quantity)}</span>
              </div>
            `).join('')}
            <hr class="checkout__summary-divider" />
            <div class="checkout__summary-item">
              <span>Subtotal</span>
              <span>${formatPrice(total)}</span>
            </div>
            <div class="checkout__summary-item">
              <span>Ongkir</span>
              <span>${shipping === 0 ? '<span style="color: var(--color-success); font-weight: 600;">GRATIS</span>' : formatPrice(shipping)}</span>
            </div>
            ${total < 300000 ? `<p style="font-size: var(--fs-xs); color: var(--color-text-muted); margin-top: var(--space-sm);">💡 Gratis ongkir untuk pembelian di atas ${formatPrice(300000)}</p>` : ''}
            <hr class="checkout__summary-divider" />
            <div class="checkout__summary-total">
              <span>Total</span>
              <span class="checkout__summary-total-value">${formatPrice(total + shipping)}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

export function initCheckout() {
    const form = document.getElementById('checkout-form');

    form?.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('checkout-name')?.value;
        const phone = document.getElementById('checkout-phone')?.value;
        const address = document.getElementById('checkout-address')?.value;
        const notes = document.getElementById('checkout-notes')?.value;
        const cart = getCart();
        const total = getCartTotal();
        const shipping = total > 300000 ? 0 : 25000;

        // Build WhatsApp message
        let msg = `🌵 *PESANAN BARU - Kaktus Hias*\n\n`;
        msg += `*Nama:* ${name}\n`;
        msg += `*Telepon:* ${phone}\n`;
        msg += `*Alamat:* ${address}\n`;
        if (notes) msg += `*Catatan:* ${notes}\n`;
        msg += `\n*📦 Detail Pesanan:*\n`;
        cart.forEach(item => {
            msg += `• ${item.name} × ${item.quantity} = ${formatPrice(item.price * item.quantity)}\n`;
        });
        msg += `\n*Subtotal:* ${formatPrice(total)}`;
        msg += `\n*Ongkir:* ${shipping === 0 ? 'GRATIS' : formatPrice(shipping)}`;
        msg += `\n*Total:* ${formatPrice(total + shipping)}`;
        msg += `\n\nTerima kasih! 🙏`;

        const waNumber = '62896373733';
        const waUrl = `https://wa.me/${waNumber}?text=${encodeURIComponent(msg)}`;

        // Show success modal
        showOrderSuccess();

        // Open WhatsApp
        setTimeout(() => {
            window.open(waUrl, '_blank');
            clearCart();
        }, 1500);
    });
}

function showOrderSuccess() {
    const modal = document.createElement('div');
    modal.className = 'modal-overlay';
    modal.innerHTML = `
    <div class="modal">
      <div class="modal__icon">🎉</div>
      <h3 class="modal__title">Pesanan Berhasil!</h3>
      <p class="modal__text">Anda akan diarahkan ke WhatsApp untuk konfirmasi pesanan. Terima kasih telah berbelanja di Kaktus Hias!</p>
      <button class="btn btn-primary" onclick="this.closest('.modal-overlay').remove();">OK</button>
    </div>
  `;
    document.body.appendChild(modal);
}
