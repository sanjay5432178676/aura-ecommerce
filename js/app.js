/**
 * Aura India E-Commerce - SPA Application Controller
 * Localized to Indian market (INR ₹, GST 18%, Indian States & PIN Codes).
 * Equipped with a secure client-side Admin Portal synced with localStorage.
 */

// Default product database
const PRODUCTS_DEFAULT = [
    {
        id: 1,
        title: "Aura Studio Headphones",
        price: 24999,
        category: "audio",
        rating: 4.8,
        reviewsCount: 142,
        shortDesc: "Premium over-ear headphones with hybrid active noise cancellation, custom acoustic drivers, and 45-hour battery life.",
        description: "Engineered for pure audio clarity, the Aura Studio Headphones combine hybrid active noise cancellation with master-tuned 40mm dynamic drivers. Features plush memory foam earcups for all-day comfort, multi-point Bluetooth pairing, and clear voice capture technology for calls. Includes a premium carrying case and high-quality auxiliary cable.",
        images: [
            "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=800&q=80"
        ]
    },
    {
        id: 2,
        title: "Horizon Smartwatch Pro",
        price: 28999,
        category: "wearables",
        rating: 4.9,
        reviewsCount: 89,
        shortDesc: "Titanium smart watch featuring an always-on AMOLED display, comprehensive health sensors, and built-in GPS.",
        description: "Crafted with a sleek titanium chassis and curved sapphire glass, the Horizon Pro smartwatch tracks advanced fitness metrics, sleep indices, and blood oxygen levels. Offering up to 14 days of battery life, it is water-resistant up to 50 meters and features cellular notifications.",
        images: [
            "https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=800&q=80"
        ]
    },
    {
        id: 3,
        title: "Minimalist Leather Backpack",
        price: 14999,
        category: "gear",
        rating: 4.7,
        reviewsCount: 112,
        shortDesc: "Water-resistant commuter backpack made from full-grain leather, featuring a padded 16\" laptop sleeve.",
        description: "Designed for the modern professional, this minimalist backpack features a water-resistant full-grain leather exterior, heavy-duty metal hardware, and comfortable padded straps. The interior features a padded compartment for up to a 16-inch laptop, quick-access pockets, and a hidden anti-theft pocket on the back panel.",
        images: [
            "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?auto=format&fit=crop&w=800&q=80"
        ]
    },
    {
        id: 4,
        title: "Wireless Earbuds Lite",
        price: 11999,
        category: "audio",
        rating: 4.6,
        reviewsCount: 204,
        shortDesc: "Ultra-compact true wireless earbuds with custom touch controls and IPX7 water protection.",
        description: "The Wireless Earbuds Lite offer dynamic sound in a lightweight, pocket-sized profile. Connects instantly via Bluetooth 5.3, providing up to 8 hours of continuous audio with an additional 24 hours provided by the charging case. Features adaptive touch controls and clear voice microphones.",
        images: [
            "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?auto=format&fit=crop&w=800&q=80"
        ]
    },
    {
        id: 5,
        title: "Mechanical Desk Keyboard",
        price: 9999,
        category: "gear",
        rating: 4.8,
        reviewsCount: 76,
        shortDesc: "Tenkeyless layout mechanical keyboard with hot-swappable switches and warm amber backlighting.",
        description: "Upgrade your desktop typing with our customizable mechanical keyboard. Features pre-lubricated brown switches for a quiet yet tactile typing feel, a heavy aluminum top case, and standard keycap compatibility. Supports both wireless Bluetooth and wired USB-C connections.",
        images: [
            "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?auto=format&fit=crop&w=800&q=80"
        ]
    },
    {
        id: 6,
        title: "Active Fit Band",
        price: 6999,
        category: "wearables",
        rating: 4.5,
        reviewsCount: 310,
        shortDesc: "Lightweight fitness tracker measuring heart rate, sleep quality, and daily activities.",
        description: "The Active Fit Band is a sleek fitness tracker that keeps you connected and monitored without bulk. Features a bright AMOLED color screen, dynamic activity recognition, smartphone alert mirror, and a water-resistant body that withstands swimming. Battery lasts up to 20 days.",
        images: [
            "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1517502884422-41eaaced0168?auto=format&fit=crop&w=800&q=80"
        ]
    },
    {
        id: 7,
        title: "Essentials Tech Pouch",
        price: 4999,
        category: "gear",
        rating: 4.8,
        reviewsCount: 95,
        shortDesc: "Compact organizing pouch with elastic loops and padded chambers for travel accessories.",
        description: "Keep your cords, chargers, power banks, and flash drives neatly organized. The Essentials Tech Pouch utilizes durable weather-resistant materials, a dual zip entry, and soft lined dividers to separate and protect your everyday accessories.",
        images: [
            "https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?auto=format&fit=crop&w=800&q=80"
        ]
    },
    {
        id: 8,
        title: "Compact Desktop Speaker",
        price: 19999,
        category: "audio",
        rating: 4.7,
        reviewsCount: 68,
        shortDesc: "High-fidelity home speaker housed in walnut wood, featuring Bluetooth and Wi-Fi streaming.",
        description: "Housed in sustainably sourced walnut wood, this active speaker delivers exceptional room-filling audio. Connects to smart devices via Bluetooth or local Wi-Fi, offering streaming compatibility with airplay and multiple voice assistants.",
        images: [
            "https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=800&q=80"
        ]
    }
];

const CATEGORIES = {
    audio: {
        name: "Audio Gear",
        icon: "headphones",
        desc: "Designed for premium audio fidelity and noise isolation.",
        image: "https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=600&q=80"
    },
    wearables: {
        name: "Wearables",
        icon: "watch",
        desc: "Track daily metrics and stay connected throughout the day.",
        image: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=600&q=80"
    },
    gear: {
        name: "Travel Gear",
        icon: "briefcase",
        desc: "Commute items and desk upgrades tailored for professionals.",
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=600&q=80"
    }
};

const TESTIMONIALS = [
    {
        name: "Manish Sharma",
        role: "Creative Director, Delhi",
        text: "The build quality of the headphones is outstanding. Clean lines, robust materials, and the sound profile is very balanced for studio work.",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&h=150&q=80"
    },
    {
        name: "Priya Nair",
        role: "Software Architect, Bangalore",
        text: "I've been wearing the Horizon Watch for two weeks now. The battery life actually lives up to the claim, and health tracking features are spot on.",
        avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&h=150&q=80"
    },
    {
        name: "Rohan Kapoor",
        role: "Tech Consultant, Mumbai",
        text: "The commuter backpack holds everything securely. The interior organization is incredibly well thought out, and the leather feels top-tier.",
        avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&h=150&q=80"
    }
];

const INDIAN_STATES = [
    "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Goa", "Gujarat",
    "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala", "Madhya Pradesh",
    "Maharashtra", "Manipur", "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab",
    "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura", "Uttar Pradesh",
    "Uttarakhand", "West Bengal", "Delhi", "Jammu and Kashmir", "Ladakh", "Puducherry"
];

// Initialize dynamic product database from localStorage
let productsDb = JSON.parse(localStorage.getItem('aura_products')) || PRODUCTS_DEFAULT;

function saveProductsDb() {
    localStorage.setItem('aura_products', JSON.stringify(productsDb));
}

// Initialize order history
let ordersDb = JSON.parse(localStorage.getItem('aura_orders')) || [];

function saveOrdersDb() {
    localStorage.setItem('aura_orders', JSON.stringify(ordersDb));
}

// Initialize messages database
let messagesDb = JSON.parse(localStorage.getItem('aura_messages')) || [];

// Session authentication status
let isAdminAuthenticated = false;

// Shopping Cart State
let cart = JSON.parse(localStorage.getItem('aura_cart')) || [];

function saveCart() {
    localStorage.setItem('aura_cart', JSON.stringify(cart));
    updateCartBadge();
}

function updateCartBadge() {
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    const badge = document.getElementById('cart-badge-count');
    if (badge) {
        badge.textContent = count;
        badge.style.display = count > 0 ? 'flex' : 'none';
    }
}

function formatCurrency(val) {
    return '₹' + Number(val).toLocaleString('en-IN');
}

function addToCart(productId, quantity = 1) {
    const product = productsDb.find(p => p.id === productId);
    if (!product) return;

    const existing = cart.find(item => item.product.id === productId);
    if (existing) {
        existing.quantity += quantity;
    } else {
        cart.push({ product, quantity });
    }
    saveCart();
    showNotification(`${product.title} added to cart`);
}

function updateCartQty(productId, quantity) {
    const item = cart.find(item => item.product.id === productId);
    if (item) {
        item.quantity = Math.max(1, quantity);
        saveCart();
        if (window.location.hash.startsWith('#cart')) {
            renderCart();
        }
    }
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.product.id !== productId);
    saveCart();
    if (window.location.hash.startsWith('#cart')) {
        renderCart();
    }
}

