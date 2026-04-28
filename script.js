/* ================================================
   Chai & Brew Cafe - Script.js
   Indian Cafe Online Ordering System
   ================================================ */

// ================================================
// Menu Data - Indian Cafe Items
// ================================================
const menuItems = [
    // Chai & Coffee
    { id: 1, name: "Masala Chai", description: "Traditional spiced Indian tea with ginger & cardamom", price: 30, category: "chai", image: "images/masalachai.jpg" },
    { id: 2, name: "Cutting Chai", description: "Half cup of strong masala chai - perfect for quick sip", price: 20, category: "chai", image: "images/cuttingchai.jpg" },
    { id: 3, name: "Cold Coffee", description: "Creamy chilled coffee with ice cream", price: 80, category: "coffee", image: "images/coldcoffee.jpg" },
    { id: 4, name: "Hot Coffee", description: "Rich hot coffee with milk & sugar", price: 60, category: "coffee", image: "images/hotcoffee.jpg" },
    { id: 5, name: "Filter Coffee", description: "Strong South Indian filter coffee", price: 50, category: "coffee", image: "images/filtercoffee.jpg" },
    
    // Street Snacks
    { id: 6, name: "Samosa", description: "Crispy pastry with spiced potato filling", price: 25, category: "snacks", image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=400" },
    { id: 7, name: "Vada Pav", description: "Mumbai's favorite - potato fritter in bun", price: 30, category: "snacks", image: "images/vadapav.jpg" },
    { id: 8, name: "Pakora", description: "Crispy vegetable fritters with chutney", price: 40, category: "snacks", image: "images/pakora.jpg" },
    { id: 9, name: "Poha", description: "Flattened rice with peanuts & vegetables", price: 45, category: "snacks", image: "images/Poha.jpg" },
    { id: 10, name: "Bhutta", description: "Grilled corn with butter & spices", price: 35, category: "snacks", image: "https://images.unsplash.com/photo-1551754655-cd27e38d2076?w=400" },
    
    // Fast Food & Sandwiches
    { id: 11, name: "Veg Pizza", description: "Indian-style pizza with paneer and vegetables", price: 150, category: "fastfood", image: "images/vegpizza.jpg" },
    { id: 12, name: "Cheese Pizza", description: "Classic pizza loaded with cheese and herbs", price: 180, category: "fastfood", image: "images/cheesepizza.jpg" },
    { id: 13, name: "Veg Burger", description: "Spicy vegetable patty with chutney in bun", price: 80, category: "fastfood", image: "images/vegburger.jpg" },
    { id: 14, name: "French Fries", description: "Crispy golden fries with masala seasoning", price: 60, category: "fastfood", image: "images/Frenchfries.jpg" },
    { id: 15, name: "Paneer Sandwich", description: "Grilled sandwich with spiced paneer filling", price: 70, category: "fastfood", image: "images/paneersandwich.jpg" },
    { id: 16, name: "Veg Sandwich", description: "Mixed vegetables with cheese in toast", price: 50, category: "fastfood", image: "images/vegsandwich.jpg" },
    { id: 17, name: "Grilled Cheese", description: "Classic cheese toast with butter", price: 45, category: "fastfood", image: "images/grilledcheese.jpg" },
    { id: 18, name: "Bombay Toast", description: "Spiced vegetable toast with chutney", price: 55, category: "fastfood", image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=400" },
    
    // Desserts
     {id: 19, name: "Chocolate Cake", description: "Rich and moist chocolate cake", price: 250, category: "dessert", image: "images/chocolatecake.jpg" },
    { id: 20, name: "Red Velvet Cake", description: "Rich and moist red velvet cake", price: 300, category: "dessert", image: "images/redvelvetcake.jpg" },
    { id: 21, name: "Gulab Jamun", description: "Soft dough balls in sweet syrup", price: 35, category: "dessert", image: "images/gulabjamun.jpg" },
    { id: 22, name: "Kulfi", description: "Traditional Indian ice cream", price: 50, category: "dessert", image: "images/kulfi.jpg" }
];

// ================================================
// Cart Management
// ================================================
let cart = JSON.parse(localStorage.getItem('chaiBrewCart')) || [];

// Save cart to localStorage
function saveCart() {
    localStorage.setItem('chaiBrewCart', JSON.stringify(cart));
    updateCartCount();
}

// Update cart count in navbar
function updateCartCount() {
    const cartCount = document.querySelector('.cart-count');
    if (cartCount) {
        const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
        cartCount.textContent = totalItems;
        cartCount.style.display = totalItems > 0 ? 'flex' : 'none';
    }
}

// Add item to cart
function addToCart(itemId) {
    const item = menuItems.find(p => p.id === itemId);
    if (!item) return;

    const existingItem = cart.find(i => i.id === itemId);
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ ...item, quantity: 1 });
    }

    saveCart();
    showToast(`☕ ${item.name} added to cart!`, 'success');
}

