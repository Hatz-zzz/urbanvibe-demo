// ============================================================================
// UrbanVibe — Vanilla JavaScript (modular)
// ============================================================================

/* ---- Cart state (localStorage) ---- */
const Cart = (() => {
  const STORAGE_KEY = "urbanvibe_cart";
  let items = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

  const save = () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    UI.updateCartBadge();
    UI.renderCartDrawer();
    if (typeof renderCartPage === "function") renderCartPage();
  };

  const findIndex = (productId, color, size) =>
    items.findIndex(
      (i) =>
        i.productId === productId && i.color === color && i.size === size
    );

  return {
    getItems: () => items,

    add: (productId, color, size, qty = 1) => {
      const product = getProductById(productId);
      if (!product) return;
      const idx = findIndex(productId, color, size);
      if (idx > -1) {
        items[idx].qty += qty;
      } else {
        items.push({
          productId,
          name: product.name,
          price: product.salePrice || product.price,
          image: product.images[0],
          color,
          size,
          qty
        });
      }
      save();
    },

    setQty: (productId, color, size, qty) => {
      const idx = findIndex(productId, color, size);
      if (idx > -1) {
        if (qty <= 0) {
          items.splice(idx, 1);
        } else {
          items[idx].qty = qty;
        }
        save();
      }
    },

    remove: (productId, color, size) => {
      const idx = findIndex(productId, color, size);
      if (idx > -1) {
        items.splice(idx, 1);
        save();
      }
    },

    clear: () => {
      items = [];
      save();
    },

    subtotal: () =>
      items.reduce((sum, i) => sum + i.price * i.qty, 0),

    count: () => items.reduce((sum, i) => sum + i.qty, 0)
  };
})();