function getCartSubtotal() {
    return cart.reduce((total, item) => total + (item.product.price * item.quantity), 0);
}

// Display simple non-intrusive notification banner
function showNotification(message) {
    let alertDiv = document.getElementById('aura-notification');
    if (!alertDiv) {
        alertDiv = document.createElement('div');
        alertDiv.id = 'aura-notification';
        alertDiv.style.cssText = `
            position: fixed;
            bottom: 30px;
            left: 30px;
            padding: 14px 24px;
            background-color: var(--color-primary);
            color: var(--text-white);
            font-size: 13px;
            font-weight: 500;
            box-shadow: var(--shadow-medium);
            z-index: 10000;
            transform: translateY(100px);
            opacity: 0;
            transition: all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94);
            display: flex;
            align-items: center;
            gap: 8px;
        `;
        document.body.appendChild(alertDiv);
    }
    alertDiv.innerHTML = `<i data-lucide="check" style="width: 16px; height: 16px;"></i> ${message}`;
    if (window.lucide) window.lucide.createIcons();

    setTimeout(() => {
        alertDiv.style.transform = 'translateY(0)';
        alertDiv.style.opacity = '1';
    }, 50);

    setTimeout(() => {
        alertDiv.style.transform = 'translateY(100px)';
        alertDiv.style.opacity = '0';
    }, 2800);
}

// Router & Controller Navigation
const routes = {
    'home': renderHome,
    'products': renderProducts,
    'product-view': renderProductView,
    'category': renderCategory,
    'cart': renderCart,
    'checkout': renderCheckout,
    'confirmation': renderConfirmation,
    'about': renderAbout,
    'contact': renderContact,
    'search': renderSearch,
    'admin': renderAdmin
};

function router() {
    const hash = window.location.hash.substring(1) || 'home';
    const appViewport = document.getElementById('app-viewport');

    appViewport.classList.add('view-transition-out');

    setTimeout(() => {
        let viewKey = hash;
        let params = {};

        if (hash.includes('?')) {
            const parts = hash.split('?');
            viewKey = parts[0];
            const searchParams = new URLSearchParams(parts[1]);
            for (let [key, val] of searchParams.entries()) {
                params[key] = val;
            }
        }

        const viewRenderer = routes[viewKey] || renderHome;
        viewRenderer(appViewport, params);

        // Highlight header nav items
        document.querySelectorAll('.nav-links a').forEach(link => {
            if (link.getAttribute('data-view') === viewKey) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });

        window.scrollTo({ top: 0, behavior: 'instant' });
        if (window.lucide) window.lucide.createIcons();

        appViewport.classList.remove('view-transition-out');
    }, 200);
}

window.addEventListener('hashchange', router);
window.addEventListener('load', () => {
    updateCartBadge();
    router();
});

// Search input handling - intercepts "admin" keyword
document.getElementById('navbar-search-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const query = document.getElementById('navbar-search-input').value.trim();
    if (query !== '') {
        if (query.toLowerCase() === 'admin') {
            window.location.hash = '#admin';
        } else {
            window.location.hash = `#search?q=${encodeURIComponent(query)}`;
        }
        document.getElementById('navbar-search-input').value = '';
    }
});

// Scroll to Top handling
const scrollBtn = document.getElementById('scroll-to-top');
window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
        scrollBtn.classList.add('show');
    } else {
        scrollBtn.classList.remove('show');
    }

    const header = document.getElementById('header');
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

scrollBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Mobile Navbar logic
document.getElementById('mobile-nav-toggle').addEventListener('click', () => {
    const navLinks = document.querySelector('.nav-links');
    if (navLinks.style.display === 'flex') {
        navLinks.style.display = 'none';
    } else {
        navLinks.style.display = 'flex';
        navLinks.style.flexDirection = 'column';
        navLinks.style.position = 'absolute';
        navLinks.style.top = '80px';
        navLinks.style.left = '0';
        navLinks.style.width = '100%';
        navLinks.style.backgroundColor = 'var(--bg-white)';
        navLinks.style.padding = '20px';
        navLinks.style.borderBottom = '1px solid var(--color-border)';
        navLinks.style.gap = '16px';
        navLinks.style.zIndex = '999';
    }
});

document.addEventListener('click', (e) => {
    if (e.target.closest('.nav-links a') && window.innerWidth <= 768) {
        document.querySelector('.nav-links').style.display = 'none';
    }
});

// --------------------------------------------------------------------------
// View Rendering Logic
// --------------------------------------------------------------------------

// Home View
function renderHome(container) {
    let sliderInterval = null;

    container.innerHTML = `
        <div class="container">
            <!-- Hero Carousel Slider -->
            <div class="hero-slider">
                <div class="slider-container" id="slider-frame">
                    <div class="slide active">
                        <img src="assets/hero_tech.png" class="slide-img" alt="Sound Gear">
                        <div class="slide-content">
                            <span class="slide-tag">Aura India</span>
                            <h2 class="slide-title">Redefining Tech Aesthetics</h2>
                            <p class="slide-desc">Explore premium audio gear and connected accessories engineered for clarity and style.</p>
                            <a href="#products" class="btn btn-primary">Shop Now</a>
                        </div>
                    </div>
                    <div class="slide">
                        <img src="assets/hero_fashion.png" class="slide-img" alt="Travel Gear">
                        <div class="slide-content">
                            <span class="slide-tag">Studio Essentials</span>
                            <h2 class="slide-title">Crafted Workspace Gear</h2>
                            <p class="slide-desc">Minimalist organizers, leather desk accessories and commuter backpacks designed for focus.</p>
                            <a href="#category?name=gear" class="btn btn-primary">View Collection</a>
                        </div>
                    </div>
                </div>
                
                <div class="slider-arrow slider-arrow-left" id="prev-slide"><i data-lucide="chevron-left" style="color: var(--color-primary); width: 20px; height: 20px;"></i></div>
                <div class="slider-arrow slider-arrow-right" id="next-slide"><i data-lucide="chevron-right" style="color: var(--color-primary); width: 20px; height: 20px;"></i></div>
                
                <div class="slider-nav">
                    <div class="slider-dot active" data-index="0"></div>
                    <div class="slider-dot" data-index="1"></div>
                </div>
            </div>
            
            <!-- Shop By Category Section -->
            <section class="section">
                <div class="section-header">
                    <div>
                        <span class="badge badge-primary">Catalog Categories</span>
                        <h2 class="section-title" style="margin-top: 6px;">Shop By Category</h2>
                    </div>
                    <a href="#products" class="btn btn-outline" style="padding: 10px 20px; font-size: 12px;">All Products</a>
                </div>
                
                <div class="category-grid">
                    ${Object.entries(CATEGORIES).map(([key, cat]) => `
                        <div class="category-card" style="background-image: url('${cat.image}');" onclick="window.location.hash = '#category?name=${key}'">
                            <h3>${cat.name}</h3>
                            <p>Explore Range</p>
                        </div>
                    `).join('')}
                </div>
            </section>
            
            <!-- Latest Products Section -->
            <section class="section">
                <div class="section-header">
                    <div>
                        <span class="badge badge-primary">Featured Selection</span>
                        <h2 class="section-title" style="margin-top: 6px;">Latest Products</h2>
                    </div>
                    <a href="#products" class="btn btn-outline" style="padding: 10px 20px; font-size: 12px;">Browse Catalog</a>
                </div>
                
                <div class="products-grid">
                    ${productsDb.slice(0, 4).map(p => renderProductCardHTML(p)).join('')}
                </div>
            </section>
            
            <!-- Features highlights -->
            <section class="section" style="border-top: 1px solid var(--color-border); padding-bottom: 20px;">
                <div class="features-grid">
                    <div class="feature-box">
                        <div class="feature-icon-wrapper"><i data-lucide="truck" style="width: 24px; height: 24px;"></i></div>
                        <h3>Complimentary Delivery</h3>
                        <p>Free express delivery across India on orders exceeding ₹10,000.</p>
                    </div>
                    <div class="feature-box">
                        <div class="feature-icon-wrapper"><i data-lucide="shield" style="width: 24px; height: 24px;"></i></div>
                        <h3>Safe Checkout</h3>
                        <p>All card payments and UPI transactions are fully encrypted.</p>
                    </div>
                    <div class="feature-box">
                        <div class="feature-icon-wrapper"><i data-lucide="heart" style="width: 24px; height: 24px;"></i></div>
                        <h3>Local Support</h3>
                        <p>Our Delhi concierge team is available to assist you via toll-free calls.</p>
                    </div>
                    <div class="feature-box">
                        <div class="feature-icon-wrapper"><i data-lucide="refresh-cw" style="width: 24px; height: 24px;"></i></div>
                        <h3>Easy Returns</h3>
                        <p>Return any unused product within 30 days for a full refund.</p>
                    </div>
                </div>
            </section>
        </div>
    `;

    // Active Slider management
    const slides = container.querySelectorAll('.slide');
    const dots = container.querySelectorAll('.slider-dot');
    let currentIdx = 0;

    function goToSlide(n) {
        slides[currentIdx].classList.remove('active');
        dots[currentIdx].classList.remove('active');
        currentIdx = (n + slides.length) % slides.length;
        slides[currentIdx].classList.add('active');
        dots[currentIdx].classList.add('active');
    }

    function autoPlay() {
        sliderInterval = setInterval(() => goToSlide(currentIdx + 1), 6000);
    }

    container.querySelector('#next-slide').addEventListener('click', () => {
        clearInterval(sliderInterval);
        goToSlide(currentIdx + 1);
        autoPlay();
    });

    container.querySelector('#prev-slide').addEventListener('click', () => {
        clearInterval(sliderInterval);
        goToSlide(currentIdx - 1);
        autoPlay();
    });

    dots.forEach((dot, idx) => {
        dot.addEventListener('click', () => {
            clearInterval(sliderInterval);
            goToSlide(idx);
            autoPlay();
        });
    });

    autoPlay();
    attachCardActionHandlers(container);
}