// Remove item from cart
function removeFromCart(itemId) {
    cart = cart.filter(item => item.id !== itemId);
    saveCart();
    if (typeof renderCart === 'function') {
        renderCart();
    }
}

// Update item quantity
function updateQuantity(itemId, change) {
    const item = cart.find(i => i.id === itemId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(itemId);
        } else {
            saveCart();
            if (typeof renderCart === 'function') {
                renderCart();
            }
        }
    }
}

// Get cart total
function getCartTotal() {
    return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
}

// ================================================
// Toast Notifications
// ================================================
function showToast(message, type = 'info') {
    let container = document.querySelector('.toast-container');
    if (!container) {
        container = document.createElement('div');
        container.className = 'toast-container';
        document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    const icon = type === 'success' ? '✓' : type === 'error' ? '✕' : 'ℹ';
    toast.innerHTML = `
        <span class="toast-icon">${icon}</span>
        <span class="toast-message">${message}</span>
    `;

    container.appendChild(toast);

    setTimeout(() => {
        toast.style.animation = 'slideIn 0.3s ease reverse';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// ================================================
// Theme Toggle (Dark Mode)
// ================================================
function initThemeToggle() {
    const themeToggle = document.querySelector('.theme-toggle');
    if (!themeToggle) return;

    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    themeToggle.textContent = savedTheme === 'dark' ? '☀️' : '🌙';

    themeToggle.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        themeToggle.textContent = newTheme === 'dark' ? '☀️' : '🌙';
    });
}

// ================================================
// Navbar Scroll Effect
// ================================================
function initNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// ================================================
// Mobile Menu Toggle
// ================================================
function initMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    if (!hamburger || !navMenu) return;

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close menu when clicking a link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
}

// ================================================
// Loading Animation
// ================================================
function initLoader() {
    const loader = document.querySelector('.loader');
    if (!loader) return;

    window.addEventListener('load', () => {
        setTimeout(() => {
            loader.classList.add('hidden');
        }, 1500);
    });
}

// ================================================
// Menu Page Functions
// ================================================
function renderMenuItems(filter = 'all') {
    const menuGrid = document.querySelector('.menu-grid');
    if (!menuGrid) return;

    const filteredItems = filter === 'all' 
    ? menuItems 
    : menuItems.filter(item => item.category === filter);

    menuGrid.innerHTML = filteredItems.map(item => `
        <div class="menu-card" data-category="${item.category}">
            <div class="menu-card-image">
                <img src="${item.image}" alt="${item.name}" loading="lazy">
                <span class="menu-card-category">${getCategoryName(item.category)}</span>
            </div>
            <div class="menu-card-content">
                <h3 class="menu-card-title">${item.name}</h3>
                <p class="menu-card-desc">${item.description}</p>
                <div class="menu-card-footer">
                    <span class="menu-card-price">₹${item.price}</span>
                    <button class="add-to-cart-btn" onclick="addToCart(${item.id})">
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

function getCategoryName(category) {
    const names = {
        'chai': '☕ Chai',
        'coffee': '☕ Coffee',
        'snacks': '🍟 Snacks',
        'fastfood': '🍔 Fast Food & Sandwiches',
        'dessert': '🍰 Dessert'
    };
    return names[category] || category;
}

function initMenuFilters() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    if (!filterBtns.length) return;

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderMenuItems(btn.dataset.filter);
        });
    });
}

// ================================================
// Cart Page Functions
// ================================================
function renderCart() {
    const cartItemsContainer = document.querySelector('.cart-items');
    const cartSummary = document.querySelector('.cart-summary');
    
    if (!cartItemsContainer) return;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = `
            <div class="empty-cart">
                <div class="empty-cart-icon">☕</div>
                <h2>Your Cart is Empty</h2>
                <p>Add some delicious chai & snacks to get started!</p>
                <a href="menu.html" class="btn">Browse Menu</a>
            </div>
        `;
        if (cartSummary) cartSummary.style.display = 'none';
        return;
    }

    if (cartSummary) cartSummary.style.display = 'block';

    cartItemsContainer.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div class="cart-item-image">
                <img src="${item.image}" alt="${item.name}">
            </div>
            <div class="cart-item-details">
                <h3 class="cart-item-title">${item.name}</h3>
                <p class="cart-item-price">₹${item.price} × ${item.quantity}</p>
                <p class="cart-item-total">= ₹${item.price * item.quantity}</p>
            </div>
            <div class="cart-item-footer">
                <div class="quantity-controls">
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">−</button>
                    <span class="quantity-value">${item.quantity}</span>
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                </div>
                <button class="remove-btn" onclick="removeFromCart(${item.id})">Remove</button>
            </div>
        </div>
    `).join('');

    // Update summary
    const subtotal = getCartTotal();
    const delivery = subtotal > 0 ? 30 : 0;
    const total = subtotal + delivery;

    const summaryHTML = `
        <h3>🧾 Order Summary</h3>
        <div class="summary-row">
            <span>Subtotal</span>
            <span>₹${subtotal}</span>
        </div>
        <div class="summary-row">
            <span>Delivery Fee</span>
            <span>₹${delivery}</span>
        </div>
        <div class="summary-row summary-total">
            <span>Total</span>
            <span>₹${total}</span>
        </div>
        <a href="checkout.html" class="btn">Proceed to Checkout</a>
    `;

    if (cartSummary) {
        cartSummary.innerHTML = summaryHTML;
    }
}

// ================================================
// Order Form Validation
// ================================================
function initOrderForm() {
    const form = document.getElementById('orderForm');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        if (validateOrderForm()) {
            const orderDetails = {
                name: document.getElementById('name').value,
                phone: document.getElementById('phone').value,
                orderType: document.getElementById('orderType').value,
                address: document.getElementById('address').value,
                item: document.getElementById('item').value,
                quantity: document.getElementById('quantity').value,
                date: new Date().toISOString()
            };
            
            localStorage.setItem('orderDetails', JSON.stringify(orderDetails));
            showToast('✅ Order placed successfully!', 'success');
            form.reset();
            setTimeout(() => {
                window.location.href = 'index.html';
            }, 2000);
        }
    });
}

