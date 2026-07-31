/**
 * Online Shopping Management System - JavaScript
 * Handles form validation, search, cart, orders, and admin operations.
 * Uses localStorage to persist data (mirrors MySQL database structure).
 */

// ==================== DATA STORAGE KEYS ====================
const STORAGE_KEYS = {
    USERS: 'osms_users',
    PRODUCTS: 'osms_products',
    CATEGORIES: 'osms_categories',
    CART: 'osms_cart',
    ORDERS: 'osms_orders',
    CURRENT_USER: 'osms_current_user'
};

// Category icons for display
const CATEGORY_ICONS = {
    'Electronics': '📱',
    'Clothing': '👕',
    'Books': '📚',
    'Home & Kitchen': '🏠',
    'Sports': '⚽'
};

// Product emoji icons by category
const PRODUCT_ICONS = {
    1: '🎧', 2: '📱', 3: '💻', 4: '👕', 5: '👖',
    6: '📖', 7: '🍳', 8: '🧘', 9: '👟', 10: '⌚'
};

// ==================== INITIALIZATION ====================

/** Initialize sample data if localStorage is empty */
function initializeData() {
    if (!localStorage.getItem(STORAGE_KEYS.CATEGORIES)) {
        const categories = [
            { category_id: 1, category_name: 'Electronics' },
            { category_id: 2, category_name: 'Clothing' },
            { category_id: 3, category_name: 'Books' },
            { category_id: 4, category_name: 'Home & Kitchen' },
            { category_id: 5, category_name: 'Sports' }
        ];
        localStorage.setItem(STORAGE_KEYS.CATEGORIES, JSON.stringify(categories));
    }

    if (!localStorage.getItem(STORAGE_KEYS.USERS)) {
        const users = [
            {
                user_id: 1,
                name: 'Admin User',
                email: 'admin@shop.com',
                password: 'admin123',
                phone: '9876543210',
                address: '123 Admin Street',
                role: 'admin'
            },
            {
                user_id: 2,
                name: 'John Doe',
                email: 'john@email.com',
                password: 'customer123',
                phone: '9123456789',
                address: '456 Customer Lane',
                role: 'customer'
            }
        ];
        localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
    }

    if (!localStorage.getItem(STORAGE_KEYS.PRODUCTS)) {
        const products = [
            { product_id: 1, product_name: 'Wireless Headphones', category_id: 1, description: 'High-quality Bluetooth headphones with noise cancellation', price: 2499, stock: 50 },
            { product_id: 2, product_name: 'Smartphone', category_id: 1, description: 'Latest Android smartphone with 128GB storage', price: 15999, stock: 30 },
            { product_id: 3, product_name: 'Laptop', category_id: 1, description: '15-inch laptop with 8GB RAM and 512GB SSD', price: 45999, stock: 20 },
            { product_id: 4, product_name: 'Men T-Shirt', category_id: 2, description: 'Comfortable cotton t-shirt, available in multiple colors', price: 599, stock: 100 },
            { product_id: 5, product_name: 'Women Jeans', category_id: 2, description: 'Stylish slim-fit jeans for women', price: 1299, stock: 75 },
            { product_id: 6, product_name: 'Java Programming Book', category_id: 3, description: 'Complete guide to Java programming for beginners', price: 499, stock: 200 },
            { product_id: 7, product_name: 'Cookware Set', category_id: 4, description: 'Non-stick cookware set with 5 pieces', price: 2999, stock: 40 },
            { product_id: 8, product_name: 'Yoga Mat', category_id: 5, description: 'Premium anti-slip yoga mat', price: 799, stock: 60 },
            { product_id: 9, product_name: 'Running Shoes', category_id: 5, description: 'Lightweight running shoes for men and women', price: 2499, stock: 45 },
            { product_id: 10, product_name: 'Smart Watch', category_id: 1, description: 'Fitness tracker with heart rate monitor', price: 3999, stock: 35 }
        ];
        localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
    }

    if (!localStorage.getItem(STORAGE_KEYS.CART)) {
        localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify([]));
    }

    if (!localStorage.getItem(STORAGE_KEYS.ORDERS)) {
        localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify([]));
    }
}

// ==================== DATA ACCESS HELPERS ====================

function getUsers() {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS) || '[]');
}

function saveUsers(users) {
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
}

function getProducts() {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.PRODUCTS) || '[]');
}