// Product Card generator
function renderProductCardHTML(p) {
    return `
        <div class="product-card">
            <div class="product-img-wrapper">
                <img src="${p.images[0]}" class="product-img" alt="${p.title}">
                <div class="product-badge">
                    <span class="badge badge-primary">${p.category}</span>
                </div>
                <div class="product-actions">
                    <button class="action-btn quick-view-btn" data-id="${p.id}"><i data-lucide="eye" style="width: 15px; height: 15px;"></i> View</button>
                    <button class="action-btn add-to-cart-btn" data-id="${p.id}"><i data-lucide="shopping-cart" style="width: 15px; height: 15px;"></i> Add</button>
                </div>
            </div>
            <div class="product-info">
                <p class="product-cat">${CATEGORIES[p.category] ? CATEGORIES[p.category].name : p.category}</p>
                <h3 class="product-name"><a href="#product-view?id=${p.id}">${p.title}</a></h3>
                <div class="product-rating">
                    <i data-lucide="star" style="width: 12px; height: 12px; fill: currentColor;"></i>
                    <strong>${p.rating || 4.7}</strong> 
                    <span>(${p.reviewsCount || 40})</span>
                </div>
                <div class="product-price-row">
                    <span class="product-price">${formatCurrency(p.price)}</span>
                </div>
            </div>
        </div>
    `;
}

function attachCardActionHandlers(container) {
    container.querySelectorAll('.add-to-cart-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const id = parseInt(btn.getAttribute('data-id'));
            addToCart(id, 1);
        });
    });

    container.querySelectorAll('.quick-view-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = parseInt(btn.getAttribute('data-id'));
            window.location.hash = `#product-view?id=${id}`;
        });
    });
}

// Products Catalog View
function renderProducts(container, params) {
    let activeCat = params.cat || 'all';
    const maxPriceLimit = Math.max(...productsDb.map(p => p.price), 5000);
    let selectedPrice = maxPriceLimit;

    container.innerHTML = `
        <div class="container">
            <div class="products-header-bar" style="margin-top: 40px;">
                <div>
                    <span class="badge badge-primary">Catalog Grid</span>
                    <h1 style="font-size: 26px; margin-top: 6px; font-weight: 500;">All Products</h1>
                </div>
                <div style="display: flex; align-items: center; gap: 14px;">
                    <span class="results-count" id="results-count">0 items</span>
                    <select class="sort-select" id="sort-select">
                        <option value="default">Sort: Default</option>
                        <option value="price-low">Price: Low to High</option>
                        <option value="price-high">Price: High to Low</option>
                        <option value="rating">Top Rated</option>
                    </select>
                </div>
            </div>
            
            <div class="products-layout">
                <!-- Filters Sidebar -->
                <aside class="sidebar-filters">
                    <!-- Categories -->
                    <div class="filter-group">
                        <h4 class="filter-title">Category</h4>
                        <ul class="category-filter-list">
                            <li class="category-filter-item ${activeCat === 'all' ? 'active' : ''}" data-category="all">
                                <span>All Categories</span>
                                <span class="count">${productsDb.length}</span>
                            </li>
                            ${Object.entries(CATEGORIES).map(([key, cat]) => {
                                const count = productsDb.filter(p => p.category === key).length;
                                return `
                                    <li class="category-filter-item ${activeCat === key ? 'active' : ''}" data-category="${key}">
                                        <span>${cat.name}</span>
                                        <span class="count">${count}</span>
                                    </li>
                                `;
                            }).join('')}
                        </ul>
                    </div>
                    
                    <!-- Price slider -->
                    <div class="filter-group">
                        <h4 class="filter-title">Filter by Price</h4>
                        <div class="price-range-slider">
                            <div class="range-inputs">
                                <input type="range" id="price-slider" min="0" max="${maxPriceLimit}" value="${selectedPrice}">
                            </div>
                            <div class="price-values">
                                <span>Max Price:</span>
                                <span class="val-amount" id="slider-price-label">${formatCurrency(maxPriceLimit)}</span>
                            </div>
                        </div>
                    </div>
                </aside>
                
                <!-- Catalog List Container -->
                <div>
                    <div class="products-grid" id="catalog-products-grid"></div>
                    <div class="no-results-state" id="catalog-empty-state" style="display: none;">
                        <i data-lucide="info" style="width: 40px; height: 40px;"></i>
                        <h3>No items matched</h3>
                        <p>Try resetting the price limit or choosing a different category group.</p>
                    </div>
                </div>
            </div>
        </div>
    `;

    const catalogGrid = container.querySelector('#catalog-products-grid');
    const emptyState = container.querySelector('#catalog-empty-state');
    const countLabel = container.querySelector('#results-count');
    const priceSlider = container.querySelector('#price-slider');
    const priceLabel = container.querySelector('#slider-price-label');
    const sortSelect = container.querySelector('#sort-select');

    function applyFilters() {
        let results = productsDb.filter(p => {
            const matchesCategory = (activeCat === 'all' || p.category === activeCat);
            const matchesPrice = (p.price <= selectedPrice);
            return matchesCategory && matchesPrice;
        });

        const sortBy = sortSelect.value;
        if (sortBy === 'price-low') {
            results.sort((a, b) => a.price - b.price);
        } else if (sortBy === 'price-high') {
            results.sort((a, b) => b.price - a.price);
        } else if (sortBy === 'rating') {
            results.sort((a, b) => (b.rating || 4.5) - (a.rating || 4.5));
        }

        countLabel.textContent = `${results.length} items`;

        if (results.length === 0) {
            catalogGrid.style.display = 'none';
            emptyState.style.display = 'block';
        } else {
            emptyState.style.display = 'none';
            catalogGrid.style.display = 'grid';
            catalogGrid.innerHTML = results.map(p => renderProductCardHTML(p)).join('');
            attachCardActionHandlers(catalogGrid);
        }
        if (window.lucide) window.lucide.createIcons();
    }

    container.querySelectorAll('.category-filter-item').forEach(item => {
        item.addEventListener('click', () => {
            container.querySelectorAll('.category-filter-item').forEach(li => li.classList.remove('active'));
            item.classList.add('active');
            activeCat = item.getAttribute('data-category');
            applyFilters();
        });
    });

    priceSlider.addEventListener('input', (e) => {
        selectedPrice = parseInt(e.target.value);
        priceLabel.textContent = formatCurrency(selectedPrice);
        applyFilters();
    });

    sortSelect.addEventListener('change', applyFilters);
    applyFilters();
}

