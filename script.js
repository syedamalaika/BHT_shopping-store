// --- 1. Product Data ---
const products = [
    { id: 1, name: "Sony WH-1000XM5", price: 349.99, category: "Electronics", rating: 4.8, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80", desc: "Industry-leading noise canceling with two processors and eight microphones." },
    { id: 2, name: "Apple MacBook Pro 14\"", price: 1999.00, category: "Electronics", rating: 4.9, image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&q=80", desc: "Supercharged by M2 Pro or M2 Max, MacBook Pro takes its power and efficiency further than ever." },
    { id: 3, name: "Samsung Galaxy S23 Ultra", price: 1199.99, category: "Electronics", rating: 4.7, image: "https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=800&q=80", desc: "Capture the night with Nightography and a 200MP camera." },
    { id: 4, name: "4K Ultra HD Smart TV", price: 499.50, category: "Electronics", rating: 4.5, image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=800&q=80", desc: "Experience lifelike picture quality and vivid colors." },
    { id: 5, name: "Men's Classic Tailored Suit", price: 299.99, category: "Fashion", rating: 4.6, image: "https://images.unsplash.com/photo-1594938291221-94f18cbb5660?w=800&q=80", desc: "A timeless, tailored suit perfect for any formal occasion." },
    { id: 6, name: "Women's Summer Floral Dress", price: 45.00, category: "Fashion", rating: 4.4, image: "https://images.pexels.com/photos/1055691/pexels-photo-1055691.jpeg?auto=compress&cs=tinysrgb&w=800", desc: "Lightweight and breathable fabric for the perfect summer look." },
    { id: 7, name: "Unisex Cotton Hoodie", price: 35.00, category: "Fashion", rating: 4.3, image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=800&q=80", desc: "Comfortable and cozy premium cotton hoodie." },
    { id: 8, name: "Designer Leather Jacket", price: 199.99, category: "Fashion", rating: 4.7, image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&q=80", desc: "Real leather jacket with a modern fit." },
    { id: 9, name: "Nike Air Max 270", price: 150.00, category: "Shoes", rating: 4.8, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80", desc: "Lifestyle shoe featuring the biggest heel Air unit yet." },
    { id: 10, name: "Adidas Ultraboost", price: 180.00, category: "Shoes", rating: 4.7, image: "https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?w=800&q=80", desc: "High-performance running shoes with responsive cushioning." },
    { id: 11, name: "Classic Leather Loafers", price: 89.99, category: "Shoes", rating: 4.5, image: "https://images.pexels.com/photos/298864/pexels-photo-298864.jpeg?auto=compress&cs=tinysrgb&w=800", desc: "Elegant slip-on loafers suitable for office wear." },
    { id: 12, name: "Women's Ankle Boots", price: 75.00, category: "Shoes", rating: 4.6, image: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=800&q=80", desc: "Stylish and comfortable suede ankle boots." },
    { id: 13, name: "Luxury Face Serum", price: 65.00, category: "Beauty", rating: 4.9, image: "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800&q=80", desc: "Rejuvenating serum enriched with vitamins for a glowing skin." },
    { id: 14, name: "Matte Lipstick Set", price: 30.00, category: "Beauty", rating: 4.4, image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa?w=800&q=80", desc: "Long-lasting matte finish lipsticks in 5 shades." },
    { id: 15, name: "Organic Shampoo & Conditioner", price: 25.00, category: "Beauty", rating: 4.5, image: "https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?w=800&q=80", desc: "Sulfate-free formula for healthy hair." },
    { id: 16, name: "Hydrating Moisturizer", price: 40.00, category: "Beauty", rating: 4.7, image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=800&q=80", desc: "Daily moisturizer that provides 24-hour hydration." },
    { id: 17, name: "Organic Coffee Beans (1kg)", price: 18.50, category: "Grocery", rating: 4.8, image: "https://images.unsplash.com/photo-1559525839-b184a4d698c7?w=800&q=80", desc: "Premium roasted arabica coffee beans." },
    { id: 18, name: "Extra Virgin Olive Oil", price: 12.00, category: "Grocery", rating: 4.6, image: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=800&q=80", desc: "Cold-pressed olive oil, perfect for salads and cooking." },
    { id: 19, name: "Raw Honey (500g)", price: 9.99, category: "Grocery", rating: 4.9, image: "https://images.pexels.com/photos/3334360/pexels-photo-3334360.jpeg?auto=compress&cs=tinysrgb&w=800", desc: "100% pure raw honey sourced from local farms." },
    { id: 20, name: "Almond Butter", price: 7.50, category: "Grocery", rating: 4.5, image: "https://images.pexels.com/photos/6157052/pexels-photo-6157052.jpeg?auto=compress&cs=tinysrgb&w=800", desc: "Creamy and delicious roasted almond butter." }
];

// --- 2. App State ---
let cart = JSON.parse(localStorage.getItem("cart")) || [];
let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];
let appliedCoupon = JSON.parse(localStorage.getItem("appliedCoupon")) || null;
const COUPONS = {
    "SAVE10": 0.10,
    "SAVE20": 0.20,
    "WELCOME15": 0.15
};

let currentCategory = "All";
let currentSort = "default";
let currentSearch = "";

// --- 3. DOM Elements ---
const productGrid = document.getElementById('productGrid');
const cartCount = document.getElementById('cartCount');
const wishlistCount = document.getElementById('wishlistCount');
const searchInput = document.getElementById('searchInput');
const filterBtns = document.querySelectorAll('.filter-btn');
const sortSelect = document.getElementById('sortSelect');

// Cart Modal Elements
const cartBtn = document.getElementById('cartBtn');
const cartOverlay = document.getElementById('cartOverlay');
const closeCartBtn = document.getElementById('closeCartBtn');
const cartItemsContainer = document.getElementById('cartItemsContainer');
const cartTotalItems = document.getElementById('cartTotalItems');
const cartSubtotal = document.getElementById('cartSubtotal');
const cartDiscount = document.getElementById('cartDiscount');
const discountRow = document.getElementById('discountRow');
const cartFinalTotal = document.getElementById('cartFinalTotal');
const couponInput = document.getElementById('couponInput');
const applyCouponBtn = document.getElementById('applyCouponBtn');
const couponMessage = document.getElementById('couponMessage');
const proceedToCheckoutBtn = document.getElementById('proceedToCheckoutBtn');

// Quick View Modal Elements
const quickViewOverlay = document.getElementById('quickViewOverlay');
const closeQuickViewBtn = document.getElementById('closeQuickViewBtn');
const quickViewContent = document.getElementById('quickViewContent');

// Checkout Modal Elements
const checkoutOverlay = document.getElementById('checkoutOverlay');
const closeCheckoutBtn = document.getElementById('closeCheckoutBtn');
const checkoutForm = document.getElementById('checkoutForm');


// --- 4. Initialization ---
function init() {
    renderProducts();
    updateCartUI();
    updateWishlistUI();
    
    if (appliedCoupon) {
        couponInput.value = appliedCoupon.code;
        applyCoupon(appliedCoupon.code);
    }
}

// --- 5. Render Products ---
function renderProducts() {
    let filteredProducts = products.filter(p => {
        const matchCategory = currentCategory === "All" || p.category === currentCategory;
        const matchSearch = p.name.toLowerCase().includes(currentSearch.toLowerCase());
        return matchCategory && matchSearch;
    });

    if (currentSort === "priceLowHigh") {
        filteredProducts.sort((a, b) => a.price - b.price);
    } else if (currentSort === "priceHighLow") {
        filteredProducts.sort((a, b) => b.price - a.price);
    } else if (currentSort === "nameAZ") {
        filteredProducts.sort((a, b) => a.name.localeCompare(b.name));
    } else if (currentSort === "nameZA") {
        filteredProducts.sort((a, b) => b.name.localeCompare(a.name));
    }

    productGrid.innerHTML = "";

    if (filteredProducts.length === 0) {
        productGrid.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: var(--text-muted);">No products found.</p>`;
        return;
    }

    filteredProducts.forEach(product => {
        const isWishlisted = wishlist.includes(product.id);
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
                <button class="wishlist-btn-card ${isWishlisted ? 'active' : ''}" onclick="toggleWishlist(${product.id}, event)">
                    <i class="${isWishlisted ? 'fa-solid' : 'fa-regular'} fa-heart"></i>
                </button>
                <div class="quick-view-overlay-btn" onclick="openQuickView(${product.id})">Quick View</div>
            </div>
            <div class="product-info">
                <span class="product-category">${product.category}</span>
                <h3 class="product-name">${product.name}</h3>
                <div class="product-rating">
                    <i class="fa-solid fa-star"></i> ${product.rating} <span>(120)</span>
                </div>
                <div class="product-price-row">
                    <span class="product-price">$${product.price.toFixed(2)}</span>
                    <button class="add-to-cart-btn" onclick="addToCart(${product.id})">
                        <i class="fa-solid fa-plus"></i>
                    </button>
                </div>
            </div>
        `;
        productGrid.appendChild(card);
    });
}

// --- 6. Event Listeners for Filters/Search/Sort ---
searchInput.addEventListener('input', (e) => {
    currentSearch = e.target.value;
    renderProducts();
});

filterBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        filterBtns.forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        currentCategory = e.target.dataset.filter;
        renderProducts();
    });
});

sortSelect.addEventListener('change', (e) => {
    currentSort = e.target.value;
    renderProducts();
});


// --- 7. Cart System ---
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.qty += 1;
    } else {
        cart.push({ ...product, qty: 1 });
    }

    saveCart();
    updateCartUI();
    
    // Optional: show a small toast notification here
    openCart();
}

function updateQty(productId, amount) {
    const item = cart.find(i => i.id === productId);
    if (item) {
        item.qty += amount;
        if (item.qty < 1) {
            item.qty = 1; // Prevent going below 1
        }
        saveCart();
        updateCartUI();
    }
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartUI();
}

function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}

function updateCartUI() {
    // Update badge
    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
    cartCount.innerText = totalItems;
    cartTotalItems.innerText = totalItems;

    // Render Items
    cartItemsContainer.innerHTML = "";
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `<p style="text-align:center; color:var(--text-muted); margin-top:20px;">Your cart is empty.</p>`;
    } else {
        cart.forEach(item => {
            const el = document.createElement('div');
            el.className = 'cart-item';
            el.innerHTML = `
                <img src="${item.image}" alt="${item.name}">
                <div class="cart-item-info">
                    <div class="cart-item-title">${item.name}</div>
                    <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                    <div class="cart-item-qty">
                        <button class="qty-btn" onclick="updateQty(${item.id}, -1)">-</button>
                        <span>${item.qty}</span>
                        <button class="qty-btn" onclick="updateQty(${item.id}, 1)">+</button>
                    </div>
                </div>
                <button class="remove-item" onclick="removeFromCart(${item.id})"><i class="fa-solid fa-trash"></i></button>
            `;
            cartItemsContainer.appendChild(el);
        });
    }

    calculateTotals();
}

function calculateTotals() {
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
    cartSubtotal.innerText = `$${subtotal.toFixed(2)}`;

    let discount = 0;
    if (appliedCoupon && subtotal > 0) {
        discount = subtotal * appliedCoupon.discountValue;
        discountRow.style.display = 'flex';
        cartDiscount.innerText = `-$${discount.toFixed(2)}`;
    } else {
        discountRow.style.display = 'none';
    }

    const finalTotal = subtotal - discount;
    cartFinalTotal.innerText = `$${finalTotal.toFixed(2)}`;
}

// --- 8. Coupon System ---
applyCouponBtn.addEventListener('click', () => {
    const code = couponInput.value.trim().toUpperCase();
    applyCoupon(code);
});

function applyCoupon(code) {
    if (code === "") {
        couponMessage.innerText = "";
        appliedCoupon = null;
        localStorage.removeItem("appliedCoupon");
        calculateTotals();
        return;
    }

    if (COUPONS[code]) {
        appliedCoupon = { code: code, discountValue: COUPONS[code] };
        localStorage.setItem("appliedCoupon", JSON.stringify(appliedCoupon));
        couponMessage.innerText = `Coupon ${code} applied successfully!`;
        couponMessage.className = "coupon-message coupon-success";
    } else {
        appliedCoupon = null;
        localStorage.removeItem("appliedCoupon");
        couponMessage.innerText = "Invalid coupon code.";
        couponMessage.className = "coupon-message coupon-error";
    }
    calculateTotals();
}


// --- 9. Wishlist System ---
function toggleWishlist(productId, event) {
    event.stopPropagation();
    if (wishlist.includes(productId)) {
        wishlist = wishlist.filter(id => id !== productId);
    } else {
        wishlist.push(productId);
    }
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
    updateWishlistUI();
    renderProducts(); // Re-render to update heart icons
}

function updateWishlistUI() {
    wishlistCount.innerText = wishlist.length;
}


// --- 10. Quick View Modal ---
function openQuickView(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    quickViewContent.innerHTML = `
        <img src="${product.image}" alt="${product.name}" class="qv-image">
        <div class="qv-details">
            <span class="qv-category">${product.category}</span>
            <h2 class="qv-title">${product.name}</h2>
            <div class="qv-rating">
                <i class="fa-solid fa-star"></i> ${product.rating}
            </div>
            <div class="qv-price">$${product.price.toFixed(2)}</div>
            <p class="qv-desc">${product.desc}</p>
            <div class="qv-actions">
                <button class="btn-primary" onclick="addToCart(${product.id}); closeModals();">Add to Cart</button>
                <button class="btn-secondary" onclick="toggleWishlist(${product.id}, event)">
                    <i class="fa-solid fa-heart"></i> Wishlist
                </button>
            </div>
        </div>
    `;
    quickViewOverlay.classList.add('active');
}


// --- 11. Modal Toggles ---
cartBtn.addEventListener('click', openCart);
closeCartBtn.addEventListener('click', closeCart);
cartOverlay.addEventListener('click', (e) => {
    if (e.target === cartOverlay) closeCart();
});

function openCart() { cartOverlay.classList.add('active'); }
function closeCart() { cartOverlay.classList.remove('active'); }

closeQuickViewBtn.addEventListener('click', closeModals);
quickViewOverlay.addEventListener('click', (e) => {
    if (e.target === quickViewOverlay) closeModals();
});

proceedToCheckoutBtn.addEventListener('click', () => {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }
    closeCart();
    checkoutOverlay.classList.add('active');
});

closeCheckoutBtn.addEventListener('click', closeModals);
checkoutOverlay.addEventListener('click', (e) => {
    if (e.target === checkoutOverlay) closeModals();
});

function closeModals() {
    quickViewOverlay.classList.remove('active');
    checkoutOverlay.classList.remove('active');
}


// --- 12. Checkout Form Validation ---
checkoutForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    let isValid = true;
    const fields = ['fullName', 'email', 'phone', 'address', 'city', 'postalCode', 'country'];
    
    fields.forEach(fieldId => {
        const input = document.getElementById(fieldId);
        const errorMsg = input.nextElementSibling;
        
        if (input.value.trim() === "") {
            isValid = false;
            input.classList.add('invalid');
            errorMsg.style.display = 'block';
        } else {
            input.classList.remove('invalid');
            errorMsg.style.display = 'none';
        }
    });

    // Email validation
    const email = document.getElementById('email');
    if (email.value.trim() !== "" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
        isValid = false;
        email.classList.add('invalid');
        email.nextElementSibling.style.display = 'block';
    }

    // Phone validation
    const phone = document.getElementById('phone');
    if (phone.value.trim() !== "" && !/^\d{7,15}$/.test(phone.value.replace(/[-+()\s]/g, ''))) {
        isValid = false;
        phone.classList.add('invalid');
        phone.nextElementSibling.style.display = 'block';
    }

    if (isValid) {
        const fullName = document.getElementById('fullName').value;
        const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
        const finalTotal = cartFinalTotal.innerText;
        
        let message = `Hello, I would like to place an order!\n\nName: ${fullName}\nItems: ${totalItems}\nTotal Amount: ${finalTotal}\n\nDelivery Address:\n${document.getElementById('address').value}, ${document.getElementById('city').value}, ${document.getElementById('postalCode').value}, ${document.getElementById('country').value}\n\nPlease confirm my order.`;
        
        const encodedMessage = encodeURIComponent(message);
        window.open(`https://wa.me/923176557013?text=${encodedMessage}`, '_blank');
        
        // Clear cart
        cart = [];
        saveCart();
        updateCartUI();
        closeModals();
        checkoutForm.reset();
    }
});

// --- 13. Get Location System ---
const getLocationBtn = document.getElementById('getLocationBtn');
if (getLocationBtn) {
    getLocationBtn.addEventListener('click', () => {
        if (navigator.geolocation) {
            getLocationBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Locating...';
            navigator.geolocation.getCurrentPosition((position) => {
                const lat = position.coords.latitude;
                const lon = position.coords.longitude;
                
                // Using free reverse geocoding API
                fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}`)
                    .then(response => response.json())
                    .then(data => {
                        if (data && data.address) {
                            const addr = data.address;
                            const street = addr.road || addr.suburb || "Current Location";
                            const city = addr.city || addr.town || addr.village || "";
                            const postcode = addr.postcode || "";
                            const country = addr.country_code ? addr.country_code.toUpperCase() : "";

                            document.getElementById('address').value = street;
                            document.getElementById('city').value = city;
                            document.getElementById('postalCode').value = postcode;
                            
                            // Try to select country if matches
                            const countrySelect = document.getElementById('country');
                            for (let i = 0; i < countrySelect.options.length; i++) {
                                if (countrySelect.options[i].value === country) {
                                    countrySelect.selectedIndex = i;
                                    break;
                                }
                            }
                        } else {
                            document.getElementById('address').value = `${lat}, ${lon}`;
                        }
                        getLocationBtn.innerHTML = '<i class="fa-solid fa-location-crosshairs"></i> Get Location';
                    })
                    .catch(error => {
                        console.error("Geocoding failed:", error);
                        document.getElementById('address').value = `Lat: ${lat}, Lon: ${lon}`;
                        getLocationBtn.innerHTML = '<i class="fa-solid fa-location-crosshairs"></i> Get Location';
                    });
            }, (error) => {
                alert("Unable to retrieve your location. Please allow location access.");
                getLocationBtn.innerHTML = '<i class="fa-solid fa-location-crosshairs"></i> Get Location';
            });
        } else {
            alert("Geolocation is not supported by your browser.");
        }
    });
}


// --- 14. Theme Toggle ---
const themeToggleBtn = document.getElementById('themeToggleBtn');
if (themeToggleBtn) {
    if (localStorage.getItem('theme') === 'dark') {
        document.body.setAttribute('data-theme', 'dark');
        themeToggleBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
    }

    themeToggleBtn.addEventListener('click', () => {
        if (document.body.getAttribute('data-theme') === 'dark') {
            document.body.removeAttribute('data-theme');
            localStorage.setItem('theme', 'light');
            themeToggleBtn.innerHTML = '<i class="fa-solid fa-moon"></i>';
        } else {
            document.body.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark');
            themeToggleBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
        }
    });
}

// --- 15. Clear Cart ---
const clearCartBtn = document.getElementById('clearCartBtn');
if (clearCartBtn) {
    clearCartBtn.addEventListener('click', () => {
        if (confirm("Are you sure you want to clear your cart?")) {
            cart = [];
            saveCart();
            updateCartUI();
        }
    });
}

// --- 16. Info Modals Overlay Click ---
const infoOverlays = ['aboutModalOverlay', 'contactModalOverlay'];
infoOverlays.forEach(id => {
    const overlay = document.getElementById(id);
    if (overlay) {
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) {
                overlay.classList.remove('active');
            }
        });
    }
});

// Run Init
document.addEventListener('DOMContentLoaded', init);
