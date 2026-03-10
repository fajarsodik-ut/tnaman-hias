export function renderAbout() {
    return `
    <!-- About Hero -->
    <section class="about-hero">
      <div class="container">
        <h1 class="about-hero__title animate-fade-in-up">Tentang Kaktus Hias</h1>
        <p class="about-hero__desc animate-fade-in-up delay-1">Kami hadir untuk membawa keindahan alam ke dalam kehidupan Anda melalui koleksi kaktus hias premium.</p>
      </div>
    </section>

    <!-- Brand Story -->
    <section class="about-section">
      <div class="container">
        <div class="about-section__grid">
          <img class="about-section__image animate-fade-in-left" src="/image/kaktus_mini_collection.png" alt="Koleksi Kaktus Hias" />
          <div class="animate-fade-in-right">
            <div class="section-header__subtitle" style="text-align: left;">Cerita Kami</div>
            <h2 class="about-section__title">Dari Hobi Menjadi Passion</h2>
            <p class="about-section__text">
              Kaktus Hias dimulai dari kecintaan sederhana terhadap tanaman hias, khususnya kaktus. Kami percaya bahwa setiap kaktus memiliki keindahan uniknya sendiri — dari bentuk yang eksotis hingga bunga yang memukau.
            </p>
            <p class="about-section__text">
              Kini, kami menyediakan koleksi kaktus hias premium yang dipilih dengan teliti dari nursery terbaik di Indonesia. Setiap tanaman kami rawat dengan standar tinggi sebelum sampai ke tangan Anda, memastikan kualitas terbaik yang layak menghiasi setiap sudut rumah dan kantor.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Values -->
    <section class="about-values">
      <div class="container">
        <div class="section-header">
          <div class="section-header__subtitle">Nilai Kami</div>
          <h2 class="section-header__title">Apa yang Membuat Kami Berbeda</h2>
          <div class="divider"></div>
        </div>
        <div class="about-values__grid">
          <div class="about-value-card animate-fade-in-up delay-1">
            <div class="about-value-card__icon">🌿</div>
            <h4 class="about-value-card__title">Organik & Natural</h4>
            <p class="about-value-card__desc">Semua kaktus kami tumbuh secara natural tanpa bahan kimia berbahaya. Aman untuk keluarga dan lingkungan.</p>
          </div>
          <div class="about-value-card animate-fade-in-up delay-2">
            <div class="about-value-card__icon">🤝</div>
            <h4 class="about-value-card__title">Layanan Personal</h4>
            <p class="about-value-card__desc">Kami memberikan konsultasi gratis dan panduan perawatan untuk setiap pembelian. Kepuasan Anda prioritas kami.</p>
          </div>
          <div class="about-value-card animate-fade-in-up delay-3">
            <div class="about-value-card__icon">♻️</div>
            <h4 class="about-value-card__title">Ramah Lingkungan</h4>
            <p class="about-value-card__desc">Kemasan kami menggunakan material ramah lingkungan dan dapat didaur ulang. Go green bersama kami!</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Contact -->
    <section class="contact-section">
      <div class="container">
        <div class="section-header">
          <div class="section-header__subtitle">Hubungi Kami</div>
          <h2 class="section-header__title">Ada Pertanyaan?</h2>
          <div class="divider"></div>
        </div>
        <div class="contact-section__grid">
          <div>
            <div class="contact-info__item animate-fade-in-left delay-1">
              <div class="contact-info__icon">📞</div>
              <div>
                <div class="contact-info__label">Telepon / WhatsApp</div>
                <div class="contact-info__value">+62 896 373 733</div>
              </div>
            </div>
            <div class="contact-info__item animate-fade-in-left delay-2">
              <div class="contact-info__icon">✉️</div>
              <div>
                <div class="contact-info__label">Email</div>
                <div class="contact-info__value">katkus@gmail.com</div>
              </div>
            </div>
            <div class="contact-info__item animate-fade-in-left delay-3">
              <div class="contact-info__icon">⏰</div>
              <div>
                <div class="contact-info__label">Jam Operasional</div>
                <div class="contact-info__value">Senin - Sabtu, 08:00 - 17:00 WIB</div>
              </div>
            </div>
            <div class="contact-info__item animate-fade-in-left delay-4">
              <div class="contact-info__icon">📍</div>
              <div>
                <div class="contact-info__label">Lokasi</div>
                <div class="contact-info__value">Indonesia</div>
              </div>
            </div>
          </div>
          <div class="contact-form__card animate-fade-in-right">
            <h3 style="margin-bottom: var(--space-lg);">Kirim Pesan</h3>
            <form id="contact-form" onsubmit="event.preventDefault();">
              <div class="form-group">
                <label class="form-label">Nama</label>
                <input class="form-input" type="text" placeholder="Nama Anda" />
              </div>
              <div class="form-group">
                <label class="form-label">Email</label>
                <input class="form-input" type="email" placeholder="email@example.com" />
              </div>
              <div class="form-group">
                <label class="form-label">Pesan</label>
                <textarea class="form-input" placeholder="Tulis pesan Anda..." ></textarea>
              </div>
              <button class="btn btn-primary" type="submit" style="width: 100%;">Kirim Pesan</button>
            </form>
          </div>
        </div>
      </div>
    </section>
  `;
}
