/* ================= TRANSLATION DICTIONARY ================= */
const translations = {
    ar: {
        update_btn: "🔄 تحديث التطبيق لأحدث نسخة",
        header_title: "ابن حميدو",
        ad_title: "✨ عايز موقع زي ده لمشروعك؟",
        ad_desc: "تواصل معايا من هنا 🚀",
        search_placeholder: "ابحث عن أكلة...",
        map_title: "📍 موقعنا على الخريطة",
        map_btn: "فتح في تطبيق الخرائط 🗺️",
        cart_title: "سلة الطلبات",
        cart_total: "الإجمالي:",
        cart_currency: "جنيه",
        checkout_btn: "تأكيد الطلب",
        settings_title: "الإعدادات",
        install_btn: "📲 تثبيت التطبيق",
        lang_label: "اللغة",
        theme_label: "المظهر",
        theme_dark: "ليلي 🌙",
        theme_light: "نهاري ☀️",
        modal_title: "تفاصيل الطلب",
        form_name: "الاسم بالكامل *",
        form_phone: "رقم الموبايل *",
        form_address: "العنوان بالتفصيل *",
        form_building: "رقم العمارة (اختياري)",
        form_notes: "ملاحظات (اختياري)",
        btn_cancel: "إلغاء",
        btn_submit: "إرسال الطلب",
        add_to_cart: "أضف للسلة",
        toast_added: "تمت الإضافة للسلة",
        toast_empty: "السلة فاضية!",
        toast_success: "✅ تم إرسال الطلب بنجاح!",
        toast_fill: "يرجى ملء الحقول المطلوبة",
        toast_update: "جاري تحديث التطبيق...",
        toast_install_success: "جاري تثبيت التطبيق...",
        toast_install_fail: "التطبيق مثبت بالفعل أو غير مدعوم",
        no_results: "لا توجد نتائج مطابقة"
    },
    en: {
        update_btn: "🔄 Update App to Latest Version",
        header_title: "Ibn Hamido",
        ad_title: "✨ Want a website like this?",
        ad_desc: "Contact me here 🚀",
        search_placeholder: "Search for a dish...",
        map_title: "📍 Our Location on Map",
        map_btn: "Open in Maps 🗺️",
        cart_title: "Order Cart",
        cart_total: "Total:",
        cart_currency: "EGP",
        checkout_btn: "Confirm Order",
        settings_title: "Settings",
        install_btn: "📲 Install App",
        lang_label: "Language",
        theme_label: "Theme",
        theme_dark: "Dark 🌙",
        theme_light: "Light ☀️",
        modal_title: "Order Details",
        form_name: "Full Name *",
        form_phone: "Phone Number *",
        form_address: "Detailed Address *",
        form_building: "Building No. (Optional)",
        form_notes: "Notes (Optional)",
        btn_cancel: "Cancel",
        btn_submit: "Send Order",
        add_to_cart: "Add to Cart",
        toast_added: "Added to cart",
        toast_empty: "Cart is empty!",
        toast_success: "✅ Order sent successfully!",
        toast_fill: "Please fill required fields",
        toast_update: "Updating app...",
        toast_install_success: "Installing app...",
        toast_install_fail: "App already installed or not supported",
        no_results: "No matching results"
    }
};

let currentLang = localStorage.getItem('ihm_lang') || 'ar';

/* ================= DATA ================= */
const categories = {
    ar: [
        { id: "all", name: "الكل" }, { id: "fish", name: "أسماك" }, { id: "sharkawy", name: "الشرقاوي" },
        { id: "sandwiches", name: "سندوتشات" }, { id: "meals", name: "وجبات" }, { id: "rice", name: "رز" }
    ],
    en: [
        { id: "all", name: "All" }, { id: "fish", name: "Fish" }, { id: "sharkawy", name: "Sharkawy" },
        { id: "sandwiches", name: "Sandwiches" }, { id: "meals", name: "Meals" }, { id: "rice", name: "Rice" }
    ]
};

