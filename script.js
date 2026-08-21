// ====== DATASETS ======
let cart = JSON.parse(localStorage.getItem("cart")) || [];
let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
let appliedPromo = JSON.parse(localStorage.getItem("appliedPromo")) || null;

const products = [
  { id: 1, name: "Smartphone Pro Max", price: 15000, category: "electronics", rating: 4.8, popular: true, img: "images/phone.jpg", desc: "Flagship performance with crystal clear AMOLED display and ultra-fast charging.", stock: 12 },
  { id: 2, name: "Pro Running Shoes", price: 2500, category: "fashion", rating: 4.9, popular: true, img: "images/shoes.jpg", desc: "Lightweight, breathable mesh sneakers designed for maximum comfort and traction.", stock: 25 },
  { id: 3, name: "Minimalist Table Lamp", price: 1200, category: "home", rating: 4.3, popular: false, img: "images/lamp.jpg", desc: "Modern LED table lamp with adjustable brightness levels and eye protection.", stock: 8 },
  { id: 4, name: "Wireless Headphones", price: 3000, category: "electronics", rating: 4.6, popular: true, img: "images/headphones.jpg", desc: "Active noise canceling wireless headphones with deep bass and 30-hour battery life.", stock: 18 },
  { id: 5, name: "Traveler Backpack", price: 1800, category: "fashion", rating: 4.5, popular: false, img: "images/backpack.jpg", desc: "Water-resistant laptop backpack with USB charging port and anti-theft design.", stock: 30 },
  { id: 6, name: "Smart Fitness Watch", price: 7000, category: "electronics", rating: 4.7, popular: true, img: "images/smartwatch.jpg", desc: "Track heart rate, sleep quality, and workouts with sleek water-resistant smartwatch.", stock: 15 },
  { id: 7, name: "Bluetooth Soundbar Speaker", price: 3500, category: "electronics", rating: 4.4, popular: true, img: "images/speaker.jpg", desc: "Immersive 360-degree stereo sound with deep bass and compact portable design.", stock: 22 },
  { id: 8, name: "Cotton Casual T-Shirt", price: 800, category: "fashion", rating: 4.2, popular: false, img: "images/tshirt.jpg", desc: "100% premium combed cotton t-shirt with soft fabric and durable stitching.", stock: 40 },
  { id: 9, name: "Slim Fit Denim Jeans", price: 2000, category: "fashion", rating: 4.8, popular: true, img: "images/jeans.jpg", desc: "Stretchable slim-fit jeans featuring classic 5-pocket styling.", stock: 19 },
  { id: 10, name: "Ergonomic Office Chair", price: 5500, category: "home", rating: 4.6, popular: true, img: "images/chair.jpg", desc: "Mesh lumbar support office chair with adjustable headrest and smooth casters.", stock: 7 },
  { id: 11, name: "Automatic Coffee Maker", price: 4000, category: "home", rating: 4.5, popular: true, img: "images/coffeemaker.jpg", desc: "Brew rich, authentic espresso and cappuccinos with one-touch operation.", stock: 11 },
  { id: 12, name: "Smart Microwave Oven", price: 9000, category: "home", rating: 4.7, popular: true, img: "images/microwave.jpg", desc: "Convection microwave with multi-stage cooking menus and auto-defrost.", stock: 9 },
  { id: 13, name: "Pro Gaming Laptop", price: 65000, category: "electronics", rating: 4.9, popular: true, img: "images/laptop.jpg", desc: "High-power gaming rig with dedicated graphics card, high refresh screen, and RGB keyboard.", stock: 5 },
  { id: 14, name: "Ergonomic Wireless Mouse", price: 1200, category: "electronics", rating: 4.4, popular: false, img: "images/mouse.jpg", desc: "Silent click wireless mouse with customizable DPI precision optical sensor.", stock: 35 },
  { id: 15, name: "Premium Formal Shirt", price: 1500, category: "fashion", rating: 4.3, popular: false, img: "images/formalshirt.jpg", desc: "Wrinkle-resistant luxury cotton formal dress shirt for business and events.", stock: 20 },
  { id: 16, name: "Streetwear Sneakers", price: 3000, category: "fashion", rating: 4.8, popular: true, img: "images/sneakers.jpg", desc: "Trendy high-top urban sneakers built with durable rubber soles.", stock: 14 },
  { id: 17, name: "Modern Wooden Bookshelf", price: 4500, category: "home", rating: 4.2, popular: false, img: "images/bookshelf.jpg", desc: "5-tier sturdy storage rack display shelf for living room or study.", stock: 6 },
  { id: 18, name: "Front Load Washing Machine", price: 22000, category: "home", rating: 4.9, popular: true, img: "images/washingmachine.jpg", desc: "Energy-efficient inverter motor washing machine with steam hygiene wash.", stock: 4 },
  { id: 19, name: "Inverter Air Conditioner", price: 35000, category: "home", rating: 4.8, popular: true, img: "images/ac.jpg", desc: "Rapid cooling 1.5 Ton 5-star split AC with PM 2.5 air filter.", stock: 3 },
  { id: 20, name: "4K Digital Camera", price: 28000, category: "electronics", rating: 4.9, popular: true, img: "images/camera.jpg", desc: "Ultra HD Vlogging camera with flip screen, optical zoom, and WiFi sharing.", stock: 8 }
];

