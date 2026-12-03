/* ================= SETTINGS ================= */
// حط رقم واتساب المطعم هنا بصيغة دولية من غير + (مثال: 201012345678)
// لو سبته فاضي الطلب هيتسجل ويظهر رسالة نجاح بس من غير ما يتبعت.
const WHATSAPP_NUMBER = "201028080442";

/* ================= HELPERS ================= */
const $ = id => document.getElementById(id);
function lsGet(key, fallback) {
    try { const v = localStorage.getItem(key); return v === null ? fallback : v; } catch (e) { return fallback; }
}
function lsSet(key, val) { try { localStorage.setItem(key, val); } catch (e) {} }
function setText(id, txt) { const el = $(id); if (el) el.innerText = txt; }
function setPh(id, txt) { const el = $(id); if (el) el.placeholder = txt; }

/* ================= TRANSLATION DICTIONARY ================= */
const translations = {
    ar: {
        update_btn: "🔄 تحديث التطبيق لأحدث نسخة", header_title: "ابن حميدو",
        ad_title: "✨ عايز موقع زي ده لمشروعك؟", ad_desc: "تواصل معايا من هنا 🚀",
        search_placeholder: "ابحث عن أكلة...", map_title: "📍 موقعنا على الخريطة", map_btn: "فتح في تطبيق الخرائط 🗺️",
        cart_title: "سلة الطلبات", cart_total: "الإجمالي:", cart_currency: "جنيه", checkout_btn: "تأكيد الطلب",
        settings_title: "الإعدادات", install_btn: "📲 تثبيت التطبيق", lang_label: "اللغة", theme_label: "المظهر",
        theme_dark: "ليلي 🌙", theme_light: "نهاري ☀️", modal_title: "تفاصيل الطلب",
        form_name: "الاسم بالكامل *", form_phone: "رقم الموبايل *", form_address: "العنوان بالتفصيل *",
        form_building: "رقم العمارة (اختياري)", form_notes: "ملاحظات (اختياري)",
        btn_cancel: "إلغاء", btn_submit: "إرسال الطلب", add_to_cart: "أضف للسلة",
        toast_added: "تمت الإضافة للسلة", toast_empty: "السلة فاضية!", toast_success: "✅ تم إرسال الطلب بنجاح!",
        toast_fill: "يرجى ملء الحقول المطلوبة", toast_update: "جاري تحديث التطبيق...",
        toast_install_success: "جاري تثبيت التطبيق...", toast_install_fail: "التطبيق مثبت بالفعل أو غير مدعوم",
        no_results: "لا توجد نتائج مطابقة", cart_empty: "السلة فاضية 🛒",
        toast_installed: "التطبيق مثبت بالفعل ✅",
        toast_ios: "اضغط زر المشاركة ⬆️ في سفاري ثم اختر «إضافة إلى الشاشة الرئيسية»",
        toast_manual: "اضغط ⋮ أعلى المتصفح ثم اختر «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية»"
    },
    en: {
        update_btn: "🔄 Update App to Latest Version", header_title: "Ibn Hamido",
        ad_title: "✨ Want a website like this?", ad_desc: "Contact me here 🚀",
        search_placeholder: "Search for a dish...", map_title: "📍 Our Location on Map", map_btn: "Open in Maps 🗺️",
        cart_title: "Order Cart", cart_total: "Total:", cart_currency: "EGP", checkout_btn: "Confirm Order",
        settings_title: "Settings", install_btn: "📲 Install App", lang_label: "Language", theme_label: "Theme",
        theme_dark: "Dark 🌙", theme_light: "Light ☀️", modal_title: "Order Details",
        form_name: "Full Name *", form_phone: "Phone Number *", form_address: "Detailed Address *",
        form_building: "Building No. (Optional)", form_notes: "Notes (Optional)",
        btn_cancel: "Cancel", btn_submit: "Send Order", add_to_cart: "Add to Cart",
        toast_added: "Added to cart", toast_empty: "Cart is empty!", toast_success: "✅ Order sent successfully!",
        toast_fill: "Please fill required fields", toast_update: "Updating app...",
        toast_install_success: "Installing app...", toast_install_fail: "App already installed or not supported",
        no_results: "No matching results", cart_empty: "Your cart is empty 🛒",
        toast_installed: "App is already installed ✅",
        toast_ios: "Tap the Share button ⬆️ in Safari then choose Add to Home Screen",
        toast_manual: "Tap ⋮ in your browser then choose Install app / Add to Home screen"
    }
};

const badgeEn = { "مميز": "Special", "فاخر": "Premium", "الأشهر": "Best Seller" };

let currentLang = lsGet('ihm_lang', 'ar');
if (!translations[currentLang]) currentLang = 'ar';
let currentTheme = lsGet('ihm_theme', 'dark');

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

let cart = [];
try { cart = JSON.parse(lsGet('ihm_cart', '[]')) || []; } catch (e) { cart = []; }
if (!Array.isArray(cart)) cart = [];
let currentCat = 'all';
let deferredPrompt = null;
let toastTimer = null;