// Product Details View
function renderProductView(container, params) {
    const id = parseInt(params.id);
    const product = productsDb.find(p => p.id === id);

    if (!product) {
        container.innerHTML = `
            <div class="container text-center section">
                <h2 style="font-weight: 500;">Product Not Found</h2>
                <p style="color: var(--text-muted); margin-top: 10px;">The product page does not exist.</p>
                <a href="#products" class="btn btn-primary" style="margin-top: 24px;">Browse Catalog</a>
            </div>
        `;
        return;
    }

    const related = productsDb.filter(p => p.category === product.category && p.id !== product.id).slice(0, 3);

    container.innerHTML = `
        <div class="container">
            <div class="product-details-grid">
                <!-- Gallery Panel -->
                <div class="product-gallery">
                    <div class="main-image-container">
                        <img src="${product.images[0]}" id="zoom-img" alt="${product.title}">
                    </div>
                    <div class="thumbnail-row">
                        ${product.images.map((img, idx) => `
                            <div class="thumbnail-img ${idx === 0 ? 'active' : ''}" data-url="${img}">
                                <img src="${img}" alt="thumbnail">
                            </div>
                        `).join('')}
                    </div>
                </div>
                
                <!-- Info details -->
                <div class="product-details-info">
                    <span class="detail-cat">${CATEGORIES[product.category] ? CATEGORIES[product.category].name : product.category}</span>
                    <h1 class="detail-title">${product.title}</h1>
                    
                    <div class="detail-rating">
                        <span class="stars">${renderStarsHTML(product.rating || 4.7)}</span>
                        <span><strong>${product.rating || 4.7}</strong> (${product.reviewsCount || 35} reviews)</span>
                    </div>
                    
                    <div class="detail-price">${formatCurrency(product.price)}</div>
                    <p class="detail-desc">${product.description}</p>
                    
                    <div class="detail-actions-row">
                        <div class="quantity-selector">
                            <button class="qty-btn" id="minus-qty"><i data-lucide="minus" style="width: 14px; height: 14px;"></i></button>
                            <span class="qty-val" id="current-qty">1</span>
                            <button class="qty-btn" id="plus-qty"><i data-lucide="plus" style="width: 14px; height: 14px;"></i></button>
                        </div>
                        
                        <button class="btn btn-primary" id="add-detailed-cart" style="flex: 1; height: 48px;">
                            Add to Cart
                        </button>
                    </div>
                    
                    <div class="detail-meta">
                        <span>Availability: <span style="color: var(--status-success); font-weight: 600;">In Stock</span></span>
                        <span>Delivery: Complimentary Express Delivery in India</span>
                    </div>
                </div>
            </div>
            
            <!-- Related items section -->
            <section class="section" style="border-top: 1px solid var(--color-border);">
                <div class="section-header">
                    <div>
                        <span class="badge badge-primary">Related Picks</span>
                        <h2 class="section-title" style="margin-top: 6px;">Related Products</h2>
                    </div>
                </div>
                
                <div class="products-grid">
                    ${related.map(p => renderProductCardHTML(p)).join('')}
                </div>
            </section>
        </div>
    `;

    // Interactive thumbnail swap
    const mainImg = container.querySelector('#zoom-img');
    container.querySelectorAll('.thumbnail-img').forEach(thumb => {
        thumb.addEventListener('click', () => {
            container.querySelectorAll('.thumbnail-img').forEach(t => t.classList.remove('active'));
            thumb.classList.add('active');
            mainImg.src = thumb.getAttribute('data-url');
        });
    });

    // Qty triggers
    let qty = 1;
    const label = container.querySelector('#current-qty');
    container.querySelector('#minus-qty').addEventListener('click', () => {
        if (qty > 1) {
            qty--;
            label.textContent = qty;
        }
    });
    container.querySelector('#plus-qty').addEventListener('click', () => {
        qty++;
        label.textContent = qty;
    });

    container.querySelector('#add-detailed-cart').addEventListener('click', () => {
        addToCart(product.id, qty);
    });

    attachCardActionHandlers(container);
}

// Category Listing View
function renderCategory(container, params) {
    const name = params.name;
    const cat = CATEGORIES[name];

    if (!cat) {
        container.innerHTML = `
            <div class="container text-center section">
                <h2>Category Not Found</h2>
                <a href="#home" class="btn btn-primary" style="margin-top: 20px;">Back to Home</a>
            </div>
        `;
        return;
    }

    const items = productsDb.filter(p => p.category === name);

    container.innerHTML = `
        <div class="container">
            <div class="category-hero" style="background-image: url('${cat.image}');">
                <div class="category-hero-content">
                    <span class="badge badge-primary">Catalog Category</span>
                    <h1>${cat.name}</h1>
                    <p>${cat.desc}</p>
                </div>
            </div>
            
            <section class="section" style="padding-top: 20px;">
                <div class="products-grid">
                    ${items.map(p => renderProductCardHTML(p)).join('')}
                </div>
            </section>
        </div>
    `;

    attachCardActionHandlers(container);
}

