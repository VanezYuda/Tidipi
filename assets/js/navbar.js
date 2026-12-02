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
          <a href="#custom">Custom</a>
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

    const closeMenu = () => {
      header.classList.remove('is-menu-open');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Buka menu navigasi');
    };

    menuToggle.addEventListener('click', () => {
      const isOpen = header.classList.toggle('is-menu-open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      menuToggle.setAttribute('aria-label', isOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi');
    });

    mainNav.addEventListener('click', (event) => {
      if (event.target.closest('a')) closeMenu();
    });

    document.addEventListener('click', (event) => {
      if (!this.contains(event.target)) closeMenu();
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') closeMenu();
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 900) closeMenu();
    });
  }
}

if (!customElements.get('tidipi-navbar')) {
  customElements.define('tidipi-navbar', TidipiNavbar);
}
