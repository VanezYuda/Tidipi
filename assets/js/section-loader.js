const sectionFiles = [
  'beranda',
  'tentang-kami',
  'katalog',
  'galeri',
  'custom',
  'panduan',
];

async function loadSection(name) {
  const section = document.querySelector(`[data-section="${name}"]`);
  if (!section) return false;

  try {
    const sectionUrl = new URL(`./sections/${name}.html`, document.baseURI);
    const response = await fetch(sectionUrl, { cache: 'no-store' });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    section.innerHTML = await response.text();
    section.dataset.loaded = 'true';
    return true;
  } catch (error) {
    console.error(`Gagal memuat section ${name}:`, error);
    const detail = error instanceof Error ? error.message : String(error);
    const fallback = document.createElement('p');
    fallback.className = 'section-load-error';
    fallback.setAttribute('role', 'alert');
    fallback.textContent = `Bagian ${name} gagal dimuat. Pastikan file sections/${name}.html tersedia dan situs dijalankan melalui Live Server. Detail: ${detail}`;
    section.replaceChildren(fallback);
    return false;
  }
}

async function initializeSections() {
  await Promise.all(sectionFiles.map(loadSection));

  const katalog = document.querySelector('#katalog');
  if (katalog?.dataset.loaded === 'true') {
    try {
      const { initCatalog } = await import('./catalog-page.js');
      initCatalog(katalog);
    } catch (error) {
      console.error('[Katalog] Inisialisasi gagal:', error);
      const fallback = document.createElement('p');
      fallback.className = 'section-load-error';
      fallback.setAttribute('role', 'alert');
      fallback.textContent = 'Katalog belum dapat ditampilkan. Silakan hubungi admin TIDIPI.';
      katalog.append(fallback);
    }
  }

  const galeri = document.querySelector('#galeri');
  if (galeri?.dataset.loaded === 'true') {
    const { initGallery } = await import('./gallery-page.js');
    initGallery(galeri);
  }

  const custom = document.querySelector('#custom');
  if (custom?.dataset.loaded === 'true') {
    const { initCustomWhatsApp } = await import('./custom-whatsapp.js');
    initCustomWhatsApp(custom);
  }

  // Navbar diperlukan scrollspy, tetapi jangan menahan render katalog/panduan.
  await customElements.whenDefined('tidipi-navbar');
  const { initScrollspy } = await import('./scrollspy.js');
  initScrollspy();

  if (location.hash) {
    const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (target) {
      requestAnimationFrame(() => {
        const header = document.querySelector('tidipi-navbar .site-header');
        const headerHeight = header?.getBoundingClientRect().height ?? 0;
        const top = target.getBoundingClientRect().top + window.scrollY - headerHeight;
        window.scrollTo({ top, behavior: 'auto' });
      });
    }
  }
}

initializeSections();
