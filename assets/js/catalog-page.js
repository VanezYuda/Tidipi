import { products } from './catalog-data.js';
import './product-card.js';

export function initCatalog(section) {
  const catalog = section.querySelector('#catalog-items');
  const previousButton = section.querySelector('.catalog-arrow-previous');
  const nextButton = section.querySelector('.catalog-arrow-next');

  if (!catalog || !previousButton || !nextButton || catalog.dataset.ready === 'true') return;
  catalog.dataset.ready = 'true';

  products.forEach((product) => {
    const card = document.createElement('product-card');
    card.setAttribute('name', product.name);
    card.setAttribute('category', product.category);
    card.setAttribute('description', product.description);
    card.setAttribute('image', product.image || './assets/images/liberty-miniature.webp');
    card.setAttribute('price', product.price);
    catalog.append(card);
  });

  const getScrollStep = () => {
    const card = catalog.querySelector('product-card');
    const gap = Number.parseFloat(getComputedStyle(catalog).columnGap) || 20;
    return card ? card.getBoundingClientRect().width + gap : 300;
  };

  const updateButtons = () => {
    const maxScroll = catalog.scrollWidth - catalog.clientWidth;
    previousButton.disabled = catalog.scrollLeft <= 1;
    nextButton.disabled = catalog.scrollLeft >= maxScroll - 1;
  };

  const scrollByCard = (direction) => {
    const maxScroll = catalog.scrollWidth - catalog.clientWidth;
    const target = Math.max(0, Math.min(catalog.scrollLeft + getScrollStep() * direction, maxScroll));
    catalog.scrollTo({ left: target, behavior: 'smooth' });
  };

  catalog.addEventListener('scroll', updateButtons, { passive: true });
  previousButton.addEventListener('click', () => scrollByCard(-1));
  nextButton.addEventListener('click', () => scrollByCard(1));
  window.addEventListener('resize', updateButtons);
  requestAnimationFrame(updateButtons);
}