function saveProducts(products) {
    localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
}

function getCategories() {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.CATEGORIES) || '[]');
}

function getCart() {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.CART) || '[]');
}

function saveCart(cart) {
    localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
}

function getOrders() {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.ORDERS) || '[]');
}

function saveOrders(orders) {
    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
}

function getCurrentUser() {
    const user = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
    return user ? JSON.parse(user) : null;
}

function setCurrentUser(user) {
    if (user) {
        localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
    } else {
        localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
    }
}

function getCategoryName(categoryId) {
    const categories = getCategories();
    const cat = categories.find(c => c.category_id === categoryId);
    return cat ? cat.category_name : 'Unknown';
}

function getNextId(items, idField) {
    if (items.length === 0) return 1;
    return Math.max(...items.map(item => item[idField])) + 1;
}

// ==================== SESSION & NAVIGATION ====================

/** Update navbar based on login status */
function updateNavbar() {
    const user = getCurrentUser();
    const cartCount = getCart().filter(item => !user || item.user_id === user.user_id)
        .reduce((sum, item) => sum + item.quantity, 0);

    const cartBadge = document.querySelector('.cart-badge');
    if (cartBadge) {
        cartBadge.textContent = cartCount;
        cartBadge.style.display = cartCount > 0 ? 'inline' : 'none';
    }

    const userInfo = document.querySelector('.user-info');
    if (userInfo) {
        if (user) {
            userInfo.innerHTML = `Hello, <strong>${user.name}</strong> 
                <a href="#" onclick="logout(); return false;" class="btn btn-sm btn-outline" style="margin-left:0.5rem;color:white;border-color:white;">Logout</a>`;
        } else {
            userInfo.innerHTML = '<a href="login.html">Login</a> | <a href="register.html">Register</a>';
        }
    }

    const adminLink = document.querySelector('.admin-link');
    if (adminLink) {
        adminLink.style.display = (user && user.role === 'admin') ? 'inline' : 'none';
    }
}

/** Logout user */
function logout() {
    setCurrentUser(null);
    showAlert('Logged out successfully!', 'success');
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 1000);
}

/** Toggle mobile menu */
function toggleMenu() {
    const navLinks = document.querySelector('.nav-links');
    if (navLinks) navLinks.classList.toggle('show');
}

// ==================== FORM VALIDATION ====================

/** Validate email format */
function isValidEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

/** Validate phone number (10 digits) */
function isValidPhone(phone) {
    const regex = /^[0-9]{10}$/;
    return regex.test(phone);
}

/** Show validation error on form field */
function showFieldError(fieldId, message) {
    const field = document.getElementById(fieldId);
    if (!field) return;

    field.classList.add('error');
    let errorEl = field.parentElement.querySelector('.error-message');
    if (!errorEl) {
        errorEl = document.createElement('div');
        errorEl.className = 'error-message';
        field.parentElement.appendChild(errorEl);
    }
    errorEl.textContent = message;
}

/** Clear validation errors */
function clearFieldErrors(formId) {
    const form = document.getElementById(formId);
    if (!form) return;

    form.querySelectorAll('.form-control').forEach(field => {
        field.classList.remove('error');
    });
    form.querySelectorAll('.error-message').forEach(el => el.remove());
}

/** Show alert message */
function showAlert(message, type = 'info', containerId = 'alert-container') {
    const container = document.getElementById(containerId);
    if (!container) {
        alert(message);
        return;
    }
    container.innerHTML = `<div class="alert alert-${type}">${message}</div>`;
    setTimeout(() => {
        container.innerHTML = '';
    }, 4000);
}

// ==================== REGISTRATION ====================

function handleRegister(event) {
    event.preventDefault();
    clearFieldErrors('registerForm');

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    const phone = document.getElementById('phone').value.trim();
    const address = document.getElementById('address').value.trim();

    let isValid = true;

    if (name.length < 2) {
        showFieldError('name', 'Name must be at least 2 characters');
        isValid = false;
    }
    if (!isValidEmail(email)) {
        showFieldError('email', 'Please enter a valid email address');
        isValid = false;
    }
    if (password.length < 6) {
        showFieldError('password', 'Password must be at least 6 characters');
        isValid = false;
    }
    if (password !== confirmPassword) {
        showFieldError('confirmPassword', 'Passwords do not match');
        isValid = false;
    }
    if (phone && !isValidPhone(phone)) {
        showFieldError('phone', 'Phone must be 10 digits');
        isValid = false;
    }

    if (!isValid) return;

    const users = getUsers();
    if (users.find(u => u.email === email)) {
        showAlert('Email already registered!', 'error');
        return;
    }

    const newUser = {
        user_id: getNextId(users, 'user_id'),
        name, email, password, phone, address,
        role: 'customer'
    };

    users.push(newUser);
    saveUsers(users);
    showAlert('Registration successful! Redirecting to login...', 'success');
    setTimeout(() => {
        window.location.href = 'login.html';
    }, 2000);
}

