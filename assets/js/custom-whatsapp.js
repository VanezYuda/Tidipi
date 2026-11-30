import { createWhatsAppUrl } from './whatsapp.js';

const customOrderLink = document.querySelector('.steps-container .cta-button');

if (customOrderLink) {
  customOrderLink.addEventListener('click', () => {
    const hour = new Date().getHours();
    const greeting = hour >= 4 && hour < 11
      ? 'pagi'
      : hour >= 11 && hour < 15
        ? 'siang'
        : 'sore';

    const message = `Selamat ${greeting} Kak, saya ingin konsultasi dan memesan layanan 3D printing dengan spesifikasi berikut:

Nama / fungsi part: [Contoh: Bracket kamera / Enclosure sensor / Figure]

Status desain 3D: [Sudah punya file CAD/STL / Baru sketsa atau foto referensi]

Material yang diinginkan: [PLA / PETG / ABS / TPU / Resin]

Kebutuhan kekuatan / detail: [Contoh: Tahan panas/benturan / Permukaan halus / Presisi lubang baut]

Infill & ketebalan layer (jika ada preferensi): [Contoh: Infill 30–50%, layer 0.16 mm / serahkan ke teknisi]

Finishing tambahan: [Contoh: Polos print / Amplas / Cat / Tidak perlu]

Jumlah unit: [...]

Lokasi pengiriman: [Kota/Kecamatan atau ambil di tempat]

Mohon info estimasi harga, lama produksi, dan alur pembayarannya ya Kak. Terima kasih.`;

    customOrderLink.href = createWhatsAppUrl(message);
  });
}
