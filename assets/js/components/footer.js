// Komponen footer TIDIPI
(function () {
  'use strict';

  const nomorWhatsApp = window.TIDIPI_KATALOG && window.TIDIPI_KATALOG.nomorWhatsApp
    ? window.TIDIPI_KATALOG.nomorWhatsApp
    : '6285113138805';
  const nomorWhatsAppTampil = '+' + nomorWhatsApp.replace(/^62/, '62 ');

  class TidipiFooter extends HTMLElement {
    connectedCallback() {
      if (this.dataset.ready === 'true') return;
      this.dataset.ready = 'true';

      this.innerHTML = `
        <footer class="tidipi-footer">
          <div class="tidipi-footer-inner">
            <div class="tidipi-footer-brand">
              <h2>TIDIPI POLIJE</h2>
              <p>Teaching Factory Manufaktur Aditif &amp; Desain Produk Politeknik Negeri Jember.</p>
              <p class="tidipi-footer-copy">&copy; 2026 TIDIPI 3D Printing POLIJE. All rights reserved.</p>
            </div>
            <div class="tidipi-footer-contact">
              <h2>Hubungi Kami</h2>
              <ul class="tidipi-footer-links">
                <li><a href="https://wa.me/${encodeURIComponent(nomorWhatsApp)}" target="_blank" rel="noopener noreferrer">WhatsApp: ${nomorWhatsAppTampil}</a></li>
                <li><a href="https://www.instagram.com/humaspolije/" target="_blank" rel="noopener noreferrer">Instagram Polije: @humaspolije</a></li>
                <li><a href="mailto:politeknik@polije.ac.id">Email: politeknik@polije.ac.id</a></li>
                <li><a href="https://maps.app.goo.gl/zWV7vqBz4F6H5G3T8" target="_blank" rel="noopener noreferrer">Alamat Laboratorium 3D Printing: Jl. Mastrip PO BOX 164, Jember 68101</a></li>
              </ul>
            </div>
          </div>
        </footer>
        <a class="whatsapp-float" href="https://wa.me/${encodeURIComponent(nomorWhatsApp)}" target="_blank" rel="noopener noreferrer" aria-label="Hubungi TIDIPI melalui WhatsApp">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.5 3.5A11.8 11.8 0 0 0 12.1 0C5.6 0 .3 5.3.3 11.8c0 2.1.6 4.2 1.6 6L0 24l6.4-1.7a11.9 11.9 0 0 0 5.7 1.5h.1C18.7 23.8 24 18.5 24 12c0-3.2-1.2-6.2-3.5-8.5ZM12.1 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.8 1 1-3.7-.3-.4a9.8 9.8 0 0 1-1.5-5.2c0-5.4 4.5-9.9 10-9.9a9.8 9.8 0 0 1 7 2.9 9.8 9.8 0 0 1 2.9 7c0 5.4-4.5 9.9-9.9 9.9Zm5.4-7.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.2-.2.3-.7.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.2-.4-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6l.4-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5l-.9-2.1c-.2-.5-.5-.4-.7-.4h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1 2.8 1.1 3c.1.2 2 3.1 4.8 4.3.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.6-.1 1.7-.7 2-1.4.2-.7.2-1.3.2-1.4-.1-.2-.3-.3-.6-.4Z"/></svg>
        </a>
      `;
    }
  }

  if (!customElements.get('tidipi-footer')) {
    customElements.define('tidipi-footer', TidipiFooter);
  }
}());