/* ---- UI module ---- */
const UI = (() => {
  const cartBadge = document.getElementById("cart-badge");
  const cartDrawer = document.getElementById("cart-drawer");
  const cartBackdrop = document.getElementById("cart-drawer-backdrop");
  const cartBody = document.getElementById("cart-drawer-body");
  const cartSummary = document.getElementById("cart-summary");
  const cartEmpty = document.getElementById("cart-empty");

  let currentColor = null;
  let currentSize = null;

  const updateCartBadge = () => {
    if (!cartBadge) return;
    const count = Cart.count();
    cartBadge.textContent = count;
    cartBadge.style.display = count > 0 ? "flex" : "none";
  };

  const formatMoney = (amount) =>
    new Intl.NumberFormat(URBANVIBE_CONFIG.brand.locale, {
      style: "currency",
      currency: URBANVIBE_CONFIG.brand.currencyCode
    }).format(amount);

  const renderCartDrawer = () => {
    if (!cartBody) return;
    const items = Cart.getItems();
    const subtotal = Cart.subtotal();

    if (items.length === 0) {
      cartEmpty.style.display = "block";
      cartBody.style.display = "none";
      cartSummary.style.display = "none";
      if (cartBackdrop) cartBackdrop.classList.remove("open");
      if (cartDrawer) cartDrawer.classList.remove("open");
      return;
    }

    cartEmpty.style.display = "none";
    cartBody.style.display = "block";
    cartSummary.style.display = "block";

    cartBody.innerHTML = "";

    // items
    items.forEach((item) => {
      const el = document.createElement("div");
      el.className = "cart-item";
      el.innerHTML = `
        <div class="cart-item-image">
          <img src="${item.image}" alt="${escapeHtml(item.name)}" loading="lazy" onerror="this.onerror=null;this.src='assets/images/fallback.svg';">
        </div>
        <div class="cart-item-details">
          <div class="cart-item-title">${escapeHtml(item.name)}</div>
          <div class="cart-item-meta">${item.size} · ${item.color}</div>
        </div>
        <div class="cart-item-actions">
          <div class="qty-control">
            <button type="button" aria-label="Kurangi jumlah ${escapeHtml(item.name)}" data-action="dec" data-pid="${item.productId}" data-color="${escapeHtml(item.color)}" data-size="${escapeHtml(item.size)}">−</button>
            <span class="qty-value">${item.qty}</span>
            <button type="button" aria-label="Tambah jumlah ${escapeHtml(item.name)}" data-action="inc" data-pid="${item.productId}" data-color="${escapeHtml(item.color)}" data-size="${escapeHtml(item.size)}">+</button>
          </div>
          <button type="button" class="remove-item" aria-label="Hapus ${escapeHtml(item.name)} dari keranjang" data-pid="${item.productId}" data-color="${escapeHtml(item.color)}" data-size="${escapeHtml(item.size)}">×</button>
        </div>
      `;
      cartBody.appendChild(el);
    });

    // summary
    const shipping = URBANVIBE_CONFIG.brand.shippingFee;
    const total = subtotal + shipping;
    cartSummary.innerHTML = `
      <div class="cart-summary-row"><span>Subtotal</span><span>${formatMoney(subtotal)}</span></div>
      <div class="cart-summary-row"><span>Ongkir</span><span>${formatMoney(shipping)}</span></div>
      <div class="cart-summary-row total"><span>Total</span><span>${formatMoney(total)}</span></div>
      <button type="button" class="btn btn-primary btn-block" id="cart-checkout-btn">Lanjutkan ke checkout</button>
      <button type="button" class="btn btn-secondary btn-block" style="margin-top: var(--space-3);" id="cart-continue-btn">Lanjutkan belanja</button>
    `;

    // wire events
    cartBody.querySelectorAll("[data-action]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const pid = Number(btn.dataset.pid);
        const color = btn.dataset.color;
        const size = btn.dataset.size;
        if (btn.dataset.action === "inc") Cart.add(pid, color, size, 1);
        else Cart.setQty(pid, color, size, Cart.getItems().find((i) => i.productId === pid && i.color === color && i.size === size).qty - 1);
      });
    });
    cartBody.querySelectorAll(".remove-item").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        Cart.remove(Number(btn.dataset.pid), btn.dataset.color, btn.dataset.size);
      });
    });
    const checkoutBtn = document.getElementById("cart-checkout-btn");
    if (checkoutBtn) {
      checkoutBtn.addEventListener("click", () => {
        closeCart();
        navigate("checkout.html");
      });
    }
    const continueBtn = document.getElementById("cart-continue-btn");
    if (continueBtn) {
      continueBtn.addEventListener("click", closeCart);
    }
  };

  const openCart = () => {
    if (cartDrawer) cartDrawer.classList.add("open");
    if (cartBackdrop) cartBackdrop.classList.add("open");
    renderCartDrawer();
    if (cartDrawer) cartDrawer.focus();
  };

  const closeCart = () => {
    if (cartDrawer) cartDrawer.classList.remove("open");
    if (cartBackdrop) cartBackdrop.classList.remove("open");
  };

  const escapeHtml = (text) => {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
  };

  // product card rendering
  const renderProductCard = (product) => {
    const sale = product.salePrice
      ? `<span class="sale">${formatMoney(product.salePrice)}</span><span class="old">${formatMoney(product.price)}</span>`
      : `<span>${formatMoney(product.price)}</span>`;
    const secondImage = product.images[1] || product.images[0];
    return `
      <article class="product-card" data-id="${product.id}">
        <div class="product-media">
          <img src="${product.images[0]}" alt="${escapeHtml(product.name)}" loading="lazy" onerror="this.onerror=null;this.src='assets/images/fallback.svg';">
          ${product.salePrice ? `<span class="badge badge-sale">-${Math.round((1 - product.salePrice / product.price) * 100)}%</span>` : product.featured ? `<span class="badge">Terlaris</span>` : ""}
          <img class="product-swap" src="${secondImage}" onerror="this.onerror=null;this.style.display='none';" alt="${escapeHtml(product.name)} detail" loading="lazy">
          <button type="button" class="product-wishlist" aria-label="Tambahkan ke wishlist" data-id="${product.id}">
            <svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21.2l7.8-7.7 1-1.1a5.5 5.5 0 0 0 0-7.8z"/></svg>
          </button>
        </div>
        <div class="product-info">
          <div class="product-category">${escapeHtml(product.category)}</div>
          <h3 class="product-title">${escapeHtml(product.name)}</h3>
          <div class="product-price">${sale}</div>
          <div class="product-add">
            <a href="product.html?id=${product.id}" class="btn btn-secondary btn-sm">Lihat detail</a>
          </div>
        </div>
      </article>
    `;
  };

  const renderProductGrid = (containerId, products) => {
    const container = document.getElementById(containerId);
    if (!container) return;
    if (products.length === 0) {
      container.innerHTML = `
        <div class="text-center" style="padding: var(--space-12) var(--space-4);">
          <p style="color: var(--muted);">Produk tidak ditemukan.</p>
          <a href="shop.html" class="btn btn-secondary">Lihat semua produk</a>
        </div>
      `;
      return;
    }
    container.innerHTML = products.map(renderProductCard).join("");
    // wishlist toggle
    container.querySelectorAll(".product-wishlist").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        btn.classList.toggle("is-active");
      });
    });
  };

  // size swatch state
  const setActiveColor = (hex) => {
    currentColor = hex;
    document.querySelectorAll(".color-swatch").forEach((sw) => {
      const active = sw.dataset.hex === hex;
      sw.classList.toggle("is-active", active);
      sw.setAttribute("aria-checked", active ? "true" : "false");
    });
  };

  const setActiveSize = (size) => {
    currentSize = size;
    document.querySelectorAll(".size-btn").forEach((btn) => {
      const active = btn.dataset.size === size;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });
  };

  return {
    updateCartBadge,
    renderCartDrawer,
    openCart,
    closeCart,
    renderProductCard,
    renderProductGrid,
    setActiveColor,
    setActiveSize,
    escapeHtml,
    formatMoney
  };
})();

