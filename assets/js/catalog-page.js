import { products } from './catalog-data.js';
import { CATALOG_CONFIG } from './catalog-config.js';
import { createWhatsAppUrl } from './whatsapp.js';
import './product-card.js';

const DRAG_THRESHOLD = 5;

export function initCatalog(section) {
  const catalog = section.querySelector('#catalog-items');
  const hint = section.querySelector('[data-catalog-scroll-hint]');
  const hintText = section.querySelector('[data-scroll-hint-text]');
  const progress = section.querySelector('[data-catalog-progress]');
  const progressThumb = progress?.querySelector('.catalog-progress-thumb');

  if (!catalog || catalog.dataset.ready === 'true') return;
  catalog.dataset.ready = 'true';

  // Kartu dibuat dari data agar daftar produk mudah diperbarui.
  products.forEach((product) => {
    const card = document.createElement('product-card');
    card.setAttribute('name', product.name ?? '');
    card.setAttribute('category', product.category ?? '');
    card.setAttribute('description', product.description ?? '');
    card.setAttribute('image', product.image || './assets/images/liberty-miniature.webp');
    catalog.append(card);
  });

  section.querySelector('[data-catalog-intro]').textContent = CATALOG_CONFIG.intro;
  section.querySelector('[data-order-heading]').textContent = CATALOG_CONFIG.orderHeading;
  section.querySelectorAll('[data-order-step]').forEach((step, index) => {
    step.textContent = CATALOG_CONFIG.orderSteps[index] ?? '';
  });
  if (hintText) hintText.textContent = CATALOG_CONFIG.scrollHint;

  const generalLink = section.querySelector('[data-catalog-general-whatsapp]');
  if (generalLink) {
    generalLink.href = createWhatsAppUrl(CATALOG_CONFIG.generalMessage);
    const generalButtonLabel = generalLink.querySelector('[data-general-button-label]');
    if (generalButtonLabel) generalButtonLabel.textContent = CATALOG_CONFIG.generalButtonLabel;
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
