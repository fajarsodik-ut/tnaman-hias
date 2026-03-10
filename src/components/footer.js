export function renderFooter() {
    return `
    <footer class="footer">
      <div class="container">
        <div class="footer__grid">
          <div class="footer__brand">
            <div class="header__logo" style="margin-bottom: var(--space-sm);">
              <span class="header__logo-icon">🌵</span>
              <span style="color: white;">Kaktus Hias</span>
            </div>
            <p class="footer__brand-desc">
              Toko kaktus hias premium terpercaya. Menyediakan koleksi kaktus berkualitas tinggi untuk mempercantik ruangan dan taman Anda dengan sentuhan alami.
            </p>
          </div>

          <div>
            <h4 class="footer__title">Menu</h4>
            <div class="footer__links">
              <a class="footer__link" data-link="#/">Beranda</a>
              <a class="footer__link" data-link="#/catalog">Katalog</a>
              <a class="footer__link" data-link="#/about">Tentang Kami</a>
              <a class="footer__link" data-link="#/checkout">Checkout</a>
            </div>
          </div>

          <div>
            <h4 class="footer__title">Kategori</h4>
            <div class="footer__links">
              <a class="footer__link" data-link="#/catalog">Kaktus Mini</a>
              <a class="footer__link" data-link="#/catalog">Kaktus Besar</a>
              <a class="footer__link" data-link="#/catalog">Berbunga</a>
              <a class="footer__link" data-link="#/catalog">Langka</a>
            </div>
          </div>

          <div>
            <h4 class="footer__title">Kontak</h4>
            <div class="footer__contact-item">📞 +62 896 373 733</div>
            <div class="footer__contact-item">✉️ katkus@gmail.com</div>
            <div class="footer__contact-item">📍 Indonesia</div>
          </div>
        </div>

        <div class="footer__bottom">
          <span>© 2026 Kaktus Hias. All rights reserved.</span>
          <div class="footer__socials">
            <a class="footer__social-link" href="#" aria-label="Instagram">📷</a>
            <a class="footer__social-link" href="#" aria-label="WhatsApp">💬</a>
            <a class="footer__social-link" href="#" aria-label="Facebook">📘</a>
          </div>
        </div>
      </div>
    </footer>
  `;
}