// ====== THEME ENGINE ======
function initTheme() {
  const savedTheme = localStorage.getItem("theme") || "light";
  document.documentElement.setAttribute("data-theme", savedTheme);
  updateThemeIcon(savedTheme);
}

function toggleTheme() {
  const current = document.documentElement.getAttribute("data-theme") || "light";
  const next = current === "light" ? "dark" : "light";
  document.documentElement.setAttribute("data-theme", next);
  localStorage.setItem("theme", next);
  updateThemeIcon(next);
  showToast(`Switched to ${next} mode`, "info");
}

function updateThemeIcon(theme) {
  const btn = document.getElementById("theme-toggle");
  if (btn) btn.innerHTML = theme === "dark" ? "☀️" : "🌙";
}

// ====== TOAST NOTIFICATION SYSTEM ======
function showToast(message, type = "success") {
  let container = document.getElementById("toast-container");
  if (!container) {
    container = document.createElement("div");
    container.id = "toast-container";
    document.body.appendChild(container);
  }

  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  
  const iconMap = {
    success: "✓",
    danger: "✕",
    warning: "⚠️",
    info: "ℹ️"
  };

  toast.innerHTML = `
    <span><strong>${iconMap[type] || "✓"}</strong> ${message}</span>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 3000);
}

// ====== BADGES UPDATE ======
function updateBadges() {
  const cartBadge = document.getElementById("cart-count");
  if (cartBadge) {
    const count = cart.reduce((total, item) => total + item.qty, 0);
    cartBadge.textContent = count;
  }
  
  const wishlistBadge = document.getElementById("wishlist-count");
  if (wishlistBadge) {
    wishlistBadge.textContent = wishlist.length;
  }
}

// ====== WISHLIST ENGINE ======
function toggleWishlist(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;

  const index = wishlist.findIndex(id => id === productId);
  if (index > -1) {
    wishlist.splice(index, 1);
    showToast(`Removed ${product.name} from Wishlist`, "warning");
  } else {
    wishlist.push(productId);
    showToast(`Added ${product.name} to Wishlist! ❤️`, "success");
  }

  localStorage.setItem("wishlist", JSON.stringify(wishlist));
  updateBadges();

  // Re-render UI views if active
  if (document.getElementById("product-list")) applyFilters();
  if (document.getElementById("wishlist-items")) renderWishlistPage();
}

function renderWishlistPage() {
  const container = document.getElementById("wishlist-items");
  if (!container) return;

  if (wishlist.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">❤️</div>
        <h3>Your Wishlist is Empty</h3>
        <p>Save items you love by tapping the heart icon on products.</p>
        <br>
        <a href="product.html" class="cta-btn">Browse Products</a>
      </div>
    `;
    return;
  }

  const wishlistProducts = products.filter(p => wishlist.includes(p.id));
  container.innerHTML = `
    <div class="products-grid">
      ${wishlistProducts.map(p => `
        <div class="product-card">
          <div class="product-img-wrapper">
            <img src="${p.img}" alt="${p.name}">
            <button class="wishlist-btn active" onclick="toggleWishlist(${p.id})">❤️</button>
          </div>
          <div class="product-info">
            <div class="product-category">${p.category}</div>
            <div class="product-title" onclick="openQuickView(${p.id})">${p.name}</div>
            <div class="product-price-row">
              <div class="product-price">₹${p.price.toLocaleString()}</div>
              <button class="add-cart-btn" onclick="addToCart(${p.id})">🛒 Add to Cart</button>
            </div>
          </div>
        </div>
      `).join("")}
    </div>
  `;
}

