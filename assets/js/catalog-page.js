import { products } from './catalog-data.js';
import { CATALOG_CONFIG } from './catalog-config.js';
import { createWhatsAppUrl } from './whatsapp.js';
import './product-card.js';

const DRAG_THRESHOLD = 5;
const CATALOG_FALLBACK = 'Informasi katalog belum tersedia. Silakan hubungi admin TIDIPI melalui WhatsApp.';

function setText(section, selector, value, fallback) {
  const element = section.querySelector(selector);
  if (!element) {
    console.error(`[Katalog] Elemen ${selector} tidak ditemukan; teks tidak dapat ditampilkan.`);
    if (!section.querySelector('.catalog-fallback')) {
      const fallbackMessage = document.createElement('p');
      fallbackMessage.className = 'catalog-fallback';
      fallbackMessage.setAttribute('role', 'status');
      fallbackMessage.textContent = fallback;
      (section.querySelector('.catalog-container') || section).prepend(fallbackMessage);
    }
    return null;
  }

  if (typeof value !== 'string' || !value.trim()) {
    console.warn(`[Katalog] Data untuk ${selector} kosong; teks cadangan digunakan.`);
    element.textContent = fallback;
  } else {
    element.textContent = value;
  }
  return element;
}

export function initCatalog(section) {
  if (!section) {
    console.error('[Katalog] Section tidak ditemukan; katalog tidak dapat dimuat.');
    return;
  }

  const catalog = section.querySelector('#catalog-items');
  const hint = section.querySelector('[data-catalog-scroll-hint]');
  const hintText = section.querySelector('[data-scroll-hint-text]');
  const progress = section.querySelector('[data-catalog-progress]');
  const progressThumb = progress?.querySelector('.catalog-progress-thumb');

  if (!catalog) {
    console.error('[Katalog] Elemen #catalog-items tidak ditemukan. Periksa sections/katalog.html.');
    const fallback = document.createElement('p');
    fallback.className = 'catalog-fallback';
    fallback.setAttribute('role', 'alert');
    fallback.textContent = CATALOG_FALLBACK;
    section.append(fallback);
    return;
  }
  if (catalog.dataset.ready === 'true') return;
  catalog.dataset.ready = 'true';

  // Kartu dibuat dari data agar daftar produk mudah diperbarui.
  if (!Array.isArray(products) || products.length === 0) {
    console.error('[Katalog] Data produk kosong atau bukan array dari assets/js/catalog-data.js.');
    const fallback = document.createElement('p');
    fallback.className = 'catalog-fallback';
    fallback.setAttribute('role', 'status');
    fallback.textContent = CATALOG_FALLBACK;
    catalog.append(fallback);
  }

  (Array.isArray(products) ? products : []).forEach((product, index) => {
    if (!product || typeof product !== 'object') {
      console.error(`[Katalog] Data produk ke-${index + 1} tidak valid; kartu cadangan ditampilkan.`);
      product = {};
    }

    const name = typeof product.name === 'string' && product.name.trim()
      ? product.name.trim()
      : `Produk TIDIPI ${index + 1}`;
    const category = typeof product.category === 'string' && product.category.trim()
      ? product.category.trim()
      : 'Produk TIDIPI';
    const description = typeof product.description === 'string' && product.description.trim()
      ? product.description.trim()
      : 'Deskripsi produk belum tersedia. Silakan hubungi admin untuk informasi.';
    const image = typeof product.image === 'string' && product.image.trim()
      ? product.image.trim()
      : './assets/images/liberty-miniature.webp';
    const hasCompleteProductData = ['name', 'category', 'description', 'image']
      .every((key) => typeof product[key] === 'string' && product[key].trim());
    if (!hasCompleteProductData) {
      console.warn(`[Katalog] Data produk “${name}” tidak lengkap; nilai cadangan digunakan.`);
    }

    const card = document.createElement('product-card');
    card.setAttribute('name', name);
    card.setAttribute('category', category);
    card.setAttribute('description', description);
    card.setAttribute('image', image);
    catalog.append(card);
  });

  setText(section, '[data-catalog-intro]', CATALOG_CONFIG.intro, CATALOG_FALLBACK);
  setText(section, '[data-order-heading]', CATALOG_CONFIG.orderHeading, 'Cara Memesan');
  section.querySelectorAll('[data-order-step]').forEach((step, index) => {
    if (!CATALOG_CONFIG.orderSteps?.[index]) {
      console.warn(`[Katalog] Langkah pemesanan ke-${index + 1} kosong; teks cadangan digunakan.`);
    }
    step.textContent = CATALOG_CONFIG.orderSteps?.[index]
      || `Hubungi admin TIDIPI untuk informasi langkah pemesanan ${index + 1}.`;
  });
  if (!Array.isArray(CATALOG_CONFIG.orderSteps) || CATALOG_CONFIG.orderSteps.length === 0) {
    console.error('[Katalog] orderSteps tidak tersedia di assets/js/catalog-config.js.');
  }
  if (hintText) hintText.textContent = CATALOG_CONFIG.scrollHint;

  const generalLink = section.querySelector('[data-catalog-general-whatsapp]');
  if (generalLink) {
    generalLink.href = createWhatsAppUrl(CATALOG_CONFIG.generalMessage);
    const generalButtonLabel = generalLink.querySelector('[data-general-button-label]');
    if (generalButtonLabel) generalButtonLabel.textContent = CATALOG_CONFIG.generalButtonLabel;
  } else {
    console.error('[Katalog] Tombol WhatsApp umum tidak ditemukan di sections/katalog.html.');
  }

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let progressFrame = 0;
  let activePointerId = null;
  let startPointerX = 0;
  let startScrollLeft = 0;
  let didDrag = false;
  let suppressClick = false;

  const updateIndicator = () => {
    progressFrame = 0;
    if (!hint || !progress || !progressThumb) return;
    const maxScroll = Math.max(0, catalog.scrollWidth - catalog.clientWidth);
    const canScroll = maxScroll > 1;
    const visibleRatio = catalog.scrollWidth ? catalog.clientWidth / catalog.scrollWidth : 1;
    const thumbWidth = visibleRatio * progress.clientWidth;
    const scrollRatio = canScroll ? catalog.scrollLeft / maxScroll : 0;
    const thumbTravel = Math.max(0, progress.clientWidth - thumbWidth);

    hint.hidden = !canScroll;
    progress.hidden = !canScroll;
    progressThumb.style.width = `${thumbWidth}px`;
    progressThumb.style.transform = `translateX(${thumbTravel * scrollRatio}px)`;
    progress.setAttribute('aria-valuenow', String(Math.round(scrollRatio * 100)));
  };

  const queueIndicatorUpdate = () => {
    if (!progressFrame) progressFrame = requestAnimationFrame(updateIndicator);
  };

  catalog.addEventListener('scroll', queueIndicatorUpdate, { passive: true });

  // Wheel vertikal diarahkan ke katalog, kecuali katalog sudah mentok.
  catalog.addEventListener('wheel', (event) => {
    const unit = event.deltaMode === WheelEvent.DOM_DELTA_LINE
      ? 16
      : event.deltaMode === WheelEvent.DOM_DELTA_PAGE
        ? catalog.clientWidth
        : 1;
    const deltaX = event.deltaX * unit;
    const deltaY = event.deltaY * unit;
    const horizontalDelta = deltaX !== 0 ? deltaX : deltaY;
    const maxScroll = catalog.scrollWidth - catalog.clientWidth;
    const canMove = horizontalDelta > 0
      ? catalog.scrollLeft < maxScroll - 1
      : horizontalDelta < 0 && catalog.scrollLeft > 1;

    if (horizontalDelta && maxScroll > 0 && canMove) {
      event.preventDefault();
      catalog.scrollLeft += horizontalDelta;
    }
  }, { passive: false });

  // Tombol panah keyboard bekerja saat area katalog difokuskan.
  catalog.addEventListener('keydown', (event) => {
    if (event.target !== catalog || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    catalog.scrollBy({
      left: (event.key === 'ArrowRight' ? 1 : -1) * catalog.clientWidth * 0.75,
      behavior: reduceMotion.matches ? 'auto' : 'smooth',
    });
  });

  // Drag hanya untuk mouse; swipe layar sentuh tetap memakai perilaku bawaan browser.
  catalog.addEventListener('pointerdown', (event) => {
    if (event.pointerType !== 'mouse' || event.button !== 0) return;
    activePointerId = event.pointerId;
    startPointerX = event.clientX;
    startScrollLeft = catalog.scrollLeft;
    didDrag = false;
    catalog.classList.add('is-pointer-down');
  });

  window.addEventListener('pointermove', (event) => {
    if (event.pointerId !== activePointerId) return;
    const distance = event.clientX - startPointerX;
    if (!didDrag && Math.abs(distance) >= DRAG_THRESHOLD) {
      didDrag = true;
      catalog.classList.add('is-dragging');
    }
    if (didDrag) {
      event.preventDefault();
      catalog.scrollLeft = startScrollLeft - distance;
    }
  }, { passive: false });

  const finishDrag = (event) => {
    if (event.pointerId !== activePointerId) return;
    catalog.classList.remove('is-pointer-down', 'is-dragging');
    activePointerId = null;
    if (didDrag) {
      suppressClick = true;
      window.setTimeout(() => { suppressClick = false; }, 0);
    }
  };

  window.addEventListener('pointerup', finishDrag);
  window.addEventListener('pointercancel', finishDrag);
  catalog.addEventListener('click', (event) => {
    if (!suppressClick) return;
    event.preventDefault();
    event.stopPropagation();
    suppressClick = false;
  }, true);

  if ('ResizeObserver' in window) {
    const resizeObserver = new ResizeObserver(queueIndicatorUpdate);
    resizeObserver.observe(catalog);
  } else {
    window.addEventListener('resize', queueIndicatorUpdate);
  }
  if (hint && progress && progressThumb) queueIndicatorUpdate();
}