// Cart Page View
function renderCart(container) {
    if (cart.length === 0) {
        container.innerHTML = `
            <div class="container section">
                <div class="cart-empty-state">
                    <i data-lucide="shopping-bag" style="width: 48px; height: 48px;"></i>
                    <h3>Your Cart is Empty</h3>
                    <p>It looks like you haven't added any products to your cart yet.</p>
                    <a href="#products" class="btn btn-primary">Shop Our Range</a>
                </div>
            </div>
        `;
        return;
    }

    const subtotal = getCartSubtotal();
    const shipping = subtotal > 10000 ? 0 : 499;
    const tax = Math.round(subtotal * 0.18); // 18% GST in India
    const total = subtotal + shipping + tax;

    container.innerHTML = `
        <div class="container">
            <h1 style="font-size: 28px; font-weight: 500; margin-top: 40px; margin-bottom: 24px;">Your Cart</h1>
            
            <div class="cart-layout">
                <div class="cart-items-panel">
                    <div class="cart-table-header">
                        <span>Product</span>
                        <span>Price</span>
                        <span>Quantity</span>
                        <span>Total</span>
                        <span></span>
                    </div>
                    
                    <div>
                        ${cart.map(item => `
                            <div class="cart-item-row">
                                <div class="cart-product-cell">
                                    <div class="cart-item-img">
                                        <img src="${item.product.images[0]}" alt="${item.product.title}">
                                    </div>
                                    <div class="cart-item-info">
                                        <h4><a href="#product-view?id=${item.product.id}">${item.product.title}</a></h4>
                                        <p>${CATEGORIES[item.product.category] ? CATEGORIES[item.product.category].name : item.product.category}</p>
                                    </div>
                                </div>
                                
                                <div class="cart-price-cell">${formatCurrency(item.product.price)}</div>
                                
                                <div class="cart-qty-cell">
                                    <div class="quantity-selector" style="transform: scale(0.9); width: fit-content;">
                                        <button class="qty-btn dec-cart-qty" data-id="${item.product.id}"><i data-lucide="minus" style="width: 12px; height: 12px;"></i></button>
                                        <span class="qty-val">${item.quantity}</span>
                                        <button class="qty-btn inc-cart-qty" data-id="${item.product.id}"><i data-lucide="plus" style="width: 12px; height: 12px;"></i></button>
                                    </div>
                                </div>
                                
                                <div class="cart-total-cell">${formatCurrency(item.product.price * item.quantity)}</div>
                                
                                <div class="cart-actions-cell">
                                    <i data-lucide="trash-2" class="remove-cart-item" data-id="${item.product.id}" style="width: 18px; height: 18px;"></i>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                </div>
                
                <div class="summary-panel">
                    <h3 class="summary-title">Summary</h3>
                    
                    <div class="summary-row subtotal">
                        <span>Subtotal:</span>
                        <span>${formatCurrency(subtotal)}</span>
                    </div>
                    <div class="summary-row subtotal">
                        <span>Shipping:</span>
                        <span>${shipping === 0 ? '<span style="color: var(--status-success);">Free</span>' : formatCurrency(shipping)}</span>
                    </div>
                    <div class="summary-row subtotal">
                        <span>GST (18%):</span>
                        <span>${formatCurrency(tax)}</span>
                    </div>
                    
                    <div class="summary-row total">
                        <span>Estimated Total:</span>
                        <span>${formatCurrency(total)}</span>
                    </div>
                    
                    <button class="btn btn-primary checkout-btn" id="proceed-checkout">
                        Proceed to Checkout
                    </button>
                    
                    <a href="#products" class="btn btn-outline" style="width: 100%; margin-top: 12px; font-size: 12px;">
                        Continue Shopping
                    </a>
                </div>
            </div>
        </div>
    `;

    container.querySelectorAll('.dec-cart-qty').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = parseInt(btn.getAttribute('data-id'));
            const item = cart.find(i => i.product.id === id);
            if (item && item.quantity > 1) {
                updateCartQty(id, item.quantity - 1);
            }
        });
    });

    container.querySelectorAll('.inc-cart-qty').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = parseInt(btn.getAttribute('data-id'));
            const item = cart.find(i => i.product.id === id);
            if (item) {
                updateCartQty(id, item.quantity + 1);
            }
        });
    });

    container.querySelectorAll('.remove-cart-item').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = parseInt(btn.getAttribute('data-id'));
            removeFromCart(id);
        });
    });

    container.querySelector('#proceed-checkout').addEventListener('click', () => {
        window.location.hash = '#checkout';
    });
}

// Checkout View
function renderCheckout(container) {
    if (cart.length === 0) {
        window.location.hash = '#cart';
        return;
    }

    const subtotal = getCartSubtotal();
    const shipping = subtotal > 10000 ? 0 : 499;
    const tax = Math.round(subtotal * 0.18);
    const total = subtotal + shipping + tax;

    container.innerHTML = `
        <div class="container">
            <h1 style="font-size: 28px; font-weight: 500; margin-top: 40px; margin-bottom: 24px;">Checkout</h1>
            
            <div class="checkout-layout">
                <div class="checkout-form-panel">
                    <form id="shipping-form">
                        <div style="margin-bottom: 30px;">
                            <h3 class="checkout-section-title">Contact Information</h3>
                            <div class="form-grid">
                                <div class="form-group">
                                    <label for="shipping-email">Email Address *</label>
                                    <input type="email" id="shipping-email" required>
                                </div>
                                <div class="form-group">
                                    <label for="shipping-phone">Mobile Number *</label>
                                    <input type="tel" id="shipping-phone" required placeholder="e.g. 9876543210">
                                </div>
                            </div>
                        </div>
                        
                        <div>
                            <h3 class="checkout-section-title">Shipping Address</h3>
                            <div class="form-grid">
                                <div class="form-group">
                                    <label for="shipping-first">First Name *</label>
                                    <input type="text" id="shipping-first" required>
                                </div>
                                <div class="form-group">
                                    <label for="shipping-last">Last Name *</label>
                                    <input type="text" id="shipping-last" required>
                                </div>
                                <div class="form-group full-width">
                                    <label for="shipping-address">Address Line 1 *</label>
                                    <input type="text" id="shipping-address" required placeholder="Flat/House no., Building, Apartment, Street name">
                                </div>
                                <div class="form-group">
                                    <label for="shipping-city">City / Town *</label>
                                    <input type="text" id="shipping-city" required>
                                </div>
                                <div class="form-group">
                                    <label for="shipping-zip">Postal PIN Code *</label>
                                    <input type="text" id="shipping-zip" required placeholder="6-digit PIN code">
                                </div>
                                <div class="form-group full-width">
                                    <label for="shipping-state">State *</label>
                                    <select id="shipping-state" required>
                                        <option value="">Select state...</option>
                                        ${INDIAN_STATES.map(state => `<option value="${state}">${state}</option>`).join('')}
                                    </select>
                                </div>
                                <div class="form-group full-width">
                                    <label for="shipping-country">Country</label>
                                    <input type="text" id="shipping-country" value="India" readonly style="background-color: #f1ede9;">
                                </div>
                            </div>
                        </div>
                        
                        <button type="submit" class="btn btn-primary" style="width: 100%; margin-top: 35px; height: 50px;">
                            Place Order &bull; ${formatCurrency(total)}
                        </button>
                    </form>
                </div>
                
                <!-- Summary breakdown sidebar -->
                <div class="checkout-summary-panel">
                    <h3 class="summary-title">Order Summary</h3>
                    
                    <div class="checkout-items-list">
                        ${cart.map(item => `
                            <div class="checkout-item-preview">
                                <div class="checkout-item-details">
                                    <div class="checkout-item-img">
                                        <img src="${item.product.images[0]}" alt="${item.product.title}">
                                    </div>
                                    <div class="checkout-item-text">
                                        <h5>${item.product.title}</h5>
                                        <p>Qty: ${item.quantity}</p>
                                    </div>
                                </div>
                                <span class="checkout-item-price">${formatCurrency(item.product.price * item.quantity)}</span>
                            </div>
                        `).join('')}
                    </div>
                    
                    <div class="summary-row subtotal">
                        <span>Items:</span>
                        <span>${formatCurrency(subtotal)}</span>
                    </div>
                    <div class="summary-row subtotal">
                        <span>Shipping:</span>
                        <span>${shipping === 0 ? 'Free' : formatCurrency(shipping)}</span>
                    </div>
                    <div class="summary-row subtotal">
                        <span>GST (18%):</span>
                        <span>${formatCurrency(tax)}</span>
                    </div>
                    
                    <div class="summary-row total" style="font-size: 16px;">
                        <span>Total Due:</span>
                        <span>${formatCurrency(total)}</span>
                    </div>
                </div>
            </div>
        </div>
    `;

    container.querySelector('#shipping-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const number = 'AUR-' + Math.floor(100000 + Math.random() * 900000);
        
        // Save order structure to history database
        const newOrder = {
            id: number,
            date: new Date().toLocaleDateString('en-IN', { year: 'numeric', month: 'short', day: 'numeric' }),
            items: cart.map(item => ({ title: item.product.title, quantity: item.quantity, price: item.product.price })),
            subtotal,
            shipping,
            tax,
            total,
            status: 'Pending',
            customer: {
                name: document.getElementById('shipping-first').value + ' ' + document.getElementById('shipping-last').value,
                email: document.getElementById('shipping-email').value,
                phone: document.getElementById('shipping-phone').value,
                address: document.getElementById('shipping-address').value,
                city: document.getElementById('shipping-city').value,
                state: document.getElementById('shipping-state').value,
                zip: document.getElementById('shipping-zip').value
            }
        };

        ordersDb.unshift(newOrder);
        saveOrdersDb();

        window.location.hash = `#confirmation?order=${number}&total=${total}`;
    });
}

// Order Confirmation View
function renderConfirmation(container, params) {
    const orderNo = params.order || 'AUR-104928';
    const total = params.total || '0';

    const est = new Date();
    est.setDate(est.getDate() + 4);
    const dateStr = est.toLocaleDateString('en-IN', { weekday: 'long', month: 'short', day: 'numeric', year: 'numeric' });

    container.innerHTML = `
        <div class="container">
            <div class="confirmation-card">
                <div class="success-icon-wrapper">
                    <i data-lucide="check" style="width: 28px; height: 28px; stroke-width: 2.5;"></i>
                </div>
                <h2>Order Confirmed</h2>
                <p class="success-msg">Your order is being processed and will ship soon from New Delhi.</p>
                
                <div class="order-info-box">
                    <div class="order-info-row">
                        <span class="label">Order Number:</span>
                        <span class="val order-no">${orderNo}</span>
                    </div>
                    <div class="order-info-row">
                        <span class="label">Status:</span>
                        <span class="val status-badge">Paid</span>
                    </div>
                    <div class="order-info-row">
                        <span class="label">Total Paid:</span>
                        <span class="val">${formatCurrency(total)}</span>
                    </div>
                    <div class="order-info-row" style="border-top: 1px solid var(--color-border); padding-top: 12px; margin-top: 12px;">
                        <span class="label">Estimated Delivery:</span>
                        <span class="val">${dateStr}</span>
                    </div>
                </div>
                
                <div style="display: flex; gap: 16px; justify-content: center;">
                    <a href="#products" class="btn btn-primary">Browse Shop</a>
                    <a href="#home" class="btn btn-secondary">Go Home</a>
                </div>
            </div>
        </div>
    `;

    cart = [];
    saveCart();
}

