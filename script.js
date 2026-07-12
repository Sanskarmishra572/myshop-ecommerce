// ====== DATASETS ======
let cart = JSON.parse(localStorage.getItem("cart")) || [];
let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

const products = [
  { id: 1, name: "Smartphone", price: 15000, category: "electronics", rating: 4, popular: true, img: "images/phone.jpg" },
  { id: 2, name: "Running Shoes", price: 2500, category: "fashion", rating: 5, popular: true, img: "images/shoes.jpg" },
  { id: 3, name: "Table Lamp", price: 1200, category: "home", rating: 3, popular: false, img: "images/lamp.jpg" },
  { id: 4, name: "Headphones", price: 3000, category: "electronics", rating: 4, popular: true, img: "images/headphones.jpg" },
  { id: 5, name: "Backpack", price: 1800, category: "fashion", rating: 4, popular: false, img: "images/backpack.jpg" },
  { id: 6, name: "Smartwatch", price: 7000, category: "electronics", rating: 5, popular: true, img: "images/smartwatch.jpg" },
  { id: 7, name: "Bluetooth Speaker", price: 3500, category: "electronics", rating: 4, popular: true, img: "images/speaker.jpg" },
  { id: 8, name: "Casual T-Shirt", price: 800, category: "fashion", rating: 4, popular: false, img: "images/tshirt.jpg" },
  { id: 9, name: "Jeans", price: 2000, category: "fashion", rating: 5, popular: true, img: "images/jeans.jpg" },
  { id: 10, name: "Office Chair", price: 5500, category: "home", rating: 4, popular: true, img: "images/chair.jpg" },
  { id: 11, name: "Coffee Maker", price: 4000, category: "home", rating: 4, popular: true, img: "images/coffeemaker.jpg" },
  { id: 12, name: "Microwave Oven", price: 9000, category: "home", rating: 5, popular: true, img: "images/microwave.jpg" },
  { id: 13, name: "Gaming Laptop", price: 65000, category: "electronics", rating: 5, popular: true, img: "images/laptop.jpg" },
  { id: 14, name: "Wireless Mouse", price: 1200, category: "electronics", rating: 4, popular: false, img: "images/mouse.jpg" },
  { id: 15, name: "Formal Shirt", price: 1500, category: "fashion", rating: 4, popular: false, img: "images/formalshirt.jpg" },
  { id: 16, name: "Sneakers", price: 3000, category: "fashion", rating: 5, popular: true, img: "images/sneakers.jpg" },
  { id: 17, name: "Bookshelf", price: 4500, category: "home", rating: 4, popular: false, img: "images/bookshelf.jpg" },
  { id: 18, name: "Washing Machine", price: 22000, category: "home", rating: 5, popular: true, img: "images/washingmachine.jpg" },
  { id: 19, name: "Air Conditioner", price: 35000, category: "home", rating: 5, popular: true, img: "images/ac.jpg" },
  { id: 20, name: "Digital Camera", price: 28000, category: "electronics", rating: 5, popular: true, img: "images/camera.jpg" }
];

// ====== PRODUCT RENDERING ======
function renderProducts(list = products) {
  const container = document.getElementById("product-list");
  if (!container) return;
  container.innerHTML = "";

  list.forEach(p => {
    container.innerHTML += `
      <div class="product-card">
        <img src="${p.img}" alt="${p.name}">
        <h3>${p.name}</h3>
        <p>₹${p.price}</p>
        <p>⭐ ${p.rating}</p>
        <button onclick="addToCart('${p.name}', ${p.price})">Add to Cart</button>
        <button onclick="addToWishlist('${p.name}', ${p.price})">❤️ Wishlist</button>
      </div>
    `;
  });
}
if (document.getElementById("product-list")) renderProducts();

// ====== CART SYSTEM ======
function addToCart(name, price) {
  let item = cart.find(p => p.name === name);
  if (item) item.qty++;
  else cart.push({ name, price, qty: 1 });
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
  displayCart();
}

