// Smooth scroll dan penanda section aktif di navbar.
(function () {
  'use strict';

  const batasScrollSpyBawah = '-55%';

  function aturScrollSpy() {
    const navbar = document.querySelector('tidipi-navbar .site-header');
    const tautanMenu = Array.from(document.querySelectorAll('tidipi-navbar .main-nav a[href^="#"]'));
    const sections = Array.from(document.querySelectorAll('#main-content > section[id]'));

    if (!navbar || tautanMenu.length === 0 || sections.length === 0) {
      console.error('[Navigasi] Navbar, tautan menu, atau section utama tidak ditemukan.');
      return;
    }

    function tandaiMenuAktif(idSection) {
      tautanMenu.forEach(function (tautan) {
        if (tautan.hash === '#' + idSection) {
          tautan.setAttribute('aria-current', 'location');
        } else {
          tautan.removeAttribute('aria-current');
        }
      });
    }

    if ('IntersectionObserver' in window) {
      const tinggiNavbar = navbar.getBoundingClientRect().height;
      const observer = new IntersectionObserver(function (entries) {
        const sectionTerlihat = entries
          .filter(function (entry) { return entry.isIntersecting; })
          .sort(function (a, b) { return a.boundingClientRect.top - b.boundingClientRect.top; });

        if (sectionTerlihat[0]) tandaiMenuAktif(sectionTerlihat[0].target.id);
      }, {
        root: null,
        rootMargin: '-' + tinggiNavbar + 'px 0px ' + batasScrollSpyBawah + ' 0px',
        threshold: 0,
      });

      sections.forEach(function (section) { observer.observe(section); });
    } else {
      console.warn('[Navigasi] Browser tidak mendukung IntersectionObserver; scrollspy memakai scroll event.');
      window.addEventListener('scroll', function () {
        const batasAktif = navbar.getBoundingClientRect().height + 8;
        const sectionAktif = sections
          .filter(function (section) { return section.getBoundingClientRect().top <= batasAktif; })
          .pop();
        if (sectionAktif) tandaiMenuAktif(sectionAktif.id);
      }, { passive: true });
    }

    const hashAwal = window.location.hash.slice(1);
    tandaiMenuAktif(hashAwal || sections[0].id);
  }

  aturScrollSpy();
}());