/* ================= TRANSLATE ================= */
function translatePage() {
    const t = translations[currentLang];
    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';

    setText('btn-update-text', t.update_btn);
    setText('header-title-text', t.header_title);
    setText('ad-title-text', t.ad_title);
    setText('ad-desc-text', t.ad_desc);
    setPh('search-input', t.search_placeholder);
    setText('map-title-text', t.map_title);
    setText('btn-map-text', t.map_btn);
    setText('cart-title-text', t.cart_title);
    setText('cart-total-label', t.cart_total);
    setText('btn-checkout-text', t.checkout_btn);
    setText('settings-title-text', t.settings_title);
    setText('btn-install-text', t.install_btn);
    setText('label-lang', t.lang_label);
    setText('label-theme', t.theme_label);
    setText('btn-theme-dark', t.theme_dark);
    setText('btn-theme-light', t.theme_light);
    setText('modal-title-text', t.modal_title);
    setPh('order-name', t.form_name);
    setPh('order-phone', t.form_phone);
    setPh('order-address', t.form_address);
    setPh('order-building', t.form_building);
    setPh('order-notes', t.form_notes);
    setText('btn-cancel-text', t.btn_cancel);
    setText('btn-submit-text', t.btn_submit);

    $('btn-lang-ar').classList.toggle('active', currentLang === 'ar');
    $('btn-lang-en').classList.toggle('active', currentLang === 'en');

    renderTabs();
    renderProducts();
    renderCart();
}

/* ================= LANG / THEME ================= */
function setLang(l) {
    currentLang = l;
    lsSet('ihm_lang', l);
    translatePage();
}

function setTheme(th) {
    currentTheme = th;
    lsSet('ihm_theme', th);
    document.documentElement.setAttribute('data-theme', th);
    $('btn-theme-dark').classList.toggle('active', th === 'dark');
    $('btn-theme-light').classList.toggle('active', th === 'light');
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', th === 'dark' ? '#0f0f13' : '#f6f4ee');
}

/* ================= RENDER ================= */
function renderTabs() {
    const box = $('tabs-container');
    box.innerHTML = '';
    categories[currentLang].forEach(c => {
        const b = document.createElement('button');
        b.className = 'tab' + (c.id === currentCat ? ' active' : '');
        b.textContent = c.name;
        b.onclick = () => { currentCat = c.id; renderTabs(); renderProducts(); };
        box.appendChild(b);
    });
}

function renderProducts() {
    const grid = $('products-grid');
    const q = ($('search-input').value || '').trim().toLowerCase();
    const t = translations[currentLang];
    const list = products.filter(p => {
        const catOk = currentCat === 'all' || p.cat === currentCat;
        const txt = (p.name.ar + ' ' + p.name.en).toLowerCase();
        return catOk && (!q || txt.includes(q));
    });
    grid.innerHTML = '';
    if (!list.length) {
        grid.innerHTML = '<div class="no-results">' + t.no_results + '</div>';
        return;
    }
    list.forEach(p => {
        const card = document.createElement('div');
        card.className = 'product-card';

        const img = document.createElement('img');
        img.className = 'product-img';
        img.src = p.img;
        img.alt = p.name[currentLang];
        img.loading = 'lazy';
        img.onerror = function () { this.style.visibility = 'hidden'; };
        card.appendChild(img);

        if (p.badge) {
            const bd = document.createElement('span');
            bd.className = 'badge';
            bd.textContent = currentLang === 'en' ? (badgeEn[p.badge] || p.badge) : p.badge;
            card.appendChild(bd);
        }

        const info = document.createElement('div');
        info.className = 'product-info';
        const nm = document.createElement('div');
        nm.className = 'product-name';
        nm.textContent = p.name[currentLang];
        const pr = document.createElement('div');
        pr.className = 'product-price';
        pr.textContent = p.price + ' ' + t.cart_currency;
        const btn = document.createElement('button');
        btn.className = 'add-btn';
        btn.textContent = t.add_to_cart;
        btn.onclick = () => addToCart(p.id);
        info.append(nm, pr, btn);
        card.appendChild(info);
        grid.appendChild(card);
    });
}

function filterProducts() { renderProducts(); }

/* ================= CART ================= */
function saveCart() { lsSet('ihm_cart', JSON.stringify(cart)); }

function addToCart(id) {
    const item = cart.find(i => i.id === id);
    if (item) item.qty++; else cart.push({ id: id, qty: 1 });
    saveCart();
    renderCart();
    showToast(translations[currentLang].toast_added);
}

function changeQty(id, d) {
    const item = cart.find(i => i.id === id);
    if (!item) return;
    item.qty += d;
    if (item.qty <= 0) cart = cart.filter(i => i.id !== id);
    saveCart();
    renderCart();
}

