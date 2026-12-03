// Render kartu katalog dan drag dengan mouse.
(function () {
  'use strict';

  const konfigurasi = window.TIDIPI_KATALOG;
  const deskripsiCadangan = 'Deskripsi produk belum tersedia. Silakan hubungi admin untuk informasi.';

  function escapeHTML(nilai) {
    return String(nilai).replace(/[&<>"']/g, function (karakter) {
      return {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;',
      }[karakter];
    });
  }

  function buatKartu(produk, index) {
    if (!produk || typeof produk !== 'object') {
      console.error('[Katalog] Data produk ke-' + (index + 1) + ' tidak valid.');
      produk = {};
    }

    const nama = typeof produk.name === 'string' && produk.name.trim()
      ? produk.name.trim()
      : 'Produk TIDIPI ' + (index + 1);
    const kategori = typeof produk.category === 'string' && produk.category.trim()
      ? produk.category.trim()
      : 'Produk TIDIPI';
    const deskripsi = typeof produk.description === 'string' && produk.description.trim()
      ? produk.description.trim()
      : deskripsiCadangan;
    const gambar = typeof produk.image === 'string' && produk.image.trim()
      ? produk.image.trim()
      : './assets/images/liberty-miniature.webp';

    const dataLengkap = ['name', 'category', 'description', 'image']
      .every(function (kunci) {
        return typeof produk[kunci] === 'string' && produk[kunci].trim();
      });
    if (!dataLengkap) {
      console.warn('[Katalog] Data produk "' + nama + '" tidak lengkap; memakai teks/gambar cadangan.');
    }

    const templatePesan = konfigurasi && konfigurasi.templatePesanProduk
      ? konfigurasi.templatePesanProduk
      : 'Halo admin TIDIPI, saya tertarik dengan produk {nama}.';
    const nomorWhatsApp = konfigurasi && konfigurasi.nomorWhatsApp
      ? konfigurasi.nomorWhatsApp
      : '6285113138805';
    const labelTombol = konfigurasi && konfigurasi.labelTombol
      ? konfigurasi.labelTombol
      : 'Tanya Harga via WhatsApp';
    const pesan = templatePesan.replace('{nama}', nama);
    const urlWhatsApp = 'https://wa.me/' + encodeURIComponent(nomorWhatsApp)
      + '?text=' + encodeURIComponent(pesan);

    return `
      <article class="catalog-card">
        <div class="catalog-card-content">
          <div class="catalog-card-img">
            <img src="${escapeHTML(gambar)}" alt="${escapeHTML(nama)}" loading="lazy" draggable="false">
            <span class="catalog-card-badge">Siap dicetak</span>
          </div>
          <div class="catalog-card-details">
            <span class="catalog-card-category">${escapeHTML(kategori)}</span>
            <h3>${escapeHTML(nama)}</h3>
            <p>${escapeHTML(deskripsi)}</p>
          </div>
        </div>
        <a class="catalog-card-button" href="${escapeHTML(urlWhatsApp)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHTML(labelTombol)}: ${escapeHTML(nama)}">
          <span>${escapeHTML(labelTombol)}</span>
        </a>
      </article>
    `;
  }

  // Fungsi ini tersedia di window agar mudah dicoba dari Console.
  window.buatKartu = buatKartu;

  function tampilkanKartu() {
    const wadah = document.getElementById('catalog-items');
    if (!wadah) {
      console.error('[Katalog] Elemen #catalog-items tidak ditemukan di index.html.');
      return;
    }

    const daftarProduk = konfigurasi && Array.isArray(konfigurasi.produk)
      ? konfigurasi.produk
      : [];

    if (daftarProduk.length === 0) {
      console.error('[Katalog] Daftar produk kosong atau konfigurasi gagal dimuat.');
      wadah.innerHTML = '<p class="catalog-fallback" role="status">Produk katalog belum tersedia. Silakan hubungi admin TIDIPI.</p>';
      return;
    }

    wadah.innerHTML = daftarProduk.map(buatKartu).join('');
    siapkanGambarKartu(wadah);
  }

  function siapkanGambarKartu(wadah) {
    const daftarGambar = Array.from(wadah.querySelectorAll('.catalog-card-img img'));
    const jumlahKartuAwal = window.innerWidth <= 600 ? 2 : window.innerWidth <= 1200 ? 2 : 4;

    daftarGambar.forEach(function (gambar, index) {
      // Kartu awal langsung dimuat supaya foto yang terlihat tidak menunggu lazy-load.
      gambar.loading = index < jumlahKartuAwal ? 'eager' : 'lazy';
      gambar.decoding = 'async';
      gambar.addEventListener('error', function () {
        if (gambar.dataset.fallbackUsed !== 'true') {
          console.error('[Katalog] Gambar gagal dimuat: ' + gambar.src + '. Memakai gambar cadangan.');
          gambar.dataset.fallbackUsed = 'true';
          gambar.src = './assets/images/liberty-miniature.webp';
          return;
        }

        console.error('[Katalog] Gambar cadangan juga gagal dimuat: ' + gambar.src);
        gambar.hidden = true;
        const pesan = document.createElement('span');
        pesan.className = 'catalog-image-fallback-label';
        pesan.textContent = 'Foto produk belum tersedia';
        gambar.parentElement.append(pesan);
      });
    });
  }

  function aktifkanDragMouse() {
    const wadah = document.getElementById('catalog-items');
    if (!wadah) return;

    const ambangDrag = 5;
    let pointerAktif = null;
    let posisiAwalX = 0;
    let scrollAwal = 0;
    let sedangDrag = false;
    let abaikanKlik = false;

    wadah.addEventListener('pointerdown', function (event) {
      if (event.pointerType !== 'mouse' || event.button !== 0) return;
      pointerAktif = event.pointerId;
      posisiAwalX = event.clientX;
      scrollAwal = wadah.scrollLeft;
      sedangDrag = false;
      wadah.classList.add('is-pointer-down');
    });

    window.addEventListener('pointermove', function (event) {
      if (event.pointerId !== pointerAktif) return;
      const jarak = event.clientX - posisiAwalX;
      if (!sedangDrag && Math.abs(jarak) >= ambangDrag) {
        sedangDrag = true;
        wadah.classList.add('is-dragging');
      }
      if (sedangDrag) {
        event.preventDefault();
        wadah.scrollLeft = scrollAwal - jarak;
      }
    }, { passive: false });

    function akhiriDrag(event) {
      if (event.pointerId !== pointerAktif) return;
      pointerAktif = null;
      wadah.classList.remove('is-pointer-down', 'is-dragging');
      if (sedangDrag) {
        abaikanKlik = true;
        window.setTimeout(function () { abaikanKlik = false; }, 0);
      }
    }

    window.addEventListener('pointerup', akhiriDrag);
    window.addEventListener('pointercancel', akhiriDrag);
    wadah.addEventListener('click', function (event) {
      if (!abaikanKlik) return;
      event.preventDefault();
      event.stopPropagation();
      abaikanKlik = false;
    }, true);
  }

  function aturTombolKonsultasiUmum() {
    const tombol = document.querySelector('[data-general-whatsapp]');
    if (!tombol) {
      console.error('[Katalog] Tombol konsultasi umum tidak ditemukan di index.html.');
      return;
    }

    const nomorWhatsApp = konfigurasi && konfigurasi.nomorWhatsApp
      ? konfigurasi.nomorWhatsApp
      : '6285113138805';
    const templatePesan = konfigurasi && konfigurasi.templatePesanUmum
      ? konfigurasi.templatePesanUmum
      : 'Halo admin TIDIPI, saya ingin konsultasi layanan cetak 3D.';
    const labelTombol = konfigurasi && konfigurasi.labelTombolUmum
      ? konfigurasi.labelTombolUmum
      : 'Konsultasi gratis melalui WhatsApp';

    tombol.href = 'https://wa.me/' + encodeURIComponent(nomorWhatsApp)
      + '?text=' + encodeURIComponent(templatePesan);
    const label = tombol.querySelector('[data-general-label]');
    if (label) label.textContent = labelTombol;
  }

  tampilkanKartu();
  aktifkanDragMouse();
  aturTombolKonsultasiUmum();
}());
