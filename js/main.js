/* =========================================================
   SAHABAT MEBEL - MAIN APP LOGIC
   ========================================================= */

const WA_NUMBER = "6282335944394";

const state = {
  products: [],
  category: "Semua",
  material: "Semua",
  maxPrice: 20000000,
  sort: "relevansi",
  wishlist: new Set(),
  searchQuery: "",
};

const CATEGORY_OPTIONS = [
  { key: "Semua", label: "Semua", emoji: "✨" },
  { key: "Sofa", label: "Sofa", emoji: "🛋️" },
  { key: "Kursi", label: "Kursi", emoji: "🪑" },
  { key: "Meja", label: "Meja", emoji: "🪵" },
  { key: "Lemari", label: "Lemari", emoji: "🚪" },
  { key: "Rak", label: "Rak", emoji: "📚" },
  { key: "Kasur", label: "Kasur", emoji: "🛏️" },
  { key: "Rak Sepatu", label: "Rak Sepatu", emoji: "👟" },
];

const MATERIAL_OPTIONS = [
  { key: "Semua", label: "Semua", emoji: "✨" },
  { key: "Kayu", label: "Kayu", emoji: "🪵" },
  { key: "Microfiber", label: "Microfiber", emoji: "🧵" },
  { key: "Fabric", label: "Fabric", emoji: "🧶" },
  { key: "Velvet", label: "Velvet", emoji: "✨" },
  { key: "Marmer", label: "Marmer", emoji: "🪨" },
  { key: "MDF/HPL", label: "MDF/HPL", emoji: "📐" },
];

/* ---------- Helpers ---------- */
function formatRupiah(num) {
  return "Rp" + num.toLocaleString("id-ID");
}

function waLink(productName) {
  const text = encodeURIComponent(
    `Halo Sahabat Mebel, saya tertarik dengan produk "${productName}". Apakah masih ada stok?`
  );
  return `https://wa.me/${WA_NUMBER}?text=${text}`;
}

/* ---------- Fallback data (dipakai jika fetch() gagal, misal saat dibuka
   langsung dari file:// tanpa server lokal — browser memblokir fetch ke
   file lokal karena alasan keamanan CORS) ---------- */
const FALLBACK_PRODUCTS = [
  { "id": 1, "name": "Sofa Minimalis Velvet Hijau 3 Dudukan", "category": "Sofa", "material": "Velvet", "price": 4500000, "promoPrice": 3200000, "rating": 4.9, "sold": 128, "image": "https://placehold.co/400x400/8B5E3C/FFF8F0?text=Sofa+Velvet", "label": "PROMO", "discountPercent": 29 },
  { "id": 2, "name": "Kursi Kantor Ergonomis High Back", "category": "Kursi", "material": "Fabric", "price": 1850000, "promoPrice": 1450000, "rating": 4.8, "sold": 312, "image": "https://placehold.co/400x400/A47148/FFF8F0?text=Kursi+Kantor", "label": "HEMAT", "discountPercent": 22 },
  { "id": 3, "name": "Meja Makan Kayu Jati Solid 6 Kursi", "category": "Meja", "material": "Kayu", "price": 8500000, "promoPrice": null, "rating": 5.0, "sold": 64, "image": "https://placehold.co/400x400/6F4E37/FFF8F0?text=Meja+Makan", "label": "BARU", "discountPercent": 0 },
  { "id": 4, "name": "Lemari Pakaian 3 Pintu Cermin MDF", "category": "Lemari", "material": "MDF/HPL", "price": 3200000, "promoPrice": 2650000, "rating": 4.7, "sold": 95, "image": "https://placehold.co/400x400/8B5E3C/FFF8F0?text=Lemari+Pakaian", "label": "HEMAT", "discountPercent": 17 },
  { "id": 5, "name": "Rak Buku Dinding Kayu 5 Tingkat", "category": "Rak", "material": "Kayu", "price": 950000, "promoPrice": 750000, "rating": 4.6, "sold": 210, "image": "https://placehold.co/400x400/A47148/FFF8F0?text=Rak+Buku", "label": "PROMO", "discountPercent": 21 },
  { "id": 6, "name": "Kasur Springbed Premium Queen Size", "category": "Kasur", "material": "Fabric", "price": 6500000, "promoPrice": 4900000, "rating": 4.9, "sold": 178, "image": "https://placehold.co/400x400/6F4E37/FFF8F0?text=Springbed", "label": "PROMO", "discountPercent": 25 },
  { "id": 7, "name": "Rak Sepatu Minimalis 3 Susun", "category": "Rak Sepatu", "material": "MDF/HPL", "price": 450000, "promoPrice": 350000, "rating": 4.5, "sold": 340, "image": "https://placehold.co/400x400/8B5E3C/FFF8F0?text=Rak+Sepatu", "label": "HEMAT", "discountPercent": 22 },
  { "id": 8, "name": "Sofa Bed Microfiber Multifungsi", "category": "Sofa", "material": "Microfiber", "price": 3800000, "promoPrice": null, "rating": 4.8, "sold": 87, "image": "https://placehold.co/400x400/A47148/FFF8F0?text=Sofa+Bed", "label": "BARU", "discountPercent": 0 },
  { "id": 9, "name": "Kursi Makan Set 4 Pcs Kayu Jati", "category": "Kursi", "material": "Kayu", "price": 2400000, "promoPrice": 1900000, "rating": 4.7, "sold": 145, "image": "https://placehold.co/400x400/6F4E37/FFF8F0?text=Kursi+Makan", "label": "PROMO", "discountPercent": 21 },
  { "id": 10, "name": "Meja Kerja Minimalis Marmer Top", "category": "Meja", "material": "Marmer", "price": 2750000, "promoPrice": 2200000, "rating": 4.9, "sold": 56, "image": "https://placehold.co/400x400/8B5E3C/FFF8F0?text=Meja+Marmer", "label": "HEMAT", "discountPercent": 20 },
  { "id": 11, "name": "Lemari Hias Kaca Tampil Elegan", "category": "Lemari", "material": "Kayu", "price": 4100000, "promoPrice": null, "rating": 4.6, "sold": 38, "image": "https://placehold.co/400x400/A47148/FFF8F0?text=Lemari+Hias", "label": "BARU", "discountPercent": 0 },
  { "id": 12, "name": "Sofa Sudut L-Shape Fabric Premium", "category": "Sofa", "material": "Fabric", "price": 7200000, "promoPrice": 5400000, "rating": 4.9, "sold": 102, "image": "https://placehold.co/400x400/6F4E37/FFF8F0?text=Sofa+Sudut", "label": "PROMO", "discountPercent": 25 }
];