// ====== QUICK VIEW MODAL ======
let quickViewQty = 1;

function openQuickView(productId) {
  const product = products.find(p => p.id === productId);
  if (!product) return;

  quickViewQty = 1;
  let modal = document.getElementById("quickview-modal");
  if (!modal) {
    modal = document.createElement("div");
    modal.id = "quickview-modal";
    modal.className = "modal-overlay";
    document.body.appendChild(modal);
  }

  const isWishlisted = wishlist.includes(product.id);

  modal.innerHTML = `
    <div class="modal-card">
      <button class="modal-close" onclick="closeQuickView()">✕</button>
      <div class="modal-img-container">
        <img src="${product.img}" alt="${product.name}">
      </div>
      <div class="modal-details">
        <div class="product-category">${product.category}</div>
        <h2>${product.name}</h2>
        <div class="product-rating">⭐ ${product.rating} / 5.0 | In Stock (${product.stock})</div>
        <div class="modal-price">₹${product.price.toLocaleString()}</div>
        <p class="modal-desc">${product.desc}</p>
        
        <div class="qty-selector">
          <span style="font-weight:700;">Quantity:</span>
          <button class="qty-btn" onclick="updateModalQty(-1)">-</button>
          <span class="qty-val" id="modal-qty-val">1</span>
          <button class="qty-btn" onclick="updateModalQty(1)">+</button>
        </div>

        <div style="display:flex; gap:12px;">
          <button class="cta-btn" style="flex:1;" onclick="addToCart(${product.id}, quickViewQty); closeQuickView();">
            🛒 Add to Cart
          </button>
          <button class="icon-btn ${isWishlisted ? 'active' : ''}" style="width:48px; height:48px; border-radius:12px;" onclick="toggleWishlist(${product.id}); openQuickView(${product.id});">
            ❤️
          </button>
        </div>
      </div>
    </div>
  `;

  setTimeout(() => modal.classList.add("active"), 10);
}

function updateModalQty(delta) {
  quickViewQty = Math.max(1, quickViewQty + delta);
  const qtyEl = document.getElementById("modal-qty-val");
  if (qtyEl) qtyEl.textContent = quickViewQty;
}

function closeQuickView() {
  const modal = document.getElementById("quickview-modal");
  if (modal) {
    modal.classList.remove("active");
  }
}

// ====== CART & DRAWER SYSTEM ======
function addToCart(productId, qty = 1) {
  const product = products.find(p => p.id === productId);
  if (!product) return;

  const item = cart.find(i => i.id === productId);
  if (item) {
    item.qty += qty;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      img: product.img,
      qty: qty
    });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  updateBadges();
  renderCartDrawer();
  if (document.getElementById("cart-items-container")) renderCartPage();
  showToast(`Added ${qty}x ${product.name} to Cart! 🛒`, "success");
}

