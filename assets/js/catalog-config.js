// Pengaturan teks dan kontak katalog dikumpulkan di sini biar gampang diubah.
export const CATALOG_CONFIG = {
  whatsappNumber: '6285113138805', // Format internasional, tanpa tanda +.
  productNameFallback: 'produk yang saya pilih',
  productButtonLabel: 'Tanya Harga via WhatsApp',
  generalButtonLabel: 'Ada desain lain? Konsultasi gratis',
  intro: 'Harga menyesuaikan ukuran, bahan, dan tingkat kesulitan model. Hubungi admin untuk penawaran terbaik.',
  scrollHint: 'Geser ke samping untuk melihat produk lainnya',
  orderHeading: 'Cara Memesan',
  orderSteps: [
    'Pilih produk yang kamu inginkan.',
    'Klik tombol WhatsApp untuk menghubungi admin.',
    'Kirim ukuran atau file desain yang tersedia.',
    'Terima penawaran harga dan estimasi pengerjaan.',
  ],
  productMessage: (productName) =>
    `Halo admin TIDIPI, saya tertarik dengan produk ${productName}. Bisa minta info harga dan estimasi pengerjaannya?`,
  generalMessage: 'Halo admin TIDIPI, saya ingin konsultasi cetak 3D. Saya punya desain sendiri dan ingin meminta informasi harga serta estimasi pengerjaan.',
};