// About Us View
function renderAbout(container) {
    container.innerHTML = `
        <div class="container">
            <div class="about-hero-section">
                <div class="about-hero-img">
                    <img src="assets/about_hero.png" alt="Aura Studio">
                </div>
                <div class="about-hero-content">
                    <span class="badge badge-primary">Our Story</span>
                    <h2>Everyday Tech Essentials, Refined.</h2>
                    <p>Aura was founded in New Delhi with a simple goal: to design tech accessories and everyday gear that are as beautiful as they are functional for modern India.</p>
                    <p>We believe in high-quality materials, sustainable sourcing, and clean, geometric styling. Every detail is thoroughly considered, from the tactile feedback of our switches to the materials used in our packaging.</p>
                </div>
            </div>
            
            <section class="section" style="border-top: 1px solid var(--color-border); padding-bottom: 30px;">
                <div class="section-header" style="text-align: center; display: block; margin-bottom: 50px;">
                    <span class="badge badge-primary">Values</span>
                    <h2 class="section-title" style="margin-top: 6px;">How We Work</h2>
                </div>
                
                <div class="features-grid">
                    <div class="feature-box">
                        <div class="feature-icon-wrapper"><i data-lucide="package" style="width: 24px; height: 24px;"></i></div>
                        <h3>Recyclable Packs</h3>
                        <p>Our packaging is 100% paper-based and entirely recyclable.</p>
                    </div>
                    <div class="feature-box">
                        <div class="feature-icon-wrapper"><i data-lucide="target" style="width: 24px; height: 24px;"></i></div>
                        <h3>Ethical Leather</h3>
                        <p>We source leather exclusively from gold-rated local tanneries.</p>
                    </div>
                    <div class="feature-box">
                        <div class="feature-icon-wrapper"><i data-lucide="award" style="width: 24px; height: 24px;"></i></div>
                        <h3>2-Year Warranty</h3>
                        <p>A full 2-year warranty covers all electronic components.</p>
                    </div>
                    <div class="feature-box">
                        <div class="feature-icon-wrapper"><i data-lucide="users" style="width: 24px; height: 24px;"></i></div>
                        <h3>Direct to You</h3>
                        <p>Our direct-to-consumer model ensures fair prices and quality.</p>
                    </div>
                </div>
            </section>
            
            <!-- Customer Testimonials -->
            <section class="testimonials-section">
                <div class="container">
                    <div class="section-header" style="text-align: center; display: block; margin-bottom: 40px;">
                        <span class="badge badge-primary">Testimonials</span>
                        <h2 class="section-title" style="margin-top: 6px;">Customer Reviews</h2>
                    </div>
                    
                    <div class="testimonial-slider-container">
                        ${TESTIMONIALS.map((t, idx) => `
                            <div class="testimonial-slide ${idx === 0 ? 'active' : ''}">
                                <div class="testimonial-avatar">
                                    <img src="${t.avatar}" alt="${t.name}">
                                </div>
                                <p class="testimonial-text">"${t.text}"</p>
                                <h4 class="testimonial-author">${t.name} <span>&bull; ${t.role}</span></h4>
                            </div>
                        `).join('')}
                    </div>
                    
                    <div class="testimonial-dots">
                        ${TESTIMONIALS.map((_, idx) => `
                            <div class="testimonial-dot ${idx === 0 ? 'active' : ''}" data-index="${idx}"></div>
                        `).join('')}
                    </div>
                </div>
            </section>
        </div>
    `;

    // Slider logic
    const slides = container.querySelectorAll('.testimonial-slide');
    const dots = container.querySelectorAll('.testimonial-dot');
    let idx = 0;
    let timer = null;

    function showTestimonial(n) {
        slides[idx].classList.remove('active');
        dots[idx].classList.remove('active');
        idx = (n + slides.length) % slides.length;
        slides[idx].classList.add('active');
        dots[idx].classList.add('active');
    }

    function startAutoScroll() {
        timer = setInterval(() => showTestimonial(idx + 1), 5000);
    }

    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            clearInterval(timer);
            showTestimonial(index);
            startAutoScroll();
        });
    });

    startAutoScroll();
}

// Contact Us View
function renderContact(container) {
    container.innerHTML = `
        <div class="container">
            <h1 style="font-size: 28px; font-weight: 500; margin-top: 40px; margin-bottom: 8px;">Contact Us</h1>
            <p style="color: var(--text-muted); margin-bottom: 40px;">Feel free to reach out. We typically reply within 24 business hours.</p>
            
            <div class="contact-layout">
                <div class="contact-info-panel">
                    <div class="contact-info-card">
                        <div class="contact-info-icon"><i data-lucide="mail" style="width: 20px; height: 20px;"></i></div>
                        <div class="contact-info-details">
                            <h4>Email Us</h4>
                            <p>hello@aurashop.com</p>
                        </div>
                    </div>
                    
                    <div class="contact-info-card">
                        <div class="contact-info-icon"><i data-lucide="phone" style="width: 20px; height: 20px;"></i></div>
                        <div class="contact-info-details">
                            <h4>Local Toll-Free</h4>
                            <p>1800-102-AURA (2872)</p>
                        </div>
                    </div>
                    
                    <div class="contact-info-card">
                        <div class="contact-info-icon"><i data-lucide="map-pin" style="width: 20px; height: 20px;"></i></div>
                        <div class="contact-info-details">
                            <h4>Delhi Studio HQ</h4>
                            <p>404 Obsidian Tower, Kasturba Gandhi Marg, Connaught Place, New Delhi - 110001, India</p>
                        </div>
                    </div>
                </div>
                
                <div class="contact-form-panel">
                    <h3>Send a Message</h3>
                    <p>Fill out the form below to get in touch with our team.</p>
                    
                    <form id="contact-form" class="contact-form" novalidate>
                        <div class="form-grid">
                            <div class="form-group">
                                <label for="contact-name">Full Name *</label>
                                <input type="text" id="contact-name" placeholder="Alex Sterling">
                            </div>
                            <div class="form-group">
                                <label for="contact-email">Email Address *</label>
                                <input type="email" id="contact-email" placeholder="alex@domain.com">
                            </div>
                            <div class="form-group full-width">
                                <label for="contact-subject">Subject *</label>
                                <input type="text" id="contact-subject">
                            </div>
                        </div>
                        <div class="form-group" style="margin-top: 8px;">
                            <label for="contact-message">Message *</label>
                            <textarea id="contact-message" placeholder="How can we help?"></textarea>
                        </div>
                        
                        <button type="submit" class="btn btn-primary" style="margin-top: 10px; height: 48px;">
                            Submit Message
                        </button>
                    </form>
                </div>
            </div>
        </div>
    `;
}

// Search Results View
function renderSearch(container, params) {
    const q = params.q ? decodeURIComponent(params.q).toLowerCase() : '';
    
    const matched = productsDb.filter(p => {
        return p.title.toLowerCase().includes(q) || 
               p.shortDesc.toLowerCase().includes(q) || 
               p.category.toLowerCase().includes(q);
    });

    container.innerHTML = `
        <div class="container">
            <h1 class="search-results-title">Search Results for "<span>${params.q || ''}</span>"</h1>
            
            <div style="margin-bottom: 60px;">
                ${matched.length === 0 ? `
                    <div class="no-results-state">
                        <i data-lucide="search" style="width: 44px; height: 44px; stroke-width: 1.5;"></i>
                        <h3>No results found</h3>
                        <p>We couldn't find any products matching your query. Try a different keyword.</p>
                        <a href="#products" class="btn btn-primary" style="margin-top: 20px;">Browse All Products</a>
                    </div>
                ` : `
                    <p class="results-count" style="margin-bottom: 24px;">Found ${matched.length} matching products.</p>
                    <div class="products-grid">
                        ${matched.map(p => renderProductCardHTML(p)).join('')}
                    </div>
                `}
            </div>
        </div>
    `;

    attachCardActionHandlers(container);
}