const products = [
    { id: 1, cat: "fish", name: {ar: "سمك بلطي ني", en: "Fresh Tilapia"}, price: 85, img: "https://images.unsplash.com/photo-1580476262798-bddd9f4b7369?w=500&q=80", badge: "" },
    { id: 2, cat: "fish", name: {ar: "بلطي مشوي ردة", en: "Grilled Tilapia"}, price: 120, img: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=500&q=80", badge: "مميز" },
    { id: 3, cat: "fish", name: {ar: "بلطي زيت وليمون", en: "Tilapia Oil & Lemon"}, price: 125, img: "https://images.unsplash.com/photo-1580476262798-bddd9f4b7369?w=500&q=80", badge: "" },
    { id: 4, cat: "fish", name: {ar: "سمك ماكريل ني", en: "Fresh Mackerel"}, price: 230, img: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=500&q=80", badge: "" },
    { id: 5, cat: "fish", name: {ar: "ماكريل مشوي", en: "Grilled Mackerel"}, price: 260, img: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=500&q=80", badge: "" },
    { id: 6, cat: "fish", name: {ar: "سمك مكرونة ني", en: "Fresh Macaroni Fish"}, price: 170, img: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=500&q=80", badge: "" },
    { id: 7, cat: "fish", name: {ar: "سمك مكرونة مقلي", en: "Fried Macaroni Fish"}, price: 200, img: "https://images.unsplash.com/photo-1580959375944-abd7e991f971?w=500&q=80", badge: "" },
    { id: 8, cat: "fish", name: {ar: "سمك بوري ني", en: "Fresh Mullet"}, price: 190, img: "https://images.unsplash.com/photo-1534043464124-3be32fe000c9?w=500&q=80", badge: "" },
    { id: 9, cat: "fish", name: {ar: "سمك بوري مشوي", en: "Grilled Mullet"}, price: 220, img: "https://images.unsplash.com/photo-1510130387422-82bed34b37e9?w=500&q=80", badge: "" },
    { id: 10, cat: "fish", name: {ar: "جمبري ني", en: "Fresh Shrimp"}, price: 650, img: "https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=500&q=80", badge: "فاخر" },
    { id: 11, cat: "fish", name: {ar: "جمبري مشوي", en: "Grilled Shrimp"}, price: 700, img: "https://images.unsplash.com/photo-1625943553852-781c6dd46faa?w=500&q=80", badge: "مميز" },
    { id: 12, cat: "sharkawy", name: {ar: "كبدة بالردة - الكيلو", en: "Liver with Bran - Kg"}, price: 460, img: "https://images.unsplash.com/photo-1432139555190-58524dae6a55?w=500&q=80", badge: "الأشهر" },
    { id: 13, cat: "sharkawy", name: {ar: "فيليه مقلي/مشوي - الكيلو", en: "Fried/Grilled Fillet - Kg"}, price: 460, img: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=500&q=80", badge: "" },
    { id: 14, cat: "sandwiches", name: {ar: "سندوتش جمبري (عادي)", en: "Shrimp Sandwich (Reg)"}, price: 50, img: "https://images.unsplash.com/photo-1553909489-cd47e0907980?w=500&q=80", badge: "" },
    { id: 15, cat: "sandwiches", name: {ar: "سندوتش جمبري (وسط)", en: "Shrimp Sandwich (Med)"}, price: 60, img: "https://images.unsplash.com/photo-1553909489-cd47e0907980?w=500&q=80", badge: "" },
    { id: 16, cat: "sandwiches", name: {ar: "سندوتش جمبري (كبير)", en: "Shrimp Sandwich (Lrg)"}, price: 70, img: "https://images.unsplash.com/photo-1553909489-cd47e0907980?w=500&q=80", badge: "" },
    { id: 17, cat: "sandwiches", name: {ar: "سندوتش جمبري (سوبر)", en: "Shrimp Sandwich (Super)"}, price: 100, img: "https://images.unsplash.com/photo-1553909489-cd47e0907980?w=500&q=80", badge: "" },
    { id: 18, cat: "sandwiches", name: {ar: "سندوتش كبدة (عادي)", en: "Liver Sandwich (Reg)"}, price: 30, img: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=500&q=80", badge: "" },
    { id: 19, cat: "sandwiches", name: {ar: "سندوتش كبدة (وسط)", en: "Liver Sandwich (Med)"}, price: 35, img: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=500&q=80", badge: "" },
    { id: 20, cat: "sandwiches", name: {ar: "سندوتش كبدة (كبير)", en: "Liver Sandwich (Lrg)"}, price: 40, img: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=500&q=80", badge: "" },
    { id: 21, cat: "sandwiches", name: {ar: "سندوتش كبدة (سوبر)", en: "Liver Sandwich (Super)"}, price: 50, img: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=500&q=80", badge: "" },
    { id: 22, cat: "sandwiches", name: {ar: "سندوتش فيليه (عادي)", en: "Fillet Sandwich (Reg)"}, price: 40, img: "https://images.unsplash.com/photo-1509722747041-616f39b57569?w=500&q=80", badge: "" },
    { id: 23, cat: "sandwiches", name: {ar: "سندوتش فيليه (وسط)", en: "Fillet Sandwich (Med)"}, price: 45, img: "https://images.unsplash.com/photo-1509722747041-616f39b57569?w=500&q=80", badge: "" },
    { id: 24, cat: "sandwiches", name: {ar: "سندوتش فيليه (كبير)", en: "Fillet Sandwich (Lrg)"}, price: 50, img: "https://images.unsplash.com/photo-1509722747041-616f39b57569?w=500&q=80", badge: "" },
    { id: 25, cat: "sandwiches", name: {ar: "سندوتش فيليه (سوبر)", en: "Fillet Sandwich (Super)"}, price: 60, img: "https://images.unsplash.com/photo-1509722747041-616f39b57569?w=500&q=80", badge: "" },
    { id: 26, cat: "meals", name: {ar: "وجبة كبدة", en: "Liver Meal"}, price: 100, img: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500&q=80", badge: "" },
    { id: 27, cat: "meals", name: {ar: "وجبة فيليه (عادي)", en: "Fillet Meal (Reg)"}, price: 100, img: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=500&q=80", badge: "" },
    { id: 28, cat: "meals", name: {ar: "وجبة فيليه (مضاعف)", en: "Fillet Meal (Dbl)"}, price: 120, img: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=500&q=80", badge: "" },
    { id: 29, cat: "meals", name: {ar: "وجبة جمبري (عادي)", en: "Shrimp Meal (Reg)"}, price: 100, img: "https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=500&q=80", badge: "" },
    { id: 30, cat: "meals", name: {ar: "وجبة جمبري (وسط)", en: "Shrimp Meal (Med)"}, price: 125, img: "https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=500&q=80", badge: "" },
    { id: 31, cat: "meals", name: {ar: "وجبة جمبري (كبير)", en: "Shrimp Meal (Lrg)"}, price: 150, img: "https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=500&q=80", badge: "" },
    { id: 32, cat: "rice", name: {ar: "رز صيادية (عادي)", en: "Sayadiya Rice (Reg)"}, price: 25, img: "https://images.unsplash.com/photo-1516684732162-798a0062be99?w=500&q=80", badge: "" },
    { id: 33, cat: "rice", name: {ar: "رز صيادية (وسط)", en: "Sayadiya Rice (Med)"}, price: 30, img: "https://images.unsplash.com/photo-1516684732162-798a0062be99?w=500&q=80", badge: "" },
    { id: 34, cat: "rice", name: {ar: "رز صيادية (كبير)", en: "Sayadiya Rice (Lrg)"}, price: 40, img: "https://images.unsplash.com/photo-1516684732162-798a0062be99?w=500&q=80", badge: "" }
];

let cart = JSON.parse(localStorage.getItem('ihm_cart')) || [];
let currentCat = 'all';
let deferredPrompt;

/* ================= TRANSLATION FUNCTION ================= */
function translatePage() {
    const t = translations[currentLang];
    
    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';

    document.getElementById('btn-update-text').innerText = t.update_btn;
    document.getElementById('header-title-text').innerText = t.header_title;
    document.getElementById('ad-title-text').innerText = t.ad_title;
    document.getElementById('ad-desc-text').innerText = t.ad_desc;
    document.getElementById('search-input').placeholder = t.search_placeholder;
    document.getElementById('map-title-text').innerText = t.map_title;
    document.getElementById('btn-map-text').innerText = t.map_btn;
    document.getElementById('cart-title-text').innerText = t.cart_title;
    document.getElementById('cart-total-label').innerText = t.cart_total;
    document.getElementById('btn-checkout-text').innerText = t.checkout_btn;
    document.getElementById('settings-title-text').innerText = t.settings_title;
    document.getElementById('btn-install-text').innerText = t.install_btn;
    document.getElementById('label-lang').innerText = t.lang_label;
    document.getElementById('label-theme').innerText = t.theme_label;
    document.getElementById('btn-theme-dark').innerText = t.theme_dark;
    document.getElementById('btn-theme-light').innerText = t.theme_light;
    document.getElementById('modal-title-text').innerText = t.modal_title;
    document.getElementById('order-name').placeholder = t.form_name;
    document.getElementById('order-phone').placeholder = t.form_phone;
    document.getElementById('order-address').placeholder = t.form_address;
    document.getElementById('order-building').placeholder = t.form_building;
    document.getElementById('order-notes').placeholder = t.form_notes;
    document.getElementById('btn-cancel-text').innerText = t.btn_cancel;
    document.getElementById('btn-submit-text').innerText = t.btn_submit;
    
    document.getElementById('btn-lang-ar').classList.toggle('active', currentLang === 'ar');
    document.getElementById('btn-lang-en').classList.toggle('active', currentLang === 'en');

    renderTabs();
    renderProducts();
    updateCartUI();
}

function setLang(lang) {
    currentLang = lang;
    localStorage.setItem('ihm_lang', lang);
    translatePage();
}

/* ================= INIT ================= */
document.addEventListener('DOMContentLoaded', () => {
    translatePage();
    
    window.addEventListener('beforeinstallprompt', (e) => {
        e.preventDefault();
        deferredPrompt = e;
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
            showToast(translations[currentLang].toast_update);
            navigator.serviceWorker.getRegistration().then(reg => {
                if (reg && reg.waiting) {
                    reg.waiting.postMessage({ action: 'skipWaiting' });
                }
            });
            setTimeout(() => window.location.reload(true), 1000);
        };
    }
    
    setTimeout(() => {
        document.getElementById('intro-screen').classList.add('hidden');
        document.getElementById('app-content').classList.add('active');
    }, 2000);
});

/* ================= RENDER ================= */
function renderTabs() {
    const container = document.getElementById('tabs-container');
    const cats = categories[currentLang];
    container.innerHTML = cats.map(c => 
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
    const t = translations[currentLang];
    
    let filtered = products;
    if (currentCat !== 'all') {
        filtered = filtered.filter(p => p.cat === currentCat);
    }
    if (search) {
        filtered = filtered.filter(p => p.name[currentLang].toLowerCase().includes(search));
    }

    if (filtered.length === 0) {
        grid.innerHTML = `<p style="grid-column:1/-1; text-align:center; color:var(--text-muted); margin-top:20px;">${t.no_results}</p>`;
        return;
    }

    grid.innerHTML = filtered.map(p => `
        <div class="card">
            <div class="card-img-box">
                ${p.badge && currentLang === 'ar' ? `<span class="card-badge">${p.badge}</span>` : ''}
                <img src="${p.img}" alt="${p.name[currentLang]}" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=500&q=80'">
            </div>
            <div class="card-info">
                <div class="card-title">${p.name[currentLang]}</div>
                <div class="card-price">${p.price} ${t.cart_currency}</div>
                <button class="add-btn" onclick="addToCart(${p.id})">${t.add_to_cart}</button>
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
    showToast(translations[currentLang].toast_added);
}

function updateCartUI() {
    const t = translations[currentLang];
    const badge = document.getElementById('cart-badge');
    const totalCount = cart.reduce((s, x) => s + x.qty, 0);
    if (badge) {
        badge.textContent = totalCount;
        badge.style.display = totalCount > 0 ? 'flex' : 'none';
    }

    const totalPrice = cart.reduce((s, x) => s + (x.price * x.qty), 0);
    const totalEl = document.getElementById('cart-total');
    if (totalEl) totalEl.textContent = totalPrice + ' ' + t.cart_currency;

    const itemsContainer = document.getElementById('cart-items');
    if (!itemsContainer) return;

    if (cart.length === 0) {
        itemsContainer.innerHTML = `<p style="text-align:center; color:var(--text-muted); margin-top:20px;">${t.toast_empty}</p>`;
        return;
    }

    itemsContainer.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.img}" alt="${item.name[currentLang]}" onerror="this.src='https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=500&q=80'">
            <div class="cart-item-info">
                <div class="cart-item-title">${item.name[currentLang]}</div>
                <div class="cart-item-price">${item.price} ${t.cart_currency} × ${item.qty}</div>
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
    const t = translations[currentLang];
    if (cart.length === 0) return showToast(t.toast_empty, true);
    closeAll();
    document.getElementById('checkout-modal').classList.add('active');
}

/* ================= ORDER ================= */
function submitOrder() {
    const t = translations[currentLang];
    const name = document.getElementById('order-name').value.trim();
    const phone = document.getElementById('order-phone').value.trim();
    const address = document.getElementById('order-address').value.trim();
    const building = document.getElementById('order-building').value.trim();
    const notes = document.getElementById('order-notes').value.trim();

    if (!name || !phone || !address) {
        return showToast(t.toast_fill, true);
    }

    const total = cart.reduce((s, x) => s + (x.price * x.qty), 0);
    let msg = `🐟 *New Order - Ibn Hamido*\n\n`;
    msg += `👤 Name: ${name}\n📱 Phone: ${phone}\n📍 Address: ${address}\n`;
    if (building) msg += `🏢 Building: ${building}\n`;
    if (notes) msg += `📝 Not