function validateOrderForm() {
    let isValid = true;

    // Name validation
    const name = document.getElementById('name');
    if (!name.value.trim() || name.value.trim().length < 2) {
        showFieldError(name, 'Please enter a valid name');
        isValid = false;
    } else {
        clearFieldError(name);
    }

    // Phone validation
    const phone = document.getElementById('phone');
    const phoneRegex = /^[6-9]\d{9}$/;
    if (!phoneRegex.test(phone.value)) {
        showFieldError(phone, 'Please enter a valid 10-digit phone number');
        isValid = false;
    } else {
        clearFieldError(phone);
    }

    // Order type validation
    const orderType = document.getElementById('orderType');
    if (!orderType.value) {
        showFieldError(orderType, 'Please select order type');
        isValid = false;
    } else {
        clearFieldError(orderType);
    }

    // Address validation (only for delivery)
    const address = document.getElementById('address');
    if (orderType.value === 'delivery' && (!address.value.trim() || address.value.trim().length < 10)) {
        showFieldError(address, 'Please enter a complete delivery address');
        isValid = false;
    } else {
        clearFieldError(address);
    }

    // Item validation
    const item = document.getElementById('item');
    if (!item.value) {
        showFieldError(item, 'Please select a menu item');
        isValid = false;
    } else {
        clearFieldError(item);
    }

    // Quantity validation
    const quantity = document.getElementById('quantity');
    if (!quantity.value || quantity.value < 1) {
        showFieldError(quantity, 'Please enter a valid quantity');
        isValid = false;
    } else {
        clearFieldError(quantity);
    }

    return isValid;
}