// ==================== LOGIN ====================

function handleLogin(event) {
    event.preventDefault();
    clearFieldErrors('loginForm');

    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;

    if (!isValidEmail(email)) {
        showFieldError('email', 'Please enter a valid email');
        return;
    }
    if (password.length < 1) {
        showFieldError('password', 'Password is required');
        return;
    }

    const users = getUsers();
    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
        setCurrentUser(user);
        showAlert(`Welcome, ${user.name}!`, 'success');
        setTimeout(() => {
            if (user.role === 'admin') {
                window.location.href = 'admin.html';
            } else {
                window.location.href = 'products.html';
            }
        }, 1500);
    } else {
        showAlert('Invalid email or password', 'error');
    }
}

// ==================== PRODUCTS DISPLAY ====================

/** Render product cards */
function renderProducts(products, containerId = 'product-grid') {
    const container = document.getElementById(containerId);
    if (!container) return;

    if (products.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">🔍</div>
                <h3>No products found</h3>
                <p>Try a different search or category</p>
            </div>`;
        return;
    }

    container.innerHTML = products.map(product => `
        <div class="product-card">
            <div class="product-image">${PRODUCT_ICONS[product.product_id] || '📦'}</div>
            <div class="product-info">
                <div class="product-category">${getCategoryName(product.category_id)}</div>
                <div class="product-name">${product.product_name}</div>
                <p class="card-text">${product.description.substring(0, 60)}...</p>
                <div class="product-price">₹${product.price.toLocaleString()}</div>
                <div class="product-stock">${product.stock > 0 ? `In Stock: ${product.stock}` : 'Out of Stock'}</div>
                <div class="product-actions">
                    <button class="btn btn-primary btn-sm" onclick="addToCart(${product.product_id})" 
                        ${product.stock <= 0 ? 'disabled' : ''}>
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

/** Search products by keyword */
function searchProducts() {
    const keyword = document.getElementById('searchInput')?.value.toLowerCase().trim() || '';
    const categoryFilter = document.getElementById('categoryFilter')?.value || '';

    let products = getProducts();

    if (keyword) {
        products = products.filter(p =>
            p.product_name.toLowerCase().includes(keyword) ||
            p.description.toLowerCase().includes(keyword)
        );
    }

    if (categoryFilter) {
        products = products.filter(p => p.category_id === parseInt(categoryFilter));
    }

    renderProducts(products);
}

/** Filter by category (from category cards) */
function filterByCategory(categoryId) {
    document.querySelectorAll('.category-card').forEach(card => {
        card.classList.remove('active');
    });
    event.target.closest('.category-card')?.classList.add('active');

    const filter = document.getElementById('categoryFilter');
    if (filter) filter.value = categoryId || '';

    let products = getProducts();
    if (categoryId) {
        products = products.filter(p => p.category_id === categoryId);
    }
    renderProducts(products);
}

/** Render category cards on index page */
function renderCategories() {
    const container = document.getElementById('category-grid');
    if (!container) return;

    const categories = getCategories();
    container.innerHTML = categories.map(cat => `
        <div class="category-card" onclick="window.location.href='products.html?category=${cat.category_id}'">
            <div class="category-icon">${CATEGORY_ICONS[cat.category_name] || '📦'}</div>
            <div>${cat.category_name}</div>
        </div>
    `).join('');
}

/** Render featured products on index page */
function renderFeaturedProducts() {
    const products = getProducts().slice(0, 4);
    renderProducts(products, 'featured-products');
}

/** Populate category dropdown */
function populateCategoryFilter() {
    const select = document.getElementById('categoryFilter');
    if (!select) return;

    const categories = getCategories();
    categories.forEach(cat => {
        const option = document.createElement('option');
        option.value = cat.category_id;
        option.textContent = cat.category_name;
        select.appendChild(option);
    });

    // Check URL for category parameter
    const params = new URLSearchParams(window.location.search);
    const categoryId = params.get('category');
    if (categoryId) {
        select.value = categoryId;
        searchProducts();
    }
}

// ==================== CART MANAGEMENT ====================

/** Add product to cart */
function addToCart(productId, quantity = 1) {
    const user = getCurrentUser();
    if (!user) {
        showAlert('Please login to add items to cart', 'error');
        setTimeout(() => window.location.href = 'login.html', 1500);
        return;
    }

    const products = getProducts();
    const product = products.find(p => p.product_id === productId);
    if (!product) return;

    if (product.stock < quantity) {
        showAlert('Insufficient stock!', 'error');
        return;
    }

    let cart = getCart();
    const existing = cart.find(item => item.user_id === user.user_id && item.product_id === productId);

    if (existing) {
        if (existing.quantity + quantity > product.stock) {
            showAlert('Cannot add more than available stock!', 'error');
            return;
        }
        existing.quantity += quantity;
    } else {
        cart.push({
            cart_id: getNextId(cart, 'cart_id'),
            user_id: user.user_id,
            product_id: productId,
            quantity: quantity
        });
    }

    saveCart(cart);
    updateNavbar();
    showAlert(`${product.product_name} added to cart!`, 'success');
}

/** Render cart page */
function renderCart() {
    const user = getCurrentUser();
    const container = document.getElementById('cart-content');
    if (!container) return;

    if (!user) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">🔒</div>
                <h3>Please login to view your cart</h3>
                <a href="login.html" class="btn btn-primary">Login</a>
            </div>`;
        return;
    }

    const cart = getCart().filter(item => item.user_id === user.user_id);
    const products = getProducts();

    if (cart.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">🛒</div>
                <h3>Your cart is empty</h3>
                <a href="products.html" class="btn btn-primary">Continue Shopping</a>
            </div>`;
        return;
    }

    let total = 0;
    const rows = cart.map(item => {
        const product = products.find(p => p.product_id === item.product_id);
        if (!product) return '';
        const subtotal = product.price * item.quantity;
        total += subtotal;
        return `
            <tr>
                <td>${PRODUCT_ICONS[product.product_id] || '📦'} ${product.product_name}</td>
                <td>₹${product.price.toLocaleString()}</td>
                <td>
                    <div class="quantity-control">
                        <button onclick="updateCartQuantity(${item.cart_id}, ${item.quantity - 1})">-</button>
                        <span>${item.quantity}</span>
                        <button onclick="updateCartQuantity(${item.cart_id}, ${item.quantity + 1})">+</button>
                    </div>
                </td>
                <td>₹${subtotal.toLocaleString()}</td>
                <td><button class="btn btn-danger btn-sm" onclick="removeFromCart(${item.cart_id})">Remove</button></td>
            </tr>`;
    }).join('');

    container.innerHTML = `
        <div class="cart-table">
            <table>
                <thead>
                    <tr>
                        <th>Product</th>
                        <th>Price</th>
                        <th>Quantity</th>
                        <th>Subtotal</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>${rows}</tbody>
            </table>
        </div>
        <div class="cart-summary">
            <h3>Order Summary</h3>
            <div class="summary-row">
                <span>Items (${cart.reduce((s, i) => s + i.quantity, 0)})</span>
                <span>₹${total.toLocaleString()}</span>
            </div>
            <div class="summary-row">
                <span>Shipping</span>
                <span>Free</span>
            </div>
            <div class="summary-row total">
                <span>Total</span>
                <span>₹${total.toLocaleString()}</span>
            </div>
            <button class="btn btn-success btn-block" style="margin-top:1rem;" onclick="placeOrder()">
                Place Order
            </button>
        </div>`;
}

/** Update cart item quantity */
function updateCartQuantity(cartId, newQuantity) {
    if (newQuantity <= 0) {
        removeFromCart(cartId);
        return;
    }

    let cart = getCart();
    const item = cart.find(c => c.cart_id === cartId);
    if (!item) return;

    const product = getProducts().find(p => p.product_id === item.product_id);
    if (product && newQuantity > product.stock) {
        showAlert('Cannot exceed available stock!', 'error');
        return;
    }

    item.quantity = newQuantity;
    saveCart(cart);
    renderCart();
    updateNavbar();
}

/** Remove item from cart */
function removeFromCart(cartId) {
    let cart = getCart();
    cart = cart.filter(c => c.cart_id !== cartId);
    saveCart(cart);
    renderCart();
    updateNavbar();
    showAlert('Item removed from cart', 'info');
}

/** Calculate cart total */
function calculateCartTotal(userId) {
    const cart = getCart().filter(item => item.user_id === userId);
    const products = getProducts();
    return cart.reduce((total, item) => {
        const product = products.find(p => p.product_id === item.product_id);
        return total + (product ? product.price * item.quantity : 0);
    }, 0);
}

// ==================== ORDER MANAGEMENT ====================

/** Place order from cart */
function placeOrder() {
    const user = getCurrentUser();
    if (!user) return;

    const cart = getCart().filter(item => item.user_id === user.user_id);
    if (cart.length === 0) {
        showAlert('Cart is empty!', 'error');
        return;
    }

    const products = getProducts();
    const orderItems = cart.map(item => {
        const product = products.find(p => p.product_id === item.product_id);
        return {
            product_id: item.product_id,
            product_name: product.product_name,
            quantity: item.quantity,
            price: product.price
        };
    });

    const total = calculateCartTotal(user.user_id);
    const orders = getOrders();

    const newOrder = {
        order_id: getNextId(orders, 'order_id'),
        user_id: user.user_id,
        order_date: new Date().toLocaleString(),
        total_amount: total,
        status: 'pending',
        payment_method: 'cash_on_delivery',
        items: orderItems
    };

    orders.push(newOrder);
    saveOrders(orders);

    // Update stock and clear cart
    cart.forEach(item => {
        const product = products.find(p => p.product_id === item.product_id);
        if (product) product.stock -= item.quantity;
    });
    saveProducts(products);

    const allCart = getCart().filter(item => item.user_id !== user.user_id);
    saveCart(allCart);

    showAlert(`Order #${newOrder.order_id} placed successfully!`, 'success');
    setTimeout(() => window.location.href = 'orders.html', 2000);
}

/** Render order history */
function renderOrders() {
    const user = getCurrentUser();
    const container = document.getElementById('orders-content');
    if (!container) return;

    if (!user) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">🔒</div>
                <h3>Please login to view orders</h3>
                <a href="login.html" class="btn btn-primary">Login</a>
            </div>`;
        return;
    }

    let orders = getOrders().filter(o => o.user_id === user.user_id);
    orders.sort((a, b) => b.order_id - a.order_id);

    if (orders.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">📦</div>
                <h3>No orders yet</h3>
                <a href="products.html" class="btn btn-primary">Start Shopping</a>
            </div>`;
        return;
    }

    container.innerHTML = orders.map(order => `
        <div class="order-card">
            <div class="order-header">
                <div>
                    <span class="order-id">Order #${order.order_id}</span>
                    <span style="color:var(--gray);margin-left:1rem;">${order.order_date}</span>
                </div>
                <span class="order-status status-${order.status}">${order.status.toUpperCase()}</span>
            </div>
            <div class="order-items">
                ${order.items.map(item => `
                    <div class="order-item">
                        <span>${item.product_name} x ${item.quantity}</span>
                        <span>₹${(item.price * item.quantity).toLocaleString()}</span>
                    </div>
                `).join('')}
            </div>
            <div style="margin-top:1rem;font-weight:700;text-align:right;">
                Total: ₹${order.total_amount.toLocaleString()}
            </div>
        </div>
    `).join('');
}

