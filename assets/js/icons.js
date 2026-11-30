const iconAssets = {
  hero: new URL('../images/pesawat3d.svg', document.currentScript.src).href,
};

class TidipiIcon extends HTMLElement {
  static observedAttributes = ['name', 'title', 'class'];

  connectedCallback() {
    this.render();
  }

  attributeChangedCallback() {
    if (this.isConnected) this.render();
  }

  render() {
    const assetUrl = iconAssets[this.getAttribute('name')];

    if (!assetUrl) {
      this.replaceChildren();
      console.warn(`Ilustrasi "${this.getAttribute('name')}" tidak ditemukan.`);
      return;
    }

    const illustration = document.createElement('object');
    illustration.className = `${this.getAttribute('class') || ''} tidipi-illustration-object`.trim();
    illustration.type = 'image/svg+xml';
    illustration.data = assetUrl;
    illustration.setAttribute('role', 'img');
    illustration.setAttribute(
      'aria-label',
      this.getAttribute('title') || 'Ilustrasi pesawat 3D bergerak'
    );
    illustration.setAttribute('tabindex', '-1');
    illustration.textContent = 'Ilustrasi pesawat 3D';

    this.replaceChildren(illustration);
  }
}

if (!customElements.get('tidipi-icon')) {
  customElements.define('tidipi-icon', TidipiIcon);
}