/* ---------- Fetch product data ---------- */
async function loadProducts() {
  try {
    const res = await fetch("data/products.json");
    if (!res.ok) throw new Error("Fetch failed with status " + res.status);
    state.products = await res.json();
  } catch (err) {
    console.warn("Tidak bisa memuat data/products.json (kemungkinan dibuka via file:// tanpa server). Menggunakan data cadangan bawaan.", err);
    state.products = FALLBACK_PRODUCTS;
  }
  renderFilters();
  renderProducts();
}

/* ---------- Render filter sidebar ---------- */
function renderFilters() {
  const catWrap = document.getElementById("categoryFilters");
  const matWrap = document.getElementById("materialFilters");

  catWrap.innerHTML = CATEGORY_OPTIONS.map(
    (opt) => `
    <button class="filter-chip ${state.category === opt.key ? "active" : ""}" data-type="category" data-value="${opt.key}">
      <span class="emoji">${opt.emoji}</span> ${opt.label}
    </button>`
  ).join("");

  matWrap.innerHTML = MATERIAL_OPTIONS.map(
    (opt) => `
    <button class="filter-chip ${state.material === opt.key ? "active" : ""}" data-type="material" data-value="${opt.key}">
      <span class="emoji">${opt.emoji}</span> ${opt.label}
    </button>`
  ).join("");

  document.querySelectorAll(".filter-chip").forEach((btn) => {
    btn.addEventListener("click", () => {
      const { type, value } = btn.dataset;
      if (type === "category") state.category = value;
      if (type === "material") state.material = value;
      renderFilters();
      renderProducts();
    });
  });
}

/* ---------- Filtering + sorting ---------- */
function getFilteredProducts() {
  let list = state.products.filter((p) => {
    const matchCategory = state.category === "Semua" || p.category === state.category;
    const matchMaterial = state.material === "Semua" || p.material === state.material;
    const effectivePrice = p.promoPrice ?? p.price;
    const matchPrice = effectivePrice <= state.maxPrice;
    const matchSearch =
      state.searchQuery.trim() === "" ||
      p.name.toLowerCase().includes(state.searchQuery.trim().toLowerCase()) ||
      p.category.toLowerCase().includes(state.searchQuery.trim().toLowerCase());
    return matchCategory && matchMaterial && matchPrice && matchSearch;
  });

  switch (state.sort) {
    case "harga-rendah":
      list.sort((a, b) => (a.promoPrice ?? a.price) - (b.promoPrice ?? b.price));
      break;
    case "harga-tinggi":
      list.sort((a, b) => (b.promoPrice ?? b.price) - (a.promoPrice ?? a.price));
      break;
    case "rating":
      list.sort((a, b) => b.rating - a.rating);
      break;
    case "populer":
      list.sort((a, b) => b.sold - a.sold);
      break;
    default:
      break; // relevansi = default order
  }
  return list;
}