/* ---- Navigation helper ---- */
function navigate(href) {
  window.location.href = href;
}

/* ---- Header: search inline, mobile menu, cart ---- */
function initHeader() {
  const searchBtn = document.getElementById("search-btn");
  const searchInline = document.getElementById("search-inline");
  const searchInput = document.getElementById("search-input");
  const cartBtn = document.getElementById("cart-btn");
  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");

  if (searchBtn && searchInline) {
    let open = false;
    searchBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      open = !open;
      searchInline.classList.toggle("open", open);
      searchBtn.setAttribute("aria-expanded", open ? "true" : "false");
      if (open) searchInput.focus();
    });
    document.addEventListener("click", (e) => {
      if (open && !searchInline.contains(e.target) && e.target !== searchBtn) {
        open = false;
        searchInline.classList.remove("open");
        searchBtn.setAttribute("aria-expanded", "false");
      }
    });
  }

  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      const q = e.target.value.toLowerCase().trim();
      const cards = document.querySelectorAll(".product-card");
      cards.forEach((card) => {
        const title = card.querySelector(".product-title").textContent.toLowerCase();
        const cat = card.querySelector(".product-category").textContent.toLowerCase();
        card.style.display = title.includes(q) || cat.includes(q) ? "" : "none";
      });
    });
  }

  if (cartBtn) {
    cartBtn.addEventListener("click", (e) => {
      e.preventDefault();
      UI.openCart();
    });
  }

  if (mobileMenuBtn && mobileMenu) {
    let open = false;
    mobileMenuBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      open = !open;
      mobileMenu.classList.toggle("open", open);
      mobileMenuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });
    document.addEventListener("click", (e) => {
      if (open && !mobileMenu.contains(e.target) && e.target !== mobileMenuBtn) {
        open = false;
        mobileMenu.classList.remove("open");
        mobileMenuBtn.setAttribute("aria-expanded", "false");
      }
    });
  }
}

