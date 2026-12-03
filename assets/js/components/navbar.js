// Komponen navbar TIDIPI
(function () {
  'use strict';

  class TidipiNavbar extends HTMLElement {
    connectedCallback() {
      if (this.dataset.ready === 'true') return;
      this.dataset.ready = 'true';

      this.innerHTML = `
        <header class="site-header">
          <a class="brand" href="#beranda" aria-label="TIDIPI, kembali ke beranda">
            <img src="./assets/images/logolab3d.png" alt="Logo TIDIPI">
          </a>
          <nav class="main-nav" id="main-nav" aria-label="Navigasi utama">
            <a href="#beranda">Beranda</a>
            <a href="#tentang-kami">Tentang Kami</a>
            <a href="#katalog">Katalog</a>
            <a href="#galeri">Galeri</a>
            <a href="#panduan">Panduan</a>
          </nav>
          <button class="menu-toggle" type="button" aria-label="Buka menu navigasi" aria-expanded="false" aria-controls="main-nav">
            <span></span><span></span><span></span>
          </button>
        </header>
      `;

      const header = this.querySelector('.site-header');
      const menuToggle = this.querySelector('.menu-toggle');
      const mainNav = this.querySelector('.main-nav');

      function tutupMenu() {
        header.classList.remove('is-menu-open');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'Buka menu navigasi');
      }

      menuToggle.addEventListener('click', function () {
        const menuTerbuka = header.classList.toggle('is-menu-open');
        menuToggle.setAttribute('aria-expanded', String(menuTerbuka));
        menuToggle.setAttribute('aria-label', menuTerbuka ? 'Tutup menu navigasi' : 'Buka menu navigasi');
      });

      mainNav.addEventListener('click', function (event) {
        if (event.target.closest('a')) tutupMenu();
      });

      document.addEventListener('click', function (event) {
        if (!this.contains(event.target)) tutupMenu();
      }.bind(this));

      document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') tutupMenu();
      });

      window.addEventListener('resize', function () {
        if (window.innerWidth > 900) tutupMenu();
      });
    }
  }

  if (!customElements.get('tidipi-navbar')) {
    customElements.define('tidipi-navbar', TidipiNavbar);
  }
}());