/* ---------- Render product grid ---------- */
function renderProducts() {
  const grid = document.getElementById("productGrid");
  const countLabel = document.getElementById("productCount");
  const list = getFilteredProducts();

  countLabel.innerHTML = `<strong>${list.length}</strong> produk ditemukan`;

  if (list.length === 0) {
    grid.innerHTML = `
      <div class="empty-state">
        <span class="emoji">🔍</span>
        <p>Tidak ada produk yang cocok dengan filter Anda.</p>
      </div>`;
    return;
  }

  grid.innerHTML = list.map((p) => buildProductCard(p)).join("");

  // wire up wishlist buttons
  grid.querySelectorAll(".wishlist-btn").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const id = Number(btn.dataset.id);
      if (state.wishlist.has(id)) {
        state.wishlist.delete(id);
        btn.classList.remove("active");
      } else {
        state.wishlist.add(id);
        btn.classList.add("active");
      }
    });
  });

  observeFadeUp();
}

function buildProductCard(p) {
  const labelClass =
    p.label === "PROMO" ? "promo" : p.label === "BARU" ? "baru" : "hemat";
  const isWishlisted = state.wishlist.has(p.id);
  const hasPromo = p.promoPrice !== null && p.promoPrice !== undefined;

  return `
    <div class="product-card fade-up">
      <div class="product-image-wrap">
        <span class="product-label ${labelClass}">${p.label}${p.label === "HEMAT" && p.discountPercent ? " " + p.discountPercent + "%" : ""}</span>
        <button class="wishlist-btn ${isWishlisted ? "active" : ""}" data-id="${p.id}" aria-label="Wishlist">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="${isWishlisted ? "currentColor" : "none"}" stroke="currentColor" stroke-width="2">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
          </svg>
        </button>
        <img src="${p.image}" alt="${p.name}" loading="lazy" />
      </div>
      <div class="product-info">
        <div class="product-category">${p.category} · ${p.material}</div>
        <div class="product-name">${p.name}</div>
        <div class="product-rating">
          <span class="star">★</span> ${p.rating.toFixed(1)} <span>· ${p.sold} terjual</span>
        </div>
        <div class="product-price-row">
          <span class="price-current">${formatRupiah(hasPromo ? p.promoPrice : p.price)}</span>
          ${hasPromo ? `<span class="price-original">${formatRupiah(p.price)}</span>` : ""}
          ${hasPromo && p.discountPercent ? `<span class="price-discount-badge">Hemat ${p.discountPercent}%</span>` : ""}
        </div>
        <div class="product-actions">
          <a class="btn-wa-card" href="${waLink(p.name)}" target="_blank" rel="noopener">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.87.5 3.62 1.43 5.15L2 22l5.13-1.5a9.85 9.85 0 0 0 4.91 1.31c5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2zm0 18.06c-1.5 0-2.94-.4-4.2-1.15l-.3-.18-3.08.9.91-3-.2-.31a8.05 8.05 0 0 1-1.24-4.3c0-4.46 3.63-8.09 8.1-8.09 4.46 0 8.09 3.63 8.09 8.09s-3.63 8.09-8.08 8.09zm4.4-6.06c-.24-.12-1.43-.7-1.65-.78-.22-.08-.38-.12-.54.12-.16.24-.62.78-.76.94-.14.16-.28.18-.52.06-.24-.12-1.01-.37-1.92-1.18-.71-.63-1.19-1.41-1.33-1.65-.14-.24-.01-.37.11-.49.12-.12.27-.31.4-.47.13-.16.18-.27.27-.45.09-.18.04-.33-.04-.45-.08-.12-.5-1.2-.68-1.65-.18-.43-.37-.37-.5-.38-.13-.01-.28-.01-.43-.01-.15 0-.39.06-.6.3-.21.24-.8.78-.8 1.9 0 1.12.82 2.2.93 2.35.11.15 1.55 2.37 3.76 3.23 2.21.86 2.21.57 2.61.53.4-.04 1.29-.53 1.47-1.04.18-.51.18-.95.13-1.04-.05-.09-.19-.15-.43-.27z"/></svg>
            Chat
          </a>
        </div>
      </div>
    </div>`;
}

