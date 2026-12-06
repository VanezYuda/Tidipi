(function () {
  'use strict';

function initGallery(section) {
  const track = section.querySelector('.galeri-grid');
  const previousButton = section.querySelector('.galeri-arrow-previous');
  const nextButton = section.querySelector('.galeri-arrow-next');

  if (!track || track.dataset.ready === 'true') return;
  track.dataset.ready = 'true';

  const getStep = () => {
    const card = track.querySelector('.galeri-card');
    const gap = Number.parseFloat(getComputedStyle(track).gap) || 28;
    return card ? card.getBoundingClientRect().width + gap : 320;
  };

  const updateButtons = () => {
    const maxScroll = Math.max(0, track.scrollWidth - track.clientWidth);
    if (previousButton) previousButton.disabled = track.scrollLeft <= 1;
    if (nextButton) nextButton.disabled = track.scrollLeft >= maxScroll - 1;
  };

  previousButton?.addEventListener('click', () => track.scrollBy({ left: -getStep(), behavior: 'smooth' }));
  nextButton?.addEventListener('click', () => track.scrollBy({ left: getStep(), behavior: 'smooth' }));
  track.addEventListener('scroll', updateButtons, { passive: true });
  window.addEventListener('resize', updateButtons);
  updateButtons();

  let dragStartX = 0;
  let dragStartScroll = 0;
  let isDragging = false;

  track.addEventListener('pointerdown', (event) => {
    if (event.pointerType !== 'mouse' || event.button !== 0) return;
    isDragging = true;
    dragStartX = event.clientX;
    dragStartScroll = track.scrollLeft;
    track.classList.add('is-dragging');
    track.setPointerCapture(event.pointerId);
  });

  track.addEventListener('pointermove', (event) => {
    if (isDragging) track.scrollLeft = dragStartScroll - (event.clientX - dragStartX);
  });

  const stopDragging = () => {
    isDragging = false;
    track.classList.remove('is-dragging');
  };

  track.addEventListener('pointerup', stopDragging);
  track.addEventListener('pointercancel', stopDragging);
}

initGallery(document.querySelector('.galeri-section'));
}());
