/* ============================================================
   frnz-store — shared application logic
   Loaded by every page. Persists state to localStorage so cart,
   wishlist, accounts, categories and products stay in sync
   across shop.html, cart.html, account.html, admin.html, etc.
   ============================================================ */

const ADMIN_PASSWORD = 'frnz2026';

const DEFAULT_CATEGORIES = [
    { key: 'clothing', label: 'Clothing', icon: 'fa-shirt', image: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=500&h=400&fit=crop' },
    { key: 'accessories', label: 'Accessories', icon: 'fa-bag-shopping', image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500&h=400&fit=crop' },
    { key: 'footwear', label: 'Footwear', icon: 'fa-shoe-prints', image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500&h=400&fit=crop' },
    { key: 'electronics', label: 'Electronics', icon: 'fa-mobile-screen', image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=500&h=400&fit=crop' },
    { key: 'beauty', label: 'Beauty', icon: 'fa-spa', image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=500&h=400&fit=crop' },
    { key: 'home', label: 'Home &amp; Living', icon: 'fa-couch', image: 'https://images.unsplash.com/photo-1567016432779-094069958ea5?w=500&h=400&fit=crop' }
];

const DEFAULT_PRODUCTS = [
    { name: 'Classic Denim Jacket', price: 125000, oldPrice: 165000, image: 'https://images.unsplash.com/photo-1551537482-f2075a1d41f2?w=500&h=500&fit=crop', rating: 4.8, reviews: 42, category: 'clothing', stock: 'in-stock', isNew: false, description: 'Timeless denim jacket with a relaxed fit, built to layer over anything.' },
    { name: 'Wireless Bluetooth Earbuds', price: 85000, oldPrice: null, image: 'https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?w=500&h=500&fit=crop', rating: 4.5, reviews: 28, category: 'electronics', stock: 'in-stock', isNew: true, description: 'True wireless earbuds with noise isolation and 24hr battery via case.' },
    { name: 'Leather Crossbody Bag', price: 95000, oldPrice: 120000, image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500&h=500&fit=crop', rating: 4.9, reviews: 17, category: 'accessories', stock: 'in-stock', isNew: false, description: 'Genuine leather crossbody with adjustable strap and interior zip pocket.' },
    { name: 'Running Sneakers', price: 110000, oldPrice: null, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=500&fit=crop', rating: 4.6, reviews: 35, category: 'footwear', stock: 'in-stock', isNew: true, description: 'Lightweight cushioned sneakers built for everyday miles.' },
    { name: 'Oversized Hoodie', price: 78000, oldPrice: null, image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500&h=500&fit=crop', rating: 4.4, reviews: 21, category: 'clothing', stock: 'in-stock', isNew: true, description: 'Heavyweight cotton hoodie with dropped shoulders and kangaroo pocket.' },
    { name: 'Slim Fit Chinos', price: 68000, oldPrice: 89000, image: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=500&h=500&fit=crop', rating: 4.3, reviews: 19, category: 'clothing', stock: 'in-stock', isNew: false, description: 'Stretch-cotton chinos tailored for a clean, slim silhouette.' },
    { name: 'Aviator Sunglasses', price: 45000, oldPrice: null, image: 'https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500&h=500&fit=crop', rating: 4.7, reviews: 30, category: 'accessories', stock: 'in-stock', isNew: false, description: 'UV400 aviators with a polished metal frame and gradient lens.' },
    { name: 'Minimalist Analog Watch', price: 160000, oldPrice: 200000, image: 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=500&h=500&fit=crop', rating: 4.8, reviews: 24, category: 'accessories', stock: 'in-stock', isNew: false, description: 'Slim analog watch with a sapphire-coated face and leather strap.' },
    { name: 'Canvas High-Tops', price: 72000, oldPrice: null, image: 'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=500&h=500&fit=crop', rating: 4.2, reviews: 14, category: 'footwear', stock: 'out-of-stock', isNew: false, description: 'Classic canvas high-tops with reinforced toe cap.' },
    { name: 'Leather Loafers', price: 135000, oldPrice: null, image: 'https://images.unsplash.com/photo-1533867617858-e7b97e060509?w=500&h=500&fit=crop', rating: 4.6, reviews: 22, category: 'footwear', stock: 'in-stock', isNew: true, description: 'Hand-finished leather loafers, comfortable enough for all-day wear.' },
    { name: 'Smart Fitness Band', price: 98000, oldPrice: 120000, image: 'https://images.unsplash.com/photo-1575311373937-058b0e2f14b3?w=500&h=500&fit=crop', rating: 4.4, reviews: 40, category: 'electronics', stock: 'in-stock', isNew: false, description: 'Tracks steps, heart rate and sleep, with a 10-day battery life.' },
    { name: 'Portable Bluetooth Speaker', price: 130000, oldPrice: null, image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=500&h=500&fit=crop', rating: 4.5, reviews: 33, category: 'electronics', stock: 'in-stock', isNew: true, description: 'Splash-resistant speaker with deep bass and 12-hour playtime.' },
    { name: 'Fast Wireless Charger', price: 55000, oldPrice: null, image: 'https://images.unsplash.com/photo-1622957461293-1a71e2fd25a1?w=500&h=500&fit=crop', rating: 4.1, reviews: 12, category: 'electronics', stock: 'in-stock', isNew: false, description: '15W Qi charging pad with non-slip base and LED indicator.' },
    { name: 'Everyday Skincare Set', price: 88000, oldPrice: 110000, image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?w=500&h=500&fit=crop', rating: 4.7, reviews: 26, category: 'beauty', stock: 'in-stock', isNew: true, description: 'Cleanser, toner and moisturizer set for all skin types.' },
    { name: 'Matte Lipstick Trio', price: 42000, oldPrice: null, image: 'https://images.unsplash.com/photo-1631214540242-3cd8c4b0b3b9?w=500&h=500&fit=crop', rating: 4.3, reviews: 15, category: 'beauty', stock: 'in-stock', isNew: false, description: 'Three long-wear matte shades made for everyday looks.' },
    { name: 'Rechargeable Hair Trimmer', price: 92000, oldPrice: null, image: 'https://images.unsplash.com/photo-1621607512214-68297480165e?w=500&h=500&fit=crop', rating: 4.4, reviews: 18, category: 'beauty', stock: 'in-stock', isNew: false, description: 'Cordless precision trimmer with ceramic blades.' },
    { name: 'Scented Soy Candle Set', price: 58000, oldPrice: null, image: 'https://images.unsplash.com/photo-1602874801007-bd458bb1b8b6?w=500&h=500&fit=crop', rating: 4.6, reviews: 20, category: 'home', stock: 'in-stock', isNew: true, description: 'Set of three hand-poured soy candles in warm, cozy scents.' },
    { name: 'Ceramic Dinnerware Set', price: 145000, oldPrice: 180000, image: 'https://images.unsplash.com/photo-1578836537282-3171d77f8632?w=500&h=500&fit=crop', rating: 4.7, reviews: 16, category: 'home', stock: 'in-stock', isNew: false, description: '16-piece dinnerware set with a soft matte glaze finish.' },
    { name: 'Woven Throw Blanket', price: 65000, oldPrice: null, image: 'https://images.unsplash.com/photo-1580301762395-83cf67c9c00c?w=500&h=500&fit=crop', rating: 4.5, reviews: 23, category: 'home', stock: 'in-stock', isNew: false, description: 'Soft woven throw, generously sized for the sofa or bed.' },
    { name: 'Structured Tote Bag', price: 88000, oldPrice: null, image: 'https://images.unsplash.com/photo-1591561954557-26941169b49e?w=500&h=500&fit=crop', rating: 4.6, reviews: 20, category: 'accessories', stock: 'in-stock', isNew: true, description: 'Structured tote with a laptop sleeve and magnetic closure.' }
].map((p, i) => ({ id: 100 + i, ...p }));

const DELIVERY_FEE = 5000;
const COUPONS = { SUMMER40: 40000, GIFT50: 50000 };

/* ---------------- Storage helpers ---------------- */
function frnzGet(key, fallback) {
    try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
    } catch (e) { return fallback; }
}
function frnzSet(key, value) { localStorage.setItem(key, JSON.stringify(value)); }

function loadCategories() {
    let cats = frnzGet('frnzCategories', null);
    if (!cats) { cats = DEFAULT_CATEGORIES; frnzSet('frnzCategories', cats); }
    return cats;
}
function saveCategories(cats) { frnzSet('frnzCategories', cats); }

function loadProducts() {
    let products = frnzGet('frnzProducts', null);
    if (!products) { products = DEFAULT_PRODUCTS; frnzSet('frnzProducts', products); }
    return products;
}
function saveProducts(products) { frnzSet('frnzProducts', products); }

function loadCart() { return frnzGet('frnzCart', []); }
function saveCart(cart) { frnzSet('frnzCart', cart); }

function loadWishlist() { return frnzGet('frnzWishlist', []); }
function saveWishlist(list) { frnzSet('frnzWishlist', list); }

function loadAccounts() { return frnzGet('frnzAccounts', []); }
function saveAccounts(accounts) { frnzSet('frnzAccounts', accounts); }

function currentUserEmail() { return localStorage.getItem('frnzCurrentUser') || null; }
function setCurrentUser(email) { if (email) localStorage.setItem('frnzCurrentUser', email); else localStorage.removeItem('frnzCurrentUser'); }
function currentUser() {
    const email = currentUserEmail();
    if (!email) return null;
    return loadAccounts().find(a => a.email === email) || null;
}

function loadOrders() { return frnzGet('frnzOrders', []); }
function saveOrders(orders) { frnzSet('frnzOrders', orders); }

/* ---------------- Formatting ---------------- */
function money(n) { return 'UGX ' + Number(n || 0).toLocaleString(); }
function categoryLabel(key) {
    const c = loadCategories().find(c => c.key === key);
    return c ? c.label : key;
}
const $ = (sel, root) => (root || document).querySelector(sel);
const $$ = (sel, root) => (root || document).querySelectorAll(sel);

/* ---------------- Toast ---------------- */
function showToast(message, type = 'success') {
    let toast = document.getElementById('toast');
    if (!toast) {
        toast = document.createElement('div');
        toast.id = 'toast';
        toast.className = 'toast';
        document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.className = `toast ${type}`;
    setTimeout(() => toast.classList.add('show'), 10);
    clearTimeout(toast._hide);
    toast._hide = setTimeout(() => toast.classList.remove('show'), 3000);
}

/* ---------------- Cart ---------------- */
function addToCart(productId, qty = 1) {
    const products = loadProducts();
    const product = products.find(p => p.id === productId);
    if (!product) return;
    if (product.stock === 'out-of-stock') { showToast(`${product.name} is out of stock`, 'error'); return; }
    const cart = loadCart();
    const existing = cart.find(item => item.id === productId);
    if (existing) existing.qty += qty; else cart.push({ id: productId, qty });
    saveCart(cart);
    updateCartBadge();
    showToast(`${product.name} added to cart!`, 'success');
    if (document.getElementById('cartItems')) renderCartPage();
    if (document.getElementById('shopGrid')) renderShopGrid();
    if (document.getElementById('featuredProducts')) renderFeaturedProducts();
}

function removeFromCart(productId) {
    let cart = loadCart();
    cart = cart.filter(item => item.id !== productId);
    saveCart(cart);
    updateCartBadge();
    showToast('Item removed from cart.', 'error');
    if (document.getElementById('cartItems')) renderCartPage();
}

function changeCartQty(productId, delta) {
    const cart = loadCart();
    const item = cart.find(i => i.id === productId);
    if (!item) return;
    item.qty = Math.max(1, item.qty + delta);
    saveCart(cart);
    updateCartBadge();
    if (document.getElementById('cartItems')) renderCartPage();
}

function cartTotals() {
    const cart = loadCart();
    const products = loadProducts();
    let subtotal = 0, count = 0;
    cart.forEach(item => {
        const p = products.find(p => p.id === item.id);
        if (p) { subtotal += p.price * item.qty; count += item.qty; }
    });
    const discount = window._couponDiscount || 0;
    const total = Math.max(0, subtotal - discount) + (cart.length ? DELIVERY_FEE : 0);
    return { subtotal, discount, deliveryFee: cart.length ? DELIVERY_FEE : 0, total, count };
}

function updateCartBadge() {
    const { count } = cartTotals();
    $$('#cartCount').forEach(el => el.textContent = count);
}

/* ---------------- Wishlist ---------------- */
function toggleWishlist(productId) {
    let list = loadWishlist();
    const idx = list.indexOf(productId);
    if (idx > -1) { list.splice(idx, 1); showToast('Removed from favorites.', 'error'); }
    else { list.push(productId); showToast('Added to favorites', 'success'); }
    saveWishlist(list);
    updateWishlistBadge();
    if (document.getElementById('favoritesGrid')) renderFavoritesPage();
    if (document.getElementById('shopGrid')) renderShopGrid();
    if (document.getElementById('featuredProducts')) renderFeaturedProducts();
}
function updateWishlistBadge() {
    $$('#wishlistCount').forEach(el => el.textContent = loadWishlist().length);
}

/* ---------------- Product card (shared markup) ---------------- */
function productCard(p) {
    const wishlist = loadWishlist();
    const isFav = wishlist.includes(p.id);
    const isOut = p.stock === 'out-of-stock';
    return `
        <div class="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 card-hover relative">
            <a href="shop.html?product=${p.id}" class="block relative">
                <img src="${p.image}" alt="${p.name}" class="product-img" />
                <div class="absolute top-2 left-2 flex flex-col gap-1">
                    ${p.oldPrice ? `<span class="badge bg-red-100 text-red-600">Sale</span>` : ''}
                    ${p.isNew ? `<span class="badge bg-emerald-100 text-emerald-600">New</span>` : ''}
                    ${isOut ? `<span class="badge bg-gray-200 text-gray-600">Sold Out</span>` : ''}
                </div>
            </a>
            <button onclick="toggleWishlist(${p.id})" class="absolute top-6 right-6 bg-white/90 backdrop-blur-sm w-8 h-8 rounded-full flex items-center justify-center shadow-sm hover:bg-white transition">
                <i class="fa-${isFav ? 'solid text-red-500' : 'regular text-gray-600'} fa-heart"></i>
            </button>
            <div class="mt-3">
                <span class="text-xs font-semibold text-blue-500 uppercase tracking-wide">${categoryLabel(p.category)}</span>
                <h3 class="font-semibold text-gray-800 text-sm line-clamp-1 mt-0.5">${p.name}</h3>
                <div class="flex items-center gap-2 mt-1">
                    <span class="font-bold text-blue-600">${money(p.price)}</span>
                    ${p.oldPrice ? `<span class="text-gray-400 text-sm line-through">${money(p.oldPrice)}</span>` : ''}
                </div>
                <div class="flex items-center gap-1 text-xs text-gray-500 mt-1">
                    <span class="text-yellow-400">★</span> ${p.rating} (${p.reviews})
                </div>
                <button onclick="addToCart(${p.id})" ${isOut ? 'disabled' : ''}
                    class="w-full mt-3 ${isOut ? 'bg-gray-200 text-gray-400 cursor-not-allowed rounded-full py-2 font-semibold text-sm flex items-center justify-center gap-2' : 'btn-primary !py-2 !px-0 text-sm justify-center w-full'}">
                    <i class="fa-solid ${isOut ? 'fa-ban' : 'fa-plus'}"></i> ${isOut ? 'Out of Stock' : 'Add to Cart'}
                </button>
            </div>
        </div>
    `;
}

/* ---------------- Home page: featured products ---------------- */
function renderFeaturedProducts() {
    const container = $('#featuredProducts');
    if (!container) return;
    const products = loadProducts().slice(0, 8);
    container.innerHTML = products.map(productCard).join('');
}

/* ---------------- Shop page ---------------- */
function getQueryParam(name) {
    return new URLSearchParams(window.location.search).get(name);
}

function renderCategoryChecklist() {
    const container = $('#categoryChecklist');
    if (!container) return;
    const cats = loadCategories();
    const activeCat = getQueryParam('cat') || 'all';
    container.innerHTML = `
        <label class="flex items-center gap-2 text-sm text-gray-600 py-1.5 cursor-pointer">
            <input type="radio" name="shopCat" value="all" ${activeCat === 'all' ? 'checked' : ''} class="shop-cat-radio accent-blue-600"> All Products
        </label>
    ` + cats.map(c => `
        <label class="flex items-center gap-2 text-sm text-gray-600 py-1.5 cursor-pointer">
            <input type="radio" name="shopCat" value="${c.key}" ${activeCat === c.key ? 'checked' : ''} class="shop-cat-radio accent-blue-600"> ${c.label}
        </label>
    `).join('');
    $$('.shop-cat-radio').forEach(r => r.addEventListener('change', renderShopGrid));
}

function renderShopGrid() {
    const grid = $('#shopGrid');
    if (!grid) return;
    const products = loadProducts();
    const checked = $('input[name="shopCat"]:checked');
    const activeCat = checked ? checked.value : (getQueryParam('cat') || 'all');
    const searchTerm = (getQueryParam('search') || ($('#shopSearchInput') ? $('#shopSearchInput').value : '') || '').toLowerCase().trim();
    const sortMode = $('#shopSort') ? $('#shopSort').value : 'default';
    const maxPrice = $('#priceRange') ? Number($('#priceRange').value) : Infinity;

    let filtered = products.filter(p => {
        const matchCat = activeCat === 'all' || p.category === activeCat;
        const matchSearch = !searchTerm || p.name.toLowerCase().includes(searchTerm) || (p.description || '').toLowerCase().includes(searchTerm);
        const matchPrice = p.price <= maxPrice;
        return matchCat && matchSearch && matchPrice;
    });

    if (sortMode === 'price-asc') filtered.sort((a, b) => a.price - b.price);
    else if (sortMode === 'price-desc') filtered.sort((a, b) => b.price - a.price);
    else if (sortMode === 'rating') filtered.sort((a, b) => b.rating - a.rating);
    else if (sortMode === 'newest') filtered.sort((a, b) => (b.isNew === a.isNew) ? 0 : (b.isNew ? 1 : -1));

    const countEl = $('#shopResultCount');
    if (countEl) countEl.textContent = `${filtered.length} product${filtered.length === 1 ? '' : 's'}`;

    grid.innerHTML = filtered.length
        ? filtered.map(productCard).join('')
        : `<div class="col-span-full text-center py-16 text-gray-500"><i class="fa-solid fa-box-open text-4xl mb-4 block opacity-40"></i>No products match your filters.</div>`;
}

/* ---------------- New Arrivals page ---------------- */
function renderNewArrivals() {
    const grid = $('#newArrivalsGrid');
    if (!grid) return;
    const products = loadProducts().filter(p => p.isNew);
    grid.innerHTML = products.length
        ? products.map(productCard).join('')
        : `<div class="col-span-full text-center py-16 text-gray-500">No new arrivals right now — check back soon.</div>`;
}

/* ---------------- Collections page ---------------- */
function renderCollectionTiles() {
    const container = $('#collectionTiles');
    if (!container) return;
    const cats = loadCategories();
    container.innerHTML = cats.map(c => `
        <a href="shop.html?cat=${c.key}" class="group relative rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition h-56">
            <img src="${c.image}" alt="${c.label}" class="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
            <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent flex flex-col justify-end p-5">
                <span class="text-white font-bold text-xl">${c.label}</span>
                <span class="text-white/80 text-sm">${loadProducts().filter(p => p.category === c.key).length} products</span>
            </div>
        </a>
    `).join('');
}

/* ---------------- Cart page ---------------- */
function renderCartPage() {
    const container = $('#cartItems');
    if (!container) return;
    const cart = loadCart();
    const products = loadProducts();

    if (cart.length === 0) {
        container.innerHTML = `<div class="text-center py-12 text-gray-500"><i class="fa-regular fa-cart-circle-xmark text-4xl mb-4 block"></i>Your cart is empty. <a href="shop.html" class="text-blue-600 hover:underline">Start shopping</a></div>`;
        renderCartSummary();
        return;
    }

    container.innerHTML = `<div class="divide-y divide-gray-100">` + cart.map(item => {
        const p = products.find(p => p.id === item.id);
        if (!p) return '';
        const subtotal = p.price * item.qty;
        return `
            <div class="flex items-center gap-4 py-4">
                <img src="${p.image}" alt="${p.name}" class="w-20 h-20 object-cover rounded-xl" />
                <div class="flex-1">
                    <h4 class="font-semibold text-gray-800">${p.name}</h4>
                    <div class="flex items-center gap-3 mt-1">
                        <span class="font-bold text-blue-600">${money(p.price)}</span>
                        <div class="flex items-center gap-2">
                            <button onclick="changeCartQty(${p.id}, -1)" class="w-7 h-7 rounded-full bg-gray-100 hover:bg-gray-200">−</button>
                            <span class="font-medium w-6 text-center">${item.qty}</span>
                            <button onclick="changeCartQty(${p.id}, 1)" class="w-7 h-7 rounded-full bg-gray-100 hover:bg-gray-200">+</button>
                        </div>
                    </div>
                </div>
                <span class="font-semibold text-gray-800">${money(subtotal)}</span>
                <button onclick="removeFromCart(${p.id})" class="text-red-400 hover:text-red-600"><i class="fa-regular fa-trash-can"></i></button>
            </div>
        `;
    }).join('') + `</div>`;

    renderCartSummary();
}

function renderCartSummary() {
    const el = $('#cartSummary');
    if (!el) return;
    const t = cartTotals();
    el.innerHTML = `
        <div class="flex justify-between text-gray-600 text-sm py-1"><span>Subtotal</span><span>${money(t.subtotal)}</span></div>
        ${t.discount ? `<div class="flex justify-between text-green-600 text-sm py-1"><span>Discount</span><span>- ${money(t.discount)}</span></div>` : ''}
        <div class="flex justify-between text-gray-600 text-sm py-1"><span>Delivery Fee</span><span>${money(t.deliveryFee)}</span></div>
        <div class="flex justify-between font-bold text-lg pt-3 mt-2 border-t border-gray-200"><span>Total</span><span id="cartTotal">${money(t.total)}</span></div>
    `;
    const checkoutBtn = $('#checkoutBtn');
    if (checkoutBtn) checkoutBtn.disabled = loadCart().length === 0;
}

function applyCoupon() {
    const input = $('#couponInput');
    if (!input) return;
    const code = input.value.trim().toUpperCase();
    if (COUPONS[code]) {
        window._couponDiscount = COUPONS[code];
        showToast(`Coupon applied! ${money(COUPONS[code])} off.`, 'success');
    } else {
        window._couponDiscount = 0;
        showToast('Invalid coupon or gift card code.', 'error');
    }
    renderCartPage();
}

/* ---------------- Favorites (wishlist) page ---------------- */
function renderFavoritesPage() {
    const container = $('#favoritesGrid');
    if (!container) return;
    const wishlist = loadWishlist();
    if (wishlist.length === 0) {
        container.innerHTML = `<div class="text-center py-12 text-gray-500 col-span-full"><i class="fa-regular fa-heart text-4xl mb-4 block"></i>Your favorites list is empty. <a href="shop.html" class="text-blue-600 hover:underline">Browse products</a></div>`;
        return;
    }
    const products = loadProducts().filter(p => wishlist.includes(p.id));
    container.innerHTML = products.map(productCard).join('');
}

/* ---------------- Accounts ---------------- */
function registerAccount(data) {
    const accounts = loadAccounts();
    if (accounts.find(a => a.email === data.email)) {
        showToast('An account with this email already exists', 'error');
        return false;
    }
    accounts.push(data);
    saveAccounts(accounts);
    setCurrentUser(data.email);
    return true;
}
function loginAccount(email, password) {
    const account = loadAccounts().find(a => a.email === email && a.password === password);
    if (!account) return false;
    setCurrentUser(email);
    return true;
}
function logoutAccount() { setCurrentUser(null); }

/* ---------------- Checkout ---------------- */
function placeOrder({ name, phone, address, paymentMethod, paymentDetail }) {
    const cart = loadCart();
    const products = loadProducts();
    if (cart.length === 0) return null;

    const items = cart.map(item => {
        const p = products.find(p => p.id === item.id);
        return { id: p.id, name: p.name, price: p.price, qty: item.qty };
    });
    const t = cartTotals();
    const orderNumber = 'FRZ' + Date.now().toString().slice(-6);
    const order = {
        id: Date.now(),
        orderNumber,
        customerEmail: currentUserEmail(),
        customer: { name, phone, address },
        items,
        subtotal: t.subtotal,
        discount: t.discount,
        deliveryFee: t.deliveryFee,
        total: t.total,
        paymentMethod,
        paymentDetail: paymentDetail || {},
        status: 'pending',
        timestamp: new Date().toISOString()
    };
    const orders = loadOrders();
    orders.push(order);
    saveOrders(orders);

    saveCart([]);
    window._couponDiscount = 0;
    updateCartBadge();
    return order;
}

/* ---------------- Header/footer badges + mobile menu (every page) ---------------- */
const NAV_ITEMS = [
    { key: 'shop', label: 'Shop', href: 'shop.html' },
    { key: 'new_arrivals', label: 'New Arrivals', href: 'new_arrivals.html' },
    { key: 'collection', label: 'Collections', href: 'collection.html' },
    { key: 'about', label: 'About', href: 'about.html' },
    { key: 'contact', label: 'Contact', href: 'contact.html' }
];

function renderHeader(activeKey) {
    const mount = document.getElementById('siteHeader');
    if (!mount) return;
    const navLink = (item, mobile) => {
        const isActive = item.key === activeKey;
        const base = mobile ? 'text-sm font-medium' : 'text-sm font-medium transition';
        const cls = isActive ? `${base} text-blue-600 font-semibold` : `${base} text-gray-600 hover:text-blue-600`;
        return `<a href="${item.href}" class="${cls}">${item.label}</a>`;
    };

    mount.innerHTML = `
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="flex items-center justify-between h-16">
                <a href="index.html" class="flex items-center gap-2 text-xl font-extrabold tracking-tight">
                    <span class="text-blue-600">frnz</span><span class="text-gray-800">store</span>
                    <span class="text-xs font-normal text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">UG</span>
                </a>
                <nav class="hidden md:flex items-center gap-8">
                    ${NAV_ITEMS.map(i => navLink(i, false)).join('')}
                </nav>
                <div class="flex items-center gap-4">
                    <div class="hidden md:flex items-center bg-gray-100 rounded-full px-4 py-1.5 text-sm">
                        <i class="fa-solid fa-search text-gray-400 mr-2"></i>
                        <input type="text" placeholder="Search products..." class="frnz-search-input bg-transparent outline-none w-36 lg:w-48" />
                    </div>
                    <a href="favorites.html" class="text-gray-600 hover:text-blue-600 transition relative ${activeKey === 'favorites' ? '!text-blue-600' : ''}">
                        <i class="fa-${activeKey === 'favorites' ? 'solid' : 'regular'} fa-heart text-xl"></i>
                        <span id="wishlistCount" class="absolute -top-1 -right-2 bg-blue-600 text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center font-bold">0</span>
                    </a>
                    <a href="cart.html" class="text-gray-600 hover:text-blue-600 transition relative ${activeKey === 'cart' ? '!text-blue-600' : ''}">
                        <i class="fa-solid fa-bag-shopping text-xl"></i>
                        <span id="cartCount" class="absolute -top-1 -right-2 bg-blue-600 text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center font-bold">0</span>
                    </a>
                    <a href="account.html" id="accountNavLink" class="text-gray-600 hover:text-blue-600 transition ${activeKey === 'account' ? '!text-blue-600' : ''}">
                        <i class="fa-${activeKey === 'account' ? 'solid' : 'regular'} fa-user-circle text-2xl"></i>
                    </a>
                    <button id="menuToggle" class="md:hidden text-gray-600 text-2xl"><i class="fa-solid fa-bars"></i></button>
                </div>
            </div>
            <div id="mobileMenu" class="md:hidden pb-4 border-t border-gray-200/60 pt-4">
                <div class="flex flex-col gap-3">
                    ${NAV_ITEMS.map(i => navLink(i, true)).join('')}
                    <div class="flex items-center bg-gray-100 rounded-full px-4 py-2 mt-2">
                        <i class="fa-solid fa-search text-gray-400 mr-2"></i>
                        <input type="text" placeholder="Search..." class="frnz-search-input bg-transparent outline-none w-full" />
                    </div>
                </div>
            </div>
        </div>
    `;
}

function renderFooter() {
    const mount = document.getElementById('siteFooter');
    if (!mount) return;
    mount.innerHTML = `
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div class="grid grid-cols-2 md:grid-cols-4 gap-8">
                <div>
                    <h4 class="text-white font-bold text-lg mb-4">frnz-store</h4>
                    <p class="text-sm text-gray-400">Premium e-commerce for Uganda. Quality products, fast delivery.</p>
                    <div class="flex gap-4 mt-4">
                        <a href="#" class="text-gray-400 hover:text-white transition"><i class="fa-brands fa-facebook"></i></a>
                        <a href="#" class="text-gray-400 hover:text-white transition"><i class="fa-brands fa-instagram"></i></a>
                        <a href="#" class="text-gray-400 hover:text-white transition"><i class="fa-brands fa-twitter"></i></a>
                        <a href="#" class="text-gray-400 hover:text-white transition"><i class="fa-brands fa-youtube"></i></a>
                    </div>
                </div>
                <div>
                    <h5 class="text-white font-semibold mb-3">Shop</h5>
                    <ul class="space-y-2 text-sm">
                        <li><a href="shop.html" class="hover:text-white transition">All Products</a></li>
                        <li><a href="collection.html" class="hover:text-white transition">Collections</a></li>
                        <li><a href="new_arrivals.html" class="hover:text-white transition">New Arrivals</a></li>
                        <li><a href="favorites.html" class="hover:text-white transition">Favorites</a></li>
                    </ul>
                </div>
                <div>
                    <h5 class="text-white font-semibold mb-3">Support</h5>
                    <ul class="space-y-2 text-sm">
                        <li><a href="contact.html" class="hover:text-white transition">Contact Us</a></li>
                        <li><a href="account.html" class="hover:text-white transition">My Account</a></li>
                        <li><a href="cart.html" class="hover:text-white transition">Cart</a></li>
                        <li><a href="admin.html" class="hover:text-white transition">Admin</a></li>
                    </ul>
                </div>
                <div>
                    <h5 class="text-white font-semibold mb-3">Legal</h5>
                    <ul class="space-y-2 text-sm">
                        <li><a href="#" class="hover:text-white transition">Privacy Policy</a></li>
                        <li><a href="#" class="hover:text-white transition">Terms of Service</a></li>
                    </ul>
                    <div class="mt-4 flex gap-2 flex-wrap">
                        <span class="bg-gray-800 text-xs px-2 py-1 rounded"><i class="fa-brands fa-cc-visa"></i> Visa</span>
                        <span class="bg-gray-800 text-xs px-2 py-1 rounded"><i class="fa-brands fa-cc-mastercard"></i> MC</span>
                        <span class="bg-gray-800 text-xs px-2 py-1 rounded"><i class="fa-solid fa-mobile-screen-button"></i> MoMo</span>
                        <span class="bg-gray-800 text-xs px-2 py-1 rounded"><i class="fa-solid fa-wifi"></i> Airtel</span>
                    </div>
                </div>
            </div>
            <div class="border-t border-gray-800 mt-8 pt-6 text-center text-sm text-gray-500">
                &copy; 2026 frnz-store. All rights reserved. Made with <i class="fa-solid fa-heart text-red-400"></i> in Uganda.
            </div>
        </div>
    `;
}

function initChrome() {
    const activePage = document.body.getAttribute('data-page') || '';
    renderHeader(activePage);
    renderFooter();

    updateCartBadge();
    updateWishlistBadge();

    const menuToggle = $('#menuToggle');
    const mobileMenu = $('#mobileMenu');
    if (menuToggle && mobileMenu) {
        menuToggle.addEventListener('click', () => mobileMenu.classList.toggle('open'));
    }

    // Populate nav search redirect to shop.html with query
    $$('.frnz-search-input').forEach(input => {
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && input.value.trim()) {
                window.location.href = `shop.html?search=${encodeURIComponent(input.value.trim())}`;
            }
        });
    });

    // Account-aware nav link
    const accountLink = $('#accountNavLink');
    if (accountLink) {
        const user = currentUser();
        if (user) accountLink.setAttribute('title', user.name);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    initChrome();
});

window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.changeCartQty = changeCartQty;
window.toggleWishlist = toggleWishlist;
window.applyCoupon = applyCoupon;
window.showToast = showToast;
window.renderFeaturedProducts = renderFeaturedProducts;
window.renderShopGrid = renderShopGrid;
window.renderCategoryChecklist = renderCategoryChecklist;
window.renderNewArrivals = renderNewArrivals;
window.renderCollectionTiles = renderCollectionTiles;
window.renderCartPage = renderCartPage;
window.renderFavoritesPage = renderFavoritesPage;
window.placeOrder = placeOrder;
window.registerAccount = registerAccount;
window.loginAccount = loginAccount;
window.logoutAccount = logoutAccount;
window.currentUser = currentUser;
window.loadProducts = loadProducts;
window.saveProducts = saveProducts;
window.loadCategories = loadCategories;
window.saveCategories = saveCategories;
window.loadOrders = loadOrders;
window.saveOrders = saveOrders;
window.loadAccounts = loadAccounts;
window.money = money;
window.categoryLabel = categoryLabel;
window.cartTotals = cartTotals;
window.productCard = productCard;
window.renderHeader = renderHeader;
window.renderFooter = renderFooter;
