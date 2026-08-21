# ⚡ MyShop - Modern & Interactive E-Commerce Platform

![MyShop Banner](images/phone.jpg)

**MyShop** is a feature-rich, high-performance, and visually stunning e-commerce web application built with modern web technologies. Designed for a seamless and responsive shopping experience, it includes dark/light theme switching, live multi-filtering, product quick-view modals, a slide-out cart drawer, promo code discounts, and interactive checkout receipts.

---

## ✨ Features

### 🎨 1. Theme Engine (Dark & Light Mode)
- Toggle seamlessly between **Dark Mode** 🌙 and **Light Mode** ☀️ with smooth CSS transitions.
- Theme preference is automatically saved in `localStorage` for future visits.

### 🔍 2. Product Catalog & Live Multi-Filtering
- **Category Tab Pills**: Filter instantly by *Electronics*, *Fashion*, or *Home Essentials*.
- **Live Search**: Instant keyword search matching product titles and category tags.
- **Price Range Slider**: Dynamic price range bar with real-time price updates.
- **Star Rating & Sorting**: Filter by minimum star ratings (`4.5+`, `4.8+`) and sort by Popularity, Price (Low to High / High to Low), or Top Rated.
- **URL Parameter Support**: Homepage category cards dynamically open `product.html?category=...` with auto-applied filter tabs.

### 👁️ 3. Interactive Quick View Modal
- Click **"🔍 Quick View"** on any product card to launch a high-resolution preview modal.
- View detailed product specifications, stock status, star ratings, and adjust item quantities before adding to cart.

### 🛒 4. Slide-Out Quick Cart Drawer & Free Shipping Bar
- Click the cart badge in the header on any page to open a slide-out cart drawer.
- **Free Shipping Progress Tracker**: Visual progress bar tracking progress towards the ₹5,000 free shipping threshold.
- Live item quantity modifiers (+ / - buttons) and instant cart badge updates.

### 🏷️ 5. Promo Code Discount Engine
- Apply valid discount codes on the cart page for instant savings:
  - `SAVE10` – **10% Off** total order.
  - `WELCOME20` – **20% Off** total order.

### ❤️ 6. Wishlist Management
- Click heart buttons on product cards with smooth animation feedback.
- Dedicated Wishlist page to review saved items and move them directly into the cart.

### 💳 7. Dynamic Checkout & Order Receipt Modal
- **Payment Tabs**: Real-time tab switching between *Credit/Debit Card*, *UPI / QR Code*, and *Cash on Delivery (COD)*.
- **Order Summary**: Subtotal, promo discount, and grand total calculations.
- **Order Receipt Modal**: Generates a unique order ID (e.g. `#ORD-89241`), clears the cart, and displays estimated delivery status timeline.

### 🔔 8. Toast Notification System
- Color-coded notification toasts (*Success*, *Warning*, *Danger*, *Info*) providing immediate feedback for user actions.

---

## 🛠️ Technology Stack

- **Frontend Core**: HTML5, Semantic Markup
- **Styling**: Vanilla CSS3, Custom CSS Variables, Glassmorphism backdrop-filters, Flexbox, CSS Grid
- **Typography**: Google Font (`Plus Jakarta Sans`)
- **Logic & State**: Vanilla JavaScript (ES6+), DOM Manipulation, Browser `localStorage` API

---

## 🚀 How to Run Locally

1. **Clone the repository**:
   ```bash
   git clone https://github.com/Sanskarmishra572/myshop-ecommerce.git
   cd myshop-ecommerce
   ```

2. **Option A: Open directly in browser**
   Double-click `index.html` or drag it into any web browser.

3. **Option B: Run with Python HTTP Server**
   ```bash
   python -m http.server 8000
   ```
   Open `http://localhost:8000/` in your browser.

---

## 📄 License & Author

Created with ❤️ by **Sanskar Mishra**. Feel free to star ⭐️ the repository if you found this project helpful!