/* ---- Shop page: filters & sorting ---- */
function initShop() {
  const products = getAllProducts();
  const grid = document.getElementById("shop-grid");
  const categorySelect = document.getElementById("filter-category");
  const sizeSelect = document.getElementById("filter-size");
  const colorSelect = document.getElementById("filter-color");
  const sortSelect = document.getElementById("filter-sort");
  const minPriceInput = document.getElementById("filter-min-price");
  const maxPriceInput = document.getElementById("filter-max-price");
  const resetBtn = document.getElementById("filter-reset");

  const allCategories = [...new Set(products.map((p) => p.category))];
  const allSizes = [...new Set(products.flatMap((p) => p.sizes))];
  const allColors = [...new Set(products.flatMap((p) => p.colors.map((c) => c.name)))];

  if (categorySelect) {
    allCategories.forEach((c) => {
      const o = document.createElement("option");
      o.value = c;
      o.textContent = c;
      categorySelect.appendChild(o);
    });
  }
  if (sizeSelect) {
    allSizes.forEach((s) => {
      const o = document.createElement("option");
      o.value = s;
      o.textContent = s;
      sizeSelect.appendChild(o);
    });
  }
  if (colorSelect) {
    allColors.forEach((c) => {
      const o = document.createElement("option");
      o.value = c;
      o.textContent = c;
      colorSelect.appendChild(o);
    });
  }

  const qp = new URLSearchParams(location.search).get("category");
  if (qp && categorySelect) categorySelect.value = qp;

  const applyFilters = () => {
    const cat = categorySelect ? categorySelect.value : "";
    const sz = sizeSelect ? sizeSelect.value : "";
    const col = colorSelect ? colorSelect.value : "";
    const min = minPriceInput ? Number(minPriceInput.value) : 0;
    const max = maxPriceInput ? Number(maxPriceInput.value) : Infinity;
    const sort = sortSelect ? sortSelect.value : "default";

    let filtered = products.filter((p) => {
      if (cat && p.category !== cat) return false;
      if (sz && !p.sizes.includes(sz)) return false;
      if (col && !p.colors.some((c) => c.name === col)) return false;
      const price = p.salePrice || p.price;
      if (price < min || price > max) return false;
      return true;
    });

    if (sort === "price-asc") filtered.sort((a, b) => (a.salePrice || a.price) - (b.salePrice || b.price));
    else if (sort === "price-desc") filtered.sort((a, b) => (b.salePrice || b.price) - (a.salePrice || a.price));
    else if (sort === "name-asc") filtered.sort((a, b) => a.name.localeCompare(b.name));

    UI.renderProductGrid("shop-grid", filtered);
  };

  [categorySelect, sizeSelect, colorSelect, sortSelect, minPriceInput, maxPriceInput].forEach((el) => {
    if (el) el.addEventListener("change", applyFilters);
  });
  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      if (categorySelect) categorySelect.value = "";
      if (sizeSelect) sizeSelect.value = "";
      if (colorSelect) colorSelect.value = "";
      if (sortSelect) sortSelect.value = "default";
      if (minPriceInput) minPriceInput.value = "";
      if (maxPriceInput) maxPriceInput.value = "";
      applyFilters();
    });
  }

  applyFilters();
}

/* ---- Product detail page ---- */
function initProduct() {
  const params = new URLSearchParams(window.location.search);
  const id = params.get("id");
  const product = id ? getProductById(id) : getAllProducts()[0];

  if (!product) return;

  // title
  const titleEl = document.getElementById("product-title");
  if (titleEl) titleEl.textContent = product.name;

  // main image + thumbnails
  const mainImage = document.getElementById("product-main-image");
  if (mainImage) mainImage.src = product.images[0];

  const thumbContainer = document.getElementById("product-thumbnails");
  if (thumbContainer) {
    product.images.forEach((src, i) => {
      const thumb = document.createElement("img");
      thumb.src = src;
      thumb.alt = `${product.name} gambar ${i + 1}`;
      thumb.className = i === 0 ? "thumb is-active" : "thumb";
      thumb.addEventListener("click", () => {
        mainImage.src = src;
        thumbContainer.querySelectorAll("img").forEach((t, j) => {
          t.className = j === i ? "thumb is-active" : "thumb";
        });
      });
      thumbContainer.appendChild(thumb);
    });
  }

  // info
  const nameEl = document.getElementById("product-name");
  const priceEl = document.getElementById("product-price");
  const descEl = document.getElementById("product-description");
  if (nameEl) nameEl.textContent = product.name;
  if (priceEl) {
    if (product.salePrice) {
      priceEl.innerHTML = `<span class="sale">${UI.formatMoney(product.salePrice)}</span> <span class="old">${UI.formatMoney(product.price)}</span>`;
    } else {
      priceEl.textContent = UI.formatMoney(product.price);
    }
  }
  if (descEl) descEl.textContent = product.description;
  const catEl = document.getElementById("product-category");
  if (catEl) catEl.textContent = product.category;
  document.title = product.name + " — " + URBANVIBE_CONFIG.brand.name;

  // color swatches
  const colorContainer = document.getElementById("color-swatches");
  let selectedColor = product.colors[0].hex;
  if (colorContainer) {
    product.colors.forEach((c) => {
      const sw = document.createElement("button");
      sw.type = "button";
      sw.className = "color-swatch";
      sw.style.backgroundColor = c.hex;
      sw.dataset.hex = c.hex;
      sw.title = c.name;
      sw.setAttribute("aria-checked", c.hex === selectedColor ? "true" : "false");
      sw.addEventListener("click", () => {
        selectedColor = c.hex;
        UI.setActiveColor(c.hex);
      });
      colorContainer.appendChild(sw);
    });
    UI.setActiveColor(selectedColor);
  }

  // size buttons
  const sizeContainer = document.getElementById("size-selector");
  let selectedSize = product.sizes[0];
  if (sizeContainer) {
    product.sizes.forEach((s) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "size-btn";
      btn.dataset.size = s;
      btn.textContent = s;
      btn.setAttribute("aria-pressed", s === selectedSize ? "true" : "false");
      btn.addEventListener("click", () => {
        selectedSize = s;
        UI.setActiveSize(s);
      });
      sizeContainer.appendChild(btn);
    });
    UI.setActiveSize(selectedSize);
  }

  // add to cart
  const addBtn = document.getElementById("add-to-cart");
  if (addBtn) {
    addBtn.addEventListener("click", () => {
      if (!selectedColor || !selectedSize) return;
      Cart.add(product.id, selectedColor, selectedSize, 1);
      addBtn.textContent = "Ditambahkan ke keranjang";
      addBtn.classList.add("btn-accent");
      setTimeout(() => {
        addBtn.textContent = "Tambahkan ke keranjang";
        addBtn.classList.remove("btn-accent");
      }, 1500);
      UI.openCart();
    });
  }

  // related products (same category, exclude self)
  const relatedContainer = document.getElementById("related-products");
  if (relatedContainer) {
    const related = getAllProducts().filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);
    relatedContainer.innerHTML = related.map(UI.renderProductCard).join("");
    relatedContainer.querySelectorAll(".product-wishlist").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        btn.classList.toggle("is-active");
      });
    });
  }
}