/* ---------- Reveal animation on scroll ---------- */
function observeFadeUp() {
  const items = document.querySelectorAll(".fade-up:not(.visible)");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 }
  );
  items.forEach((item) => observer.observe(item));
}

/* ---------- Price slider ---------- */
function initPriceSlider() {
  const slider = document.getElementById("priceRange");
  const valueLabel = document.getElementById("priceValue");

  slider.addEventListener("input", () => {
    state.maxPrice = Number(slider.value);
    valueLabel.textContent = formatRupiah(state.maxPrice);
    renderProducts();
  });
}

/* ---------- Sort select ---------- */
function initSortSelect() {
  const select = document.getElementById("sortSelect");
  select.addEventListener("change", () => {
    state.sort = select.value;
    renderProducts();
  });
}

/* ---------- Reset all filters ---------- */
function initResetButton() {
  document.getElementById("resetFilters").addEventListener("click", () => {
    state.category = "Semua";
    state.material = "Semua";
    state.maxPrice = 20000000;
    state.sort = "relevansi";

    document.getElementById("priceRange").value = 20000000;
    document.getElementById("priceValue").textContent = formatRupiah(20000000);
    document.getElementById("sortSelect").value = "relevansi";

    renderFilters();
    renderProducts();
  });
}

/* ---------- Mobile nav toggle ---------- */
function initMobileNav() {
  const toggle = document.getElementById("navToggle");
  const menu = document.getElementById("mobileMenu");
  toggle.addEventListener("click", () => {
    menu.classList.toggle("open");
  });
}

/* ---------- Mobile filter drawer ---------- */
function initMobileFilterDrawer() {
  const openBtn = document.getElementById("openFilterDrawer");
  const closeBtn = document.getElementById("closeFilterDrawer");
  const panel = document.getElementById("filterPanel");
  const overlay = document.getElementById("filterOverlay");

  function closeDrawer() {
    panel.classList.remove("open");
    overlay.classList.remove("open");
  }

  openBtn.addEventListener("click", () => {
    panel.classList.add("open");
    overlay.classList.add("open");
  });
  closeBtn.addEventListener("click", closeDrawer);
  overlay.addEventListener("click", closeDrawer);
}

/* ---------- Countdown timer ---------- */
function initCountdown() {
  const target = new Date();
  target.setDate(target.getDate() + 7);

  const dayEl = document.getElementById("cdDays");
  const hourEl = document.getElementById("cdHours");
  const minEl = document.getElementById("cdMinutes");
  const secEl = document.getElementById("cdSeconds");

  function tick() {
    const now = new Date();
    let diff = Math.max(0, target - now);

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    diff -= days * 1000 * 60 * 60 * 24;
    const hours = Math.floor(diff / (1000 * 60 * 60));
    diff -= hours * 1000 * 60 * 60;
    const minutes = Math.floor(diff / (1000 * 60));
    diff -= minutes * 1000 * 60;
    const seconds = Math.floor(diff / 1000);

    dayEl.textContent = String(days).padStart(2, "0");
    hourEl.textContent = String(hours).padStart(2, "0");
    minEl.textContent = String(minutes).padStart(2, "0");
    secEl.textContent = String(seconds).padStart(2, "0");
  }

  tick();
  setInterval(tick, 1000);
}

/* ---------- Smooth navbar background on scroll (optional polish) ---------- */
function initNavbarScroll() {
  const navbar = document.querySelector(".navbar");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 10) {
      navbar.style.boxShadow = "0 4px 16px rgba(46,33,24,0.08)";
    } else {
      navbar.style.boxShadow = "none";
    }
  });
}

/* ---------- Search bar ---------- */
function initSearchInputs() {
  const desktopInput = document.getElementById("searchInputDesktop");
  const mobileInput = document.getElementById("searchInputMobile");

  function handleSearch(value) {
    state.searchQuery = value;
    renderProducts();
    // scroll ke katalog supaya hasil pencarian langsung terlihat
    const catalogSection = document.getElementById("katalog");
    if (value.trim() !== "" && catalogSection) {
      catalogSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  desktopInput.addEventListener("input", (e) => {
    mobileInput.value = e.target.value;
    handleSearch(e.target.value);
  });
  mobileInput.addEventListener("input", (e) => {
    desktopInput.value = e.target.value;
    handleSearch(e.target.value);
  });
}

/* ---------- Init ---------- */
document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("priceValue").textContent = formatRupiah(state.maxPrice);
  loadProducts();
  initPriceSlider();
  initSortSelect();
  initResetButton();
  initMobileNav();
  initMobileFilterDrawer();
  initCountdown();
  initNavbarScroll();
  initSearchInputs();
});