function changeCartQty(productId, delta) {
  const item = cart.find(i => i.id === productId);
  if (!item) return;

  item.qty += delta;
  if (item.qty <= 0) {
    cart = cart.filter(i => i.id !== productId);
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  updateBadges();
  renderCartDrawer();
  if (document.getElementById("cart-items-container")) renderCartPage();
}

function toggleCartDrawer() {
  let overlay = document.getElementById("cart-drawer-overlay");
  if (!overlay) {
    overlay = document.createElement("div");
    overlay.id = "cart-drawer-overlay";
    overlay.className = "cart-drawer-overlay";
    overlay.onclick = (e) => {
      if (e.target === overlay) toggleCartDrawer();
    };

    overlay.innerHTML = `
      <div class="cart-drawer">
        <div class="drawer-header">
          <h3>Your Cart 🛒</h3>
          <button class="icon-btn" onclick="toggleCartDrawer()">✕</button>
        </div>
        <div class="drawer-body" id="drawer-body-items"></div>
        <div class="drawer-footer">
          <div class="free-shipping-bar">
            <div id="shipping-progress-text" style="font-size:0.85rem; font-weight:700; color:var(--text-secondary);"></div>
            <div class="progress-track">
              <div class="progress-fill" id="shipping-progress-fill"></div>
            </div>
          </div>
          <div class="drawer-total-row">
            <span>Total:</span>
            <span id="drawer-total-price">₹0</span>
          </div>
          <a href="cart.html" class="btn-full">View Cart & Checkout</a>
        </div>
      </div>
    `;
    document.body.appendChild(overlay);
  }

  overlay.classList.toggle("active");
  renderCartDrawer();
}

function renderCartDrawer() {
  const body = document.getElementById("drawer-body-items");
  const totalEl = document.getElementById("drawer-total-price");
  const progressText = document.getElementById("shipping-progress-text");
  const progressFill = document.getElementById("shipping-progress-fill");

  if (!body) return;

  if (cart.length === 0) {
    body.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">🛒</div>
        <p>Your cart is empty</p>
      </div>
    `;
    if (totalEl) totalEl.textContent = "₹0";
    if (progressText) progressText.textContent = "Add ₹5,000 for FREE Shipping!";
    if (progressFill) progressFill.style.width = "0%";
    return;
  }

  let total = 0;
  body.innerHTML = cart.map(item => {
    const itemTotal = item.price * item.qty;
    total += itemTotal;
    return `
      <div class="drawer-item">
        <img src="${item.img}" alt="${item.name}">
        <div class="drawer-item-info">
          <div class="drawer-item-title">${item.name}</div>
          <div class="drawer-item-price">₹${item.price.toLocaleString()} x ${item.qty}</div>
          <div class="qty-selector" style="margin-top:6px; margin-bottom:0;">
            <button class="qty-btn" style="width:24px; height:24px; font-size:0.9rem;" onclick="changeCartQty(${item.id}, -1)">-</button>
            <span class="qty-val" style="font-size:0.9rem;">${item.qty}</span>
            <button class="qty-btn" style="width:24px; height:24px; font-size:0.9rem;" onclick="changeCartQty(${item.id}, 1)">+</button>
          </div>
        </div>
        <button class="icon-btn" style="width:30px; height:30px; border:none;" onclick="changeCartQty(${item.id}, -${item.qty})">🗑️</button>
      </div>
    `;
  }).join("");

  if (totalEl) totalEl.textContent = `₹${total.toLocaleString()}`;

  const freeTarget = 5000;
  if (progressText && progressFill) {
    if (total >= freeTarget) {
      progressText.textContent = "🎉 You unlocked FREE Shipping!";
      progressFill.style.width = "100%";
    } else {
      const remaining = freeTarget - total;
      const pct = Math.min(100, (total / freeTarget) * 100);
      progressText.textContent = `Add ₹${remaining.toLocaleString()} more for FREE Shipping`;
      progressFill.style.width = `${pct}%`;
    }
  }
}

// ====== CART PAGE LOGIC ======
function renderCartPage() {
  const container = document.getElementById("cart-items-container");
  const subtotalEl = document.getElementById("cart-subtotal");
  const discountEl = document.getElementById("cart-discount");
  const totalEl = document.getElementById("cart-total-page");
  if (!container) return;

  if (cart.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-state-icon">🛒</div>
        <h3>Your Shopping Cart is Empty</h3>
        <p>Explore our products and find great deals!</p>
        <br>
        <a href="product.html" class="cta-btn">Shop Now</a>
      </div>
    `;
    if (subtotalEl) subtotalEl.textContent = "₹0";
    if (discountEl) discountEl.textContent = "₹0";
    if (totalEl) totalEl.textContent = "₹0";
    return;
  }

  let subtotal = 0;
  container.innerHTML = cart.map(item => {
    const itemTotal = item.price * item.qty;
    subtotal += itemTotal;
    return `
      <div class="cart-item-row">
        <div class="cart-item-meta">
          <img src="${item.img}" alt="${item.name}">
          <div>
            <div style="font-weight:700; font-size:1.05rem;">${item.name}</div>
            <div style="color:var(--text-secondary); font-size:0.9rem;">₹${item.price.toLocaleString()} each</div>
          </div>
        </div>
        <div class="qty-selector">
          <button class="qty-btn" onclick="changeCartQty(${item.id}, -1)">-</button>
          <span class="qty-val">${item.qty}</span>
          <button class="qty-btn" onclick="changeCartQty(${item.id}, 1)">+</button>
        </div>
        <div style="font-weight:800; font-size:1.1rem; min-width:100px; text-align:right;">
          ₹${itemTotal.toLocaleString()}
        </div>
        <button class="icon-btn" onclick="changeCartQty(${item.id}, -${item.qty})">✕</button>
      </div>
    `;
  }).join("");

  let discount = 0;
  if (appliedPromo) {
    discount = Math.round((subtotal * appliedPromo.percent) / 100);
  }

  const grandTotal = Math.max(0, subtotal - discount);

  if (subtotalEl) subtotalEl.textContent = `₹${subtotal.toLocaleString()}`;
  if (discountEl) discountEl.textContent = `-₹${discount.toLocaleString()} (${appliedPromo ? appliedPromo.code : ''})`;
  if (totalEl) totalEl.textContent = `₹${grandTotal.toLocaleString()}`;
}

function applyPromo() {
  const input = document.getElementById("promo-code-input");
  if (!input) return;
  const code = input.value.trim().toUpperCase();

  if (code === "SAVE10") {
    appliedPromo = { code: "SAVE10", percent: 10 };
    localStorage.setItem("appliedPromo", JSON.stringify(appliedPromo));
    showToast("Promo Code SAVE10 Applied! 10% Off", "success");
  } else if (code === "WELCOME20") {
    appliedPromo = { code: "WELCOME20", percent: 20 };
    localStorage.setItem("appliedPromo", JSON.stringify(appliedPromo));
    showToast("Promo Code WELCOME20 Applied! 20% Off", "success");
  } else {
    showToast("Invalid Promo Code. Try SAVE10 or WELCOME20", "danger");
    return;
  }
  renderCartPage();
}

// ====== PRODUCT FILTER & CATALOG ENGINE ======
let selectedCategory = "all";

function initCatalog() {
  const container = document.getElementById("product-list");
  if (!container) return;

  // Check URL query parameters for category e.g., ?category=electronics
  const params = new URLSearchParams(window.location.search);
  const urlCategory = params.get("category");
  if (urlCategory) {
    selectedCategory = urlCategory.toLowerCase();
    const pill = document.querySelector(`.pill-btn[data-cat="${selectedCategory}"]`);
    if (pill) {
      document.querySelectorAll(".pill-btn").forEach(b => b.classList.remove("active"));
      pill.classList.add("active");
    }
  }

  // Setup Event Listeners
  document.getElementById("search-input")?.addEventListener("input", applyFilters);
  document.getElementById("sort-select")?.addEventListener("change", applyFilters);
  document.getElementById("price-slider")?.addEventListener("input", (e) => {
    const valSpan = document.getElementById("price-slider-val");
    if (valSpan) valSpan.textContent = `₹${Number(e.target.value).toLocaleString()}`;
    applyFilters();
  });
  document.getElementById("rating-filter")?.addEventListener("change", applyFilters);

  document.querySelectorAll(".pill-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".pill-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      selectedCategory = btn.getAttribute("data-cat");
      applyFilters();
    });
  });

  applyFilters();
}

