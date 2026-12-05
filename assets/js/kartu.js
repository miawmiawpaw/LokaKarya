/**
 * LokaKarya — kartu produk yang dipakai bersama oleh index.html, katalog.html, dan produk.html.
 */

// Tautan WhatsApp dengan pesan otomatis
function buatLinkWhatsApp(pesan) {
  const nomor = LOKAKARYA_DATA.meta.contact.whatsappNumber;
  return 'https://wa.me/' + nomor + '?text=' + encodeURIComponent(pesan);
}

// "Rp85.000" menjadi "Rp 85.000"
function formatHarga(produk) {
  return produk.priceFormatted.replace('Rp', 'Rp ');
}

function saringProduk(kategori) {
  const hasil = [];
  for (let i = 0; i < LOKAKARYA_DATA.products.length; i++) {
    const p = LOKAKARYA_DATA.products[i];
    if (kategori === 'Semua' || p.category === kategori) {
      hasil.push(p);
    }
  }
  return hasil;
}

function buatKartuKatalog(p) {
  const linkDetail = 'produk.html?id=' + p.id;
  return '<div class="col-6 col-lg-3"><article class="product-card">' +
    '<a class="product-media" href="' + linkDetail + '" tabindex="-1" aria-hidden="true">' +
    '<img src="' + p.image + '" alt="" loading="lazy" width="564" height="564"></a>' +
    '<div class="product-info">' +
    '<span class="tag">' + p.category + '</span>' +
    '<h3><a href="' + linkDetail + '">' + p.name + '</a></h3>' +
    '<p class="material">Bahan: ' + p.materials + '</p>' +
    '<strong class="price">' + formatHarga(p) + '</strong>' +
    '<a class="btn btn-wa" href="' + buatLinkWhatsApp(p.whatsappText) + '" target="_blank" rel="noopener">Beli via WhatsApp</a>' +
    '<a class="link-market" href="' + linkDetail + '">Lihat Detail Produk</a>' +
    '</div></article></div>';
}
