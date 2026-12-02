const sectionFiles = [
  'beranda',
  'tentang-kami',
  'katalog',
  'galeri',
  'custom',
  'panduan',
];

const sectionLoadError = `Bagian ini gagal dimuat. Jalankan situs melalui Live Server di VS Code agar fetch() dapat membaca file section.`;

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
    section.innerHTML = `<p class="section-load-error" role="alert">${sectionLoadError}</p>`;
    return false;
  }
}

async function initializeSections() {
  await Promise.all(sectionFiles.map(loadSection));

  await customElements.whenDefined('tidipi-navbar');
  await customElements.whenDefined('tidipi-footer');
  await customElements.whenDefined('tidipi-icon');

  const katalog = document.querySelector('#katalog');
  if (katalog?.dataset.loaded === 'true') {
    const { initCatalog } = await import('./catalog-page.js');
    initCatalog(katalog);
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