/* ---- Size Guide modal ---- */
function initSizeGuide() {
  const trigger = document.getElementById("size-guide-trigger");
  const modal = document.getElementById("size-guide-modal");
  const closeBtn = document.getElementById("size-guide-close");
  const tableContainer = document.getElementById("size-guide-table-container");

  if (!trigger || !modal) return;

  const sg = URBANVIBE_CONFIG.sizeGuide;

  if (tableContainer) {
    let html = `<p style="margin-bottom: var(--space-4); font-size: var(--text-sm); color: var(--muted);">${sg.intro}</p>`;
    [sg.tops, sg.bottoms].forEach((group) => {
      html += `<table class="size-guide-table"><caption style="caption-side: top; text-align: left; font-family: var(--font-display); font-size: var(--text-xl); font-weight: 700; margin-bottom: var(--space-2);">${group.title}</caption><thead><tr>`;
      group.columns.forEach((col) => {
        html += `<th>${col}</th>`;
      });
      html += `</tr></thead><tbody>`;
      group.rows.forEach((row) => {
        html += `<tr>`;
        row.forEach((cell) => {
          html += `<td>${cell}</td>`;
        });
        html += `</tr>`;
      });
      html += `</tbody></table><p class="size-guide-caption">${group.note}</p>`;
    });
    tableContainer.innerHTML = html;
  }

  const openModal = () => {
    modal.classList.add("open");
    closeBtn.focus();
    trapFocus(modal);
  };
  const closeModal = () => {
    modal.classList.remove("open");
    trigger.focus();
  };

  trigger.addEventListener("click", (e) => {
    e.preventDefault();
    openModal();
  });
  closeBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal || e.target.classList.contains("size-guide-backdrop")) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("open")) closeModal();
  });
}