// --------------------------------------------------------------------------
// Admin Portal Rendering Engine (with Secure Password Gate)
// --------------------------------------------------------------------------
function renderAdmin(container) {
    const savedPassword = localStorage.getItem('aura_admin_password') || 'admin123';
    
    // 1. Password Verification Form
    if (!isAdminAuthenticated) {
        container.innerHTML = `
            <div class="container">
                <div class="confirmation-card" style="max-width: 440px; margin: 80px auto; padding: 45px 40px; border: 1px solid var(--color-border); background-color: var(--bg-white); text-align: center;">
                    <div class="success-icon-wrapper" style="background-color: #f1ede9; color: var(--color-accent); width: 52px; height: 52px; margin-bottom: 20px; border-radius: 50%; display: inline-flex; align-items: center; justify-content: center;">
                        <i data-lucide="lock" style="width: 20px; height: 20px;"></i>
                    </div>
                    <h2 style="font-size: 20px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 8px;">Admin Login</h2>
                    <p class="success-msg" style="font-size: 13px; color: var(--text-muted); margin-bottom: 24px;">Please enter the system password to access dashboard controls.</p>
                    
                    <form id="admin-login-form" style="text-align: left;">
                        <div class="form-group" style="margin-bottom: 20px;">
                            <label for="admin-password">Password</label>
                            <input type="password" id="admin-password" placeholder="••••••••" required style="width: 100%; border: 1px solid var(--color-border); padding: 12px; margin-top: 6px; background-color: var(--bg-page);">
                            <div id="login-error-msg" style="color: var(--status-error); font-size: 12px; margin-top: 8px; display: none; align-items: center; gap: 4px; font-weight: 500;">
                                <i data-lucide="alert-circle" style="width: 13px; height: 13px;"></i> Invalid password. Please try again.
                            </div>
                        </div>
                        <button type="submit" class="btn btn-primary" style="width: 100%; height: 46px; font-size: 12px;">
                            Unlock Dashboard
                        </button>
                    </form>
                </div>
            </div>
        `;
        
        container.querySelector('#admin-login-form').addEventListener('submit', (e) => {
            e.preventDefault();
            const entered = container.querySelector('#admin-password').value;
            const errorDiv = container.querySelector('#login-error-msg');
            
            if (entered === savedPassword) {
                isAdminAuthenticated = true;
                renderAdmin(container);
            } else {
                errorDiv.style.display = 'flex';
                if (window.lucide) window.lucide.createIcons();
            }
        });
        
        if (window.lucide) window.lucide.createIcons();
        return;
    }

    // 2. Authenticated Dashboard Render
    const totalRevenue = ordersDb.reduce((sum, o) => sum + o.total, 0);
    const totalOrders = ordersDb.length;
    const avgOrderValue = totalOrders > 0 ? Math.round(totalRevenue / totalOrders) : 0;
    const totalProductsCount = productsDb.length;

    container.innerHTML = `
        <div class="container">
            <div class="admin-layout">
                <div class="admin-header">
                    <div>
                        <span class="badge badge-primary">Control Desk</span>
                        <h1 style="font-size: 28px; margin-top: 6px; font-weight: 500;">Admin Dashboard</h1>
                    </div>
                    <button class="btn btn-primary btn-sm" id="btn-open-add-modal">
                        <i data-lucide="plus" style="width: 14px; height: 14px;"></i> Add Product
                    </button>
                </div>
                
                <!-- Dashboard tabs -->
                <div class="admin-tabs">
                    <button class="admin-tab-btn active" data-tab="overview">Overview</button>
                    <button class="admin-tab-btn" data-tab="products-mgr">Manage Products</button>
                    <button class="admin-tab-btn" data-tab="orders-mgr">Track Orders</button>
                    <button class="admin-tab-btn" data-tab="messages-mgr">Customer Messages</button>
                </div>
                
                <!-- Tab Panel 1: Overview -->
                <div class="admin-tab-pane active" id="pane-overview">
                    <div class="metrics-grid">
                        <div class="metric-card">
                            <h4>Total Revenue</h4>
                            <div class="value">${formatCurrency(totalRevenue)}</div>
                            <div class="desc">Cumulative sales total</div>
                        </div>
                        <div class="metric-card">
                            <h4>Total Orders</h4>
                            <div class="value">${totalOrders}</div>
                            <div class="desc">Placed checkout transactions</div>
                        </div>
                        <div class="metric-card">
                            <h4>Avg. Order Value</h4>
                            <div class="value">${formatCurrency(avgOrderValue)}</div>
                            <div class="desc">Average ticket size</div>
                        </div>
                        <div class="metric-card">
                            <h4>Catalog Products</h4>
                            <div class="value">${totalProductsCount}</div>
                            <div class="desc">Active items in database</div>
                        </div>
                    </div>
                    
                    <!-- Settings and Session forms -->
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 30px; margin-bottom: 40px;">
                        <div style="border: 1px solid var(--color-border); padding: 30px; background-color: var(--bg-white);">
                            <h3 style="font-size: 14px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 16px;">Security Settings</h3>
                            <form id="change-password-form">
                                <div class="form-group" style="margin-bottom: 16px;">
                                    <label for="new-admin-password">New Admin Password *</label>
                                    <input type="password" id="new-admin-password" required placeholder="Enter new password" style="width: 100%; border: 1px solid var(--color-border); padding: 10px; margin-top: 6px; background-color: var(--bg-page);">
                                </div>
                                <button type="submit" class="btn btn-primary btn-sm" style="height: 38px;">
                                    Change Password
                                </button>
                            </form>
                        </div>
                        
                        <div style="border: 1px solid var(--color-border); padding: 30px; background-color: var(--bg-white); display: flex; flex-direction: column; justify-content: center; align-items: center; gap: 12px; text-align: center;">
                            <h3 style="font-size: 14px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em;">Session Controls</h3>
                            <p style="font-size: 13px; color: var(--text-muted);">Exit admin access to lock configuration controls.</p>
                            <button class="btn btn-secondary btn-sm" id="btn-admin-logout" style="height: 38px; width: 150px; margin-top: 8px;">
                                Logout
                            </button>
                        </div>
                    </div>

                    <h3 style="font-size: 14px; font-weight: 600; text-transform: uppercase; letter-spacing: 0.05em; margin-bottom: 20px;">Recent Activity</h3>
                    <div class="admin-table-container">
                        ${ordersDb.length === 0 ? `
                            <p style="padding: 30px; text-align: center; color: var(--text-muted);">No orders placed yet.</p>
                        ` : `
                            <table class="admin-table">
                                <thead>
                                    <tr>
                                        <th>Order Ref</th>
                                        <th>Customer</th>
                                        <th>Date</th>
                                        <th>Total</th>
                                        <th>Status</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    ${ordersDb.slice(0, 3).map(o => `
                                        <tr>
                                            <td style="font-family: monospace; font-weight: 600; color: var(--color-accent);">${o.id}</td>
                                            <td>${o.customer.name}</td>
                                            <td>${o.date}</td>
                                            <td>${formatCurrency(o.total)}</td>
                                            <td><span class="badge-${o.status.toLowerCase()}">${o.status}</span></td>
                                        </tr>
                                    `).join('')}
                                </tbody>
                            </table>
                        `}
                    </div>
                </div>
                
                <!-- Tab Panel 2: Manage Products -->
                <div class="admin-tab-pane" id="pane-products-mgr">
                    <div class="admin-table-container">
                        <table class="admin-table">
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Preview</th>
                                    <th>Title</th>
                                    <th>Category</th>
                                    <th>Price</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${productsDb.map(p => `
                                    <tr>
                                        <td>${p.id}</td>
                                        <td><img src="${p.images[0]}" alt="${p.title}"></td>
                                        <td style="font-weight: 600;">${p.title}</td>
                                        <td style="text-transform: capitalize;">${p.category}</td>
                                        <td>${formatCurrency(p.price)}</td>
                                        <td>
                                            <div class="admin-actions">
                                                <button class="btn btn-outline btn-sm btn-edit-product" data-id="${p.id}"><i data-lucide="edit-2" style="width: 11px; height: 11px;"></i> Edit</button>
                                                <button class="btn btn-outline btn-sm btn-delete-product" data-id="${p.id}" style="color: var(--status-error); border-color: rgba(198,40,40,0.15);"><i data-lucide="trash-2" style="width: 11px; height: 11px;"></i> Delete</button>
                                            </div>
                                        </td>
                                    </tr>
                                `).join('')}
                            </tbody>
                        </table>
                    </div>
                </div>
                
                <!-- Tab Panel 3: Orders Track Manager -->
                <div class="admin-tab-pane" id="pane-orders-mgr">
                    <div class="admin-table-container">
                        ${ordersDb.length === 0 ? `
                            <p style="padding: 40px; text-align: center; color: var(--text-muted);">No orders registered in system.</p>
                        ` : `
                            <table class="admin-table">
                                <thead>
                                    <tr>
                                        <th>Order ID</th>
                                        <th>Customer Info</th>
                                        <th>Items Ordered</th>
                                        <th>Total Paid</th>
                                        <th>Status</th>
                                        <th>Update Fulfillment</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    ${ordersDb.map(o => `
                                        <tr>
                                            <td style="font-family: monospace; font-weight: 600; color: var(--color-accent);">${o.id}</td>
                                            <td>
                                                <strong>${o.customer.name}</strong><br>
                                                <span style="font-size: 11px; color: var(--text-muted);">${o.customer.email} | ${o.customer.phone}</span><br>
                                                <span style="font-size: 11px; color: var(--text-muted);">${o.customer.address}, ${o.customer.city}, ${o.customer.state}</span>
                                            </td>
                                            <td>
                                                <ul style="list-style: none; font-size: 12px; line-height: 1.4;">
                                                    ${o.items.map(item => `<li>&bull; ${item.title} (x${item.quantity})</li>`).join('')}
                                                </ul>
                                            </td>
                                            <td style="font-weight: 600;">${formatCurrency(o.total)}</td>
                                            <td><span class="badge-${o.status.toLowerCase()}">${o.status}</span></td>
                                            <td>
                                                <div class="admin-actions">
                                                    ${o.status === 'Pending' ? `<button class="btn btn-primary btn-sm btn-ship-order" data-id="${o.id}">Ship</button>` : ''}
                                                    ${o.status === 'Shipped' ? `<button class="btn btn-secondary btn-sm btn-deliver-order" data-id="${o.id}">Deliver</button>` : ''}
                                                    <button class="btn btn-outline btn-sm btn-cancel-order" data-id="${o.id}" style="color: var(--status-error);"><i data-lucide="x" style="width: 11px; height: 11px;"></i></button>
                                                </div>
                                            </td>
                                        </tr>
                                    `).join('')}
                                </tbody>
                            </table>
                        `}
                    </div>
                </div>
                
                <!-- Tab Panel 4: Customer Messages -->
                <div class="admin-tab-pane" id="pane-messages-mgr">
                    <div class="admin-table-container">
                        ${(JSON.parse(localStorage.getItem('aura_messages')) || []).length === 0 ? `
                            <p style="padding: 40px; text-align: center; color: var(--text-muted);">No messages from customers yet.</p>
                        ` : `
                            <table class="admin-table">
                                <thead>
                                    <tr>
                                        <th>Date</th>
                                        <th>Customer</th>
                                        <th>Subject</th>
                                        <th>Message</th>
                                        <th>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    ${(JSON.parse(localStorage.getItem('aura_messages')) || []).map(m => `
                                        <tr>
                                            <td style="font-size: 12px; color: var(--text-muted);">${m.date}</td>
                                            <td>
                                                <strong>${m.name}</strong><br>
                                                <span style="font-size: 11px; color: var(--text-muted);">${m.email}</span>
                                            </td>
                                            <td style="font-weight: 600;">${m.subject}</td>
                                            <td style="font-size: 13px; line-height: 1.4; max-width: 300px; word-wrap: break-word;">${m.text}</td>
                                            <td>
                                                <button class="btn btn-outline btn-sm btn-delete-message" data-id="${m.id}" style="color: var(--status-error); border-color: rgba(198,40,40,0.15);">
                                                    <i data-lucide="trash-2" style="width: 11px; height: 11px;"></i> Delete
                                                </button>
                                            </td>
                                        </tr>
                                    `).join('')}
                                </tbody>
                            </table>
                        `}
                    </div>
                </div>
            </div>
        </div>
        
        <!-- Add Product Modal Form -->
        <div class="admin-modal" id="add-product-modal">
            <div class="modal-content">
                <span class="modal-close" id="btn-close-modal">&times;</span>
                <h3 style="font-size: 18px; margin-bottom: 24px;" id="modal-form-title">Add New Product</h3>
                
                <form id="add-product-form">
                    <input type="hidden" id="edit-prod-id" value="">
                    <div class="form-grid">
                        <div class="form-group full-width">
                            <label for="prod-title">Product Title *</label>
                            <input type="text" id="prod-title" required placeholder="e.g. Aura Silent Mouse">
                        </div>
                        <div class="form-group">
                            <label for="prod-category">Category *</label>
                            <select id="prod-category" required>
                                <option value="audio">Audio Gear</option>
                                <option value="wearables">Wearables</option>
                                <option value="gear">Travel Gear</option>
                            </select>
                        </div>
                        <div class="form-group">
                            <label for="prod-price">Price (in INR) *</label>
                            <input type="number" id="prod-price" required placeholder="e.g. 4999">
                        </div>
                        <div class="form-group full-width">
                            <label for="prod-img">Image URL *</label>
                            <input type="url" id="prod-img" required placeholder="Unsplash or dynamic image link">
                        </div>
                        <div class="form-group full-width">
                            <label for="prod-short">Short Description *</label>
                            <input type="text" id="prod-short" required placeholder="One-line summary">
                        </div>
                        <div class="form-group full-width">
                            <label for="prod-desc">Long Description *</label>
                            <textarea id="prod-desc" required placeholder="Detailed product specifications..." style="min-height: 80px; font-family: inherit; padding: 10px; border: 1px solid var(--color-border);"></textarea>
                        </div>
                    </div>
                    
                    <button type="submit" class="btn btn-primary" style="width: 100%; margin-top: 24px; height: 46px;" id="btn-submit-form">
                        Save Product
                    </button>
                </form>
            </div>
        </div>
    `;

    // Admin Tabs functionality
    container.querySelectorAll('.admin-tab-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            container.querySelectorAll('.admin-tab-btn').forEach(b => b.classList.remove('active'));
            container.querySelectorAll('.admin-tab-pane').forEach(p => p.classList.remove('active'));
            
            btn.classList.add('active');
            const targetPane = container.querySelector(`#pane-${btn.getAttribute('data-tab')}`);
            if (targetPane) targetPane.classList.add('active');
        });
    });

    // Change password form bind
    container.querySelector('#change-password-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const newVal = container.querySelector('#new-admin-password').value.trim();
        if (newVal.length < 4) {
            showNotification("Password must be at least 4 characters.");
            return;
        }
        localStorage.setItem('aura_admin_password', newVal);
        showNotification("Admin password changed successfully");
        container.querySelector('#new-admin-password').value = '';
    });

    // Logout session bind
    container.querySelector('#btn-admin-logout').addEventListener('click', () => {
        isAdminAuthenticated = false;
        showNotification("Logged out successfully");
        window.location.hash = '#home';
    });

    // Modal triggers
    const modal = container.querySelector('#add-product-modal');
    const openBtn = container.querySelector('#btn-open-add-modal');
    const closeBtn = container.querySelector('#btn-close-modal');
    const prodForm = container.querySelector('#add-product-form');
    const modalTitle = container.querySelector('#modal-form-title');
    const editIdInput = container.querySelector('#edit-prod-id');

    openBtn.addEventListener('click', () => {
        // Reset form for "Add"
        prodForm.reset();
        editIdInput.value = '';
        modalTitle.textContent = "Add New Product";
        modal.classList.add('show');
    });

    closeBtn.addEventListener('click', () => {
        modal.classList.remove('show');
    });

    // Form submission (Add / Edit)
    prodForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const title = container.querySelector('#prod-title').value.trim();
        const category = container.querySelector('#prod-category').value;
        const price = parseInt(container.querySelector('#prod-price').value);
        const imgUrl = container.querySelector('#prod-img').value.trim();
        const shortDesc = container.querySelector('#prod-short').value.trim();
        const description = container.querySelector('#prod-desc').value.trim();
        const editId = editIdInput.value;

        if (editId) {
            // Edit mode
            const index = productsDb.findIndex(p => p.id === parseInt(editId));
            if (index !== -1) {
                productsDb[index] = {
                    ...productsDb[index],
                    title,
                    category,
                    price,
                    images: [imgUrl, ...productsDb[index].images.slice(1)],
                    shortDesc,
                    description
                };
            }
            showNotification("Product updated successfully");
        } else {
            // Add mode
            const newId = productsDb.length > 0 ? Math.max(...productsDb.map(p => p.id)) + 1 : 1;
            const newProduct = {
                id: newId,
                title,
                price,
                category,
                rating: 4.5,
                reviewsCount: 1,
                shortDesc,
                description,
                images: [imgUrl]
            };
            productsDb.push(newProduct);
            showNotification("Product added successfully");
        }

        saveProductsDb();
        modal.classList.remove('show');
        renderAdmin(container); // refresh viewport
    });

    // Edit Product trigger
    container.querySelectorAll('.btn-edit-product').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = parseInt(btn.getAttribute('data-id'));
            const p = productsDb.find(prod => prod.id === id);
            if (p) {
                editIdInput.value = p.id;
                container.querySelector('#prod-title').value = p.title;
                container.querySelector('#prod-category').value = p.category;
                container.querySelector('#prod-price').value = p.price;
                container.querySelector('#prod-img').value = p.images[0];
                container.querySelector('#prod-short').value = p.shortDesc;
                container.querySelector('#prod-desc').value = p.description;
                
                modalTitle.textContent = "Edit Product Details";
                modal.classList.add('show');
            }
        });
    });

    // Delete Product trigger
    container.querySelectorAll('.btn-delete-product').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = parseInt(btn.getAttribute('data-id'));
            const p = productsDb.find(prod => prod.id === id);
            if (p && confirm(`Are you sure you want to delete ${p.title}?`)) {
                productsDb = productsDb.filter(prod => prod.id !== id);
                saveProductsDb();
                showNotification("Product deleted");
                renderAdmin(container);
            }
        });
    });

    // Order status togglers
    container.querySelectorAll('.btn-ship-order').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = btn.getAttribute('data-id');
            const o = ordersDb.find(ord => ord.id === id);
            if (o) {
                o.status = 'Shipped';
                saveOrdersDb();
                showNotification(`Order ${id} marked as Shipped`);
                renderAdmin(container);
            }
        });
    });

    container.querySelectorAll('.btn-deliver-order').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = btn.getAttribute('data-id');
            const o = ordersDb.find(ord => ord.id === id);
            if (o) {
                o.status = 'Fulfilled';
                saveOrdersDb();
                showNotification(`Order ${id} marked as Delivered`);
                renderAdmin(container);
            }
        });
    });

    container.querySelectorAll('.btn-cancel-order').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = btn.getAttribute('data-id');
            if (confirm(`Are you sure you want to cancel order ${id}?`)) {
                ordersDb = ordersDb.filter(ord => ord.id !== id);
                saveOrdersDb();
                showNotification(`Order ${id} cancelled`);
                renderAdmin(container);
            }
        });
    });

    // Delete message trigger
    container.querySelectorAll('.btn-delete-message').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = btn.getAttribute('data-id');
            if (confirm(`Are you sure you want to delete this message?`)) {
                let currentMsgs = JSON.parse(localStorage.getItem('aura_messages')) || [];
                currentMsgs = currentMsgs.filter(m => m.id !== id);
                localStorage.setItem('aura_messages', JSON.stringify(currentMsgs));
                showNotification("Message deleted");
                renderAdmin(container);
            }
        });
    });
}
