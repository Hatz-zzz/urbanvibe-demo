// ==========================================================================
// UrbanVibe Etsy Template — Pusat konfigurasi toko
// ==========================================================================

const URBANVIBE_CONFIG = {
  // ---- Brand identity ----
  brand: {
    name: "UrbanVibe",
    tagline: "Define Your Edge.",
    heroHeadline: "The New Standard of Street Culture.",
    heroSubhead:
      "Premium essentials designed for the modern creative. Minimalist aesthetics, maximum impact.",
    heroPrimaryCta: "Shop the Collection",
    heroSecondaryCta: "View Lookbook",
    nav: [
      { label: "Home", href: "index.html" },
      { label: "Shop", href: "shop.html" },
      { label: "Lookbook", href: "lookbook.html" },
      { label: "About", href: "about.html" },
      { label: "Policies", href: "policies.html" },
      { label: "Contact", href: "contact.html" }
    ],
    contact: {
      email: "hello@urbanvibe.example",
      phone: "+62 812-3456-7890",
      address: "Jl. Sudirman No. 88, Jakarta Pusat, Indonesia",
      hours: "Senin–Jumat 09.00–18.00, Sabtu 10.00–16.00",
      instagram: "https://instagram.com/urbanvibe",
      twitter: "https://twitter.com/urbanvibe",
      tiktok: "https://tiktok.com/@urbanvibe"
    },
    links: {
      checkout: "checkout.html",
      whatsapp: "https://wa.me/6281234567890",
      etsy: "https://www.etsy.com/shop/urbanvibe"
    },
    shippingFee: 25000, // ongkir flat per pesanan (Rp); ubah sesuai tarif toko Anda
    currencySymbol: "Rp",
    currencyCode: "IDR",
    locale: "id-ID"
  },

  // ---- Product catalog (8 produk) ----
  products: [
    {
      id: 1,
      name: "Heavy-weight Oversized Hoodie",
      category: "Hoodies",
      price: 850000,
      salePrice: null,
      colors: [
        { name: "Jet Black", hex: "#0A0A0A" },
        { name: "Charcoal", hex: "#333333" },
        { name: "Sand", hex: "#D2B48C" }
      ],
      sizes: ["S", "M", "L", "XL"],
      description:
        "450GSM heavy cotton fleece. Drop-shoulder fit, double-lined hood, and ribbed cuffs. Designed for a structured, voluminous silhouette.",
      images: [
        "https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=800&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=600&auto=format&fit=crop"
      ],
      inStock: true,
      featured: true
    },
    {
      id: 2,
      name: "Essential Boxy Tee",
      category: "Tops",
      price: 450000,
      salePrice: 350000,
      colors: [
        { name: "Pure White", hex: "#FFFFFF" },
        { name: "Vintage Black", hex: "#1A1A1A" },
        { name: "Sage", hex: "#8A9A5B" }
      ],
      sizes: ["S", "M", "L", "XL"],
      description:
        "240GSM premium combed cotton. Boxy, slightly cropped fit with a tight crew neck. Perfect for layering or wearing solo.",
      images: [
        "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=800&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=600&auto=format&fit=crop"
      ],
      inStock: true,
      featured: false
    },
    {
      id: 3,
      name: "Cargo Utility Pants",
      category: "Bottoms",
      price: 1100000,
      salePrice: null,
      colors: [
        { name: "Olive Drab", hex: "#556B2F" },
        { name: "Obsidian", hex: "#000000" },
        { name: "Stone", hex: "#A9A9A9" }
      ],
      sizes: ["S", "M", "L", "XL"],
      description:
        "Heavyweight canvas with reinforced stitching. Multiple oversized utility pockets and adjustable drawstring waist. Relaxed, straight-leg fit.",
      images: [
        "https://images.unsplash.com/photo-1542272604-787c3835535d?q=80&w=800&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1542272604-787c3835535d?q=80&w=600&auto=format&fit=crop"
      ],
      inStock: true,
      featured: true
    },
    {
      id: 4,
      name: "Minimalist Bomber Jacket",
      category: "Outerwear",
      price: 1450000,
      salePrice: null,
      colors: [
        { name: "Midnight Navy", hex: "#000080" },
        { name: "Matte Black", hex: "#121212" }
      ],
      sizes: ["M", "L", "XL"],
      description:
        "Water-resistant nylon shell with a subtle sheen. Clean silhouette with hidden zip pockets and ribbed hem. Lightweight but insulating.",
      images: [
        "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=800&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=600&auto=format&fit=crop"
      ],
      inStock: true,
      featured: false
    },
    {
      id: 5,
      name: "Archive Crewneck",
      category: "Tops",
      price: 750000,
      salePrice: null,
      colors: [
        { name: "Heather Grey", hex: "#BEBEBE" },
        { name: "Navy", hex: "#000080" }
      ],
      sizes: ["S", "M", "L", "XL"],
      description:
        "Soft-touch French Terry cotton. Classic athletic fit with a vintage wash feel. Durable, breathable, and built for longevity.",
      images: [
        "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?q=80&w=800&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?q=80&w=600&auto=format&fit=crop"
      ],
      inStock: true,
      featured: false
    },
    {
      id: 6,
      name: "Wide-Leg Raw Denim",
      category: "Bottoms",
      price: 1300000,
      salePrice: null,
      colors: [
        { name: "Indigo", hex: "#00416A" },
        { name: "Washed Blue", hex: "#4682B4" }
      ],
      sizes: ["S", "M", "L", "XL"],
      description:
        "14oz raw selvedge denim. High-rise waist with a wide, sweeping leg. Develops unique character with every wear.",
      images: [
        "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=800&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=600&auto=format&fit=crop"
      ],
      inStock: true,
      featured: true
    },
    {
      id: 7,
      name: "Technical Windbreaker",
      category: "Outerwear",
      price: 1200000,
      salePrice: 950000,
      colors: [
        { name: "Electric Blue", hex: "#00FFFF" },
        { name: "Onyx", hex: "#353935" }
      ],
      sizes: ["S", "M", "L", "XL"],
      description:
        "Ultra-lightweight ripstop fabric. Breathable mesh lining and adjustable hood. Designed for urban movement and weather protection.",
      images: [
        "https://images.unsplash.com/photo-1578587018452-892bacefd3f2?q=80&w=800&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1578587018452-892bacefd3f2?q=80&w=600&auto=format&fit=crop"
      ],
      inStock: true,
      featured: false
    },
    {
      id: 8,
      name: "Ribbed Knit Beanie",
      category: "Accessories",
      price: 300000,
      salePrice: null,
      colors: [
        { name: "Jet Black", hex: "#0A0A0A" },
        { name: "Cream", hex: "#FFFDD0" }
      ],
      sizes: ["OS"],
      description:
        "Premium acrylic-wool blend. Tight ribbed texture for a snug, modern fit. Minimalist aesthetic.",
      images: [
        "https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?q=80&w=800&auto=format&fit=crop",
        "https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?q=80&w=600&auto=format&fit=crop"
      ],
      inStock: true,
      featured: false
    }
  ],

  // ---- Lookbook collections ----
  lookbookCollections: [
    { id: "all", label: "Semua koleksi" },
    { id: "spring-drop", label: "Spring Drop" },
    { id: "summer-capsule", label: "Summer Capsule" },
    { id: "urban-essentials", label: "Urban Essentials" }
  ],
  lookbookImages: [
    {
      id: 1,
      collection: "spring-drop",
      title: "Morning Commute",
      image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?q=80&w=800&auto=format&fit=crop"
    },
    {
      id: 2,
      collection: "spring-drop",
      title: "Street Corner",
      image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1000&auto=format&fit=crop"
    },
    {
      id: 3,
      collection: "summer-capsule",
      title: "Concrete Playground",
      image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=1000&auto=format&fit=crop"
    },
    {
      id: 4,
      collection: "urban-essentials",
      title: "Night Shift",
      image: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1000&auto=format&fit=crop"
    },
    {
      id: 5,
      collection: "urban-essentials",
      title: "Rooftop View",
      image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=800&auto=format&fit=crop"
    },
    {
      id: 6,
      collection: "summer-capsule",
      title: "Alley Way",
      image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800&auto=format&fit=crop"
    }
  ],

  // ---- Size guide (CONTENT.md) ----
  sizeGuide: {
    title: "Panduan Ukuran",
    intro: "Ukuran berikut merujuk pada ukuran badan, bukan ukuran kain jadi. Ukur di sekitar bagian paling lebar dengan pita ukuran yang ramping.",
    tops: {
      title: "Tops & Hoodies (Unisex)",
      columns: ["Ukuran", "Dada (cm)", "Panjang (cm)"],
      rows: [
        ["S", "102", "68"],
        ["M", "110", "70"],
        ["L", "118", "72"],
        ["XL", "126", "74"]
      ],
      note: "Model tinggi 185 cm dan mengenakan ukuran M."
    },
    bottoms: {
      title: "Bottoms (Celana)",
      columns: ["Ukuran", "Pinggang (cm)", "Pinggul (cm)", "Dalam Selangkah (cm)"],
      rows: [
        ["S", "74", "96", "76"],
        ["M", "80", "102", "77"],
        ["L", "86", "108", "78"],
        ["XL", "92", "114", "79"]
      ],
      note: "Model tinggi 180 cm dan mengenakan ukuran M."
    }
  },

  // ---- Policies -+
  policies: [
    {
      id: "shipping",
      title: "Pengiriman",
      content:
        "Kami mengirim ke seluruh dunia. Semua pesanan diproses dalam 2–3 hari kerja. Setelah dikirim, Anda akan menerima nomor pelacakan via email.<br><strong>Pengiriman Standar:</strong> 7–14 hari kerja.<br><strong>Pengiriman Ekspres:</strong> 3–5 hari kerja (tersedia saat checkout).<br><em>Catatan: Biaya cukai dan impor adalah tanggung jawab pembeli.</em>"
    },
    {
      id: "returns",
      title: "Pengembalian & Tukar",
      content:
        "Kami ingin Anda menyukai pakaian UrbanVibe. Jika tidak puas, Anda dapat mengembalikan barang dalam waktu 30 hari setelah diterima.<br><strong>Kondisi:</strong> Barang harus belum dipakai, belum dicuci, dan dalam kemasan asli dengan tag masih terpasang.<br><strong>Proses:</strong> Hubungi kami melalui formulir kontak untuk memulai pengembalian.<br><strong>Tukaran:</strong> Kami menawarkan tukaran gratis untuk pertukaran ukuran jika stok tersedia.<br><em>Barang penjualan akhir (clearance) tidak dapat dikembalikan.</em>"
    },
    {
      id: "privacy",
      title: "Kebijakan Privasi",
      content:
        "Privasi Anda adalah prioritas. UrbanVibe hanya mengumpulkan informasi yang diperlukan untuk memproses pesanan Anda dan meningkatkan pengalaman berbelanja (misalnya email, alamat pengiriman). Kami tidak menjual atau membagikan data pribadi Anda kepada pihak ketiga, kecuali penyedia layanan esensial seperti pemroses pembayaran dan pengiriman."
    },
    {
      id: "terms",
      title: "Ketentuan Layanan",
      content:
        "Dengan berbelanja di UrbanVibe, Anda setuju dengan ketentuan layanan kami. Semua harga dalam mata uang Rupiah Indonesia (IDR). Kami berhak membatalkan pesanan yang terjadi kesalahan harga atau ketersediaan stok."
    }
  ],

  // ---- FAQ -+
  faq: [
    {
      q: "Bagaimana saya melacak pesanan saya?",
      a: "Setelah pesanan dikirim, kami akan mengirimkan tautan pelacakan via email. Anda juga dapat melacaknya langsung di situs web mitra pengiriman kami."
    },
    {
      q: "Apakah barang yang habis akan di-restock?",
      a: "Kami merilis limited drop. Sementara beberapa core essentials di-restock secara teratur, banyak potongan adalah satu kali produksi. Ikuti media sosial kami untuk pengumuman restock."
    },
    {
      q: "Bagaimana ukuran pakaian ini?",
      a: "Pakaian kami dirancang dengan fit modern, sedikit oversized. Silakan lihat Panduan Ukuran untuk ukuran yang tepat agar mendapatkan pasangan yang sempurna."
    },
    {
      q: "Apakah Anda memberikan pengiriman internasional?",
      a: "Ya, kami mengirim ke sebagian besar negara di seluruh dunia. Biaya pengiriman dan waktu pengiriman bervariasi menurut lokasi dan akan dihitung saat checkout."
    },
    {
      q: "Apakah bahan Anda ramah lingkungan?",
      a: "Kami terus bekerja untuk memperbaiki jejak karbon kami. Kami memprioritaskan serat alami dan campuran daur ulang di mana mungkin serta bertujuan untuk proses manufaktur yang etis."
    }
  ],

  // ---- Testimonial / USP -+
  usp: [
    { label: "Bahan berkualitas", text: "Premium cotton & nylon dipilih secara seksama." },
    { label: "Desain minimalis", text: "Silhouette streetwear yang awet melepasi tren." },
    { label: "Pengiriman cepat", text: "Diproses 2–3 hari kerja dengan nomor pelacakan." }
  ]
};

function getProductById(id) {
  return URBANVIBE_CONFIG.products.find(p => p.id === Number(id));
}

function getAllProducts() {
  return URBANVIBE_CONFIG.products;
}

function formatPrice(amount) {
  return new Intl.NumberFormat(URBANVIBE_CONFIG.brand.locale, {
    style: "currency",
    currency: URBANVIBE_CONFIG.brand.currencyCode
  }).format(amount);
}