function trapFocus(modal) {
  const focusable = modal.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  const handler = (e) => {
    if (!modal.classList.contains("open")) return;
    if (e.key !== "Tab") return;
    if (e.shiftKey) {
      if (document.activeElement === first) {
        e.preventDefault();
        last.focus();
      }
    } else {
      if (document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  };
  modal.addEventListener("keydown", handler);
  // cleanup on close handled externally; keep simple
}

/* ---- Lookbook: filter + lightbox ---- */
function initLookbook() {
  const images = URBANVIBE_CONFIG.lookbookImages;
  const collections = URBANVIBE_CONFIG.lookbookCollections;
  const filterContainer = document.getElementById("lookbook-filter");
  const grid = document.getElementById("lookbook-grid");
  let activeCollection = "all";

  if (filterContainer) {
    collections.forEach((c) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = c.id === activeCollection ? "btn btn-accent btn-sm" : "btn btn-secondary btn-sm";
      btn.textContent = c.label;
      btn.addEventListener("click", () => {
        activeCollection = c.id;
        filterContainer.querySelectorAll("button").forEach((b) => {
          const active = b.textContent === c.label;
          b.className = active ? "btn btn-accent btn-sm" : "btn btn-secondary btn-sm";
        });
        renderGrid();
      });
      filterContainer.appendChild(btn);
    });
  }

  const renderGrid = () => {
    if (!grid) return;
    const filtered = activeCollection === "all" ? images : images.filter((i) => i.collection === activeCollection);
    grid.innerHTML = filtered.map((item, i) => {
      const featured = i < 2;
      return `
        <figure style="margin:0; position:relative; border: var(--border-width) solid var(--line); border-radius: var(--radius); overflow:hidden; aspect-ratio: 3/4; background: var(--surface); cursor:pointer;" data-image="${escapeHtmlAttr(item.image)}" data-title="${escapeHtmlAttr(item.title)}">
          <img src="${item.image}" alt="${escapeHtmlAttr(item.title)}" class="w-full h-full object-cover transition-transform duration-300 hover:scale-105" onerror="this.onerror=null;this.src='assets/images/fallback.svg';">
        </figure>
      `;
    }).join("");
    grid.querySelectorAll("figure").forEach((fig) => {
      fig.addEventListener("click", () => {
        openLightbox(fig.dataset.image, fig.dataset.title);
      });
    });
  };

  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightbox-image");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const lightboxClose = document.getElementById("lightbox-close");

  let lightboxIndex = 0;
  let lightboxItems = [];

  const openLightbox = (src, title) => {
    lightboxItems = images.map((i) => ({ src: i.image, title: i.title }));
    lightboxIndex = lightboxItems.findIndex((i) => i.src === src);
    if (lightboxIndex < 0) lightboxIndex = 0;
    setLightboxItem();
    lightbox.classList.add("open");
    lightboxClose.focus();
  };

  const setLightboxItem = () => {
    const item = lightboxItems[lightboxIndex];
    if (lightboxImage) lightboxImage.src = item.src;
    if (lightboxCaption) lightboxCaption.textContent = item.title;
  };

  const closeLightbox = () => lightbox.classList.remove("open");

  const nextItem = () => {
    lightboxIndex = (lightboxIndex + 1) % lightboxItems.length;
    setLightboxItem();
  };
  const prevItem = () => {
    lightboxIndex = (lightboxIndex - 1 + lightboxItems.length) % lightboxItems.length;
    setLightboxItem();
  };

  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightbox) {
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox || e.target.classList.contains("modal-backdrop")) closeLightbox();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowRight") nextItem();
    if (e.key === "ArrowLeft") prevItem();
  });

  renderGrid();
}

/* ---- Checkout & Contact forms ---- */
function initForms() {
  const checkoutForm = document.getElementById("checkout-form");
  const contactForm = document.getElementById("contact-form");

  const showMessage = (form, type, text) => {
    let msg = form.querySelector(".form-message");
    if (!msg) {
      msg = document.createElement("div");
      msg.className = "form-message";
      form.prepend(msg);
    }
    msg.className = "form-message alert " + (type === "success" ? "alert-success" : "alert-error");
    msg.textContent = text;
    msg.style.display = "block";
    setTimeout(() => { msg.style.display = "none"; }, 5000);
  };

  const validateField = (field) => {
    let error = "";
    if (field.hasAttribute("required") && !field.value.trim()) {
      error = "Harap diisi.";
    }
    if (field.type === "email" && field.value.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value)) {
      error = "Masukkan alamat email yang valid.";
    }
    const existing = field.parentNode.querySelector(".field-error");
    if (existing) existing.remove();
    if (error) {
      const err = document.createElement("p");
      err.className = "field-error";
      err.style.color = "var(--accent)";
      err.style.fontSize = "var(--text-xs)";
      err.style.marginTop = "var(--space-1)";
      err.textContent = error;
      field.parentNode.appendChild(err);
      field.setAttribute("aria-invalid", "true");
    } else {
      field.setAttribute("aria-invalid", "false");
    }
    return !error;
  };

  const setupValidation = (form) => {
    form.querySelectorAll("input, select, textarea").forEach((field) => {
      field.addEventListener("blur", () => validateField(field));
      field.addEventListener("input", () => {
        if (field.getAttribute("aria-invalid") === "true") validateField(field);
      });
    });
  };

  if (checkoutForm) {
    setupValidation(checkoutForm);
    // order summary render
    renderCheckoutSummary();
    checkoutForm.addEventListener("submit", (e) => {
      e.preventDefault();
      let valid = true;
      checkoutForm.querySelectorAll("input[required], select[required], textarea[required]").forEach((f) => {
        if (!validateField(f)) valid = false;
      });
      if (!valid) return;
      Cart.clear();
      showMessage(checkoutForm, "success", "Pesanan Anda telah kami terima. Kami akan segera memproses dan mengonfirmasi pembayaran.");
      checkoutForm.reset();
    });
  }

  if (contactForm) {
    setupValidation(contactForm);
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      let valid = true;
      contactForm.querySelectorAll("input[required], select[required], textarea[required]").forEach((f) => {
        if (!validateField(f)) valid = false;
      });
      if (!valid) return;
      showMessage(contactForm, "success", "Pesan Anda telah terkirim. Kami akan membalas secepatnya.");
      contactForm.reset();
    });
  }
}

