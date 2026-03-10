import { products } from '../data/products.js';
import { renderProductCard } from '../components/productCard.js';

export function renderHome() {
    const featured = products.slice(0, 4);

    return `
    <!-- Hero -->
    <section class="hero">
      <div class="hero__bg-pattern"></div>
      <div class="container hero__inner">
        <div class="hero__content animate-fade-in-left">
          <div class="hero__badge">🌵 Premium Kaktus Hias</div>
          <h1 class="hero__title">Hiasi Ruanganmu<br/>dengan <span>Kaktus Cantik</span></h1>
          <p class="hero__desc">Temukan koleksi kaktus hias premium kami — dipilih dengan teliti untuk menghadirkan keindahan alam ke dalam setiap sudut rumah dan kantor Anda.</p>
          <div class="hero__actions">
            <a class="btn btn-accent btn-lg" data-link="#/catalog">Lihat Katalog →</a>
            <a class="btn btn-secondary btn-lg" data-link="#/about" style="border-color: rgba(255,255,255,0.3); color: white;">Tentang Kami</a>
          </div>
          <div class="hero__stats">
            <div>
              <div class="hero__stat-value">500+</div>
              <div class="hero__stat-label">Kaktus Terjual</div>
            </div>
            <div>
              <div class="hero__stat-value">7</div>
              <div class="hero__stat-label">Varietas</div>
            </div>
            <div>
              <div class="hero__stat-value">4.9★</div>
              <div class="hero__stat-label">Rating</div>
            </div>
          </div>
        </div>
        <div class="hero__image-wrapper animate-fade-in-right">
          <div class="hero__image-glow"></div>
          <img class="hero__image" src="/image/kaktus_golden_barrel.png" alt="Kaktus Hias Premium" />
        </div>
      </div>
    </section>

    <!-- Featured Products -->
    <section class="section featured">
      <div class="container">
        <div class="section-header">
          <div class="section-header__subtitle">Koleksi Pilihan</div>
          <h2 class="section-header__title">Kaktus Terpopuler</h2>
          <div class="divider"></div>
          <p class="section-header__desc">Pilihan kaktus hias terbaik yang paling digemari pelanggan kami.</p>
        </div>
        <div class="product-grid">
          ${featured.map((p, i) => renderProductCard(p, i)).join('')}
        </div>
        <div style="text-align: center; margin-top: var(--space-3xl);">
          <a class="btn btn-secondary btn-lg" data-link="#/catalog">Lihat Semua Koleksi →</a>
        </div>
      </div>
    </section>

    <!-- Why Choose Us -->
    <section class="section why-us">
      <div class="container">
        <div class="section-header">
          <div class="section-header__subtitle">Kenapa Kami</div>
          <h2 class="section-header__title">Keunggulan Kaktus Hias</h2>
          <div class="divider"></div>
        </div>
        <div class="why-us__grid">
          <div class="why-us__card animate-fade-in-up delay-1">
            <div class="why-us__card-icon">🌱</div>
            <h4 class="why-us__card-title">Kualitas Premium</h4>
            <p class="why-us__card-desc">Setiap kaktus dipilih dari nursery terbaik dan dirawat dengan penuh kasih sayang.</p>
          </div>
          <div class="why-us__card animate-fade-in-up delay-2">
            <div class="why-us__card-icon">📦</div>
            <h4 class="why-us__card-title">Packaging Aman</h4>
            <p class="why-us__card-desc">Pengemasan khusus agar kaktus sampai dalam kondisi sempurna.</p>
          </div>
          <div class="why-us__card animate-fade-in-up delay-3">
            <div class="why-us__card-icon">🚚</div>
            <h4 class="why-us__card-title">Pengiriman Cepat</h4>
            <p class="why-us__card-desc">Dikirim ke seluruh Indonesia dengan jaminan tanaman sehat.</p>
          </div>
          <div class="why-us__card animate-fade-in-up delay-4">
            <div class="why-us__card-icon">💬</div>
            <h4 class="why-us__card-title">Konsultasi Gratis</h4>
            <p class="why-us__card-desc">Tim kami siap membantu Anda merawat kaktus dengan tips profesional.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Testimonials -->
    <section class="section testimonials">
      <div class="container">
        <div class="section-header">
          <div class="section-header__subtitle">Testimoni</div>
          <h2 class="section-header__title">Kata Pelanggan Kami</h2>
          <div class="divider"></div>
        </div>
        <div class="testimonials__grid">
          <div class="testimonial-card animate-fade-in-up delay-1">
            <div class="testimonial-card__quote">"</div>
            <p class="testimonial-card__text">Kaktusnya cantik banget dan sampai dalam kondisi sempurna! Packaging-nya juga super aman. Pasti order lagi!</p>
            <div class="testimonial-card__author">
              <div class="testimonial-card__avatar">AR</div>
              <div>
                <div class="testimonial-card__name">Aisyah R.</div>
                <div class="testimonial-card__role">Jakarta</div>
              </div>
            </div>
          </div>
          <div class="testimonial-card animate-fade-in-up delay-2">
            <div class="testimonial-card__quote">"</div>
            <p class="testimonial-card__text">Koleksi mini cactusnya super gemes! Cocok banget buat hiasan meja kerja. Teman-teman kantor jadi ikutan order.</p>
            <div class="testimonial-card__author">
              <div class="testimonial-card__avatar">BW</div>
              <div>
                <div class="testimonial-card__name">Budi W.</div>
                <div class="testimonial-card__role">Bandung</div>
              </div>
            </div>
          </div>
          <div class="testimonial-card animate-fade-in-up delay-3">
            <div class="testimonial-card__quote">"</div>
            <p class="testimonial-card__text">Astrophytum-nya rare dan berkualitas! Seller ramah dan responsive. The best place untuk cari kaktus hias premium.</p>
            <div class="testimonial-card__author">
              <div class="testimonial-card__avatar">DS</div>
              <div>
                <div class="testimonial-card__name">Diana S.</div>
                <div class="testimonial-card__role">Surabaya</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Newsletter -->
    <section class="newsletter">
      <div class="container">
        <h2 class="newsletter__title">Dapatkan Update Terbaru</h2>
        <p class="newsletter__desc">Subscribe untuk mendapatkan info koleksi baru dan promo spesial.</p>
        <form class="newsletter__form" onsubmit="event.preventDefault();">
          <input class="newsletter__input form-input" type="email" placeholder="Email Anda..." />
          <button class="btn btn-accent" type="submit">Subscribe</button>
        </form>
      </div>
    </section>
  `;
}