function displayCart() {
  const cartItemsDiv = document.getElementById("cart-items");
  const cartTotalSpan = document.getElementById("cart-total");
  if (!cartItemsDiv) return;

  cartItemsDiv.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    total += item.price * item.qty;
    cartItemsDiv.innerHTML += `
      <div class="cart-item">
        <p>${item.name} - ₹${item.price} x ${item.qty}</p>
        <button onclick="removeFromCart(${index})">Remove</button>
      </div>
    `;
  });

  cartTotalSpan.textContent = total;
}
function removeFromCart(index) {
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  displayCart();
  updateCartCount();
}
function updateCartCount() {
  const badge = document.getElementById("cart-count");
  if (badge) badge.textContent = cart.reduce((a,b)=>a+b.qty,0);
}
if (document.getElementById("cart-items")) displayCart();
updateCartCount();

// ====== WISHLIST ======
function addToWishlist(name, price) {
  if (!wishlist.find(p => p.name === name)) {
    wishlist.push({ name, price });
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
  }
  renderWishlist();
}
function renderWishlist() {
  const container = document.getElementById("wishlist-items");
  if (!container) return;
  container.innerHTML = "";
  wishlist.forEach(p => {
    container.innerHTML += `
      <div class="product-card">
        <h3>${p.name}</h3>
        <p>₹${p.price}</p>
        <button onclick="addToCart('${p.name}', ${p.price})">Add to Cart</button>
      </div>
    `;
  });
}
if (document.getElementById("wishlist-items")) renderWishlist();

// ====== SEARCH & SORT ======
document.getElementById("search")?.addEventListener("input", e => {
  const query = e.target.value.toLowerCase();
  const filtered = products.filter(p => p.name.toLowerCase().includes(query));
  renderProducts(filtered);
});
document.getElementById("sort")?.addEventListener("change", e => {
  let sorted = [...products];
  if (e.target.value === "low-high") sorted.sort((a,b)=>a.price-b.price);
  if (e.target.value === "high-low") sorted.sort((a,b)=>b.price-a.price);
  if (e.target.value === "popular") sorted = products.filter(p=>p.popular);
  renderProducts(sorted);
});


// ====== CHECKOUT VALIDATION ======
const checkoutForm = document.getElementById("checkout-form");
if (checkoutForm) {
  checkoutForm.addEventListener("submit", e => {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const address = document.getElementById("address").value.trim();
    const card = document.getElementById("card").value.trim();

    if (!name || !email || !address || !card) {
      alert("Please fill in all fields.");
      return;
    }
    if (card.length !== 16 || isNaN(card)) {
      alert("Card number must be 16 digits.");
      return;
    }

    document.getElementById("confirmation").textContent =
      `Thank you, ${name}! Your order has been placed successfully.`;
    localStorage.removeItem("cart");
    updateCartCount();
  });
}

// ====== FEATURED CAROUSEL ======
function renderFeatured() {
  const container = document.getElementById("featured-carousel");
  if (!container) return;

  // Pick top 5 popular products
  const featured = products.filter(p => p.popular).slice(0, 5);

  container.innerHTML = "";
  featured.forEach(p => {
    container.innerHTML += `
      <div class="product-card featured-card">
        <img src="${p.img}" alt="${p.name}">
        <h3>${p.name}</h3>
        <p>₹${p.price}</p>
        <button onclick="addToCart('${p.name}', ${p.price})">Add to Cart</button>
      </div>
    `;
  });

  // Optional: auto-scroll effect
  let scrollAmount = 0;
  setInterval(() => {
    scrollAmount += 220; // width of card
    if (scrollAmount >= container.scrollWidth) scrollAmount = 0;
    container.scrollTo({ left: scrollAmount, behavior: "smooth" });
  }, 3000);
}

// Run on homepage
if (document.getElementById("featured-carousel")) {
  renderFeatured();
}