function renderCheckoutSummary() {
  const container = document.getElementById("checkout-summary");
  if (!container) return;
  const items = Cart.getItems();
  const subtotal = Cart.subtotal();
  const shipping = URBANVIBE_CONFIG.brand.shippingFee;
  const total = subtotal + shipping;

  if (items.length === 0) {
    container.innerHTML = `<p style="color: var(--muted);">Keranjang Anda kosong.</p>`;
    return;
  }

  let html = items.map((item) => `
    <div style="display:flex; gap: var(--space-3); margin-bottom: var(--space-3);">
      <img src="${item.image}" alt="" style="width:48px;height:64px;object-fit:cover;border: var(--border-width) solid var(--line);border-radius: var(--radius);">
      <div style="flex:1;">
        <div style="font-size: var(--text-sm); font-weight: 600;">${UI.escapeHtml(item.name)}</div>
        <div style="font-size: var(--text-xs); color: var(--muted);">${item.size} · ${item.color}</div>
        <div style="font-size: var(--text-sm);">${item.qty} × ${UI.formatMoney(item.price)}</div>
      </div>
    </div>
  `).join("");

  html += `
    <div style="border-top: var(--border-width) solid var(--line); padding-top: var(--space-3); margin-top: var(--space-3);">
      <div style="display:flex; justify-content:space-between; font-size: var(--text-sm); margin-bottom: var(--space-2);"><span>Subtotal</span><span>${UI.formatMoney(subtotal)}</span></div>
      <div style="display:flex; justify-content:space-between; font-size: var(--text-sm); margin-bottom: var(--space-2);"><span>Ongkir</span><span>${UI.formatMoney(shipping)}</span></div>
      <div style="display:flex; justify-content:space-between; font-size: var(--text-lg); font-weight: 700; border-top: var(--border-width) solid var(--line); padding-top: var(--space-2);"><span>Total</span><span>${UI.formatMoney(total)}</span></div>
    </div>
  `;
  container.innerHTML = html;
}