function renderCart() {
    const t = translations[currentLang];
    const box = $('cart-items');
    box.innerHTML = '';
    let total = 0, count = 0;
    cart = cart.filter(i => products.some(p => p.id === i.id));

    if (!cart.length) {
        box.innerHTML = '<div class="cart-empty">' + t.cart_empty + '</div>';
    }
    cart.forEach(i => {
        const p = products.find(x => x.id === i.id);
        total += p.price * i.qty;
        count += i.qty;
        const row = document.createElement('div');
        row.className = 'cart-item';
        row.innerHTML =
            '<div class="cart-item-info"><div class="cart-item-name"></div><div class="cart-item-price"></div></div>' +
            '<div class="qty"><button type="button">−</button><span></span><button type="button">+</button></div>';
        row.querySelector('.cart-item-name').textContent = p.name[currentLang];
        row.querySelector('.cart-item-price').textContent = (p.price * i.qty) + ' ' + t.cart_currency;
        const btns = row.querySelectorAll('.qty button');
        row.querySelector('.qty span').textContent = i.qty;
        btns[0].onclick = () => changeQty(i.id, -1);
        btns[1].onclick = () => changeQty(i.id, 1);
        box.appendChild(row);
    });

    $('cart-total').textContent = total + ' ' + t.cart_currency;
    const badge = $('cart-badge');
    badge.textContent = count;
    badge.style.display = count ? 'flex' : 'none';
}

/* ================= PANELS ================= */
function showOverlay() { $('overlay').classList.add('show'); }

function openCart() {
    closeAll(true);
    $('cart-panel').classList.add('open');
    showOverlay();
}
function openSettings() {
    closeAll(true);
    $('settings-panel').classList.add('open');
    showOverlay();
}
function openCheckout() {
    if (!cart.length) { showToast(translations[currentLang].toast_empty); return; }
    closeAll(true);
    $('checkout-modal').classList.add('show');
    showOverlay();
}
function closeAll(keepOverlay) {
    $('cart-panel').classList.remove('open');
    $('settings-panel').classList.remove('open');
    $('checkout-modal').classList.remove('show');
    if (keepOverlay !== true) $('overlay').classList.remove('show');
}

/* ================= ORDER ================= */
function submitOrder() {
    const t = translations[currentLang];
    const name = $('order-name').value.trim();
    const phone = $('order-phone').value.trim();
    const address = $('order-address').value.trim();
    const building = $('order-building').value.trim();
    const notes = $('order-notes').value.trim();

    if (!name || !phone || !address) { showToast(t.toast_fill); return; }
    if (!cart.length) { showToast(t.toast_empty); return; }

    let total = 0;
    let msg = '🐟 *طلب جديد - أسماك ابن حميدو*\n\n';
    cart.forEach(i => {
        const p = products.find(x => x.id === i.id);
        if (!p) return;
        total += p.price * i.qty;
        msg += '• ' + p.name.ar + ' × ' + i.qty + ' = ' + (p.price * i.qty) + ' جنيه\n';
    });
    msg += '\n💰 *الإجمالي:* ' + total + ' جنيه\n\n';
    msg += '👤 الاسم: ' + name + '\n📞 الموبايل: ' + phone + '\n📍 العنوان: ' + address + '\n';
    if (building) msg += '🏢 العمارة: ' + building + '\n';
    if (notes) msg += '📝 ملاحظات: ' + notes + '\n';

    if (WHATSAPP_NUMBER) {
        window.open('https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(msg), '_blank');
    }

    cart = [];
    saveCart();
    renderCart();
    ['order-name', 'order-phone', 'order-address', 'order-building', 'order-notes'].forEach(id => $(id).value = '');
    closeAll();
    showToast(t.toast_success);
}

/* ================= TOAST ================= */
function showToast(msg, ms) {
    const el = $('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), ms || 2500);
}

/* ================= PWA ================= */
window.addEventListener('beforeinstallprompt', e => {
    e.preventDefault();
    deferredPrompt = e;
});
window.addEventListener('appinstalled', () => { deferredPrompt = null; });

function isStandalone() {
    return window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
}
function isIOS() {
    return /iphone|ipad|ipod/i.test(navigator.userAgent) ||
        (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
}

function installPWA() {
    const t = translations[currentLang];
    if (isStandalone()) { showToast(t.toast_installed); return; }
    if (deferredPrompt) {
        deferredPrompt.prompt();
        deferredPrompt.userChoice.then(() => { deferredPrompt = null; });
        showToast(t.toast_install_success);
    } else if (isIOS()) {
        showToast(t.toast_ios, 6000);
    } else {
        showToast(t.toast_manual, 6000);
    }
}

async function forceUpdate() {
    showToast(translations[currentLang].toast_update);
    try {
        if ('serviceWorker' in navigator) {
            const regs = await navigator.serviceWorker.getRegistrations();
            await Promise.all(regs.map(r => r.unregister()));
        }
        if (window.caches) {
            const keys = await caches.keys();
            await Promise.all(keys.map(k => caches.delete(k)));
        }
    } catch (e) {}
    setTimeout(() => location.reload(true), 800);
}

/* ================= INIT ================= */
document.addEventListener('DOMContentLoaded', () => {
    setTheme(currentTheme);
    translatePage();

    // شاشة البداية
    setTimeout(() => {
        const intro = $('intro-screen');
        intro.classList.add('hide');
        setTimeout(() => { intro.style.display = 'none'; }, 700);
    }, 1800);

    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('sw.js').catch(() => {});
    }
});
