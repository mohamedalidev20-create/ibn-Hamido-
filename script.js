/* ================= DATA ================= */
const categories = [
    { id: "all", name: "الكل" },
    { id: "fish", name: "أسماك" },
    { id: "sharkawy", name: "الشرقاوي" },
    { id: "sandwiches", name: "سندوتشات" },
    { id: "meals", name: "وجبات" },
    { id: "rice", name: "رز" }
];

const products = [
    { id: 1, cat: "fish", name: "سمك بلطي ني", price: 85, img: "https://images.unsplash.com/photo-1580476262798-bddd9f4b7369?w=500&q=80", badge: "" },
    { id: 2, cat: "fish", name: "بلطي مشوي ردة", price: 120, img: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=500&q=80", badge: "مميز" },
    { id: 3, cat: "fish", name: "بلطي زيت وليمون", price: 125, img: "https://images.unsplash.com/photo-1580476262798-bddd9f4b7369?w=500&q=80", badge: "" },
    { id: 4, cat: "fish", name: "سمك ماكريل ني", price: 230, img: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=500&q=80", badge: "" },
    { id: 5, cat: "fish", name: "ماكريل مشوي", price: 260, img: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=500&q=80", badge: "" },
    { id: 6, cat: "fish", name: "سمك مكرونة ني", price: 170, img: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=500&q=80", badge: "" },
    { id: 7, cat: "fish", name: "سمك مكرونة مقلي", price: 200, img: "https://images.unsplash.com/photo-1580959375944-abd7e991f971?w=500&q=80", badge: "" },
    { id: 8, cat: "fish", name: "سمك بوري ني", price: 190, img: "https://images.unsplash.com/photo-1534043464124-3be32fe000c9?w=500&q=80", badge: "" },
    { id: 9, cat: "fish", name: "سمك بوري مشوي", price: 220, img: "https://images.unsplash.com/photo-1510130387422-82bed34b37e9?w=500&q=80", badge: "" },
    { id: 10, cat: "fish", name: "جمبري ني", price: 650, img: "https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=500&q=80", badge: "فاخر" },
    { id: 11, cat: "fish", name: "جمبري مشوي", price: 700, img: "https://images.unsplash.com/photo-1625943553852-781c6dd46faa?w=500&q=80", badge: "مميز" },
    { id: 12, cat: "sharkawy", name: "كبدة بالردة - الكيلو", price: 460, img: "https://images.unsplash.com/photo-1432139555190-58524dae6a55?w=500&q=80", badge: "الأشهر" },
    { id: 13, cat: "sharkawy", name: "فيليه مقلي/مشوي - الكيلو", price: 460, img: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=500&q=80", badge: "" },
    { id: 14, cat: "sandwiches", name: "سندوتش جمبري (عادي)", price: 50, img: "https://images.unsplash.com/photo-1553909489-cd47e0907980?w=500&q=80", badge: "" },
    { id: 15, cat: "sandwiches", name: "سندوتش جمبري (وسط)", price: 60, img: "https://images.unsplash.com/photo-1553909489-cd47e0907980?w=500&q=80", badge: "" },
    { id: 16, cat: "sandwiches", name: "سندوتش جمبري (كبير)", price: 70, img: "https://images.unsplash.com/photo-1553909489-cd47e0907980?w=500&q=80", badge: "" },
    { id: 17, cat: "sandwiches", name: "سندوتش جمبري (سوبر)", price: 100, img: "https://images.unsplash.com/photo-1553909489-cd47e0907980?w=500&q=80", badge: "" },
    { id: 18, cat: "sandwiches", name: "سندوتش كبدة (عادي)", price: 30, img: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=500&q=80", badge: "" },
    { id: 19, cat: "sandwiches", name: "سندوتش كبدة (وسط)", price: 35, img: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=500&q=80", badge: "" },
    { id: 20, cat: "sandwiches", name: "سندوتش كبدة (كبير)", price: 40, img: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=500&q=80", badge: "" },
    { id: 21, cat: "sandwiches", name: "سندوتش كبدة (سوبر)", price: 50, img: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=500&q=80", badge: "" },
    { id: 22, cat: "sandwiches", name: "سندوتش فيليه (عادي)", price: 40, img: "https://images.unsplash.com/photo-1509722747041-616f39b57569?w=500&q=80", badge: "" },
    { id: 23, cat: "sandwiches", name: "سندوتش فيليه (وسط)", price: 45, img: "https://images.unsplash.com/photo-1509722747041-616f39b57569?w=500&q=80", badge: "" },
    { id: 24, cat: "sandwiches", name: "سندوتش فيليه (كبير)", price: 50, img: "https://images.unsplash.com/photo-1509722747041-616f39b57569?w=500&q=80", badge: "" },
    { id: 25, cat: "sandwiches", name: "سندوتش فيليه (سوبر)", price: 60, img: "https://images.unsplash.com/photo-1509722747041-616f39b57569?w=500&q=80", badge: "" },
    { id: 26, cat: "meals", name: "وجبة كبدة", price: 100, img: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&q=80", badge: "" },
    { id: 27, cat: "meals", name: "وجبة فيليه (عادي)", price: 100, img: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=500&q=80", badge: "" },
    { id: 28, cat: "meals", name: "وجبة فيليه (مضاعف)", price: 120, img: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=500&q=80", badge: "" },
    { id: 29, cat: "meals", name: "وجبة جمبري (عادي)", price: 100, img: "https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=500&q=80", badge: "" },
    { id: 30, cat: "meals", name: "وجبة جمبري (وسط)", price: 125, img: "https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=500&q=80", badge: "" },
    { id: 31, cat: "meals", name: "وجبة جمبري (كبير)", price: 150, img: "https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=500&q=80", badge: "" },
    { id: 32, cat: "rice", name: "رز صيادية (عادي)", price: 25, img: "https://images.unsplash.com/photo-1516684732162-798a0062be99?w=500&q=80", badge: "" },
    { id: 33, cat: "rice", name: "رز صيادية (وسط)", price: 30, img: "https://images.unsplash.com/photo-1516684732162-798a0062be99?w=500&q=80", badge: "" },
    { id: 34, cat: "rice", name: "رز صيادية (كبير)", price: 40, img: "https://images.unsplash.com/photo-1516684732162-798a0062be99?w=500&q=80", badge: "" }
];

let cart = JSON.parse(localStorage.getItem('ihm_cart')) || [];
let currentCat = 'all';
let deferredPrompt;

/* ================= INIT ================= */
document.addEventListener('DOMContentLoaded', () => {
    renderTabs();
    renderProducts();
    updateCartUI();
    
    window.addEventListener('beforeinstallprompt', (e) => {
        e.preventDefault();
        deferredPrompt = e;
        const btn = document.getElementById('install-btn');
        if(btn) btn.style.display = 'block';
    });

    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('sw.js').then(reg => {
            reg.update();
            reg.addEventListener('updatefound', () => {
                const newWorker = reg.installing;
                newWorker.addEventListener('statechange', () => {
                    if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                        const updateBtn = document.getElementById('update-btn');
                        if(updateBtn) updateBtn.style.display = 'flex';
                    }
                });
            });
        }).catch(err => console.log('SW registration failed', err));

        window.forceUpdate = function() {
            showToast('جاري تحديث التطبيق...');
            navigator.serviceWorker.getRegistration().then(reg => {
                if (reg && reg.waiting) {
                    reg.waiting.postMessage({ action: 'skipWaiting' });
                }
            });
            setTimeout(() => window.location.reload(true), 1000);
        };
    }
});

/* ================= ENTER APP (تلقائي) ================= */
function enterApp() {
    document.getElementById('intro-screen').classList.add('hidden');
    document.getElementById('app-content').classList.add('active');
}

// تشغيل الدخول التلقائي بعد ثانيتين (2000 مللي ثانية)
window.addEventListener('load', () => {
    setTimeout(() => {
        enterApp();
    }, 2000);
});

/* ================= HEADER SCROLL ================= */
let lastScroll = 0;
window.addEventListener('scroll', () => {
    const header = document.getElementById('main-header');
    const currentScroll = window.pageYOffset;
    if (currentScroll > lastScroll && currentScroll > 60) {
        header.classList.add('hide');
    } else {
        header.classList.remove('hide');
    }
    lastScroll = currentScroll;
});

/* ================= RENDER ================= */
function renderTabs() {
    const container = document.getElementById('tabs-container');
    container.innerHTML = categories.map(c => 
        `<button class="tab-btn ${c.id === currentCat ? 'active' : ''}" onclick="setCat('${c.id}')">${c.name}</button>`
    ).join('');
}

function setCat(id) {
    currentCat = id;
    renderTabs();
    renderProducts();
}

function renderProducts() {
    const grid = document.getElementById('products-grid');
    const searchInput = document.getElementById('search-input');
    const search = searchInput ? searchInput.value.toLowerCase() : "";
    
    let filtered = products;
    if (currentCat !== 'all') {
        filtered = filtered.filter(p => p.cat === currentCat);
    }
    if (search) {
        filtered = filtered.filter(p => p.name.toLowerCase().includes(search));
    }

    if (filtered.length === 0) {
        grid.innerHTML = `<p style="grid-column:1/-1; text-align:center; color:var(--text-muted); margin-top:20px;">لا توجد نتائج مطابقة</p>`;
        return;
    }

    grid.innerHTML = filtered.map(p => `
        <div class="card">
            <div class="card-img-box">
                ${p.badge ? `<span class="card-badge">${p.badge}</span>` : ''}
                <img src="${p.img}" alt="${p.name}" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=500&q=80'">
            </div>
            <div class="card-info">
                <div class="card-title">${p.name}</div>
                <div class="card-price">${p.price} ج</div>
                <button class="add-btn" onclick="addToCart(${p.id})">أضف للسلة</button>
            </div>
        </div>
    `).join('');
}

function filterProducts() {
    renderProducts();
}

/* ================= CART ================= */
function addToCart(id) {
    const p = products.find(x => x.id === id);
    const existing = cart.find(x => x.id === id);
    if (existing) { existing.qty++; } 
    else { cart.push({ ...p, qty: 1 }); }
    
    saveCart();
    updateCartUI();
    showToast('تمت الإضافة للسلة');
}

function updateCartUI() {
    const badge = document.getElementById('cart-badge');
    const totalCount = cart.reduce((s, x) => s + x.qty, 0);
    if (badge) {
        badge.textContent = totalCount;
        badge.style.display = totalCount > 0 ? 'flex' : 'none';
    }

    const totalPrice = cart.reduce((s, x) => s + (x.price * x.qty), 0);
    const totalEl = document.getElementById('cart-total');
    if (totalEl) totalEl.textContent = totalPrice + ' جنيه';

    const itemsContainer = document.getElementById('cart-items');
    if (!itemsContainer) return;

    if (cart.length === 0) {
        itemsContainer.innerHTML = `<p style="text-align:center; color:var(--text-muted); margin-top:20px;">السلة فاضية</p>`;
        return;
    }

    itemsContainer.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.img}" alt="${item.name}" onerror="this.src='https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=500&q=80'">
            <div class="cart-item-info">
                <div class="cart-item-title">${item.name}</div>
                <div class="cart-item-price">${item.price} ج × ${item.qty}</div>
                <div class="qty-controls">
                    <button class="qty-btn" onclick="changeQty(${item.id}, -1)">-</button>
                    <span>${item.qty}</span>
                    <button class="qty-btn" onclick="changeQty(${item.id}, 1)">+</button>
                </div>
            </div>
        </div>
    `).join('');
}

function changeQty(id, delta) {
    const item = cart.find(x => x.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) { cart = cart.filter(x => x.id !== id); }
    saveCart();
    updateCartUI();
}

function saveCart() { localStorage.setItem('ihm_cart', JSON.stringify(cart)); }

/* ================= PANELS ================= */
function openCart() {
    document.getElementById('overlay').classList.add('active');
    document.getElementById('cart-panel').classList.add('active');
}

function openSettings() {
    document.getElementById('overlay').classList.add('active');
    document.getElementById('settings-panel').classList.add('active');
}

function closeAll() {
    document.getElementById('overlay').classList.remove('active');
    document.getElementById('cart-panel').classList.remove('active');
    document.getElementById('settings-panel').classList.remove('active');
    document.getElementById('checkout-modal').classList.remove('active');
}

function openCheckout() {
    if (cart.length === 0) return showToast('السلة فاضية!', true);
    closeAll();
    document.getElementById('checkout-modal').classList.add('active');
}

/* ================= ORDER ================= */
function submitOrder() {
    const name = document.getElementById('order-name').value.trim();
    const phone = document.getElementById('order-phone').value.trim();
    const address = document.getElementById('order-address').value.trim();
    const building = document.getElementById('order-building').value.trim();
    const notes = document.getElementById('order-notes').value.trim();

    if (!name || !phone || !address) {
        return showToast('يرجى ملء الحقول المطلوبة', true);
    }

    const total = cart.reduce((s, x) => s + (x.price * x.qty), 0);
    let msg = `🐟 *طلب جديد - ابن حميدو*\n\n`;
    msg += `👤 الاسم: ${name}\n📱 الموبايل: ${phone}\n📍 العنوان: ${address}\n`;
    if (building) msg += `🏢 العمارة: ${building}\n`;
    if (notes) msg += `📝 ملاحظات: ${notes}\n`;
    msg += `\n🛒 *الأصناف:*\n`;
    cart.forEach(x => { msg += `• ${x.name} × ${x.qty} = ${x.price * x.qty} ج\n`; });
    msg += `\n💰 *الإجمالي: ${total} جنيه*`;

    const phoneWa = "201028080442"; 
    window.open(`https://wa.me/${phoneWa}?text=${encodeURIComponent(msg)}`, "_blank");

    showToast('✅ تم إرسال الطلب بنجاح!');
    cart = [];
    saveCart();
    updateCartUI();
    closeAll();
}

/* ================= SETTINGS ================= */
function setTheme(mode) {
    const body = document.body;
    const btns = document.querySelectorAll('.setting-item:nth-child(3) .toggle-btn');
    if (mode === 'light') {
        body.classList.add('light-mode');
        if(btns[0]) btns[0].classList.remove('active');
        if(btns[1]) btns[1].classList.add('active');
        localStorage.setItem('ihm_theme', 'light');
    } else {
        body.classList.remove('light-mode');
        if(btns[1]) btns[1].classList.remove('active');
        if(btns[0]) btns[0].classList.add('active');
        localStorage.setItem('ihm_theme', 'dark');
    }
}

function setLang(lang) {
    const btns = document.querySelectorAll('.setting-item:nth-child(2) .toggle-btn');
    if (lang === 'en') {
        if(btns[0]) btns[0].classList.remove('active');
        if(btns[1]) btns[1].classList.add('active');
    } else {
        if(btns[1]) btns[1].classList.remove('active');
        if(btns[0]) btns[0].classList.add('active');
    }
}

/* ================= PWA INSTALL ================= */
function installPWA() {
    if (deferredPrompt) {
        deferredPrompt.prompt();
        deferredPrompt.userChoice.then((choiceResult) => {
            if (choiceResult.outcome === 'accepted') {
                console.log('User accepted the A2HS prompt');
            }
            deferredPrompt = null;
        });
    } else {
        showToast('التطبيق مثبت بالفعل أو غير مدعوم', true);
    }
}

/* ================= TOAST ================= */
let toastTimer;
function showToast(msg, isError = false) {
    const t = document.getElementById('toast');
    if (!t) return;
    t.textContent = msg;
    t.style.background = isError ? 'var(--danger)' : 'var(--success)';
    t.classList.add('show');
    
    t.onclick = () => {
        openCart();
        t.classList.remove('show');
    };
    
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 3000);
}

/* ================= LOAD SAVED THEME ================= */
if (localStorage.getItem('ihm_theme') === 'light') {
    document.body.classList.add('light-mode');
        }