function escapeHtmlAttr(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

/* ---- Beranda: produk unggulan ---- */
function initHome() {
  const featured = getAllProducts().filter((p) => p.featured);
  const list = featured.length ? featured : getAllProducts().slice(0, 3);
  UI.renderProductGrid("featured-grid", list);
  const cats = [...new Set(getAllProducts().map((p) => p.category))];
  const wrap = document.getElementById("home-categories");
  if (wrap) wrap.innerHTML = cats.map((c) => {
    const ps = getAllProducts().filter((p) => p.category === c);
    return `<a class="cat-tile" href="shop.html?category=${encodeURIComponent(c)}"><img src="${ps[0].images[0]}" alt="" loading="lazy" onerror="this.onerror=null;this.src='assets/images/fallback.svg';"><span class="cat-name">${UI.escapeHtml(c)}</span><span class="cat-count">${ps.length} produk</span></a>`;
  }).join("");
}

/* ---- Halaman keranjang ---- */
function renderCartPage() {
  const list = document.getElementById("cart-page-items");
  if (!list) return;
  const summary = document.getElementById("cart-page-summary");
  const empty = document.getElementById("cart-page-empty");
  const items = Cart.getItems();
  const box = summary.parentElement.parentElement;
  if (items.length === 0) {
    list.innerHTML = "";
    box.style.display = "none";
    empty.classList.remove("hidden");
    return;
  }
  box.style.display = "";
  empty.classList.add("hidden");
  list.innerHTML = items.map((item) => `
    <div class="cart-item">
      <div class="cart-item-image"><img src="${item.image}" alt="${UI.escapeHtml(item.name)}" onerror="this.onerror=null;this.src='assets/images/fallback.svg';"></div>
      <div class="cart-item-details">
        <div class="cart-item-title">${UI.escapeHtml(item.name)}</div>
        <div class="cart-item-meta">${item.size} · ${item.color}</div>
        <div class="cart-item-meta">${UI.formatMoney(item.price)}</div>
      </div>
      <div class="cart-item-actions">
        <div class="qty-control">
          <button type="button" aria-label="Kurangi jumlah" data-act="dec" data-pid="${item.productId}" data-color="${UI.escapeHtml(item.color)}" data-size="${UI.escapeHtml(item.size)}">−</button>
          <span class="qty-value">${item.qty}</span>
          <button type="button" aria-label="Tambah jumlah" data-act="inc" data-pid="${item.productId}" data-color="${UI.escapeHtml(item.color)}" data-size="${UI.escapeHtml(item.size)}">+</button>
        </div>
        <button type="button" class="remove-item" aria-label="Hapus ${UI.escapeHtml(item.name)}" data-act="rm" data-pid="${item.productId}" data-color="${UI.escapeHtml(item.color)}" data-size="${UI.escapeHtml(item.size)}">×</button>
      </div>
    </div>`).join("");
  list.querySelectorAll("[data-act]").forEach((b) => b.addEventListener("click", () => {
    const pid = Number(b.dataset.pid), c = b.dataset.color, s = b.dataset.size;
    const cur = Cart.getItems().find((i) => i.productId === pid && i.color === c && i.size === s);
    if (b.dataset.act === "inc") Cart.add(pid, c, s, 1);
    else if (b.dataset.act === "dec") Cart.setQty(pid, c, s, cur.qty - 1);
    else Cart.remove(pid, c, s);
  }));
  const subtotal = Cart.subtotal();
  const shipping = URBANVIBE_CONFIG.brand.shippingFee;
  summary.innerHTML = `
    <div class="cart-summary-row"><span>Subtotal</span><span>${UI.formatMoney(subtotal)}</span></div>
    <div class="cart-summary-row"><span>Ongkir</span><span>${UI.formatMoney(shipping)}</span></div>
    <div class="cart-summary-row total"><span>Total</span><span>${UI.formatMoney(subtotal + shipping)}</span></div>`;
}

/* ---- Newsletter ---- */
function initNewsletter() {
  const nl = document.getElementById("newsletter-form");
  if (nl) nl.addEventListener("submit", (e) => {
    e.preventDefault();
    const inp = document.getElementById("nl-email");
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inp.value);
    nl.innerHTML = ok ? '<p class="newsletter-ok">Terima kasih, Anda sudah terdaftar.</p>' : nl.innerHTML;
    if (!ok) { inp.setAttribute("aria-invalid", "true"); inp.focus(); }
  });
}

/* ---- Footer year ---- */
function initFooter() {
  const yearEl = document.getElementById("footer-year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
}

/* ---- Bootstrap ---- */
document.addEventListener("DOMContentLoaded", () => {
  UI.updateCartBadge();
  initHeader();
  initFooter();
  initNewsletter();
  initSizeGuide();

  if (document.getElementById("featured-grid")) initHome();
  if (document.getElementById("cart-page-items")) renderCartPage();
  if (document.getElementById("shop-grid")) initShop();
  if (document.getElementById("product-main-image") || document.getElementById("add-to-cart")) initProduct();
  if (document.getElementById("lookbook-grid")) initLookbook();
  if (document.getElementById("checkout-form") || document.getElementById("contact-form")) initForms();
  if (document.getElementById("checkout-summary")) renderCheckoutSummary();

  // cart drawer backdrop close
  const backdrop = document.getElementById("cart-drawer-backdrop");
  if (backdrop) backdrop.addEventListener("click", UI.closeCart);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") UI.closeCart();
  });
});