function applyFilters() {
  const container = document.getElementById("product-list");
  if (!container) return;

  const searchQuery = document.getElementById("search-input")?.value.toLowerCase() || "";
  const maxPrice = Number(document.getElementById("price-slider")?.value || 70000);
  const minRating = Number(document.getElementById("rating-filter")?.value || 0);
  const sortBy = document.getElementById("sort-select")?.value || "popular";

  let filtered = products.filter(p => {
    const matchesCat = selectedCategory === "all" || p.category === selectedCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery) || p.category.toLowerCase().includes(searchQuery);
    const matchesPrice = p.price <= maxPrice;
    const matchesRating = p.rating >= minRating;
    return matchesCat && matchesSearch && matchesPrice && matchesRating;
  });

  if (sortBy === "low-high") filtered.sort((a,b) => a.price - b.price);
  if (sortBy === "high-low") filtered.sort((a,b) => b.price - a.price);
  if (sortBy === "rating") filtered.sort((a,b) => b.rating - a.rating);
  if (sortBy === "popular") filtered.sort((a,b) => (b.popular === a.popular) ? 0 : b.popular ? 1 : -1);

  renderProducts(filtered);
}

function renderProducts(list) {
  const container = document.getElementById("product-list");
  if (!container) return;

  if (list.length === 0) {
    container.innerHTML = `
      <div class="empty-state" style="grid-column:1/-1;">
        <div class="empty-state-icon">🔍</div>
        <h3>No Products Found</h3>
        <p>Try adjusting your search query or filters.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = list.map(p => {
    const isWishlisted = wishlist.includes(p.id);
    return `
      <div class="product-card">
        <div class="product-img-wrapper">
          <img src="${p.img}" alt="${p.name}" loading="lazy">
          <button class="wishlist-btn ${isWishlisted ? 'active' : ''}" onclick="toggleWishlist(${p.id})">❤️</button>
          <button class="quickview-btn-trigger" onclick="openQuickView(${p.id})">🔍 Quick View</button>
        </div>
        <div class="product-info">
          <div class="product-category">${p.category}</div>
          <div class="product-title" onclick="openQuickView(${p.id})">${p.name}</div>
          <div class="product-rating">⭐ ${p.rating}</div>
          <div class="product-price-row">
            <div class="product-price">₹${p.price.toLocaleString()}</div>
            <button class="add-cart-btn" onclick="addToCart(${p.id})">🛒 Add</button>
          </div>
        </div>
      </div>
    `;
  }).join("");
}

// ====== HOMEPAGE CAROUSEL ======
function initFeaturedCarousel() {
  const container = document.getElementById("featured-carousel");
  if (!container) return;

  const featured = products.filter(p => p.popular);
  container.innerHTML = featured.map(p => `
    <div class="product-card" style="min-width:260px; flex:0 0 auto;">
      <div class="product-img-wrapper">
        <img src="${p.img}" alt="${p.name}">
        <button class="quickview-btn-trigger" onclick="openQuickView(${p.id})">🔍 Quick View</button>
      </div>
      <div class="product-info">
        <div class="product-category">${p.category}</div>
        <div class="product-title" onclick="openQuickView(${p.id})">${p.name}</div>
        <div class="product-rating">⭐ ${p.rating}</div>
        <div class="product-price-row">
          <div class="product-price">₹${p.price.toLocaleString()}</div>
          <button class="add-cart-btn" onclick="addToCart(${p.id})">🛒 Add</button>
        </div>
      </div>
    </div>
  `).join("");

  const prevBtn = document.getElementById("carousel-prev");
  const nextBtn = document.getElementById("carousel-next");
  if (prevBtn) prevBtn.onclick = () => container.scrollBy({ left: -280, behavior: "smooth" });
  if (nextBtn) nextBtn.onclick = () => container.scrollBy({ left: 280, behavior: "smooth" });
}

// ====== NEWSLETTER HANDLER ======
function handleNewsletter(e) {
  e.preventDefault();
  const input = document.getElementById("newsletter-email");
  if (!input || !input.value) return;
  showToast("🎉 Thank you for subscribing! Check your inbox for 15% off.", "success");
  input.value = "";
}

// ====== CHECKOUT & ORDER RECEIPT ======
function initCheckout() {
  const form = document.getElementById("checkout-form");
  if (!form) return;

  // Render Checkout Summary
  const checkoutSummaryItems = document.getElementById("checkout-summary-items");
  const checkoutTotalEl = document.getElementById("checkout-total-val");

  if (cart.length === 0) {
    if (checkoutSummaryItems) {
      checkoutSummaryItems.innerHTML = `<p style="color:var(--text-muted);">Your cart is empty.</p>`;
    }
  } else {
    let subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    let discount = appliedPromo ? Math.round((subtotal * appliedPromo.percent)/100) : 0;
    let total = Math.max(0, subtotal - discount);

    if (checkoutSummaryItems) {
      checkoutSummaryItems.innerHTML = cart.map(item => `
        <div style="display:flex; justify-space-between; margin-bottom:8px; font-size:0.9rem;">
          <span>${item.name} (x${item.qty})</span>
          <span style="font-weight:700;">₹${(item.price * item.qty).toLocaleString()}</span>
        </div>
      `).join("");
    }
    if (checkoutTotalEl) checkoutTotalEl.textContent = `₹${total.toLocaleString()}`;
  }

  // Payment Tabs Switcher
  const tabs = document.querySelectorAll(".payment-tab");
  tabs.forEach(tab => {
    tab.addEventListener("click", () => {
      tabs.forEach(t => t.classList.remove("active"));
      tab.classList.add("active");
      const method = tab.getAttribute("data-method");
      document.querySelectorAll(".payment-tab-content").forEach(c => c.classList.remove("active"));
      document.getElementById(`payment-${method}`)?.classList.add("active");
    });
  });

  // Form Submit
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    if (cart.length === 0) {
      showToast("Your cart is empty. Add items before checkout!", "warning");
      return;
    }

    const orderId = "ORD-" + Math.floor(100000 + Math.random() * 900000);
    const name = document.getElementById("cust-name").value;

    showReceiptModal(orderId, name);

    // Clear cart & promo
    cart = [];
    appliedPromo = null;
    localStorage.removeItem("cart");
    localStorage.removeItem("appliedPromo");
    updateBadges();
  });
}

function showReceiptModal(orderId, name) {
  let modal = document.createElement("div");
  modal.className = "modal-overlay active";
  modal.innerHTML = `
    <div class="modal-card" style="grid-template-columns:1fr; max-width:500px; padding:32px; text-align:center;">
      <div style="font-size:3.5rem; margin-bottom:12px;">🎉</div>
      <h2 style="font-size:1.8rem; font-weight:800; margin-bottom:6px;">Order Confirmed!</h2>
      <p style="color:var(--text-secondary); margin-bottom:20px;">Thank you <strong>${name}</strong>! Your order <strong>#${orderId}</strong> has been successfully placed.</p>
      
      <div style="background:var(--bg-primary); padding:16px; border-radius:12px; margin-bottom:24px; text-align:left; font-size:0.9rem;">
        <div style="font-weight:700; margin-bottom:8px;">Estimated Delivery: 2-3 Business Days</div>
        <div style="color:var(--success); font-weight:700;">● Processing -> Packed -> Out for Delivery</div>
      </div>

      <a href="index.html" class="cta-btn" style="width:100%; justify-content:center;">Back to Home</a>
    </div>
  `;
  document.body.appendChild(modal);
}

// ====== GLOBAL INITIALIZATION ======
document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  updateBadges();

  const themeBtn = document.getElementById("theme-toggle");
  if (themeBtn) themeBtn.onclick = toggleTheme;

  const cartBtn = document.getElementById("cart-drawer-trigger");
  if (cartBtn) cartBtn.onclick = toggleCartDrawer;

  if (document.getElementById("product-list")) initCatalog();
  if (document.getElementById("featured-carousel")) initFeaturedCarousel();
  if (document.getElementById("wishlist-items")) renderWishlistPage();
  if (document.getElementById("cart-items-container")) renderCartPage();
  if (document.getElementById("checkout-form")) initCheckout();

  const newsletterForm = document.getElementById("newsletter-form");
  if (newsletterForm) newsletterForm.onsubmit = handleNewsletter;
});
