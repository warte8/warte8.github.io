/*
  ==========================================================================
  DAFTAR PRODUK KATALOG AFILIASI - I Wayan Wartawan
  ==========================================================================
  Cara pakai singkat:
  - Setiap produk = 1 blok { ... } di dalam daftar di bawah.
  - Untuk MENAMBAH produk: salin (copy) satu blok lengkap, tempel di
    bawahnya, lalu ganti isinya. Jangan lupa koma "," di antara blok.
  - "platform": tulis salah satu -> "shopee", "tokopedia", "tiktok",
    "warriorplus", atau "lainnya".
  - "image": isi URL foto produk (https://...) atau path file lokal
    (contoh: "img/sonik-scents-body-toner.jpg"). Dibiarkan kosong "" ->
    tampil gambar pengganti rapi sesuai warna platform.
  - "link": tempel link afiliasi asli (https://...).
  ==========================================================================
*/

window.AFFILIATE_PRODUCTS = [
  {
    platform: "shopee",
    image: "img/sonik-scents-body-toner.jpg",
    link: "https://s.shopee.co.id/80EvMP5PFV?share_channel_code=1",
    id: {
      title: "Sonik Scents Skin Nice Body Toner Merah 200 ml",
      description: "Toner tubuh dengan Glycerin, Niacinamide, Glycolic Acid (AHA), dan Allantoin untuk bantu angkat sel kulit mati, melembapkan, dan mencerahkan kulit tubuh. Tekstur ringan, cepat meresap, tidak lengket.",
      cta: "Lihat di Shopee"
    },
    en: {
      title: "Sonik Scents Skin Nice Red Body Toner 200 ml",
      description: "Body toner formulated with Glycerin, Niacinamide, Glycolic Acid (AHA), and Allantoin to gently exfoliate, hydrate, and brighten skin. Lightweight, fast-absorbing, and non-sticky.",
      cta: "View on Shopee"
    }
  }
];
