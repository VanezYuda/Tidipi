class ProductCard extends HTMLElement {
  connectedCallback() {
    const name = this.getAttribute('name') ?? '';
    const description = this.getAttribute('description') ?? '';
    const price = this.getAttribute('price') ?? '';

    this.innerHTML = `
      <article class="catalog-card">
        <div>
          <div class="catalog-card-img" aria-hidden="true"></div>
          <h3>${name}</h3>
          <p>${description}</p>
        </div>
        <div class="catalog-card-footer">
          <span class="price-label">Mulai Dari</span>
          <div class="price-value">${price}</div>
          <button class="catalog-card-button" type="button" aria-label="Pilih ${name}">Lihat detail</button>
        </div>
      </article>
    `;
  }
}

if (!customElements.get('product-card')) {
  customElements.define('product-card', ProductCard);
}
