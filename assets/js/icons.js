// Komponen kecil untuk ilustrasi SVG.
(function () {
  'use strict';

  const asetIkon = {
    hero: './assets/images/pesawat3d.svg',
  };

  class TidipiIcon extends HTMLElement {
    connectedCallback() {
      this.render();
    }

    render() {
      const urlAset = asetIkon[this.getAttribute('name')];
      if (!urlAset) {
        this.replaceChildren();
        console.warn('[Ikon] Nama ilustrasi tidak dikenal: ' + this.getAttribute('name'));
        return;
      }

      const ilustrasi = document.createElement('object');
      ilustrasi.className = (this.getAttribute('class') || '') + ' tidipi-illustration-object';
      ilustrasi.type = 'image/svg+xml';
      ilustrasi.data = urlAset;
      ilustrasi.setAttribute('role', 'img');
      ilustrasi.setAttribute('aria-label', this.getAttribute('title') || 'Ilustrasi pesawat 3D');
      ilustrasi.setAttribute('tabindex', '-1');
      ilustrasi.textContent = 'Ilustrasi pesawat 3D';
      this.replaceChildren(ilustrasi);
    }
  }

  if (!customElements.get('tidipi-icon')) {
    customElements.define('tidipi-icon', TidipiIcon);
  }
}());