function showFieldError(field, message) {
    const group = field.closest('.form-group');
    group.classList.add('error');
    let errorEl = group.querySelector('.form-error');
    if (!errorEl) {
        errorEl = document.createElement('div');
        errorEl.className = 'form-error';
        group.appendChild(errorEl);
    }
    errorEl.textContent = message;
}

function clearFieldError(field) {
    const group = field.closest('.form-group');
    group.classList.remove('error');
}

// Show/hide address based on order type
function initOrderTypeToggle() {
    const orderType = document.getElementById('orderType');
    const addressGroup = document.querySelector('.address-group');
    
    if (!orderType || !addressGroup) return;

    orderType.addEventListener('change', () => {
        if (orderType.value === 'delivery') {
            addressGroup.style.display = 'block';
        } else {
            addressGroup.style.display = 'none';
        }
    });
}

// ================================================
// Checkout Page Functions
// ================================================
function initCheckout() {
    renderCheckoutOrderSummary();
    initPaymentOptions();
    initPlaceOrder();
    initDeliveryTime();
}

function renderCheckoutOrderSummary() {
    const orderSummary = document.querySelector('.checkout-order-summary');
    if (!orderSummary) return;

    if (cart.length === 0) {
        orderSummary.innerHTML = '<p>Your cart is empty</p>';
        return;
    }

    const subtotal = getCartTotal();
    const delivery = 30;
    const total = subtotal + delivery;

    orderSummary.innerHTML = cart.map(item => `
        <div class="summary-row">
            <span>${item.name} × ${item.quantity}</span>
            <span>₹${item.price * item.quantity}</span>
        </div>
    `).join('') + `
        <div class="summary-row">
            <span>Delivery Fee</span>
            <span>₹${delivery}</span>
        </div>
        <div class="summary-row summary-total">
            <span>Total</span>
            <span>₹${total}</span>
        </div>
    `;
}

function initPaymentOptions() {
    const paymentOptions = document.querySelectorAll('.payment-option');
    if (!paymentOptions.length) return;

    paymentOptions.forEach(option => {
        option.addEventListener('click', () => {
            paymentOptions.forEach(o => o.classList.remove('selected'));
            option.classList.add('selected');
            option.querySelector('input').checked = true;
        });
    });
}

function initPlaceOrder() {
    const placeOrderBtn = document.getElementById('placeOrderBtn');
    if (!placeOrderBtn) return;

    placeOrderBtn.addEventListener('click', () => {
        const selectedPayment = document.querySelector('.payment-option.selected');
        
        if (!selectedPayment) {
            showToast('Please select a payment method', 'error');
            return;
        }

        if (cart.length === 0) {
            showToast('Your cart is empty', 'error');
            return;
        }

        // Show confirmation
        const confirmation = document.querySelector('.order-confirmation');
        const checkoutForm = document.querySelector('.checkout-form');
        
        if (confirmation && checkoutForm) {
            checkoutForm.style.display = 'none';
            confirmation.classList.add('show');
            
            // Generate order ID
            const orderId = 'CB' + Date.now().toString().slice(-6);
            document.getElementById('orderId').textContent = orderId;
            
            // Clear cart
            cart = [];
            saveCart();
        }
    });
}

// ================================================
// Delivery Time Estimate
// ================================================
function initDeliveryTime() {
    const timeEstimate = document.querySelector('.time-estimate');
    if (!timeEstimate) return;

    // Generate random delivery time between 20-40 minutes
    const minutes = Math.floor(Math.random() * 21) + 20;
    timeEstimate.textContent = `${minutes} - ${minutes + 20} min`;
}

// ================================================
// Initialize All Functions
// ================================================
document.addEventListener('DOMContentLoaded', () => {
    initThemeToggle();
    initNavbarScroll();
    initMobileMenu();
    initLoader();
    initMenuFilters();
    initOrderForm();
    initOrderTypeToggle();
    initCheckout();
    updateCartCount();

    // Render menu if on menu page
    if (document.querySelector('.menu-grid')) {
        renderMenuItems();
    }

    // Render cart if on cart page
    if (document.querySelector('.cart-items')) {
        renderCart();
    }
});

// Export functions for global use
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.updateQuantity = updateQuantity;