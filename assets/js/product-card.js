import { createWhatsAppUrl } from './whatsapp.js';

class ProductCard extends HTMLElement {
  connectedCallback() {
    const name = this.getAttribute('name') ?? '';
    const category = this.getAttribute('category') ?? 'Produk TIDIPI';
    const description = this.getAttribute('description') ?? '';
    const image = this.getAttribute('image') ?? '';
    const price = this.getAttribute('price') ?? 'Hubungi kami';
    const message = [
      'Halo TIDIPI, saya ingin memesan produk dari katalog:',
      '',
      `Nama produk: ${name}`,
      `Kategori: ${category}`,
      `Harga pada katalog: ${price}`,
      'Jumlah: [isi jumlah]',
      '',
      'Mohon konfirmasi ketersediaan, estimasi waktu produksi, biaya pengiriman atau opsi pengambilan, serta metode pembayarannya. Terima kasih.',
    ].join('\n');
    const orderUrl = createWhatsAppUrl(message);

    this.innerHTML = `
      <article class="catalog-card">
        <div class="catalog-card-content">
          <div class="catalog-card-img">
            <img src="${image}" alt="${name}" loading="lazy">
            <span class="catalog-card-badge">Siap dicetak</span>
          </div>
          <div class="catalog-card-details">
            <span class="catalog-card-category">${category}</span>
            <h3>${name}</h3>
            <p>${description}</p>
            <strong class="catalog-card-price">${price}</strong>
          </div>
        </div>
        <a class="catalog-card-button" href="${orderUrl}" target="_blank" rel="noopener noreferrer">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 3.5A11.8 11.8 0 0 0 12.1 0C5.6 0 .3 5.3.3 11.8c0 2.1.6 4.2 1.6 6L0 24l6.4-1.7a11.9 11.9 0 0 0 5.7 1.5h.1C18.7 23.8 24 18.5 24 12c0-3.2-1.2-6.2-3.5-8.5ZM12.1 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.8 1 1-3.7-.3-.4a9.8 9.8 0 0 1-1.5-5.2c0-5.4 4.5-9.9 10-9.9a9.8 9.8 0 0 1 7 2.9 9.8 9.8 0 0 1 2.9 7c0 5.4-4.5 9.9-9.9 9.9Zm5.4-7.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.2-.2.3-.7.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.2-.4-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6l.4-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.1c-.2-.5-.5-.4-.7-.4h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1 2.8 1.1 3c.1.2 2 3.1 4.8 4.3.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.6-.1 1.7-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.2-.3-.3-.6-.4Z"/></svg>
          Pesan via WhatsApp
        </a>
      </article>
    `;
  }
}

if (!customElements.get('product-card')) {
  customElements.define('product-card', ProductCard);
}
