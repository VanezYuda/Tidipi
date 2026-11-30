// untuk tombol humberger (☰) bisa membuka dan menutup menu navigasi.
const header = document.querySelector('.site-header'); //Mengambil bagian header/navbar utama
const menuToggle = document.querySelector('.menu-toggle'); //Mengambil tombol hamburger (☰).
const mainNav = document.querySelector('#main-nav'); //Mengambil daftar menu navigasi.

if (header && menuToggle && mainNav) {  //JavaScript akan menjalankan kode di dalamnya jika ketiga elemen tersebut ditemukan.
  const closeMenu = () => { //*closeMenu* untuk menutup navbar yang sedang terbuka.
    header.classList.remove('is-menu-open'); //menghapus kelas yang menandakan menu sedang terbuka.
    menuToggle.setAttribute('aria-expanded', 'false'); //memberi informasi bahwa menu sudah tertutup.
    menuToggle.setAttribute('aria-label', 'Buka menu navigasi'); //mengubah label tombol menjadi Buka menu navigasi
  };

// Jika menu tertutup, maka menu akan dibuka.
// Jika menu terbuka, maka menu akan ditutup.
// classList.toggle() otomatis menambah atau menghapus kelas is-menu-open.
// String(isOpen) mengubah nilai boolean menjadi teks true atau false
  menuToggle.addEventListener('click', () => {
    const isOpen = header.classList.toggle('is-menu-open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute(
      'aria-label',
      isOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'
    );
  });

// Misalnya, ketika membuka menu hamburger lalu menekan Katalog, menu hamburger akan ditutup kembali.
// Jadi, tidak perlu menutup menu secara manual.
  mainNav.addEventListener('click', (event) => {
    if (event.target.closest('a')) closeMenu();
  });

// navbar hamburger terbuka, ketika mengklik area kosong di luar navbar.
// Menu akan otomatis tertutup.
  document.addEventListener('click', (event) => {
    if (!header.contains(event.target)) closeMenu();
  });

  // ketika menu terbuka user dapat menekan tombol escape untuk menutup menu
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeMenu();
  });

  // ketika size layar berubah menjadi lebih dari 900 pixel menu akan ditutup
  window.addEventListener('resize', () => {
    if (window.innerWidth > 900) closeMenu();
  });
}