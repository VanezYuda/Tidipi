import { createWhatsAppUrl } from './whatsapp.js';
import { CATALOG_CONFIG } from './catalog-config.js';

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[character]);
}

class ProductCard extends HTMLElement {
  connectedCallback() {
    const name = this.getAttribute('name')?.trim() || CATALOG_CONFIG.productNameFallback;
    const category = this.getAttribute('category')?.trim() || 'Produk TIDIPI';
    const description = this.getAttribute('description')?.trim()
      || 'Deskripsi produk belum tersedia. Silakan hubungi admin untuk informasi.';
    const image = this.getAttribute('image')?.trim() || './assets/images/liberty-miniature.webp';
    if (!this.getAttribute('description')?.trim()) {
      console.warn(`[Katalog] Deskripsi untuk “${name}” tidak tersedia; teks cadangan digunakan.`);
    }
    const orderUrl = createWhatsAppUrl(CATALOG_CONFIG.productMessage(name));

    this.innerHTML = `
      <article class="catalog-card">
        <div class="catalog-card-content">
          <div class="catalog-card-img">
            <img src="${escapeHTML(image)}" alt="${escapeHTML(name)}" loading="lazy" draggable="false">
            <span class="catalog-card-badge">Siap dicetak</span>
          </div>
          <div class="catalog-card-details">
            <span class="catalog-card-category">${escapeHTML(category)}</span>
            <h3>${escapeHTML(name)}</h3>
            <p>${escapeHTML(description)}</p>
          </div>
        </div>
        <a class="catalog-card-button" href="${orderUrl}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHTML(CATALOG_CONFIG.productButtonLabel)}: ${escapeHTML(name)}">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 3.5A11.8 11.8 0 0 0 12.1 0C5.6 0 .3 5.3.3 11.8c0 2.1.6 4.2 1.6 6L0 24l6.4-1.7a11.9 11.9 0 0 0 5.7 1.5h.1C18.7 23.8 24 18.5 24 12c0-3.2-1.2-6.2-3.5-8.5ZM12.1 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.8 1 1-3.7-.3-.4a9.8 9.8 0 0 1-1.5-5.2c0-5.4 4.5-9.9 10-9.9a9.8 9.8 0 0 1 7 2.9 9.8 9.8 0 0 1 2.9 7c0 5.4-4.5 9.9-9.9 9.9Zm5.4-7.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.2-.2.3-.7.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.2-.4-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6l.4-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.1c-.2-.5-.5-.4-.7-.4h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1 2.8 1.1 3c.1.2 2 3.1 4.8 4.3.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.6-.1 1.7-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.2-.3-.3-.6-.4Z"/></svg>
          ${escapeHTML(CATALOG_CONFIG.productButtonLabel)}
        </a>
      </article>
    `;
  }
}

if (!customElements.get('product-card')) {
  customElements.define('product-card', ProductCard);
}
