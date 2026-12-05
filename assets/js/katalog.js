/**
 * LokaKarya — halaman katalog (katalog.html).
 * data.js dan kartu.js dimuat lebih dulu.
 */

// Jumlah produk yang ditambahkan setiap kali "Muat Lebih Banyak"
const PRODUK_PER_MUAT = 8;

let kategoriAktif = 'Semua';
let jumlahTampil = PRODUK_PER_MUAT;

document.addEventListener('DOMContentLoaded', function () {
  const wadahFilter = document.getElementById('productFilters');

  // Kategori dari alamat, misalnya katalog.html?kategori=Plastik
  const dariAlamat = new URLSearchParams(window.location.search).get('kategori');
  let chip = '';
  for (let i = 0; i < LOKAKARYA_DATA.categories.length; i++) {
    const nama = LOKAKARYA_DATA.categories[i].name;
    if (nama === dariAlamat) {
      kategoriAktif = nama;
    }
    chip += '<button type="button" class="chip" data-category="' + nama + '">' + nama + '</button>';
  }
  wadahFilter.insertAdjacentHTML('beforeend', chip);

  wadahFilter.addEventListener('click', function (event) {
    const diklik = event.target.closest('.chip');
    if (diklik) {
      kategoriAktif = diklik.dataset.category;
      jumlahTampil = PRODUK_PER_MUAT;
      tampilkanProduk();
    }
  });

  document.getElementById('loadMore').addEventListener('click', function () {
    jumlahTampil += PRODUK_PER_MUAT;
    tampilkanProduk();
  });

  tampilkanProduk();
});

// Tandai filter aktif, lalu tampilkan produknya
function tampilkanProduk() {
  const semuaChip = document.querySelectorAll('#productFilters .chip');
  for (let i = 0; i < semuaChip.length; i++) {
    semuaChip[i].setAttribute('aria-pressed', semuaChip[i].dataset.category === kategoriAktif);
  }

  const daftar = saringProduk(kategoriAktif);
  const banyak = Math.min(jumlahTampil, daftar.length);

  let html = '';
  for (let i = 0; i < banyak; i++) {
    html += buatKartuKatalog(daftar[i]);
  }
  if (daftar.length === 0) {
    html = '<div class="col-12"><div class="empty-state"><p>Belum ada produk pada kategori ini.</p></div></div>';
  }
  document.getElementById('products').innerHTML = html;

  document.getElementById('productCount').textContent = daftar.length + ' Produk';
  document.getElementById('productStatus').textContent = 'Menampilkan ' + banyak + ' dari ' + daftar.length + ' produk kategori ' + kategoriAktif + '.';
  document.getElementById('loadMore').hidden = banyak >= daftar.length;
}