// ==================== ADMIN OPERATIONS ====================

/** Show admin tab section */
function showAdminTab(tabName) {
    document.querySelectorAll('.admin-tab').forEach(tab => tab.classList.remove('active'));
    document.querySelectorAll('.admin-section').forEach(section => section.classList.remove('active'));

    event.target.classList.add('active');
    document.getElementById(tabName).classList.add('active');
}

/** Check admin access */
function checkAdminAccess() {
    const user = getCurrentUser();
    if (!user || user.role !== 'admin') {
        document.getElementById('admin-content').innerHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">🚫</div>
                <h3>Admin access required</h3>
                <p>Login with admin credentials: admin@shop.com / admin123</p>
                <a href="login.html" class="btn btn-primary">Login</a>
            </div>`;
        return false;
    }
    return true;
}

/** Render admin products table */
function renderAdminProducts() {
    const products = getProducts();
    const tbody = document.getElementById('admin-products-body');
    if (!tbody) return;

    tbody.innerHTML = products.map(p => `
        <tr>
            <td>${p.product_id}</td>
            <td>${p.product_name}</td>
            <td>${getCategoryName(p.category_id)}</td>
            <td>₹${p.price.toLocaleString()}</td>
            <td>${p.stock}</td>
            <td>
                <button class="btn btn-danger btn-sm" onclick="deleteProduct(${p.product_id})">Delete</button>
            </td>
        </tr>
    `).join('');
}

/** Add product (admin) */
function handleAddProduct(event) {
    event.preventDefault();
    const products = getProducts();

    const newProduct = {
        product_id: getNextId(products, 'product_id'),
        product_name: document.getElementById('productName').value.trim(),
        category_id: parseInt(document.getElementById('productCategory').value),
        description: document.getElementById('productDesc').value.trim(),
        price: parseFloat(document.getElementById('productPrice').value),
        stock: parseInt(document.getElementById('productStock').value)
    };

    products.push(newProduct);
    saveProducts(products);
    showAlert('Product added successfully!', 'success');
    event.target.reset();
    renderAdminProducts();
}

/** Delete product (admin) */
function deleteProduct(productId) {
    if (!confirm('Are you sure you want to delete this product?')) return;

    let products = getProducts();
    products = products.filter(p => p.product_id !== productId);
    saveProducts(products);
    renderAdminProducts();
    showAlert('Product deleted', 'info');
}

/** Render admin users table */
function renderAdminUsers() {
    const users = getUsers();
    const tbody = document.getElementById('admin-users-body');
    if (!tbody) return;

    tbody.innerHTML = users.map(u => `
        <tr>
            <td>${u.user_id}</td>
            <td>${u.name}</td>
            <td>${u.email}</td>
            <td>${u.phone || '-'}</td>
            <td>${u.role}</td>
        </tr>
    `).join('');
}

/** Render admin orders table */
function renderAdminOrders() {
    const orders = getOrders();
    const users = getUsers();
    const tbody = document.getElementById('admin-orders-body');
    if (!tbody) return;

    tbody.innerHTML = orders.map(o => {
        const user = users.find(u => u.user_id === o.user_id);
        return `
            <tr>
                <td>${o.order_id}</td>
                <td>${user ? user.name : 'Unknown'}</td>
                <td>${o.order_date}</td>
                <td>₹${o.total_amount.toLocaleString()}</td>
                <td>
                    <select onchange="updateOrderStatus(${o.order_id}, this.value)" class="form-control" style="width:auto;padding:0.25rem;">
                        ${['pending', 'processing', 'shipped', 'delivered', 'cancelled'].map(s =>
                            `<option value="${s}" ${o.status === s ? 'selected' : ''}>${s}</option>`
                        ).join('')}
                    </select>
                </td>
            </tr>`;
    }).join('');
}

/** Update order status (admin) */
function updateOrderStatus(orderId, status) {
    const orders = getOrders();
    const order = orders.find(o => o.order_id === orderId);
    if (order) {
        order.status = status;
        saveOrders(orders);
        showAlert(`Order #${orderId} status updated to ${status}`, 'success');
    }
}

/** Populate admin category dropdown */
function populateAdminCategories() {
    const select = document.getElementById('productCategory');
    if (!select) return;

    getCategories().forEach(cat => {
        const option = document.createElement('option');
        option.value = cat.category_id;
        option.textContent = cat.category_name;
        select.appendChild(option);
    });
}

/** Initialize admin page */
function initAdminPage() {
    if (!checkAdminAccess()) return;
    populateAdminCategories();
    renderAdminProducts();
    renderAdminUsers();
    renderAdminOrders();
}

// ==================== PAGE INITIALIZATION ====================

document.addEventListener('DOMContentLoaded', function () {
    initializeData();
    updateNavbar();

    // Page-specific initialization based on body data attribute
    const page = document.body.dataset.page;

    switch (page) {
        case 'index':
            renderCategories();
            renderFeaturedProducts();
            break;
        case 'products':
            populateCategoryFilter();
            renderProducts(getProducts());
            break;
        case 'cart':
            renderCart();
            break;
        case 'orders':
            renderOrders();
            break;
        case 'admin':
            initAdminPage();
            break;
    }
});
