// Dữ liệu dịch thuật
const promoTranslations = {
    vi: {
        nav_home: "Trang chủ", nav_products: "Sản phẩm", nav_promos: "Khuyến mãi", nav_services: "Dịch vụ",
        promo_title: "Săn Deal Hot - Nhận Quà Khủng",
        promo_desc: "Tổng hợp các chương trình khuyến mãi, mã giảm giá và Flash Sale đang diễn ra.",
        flash_sale: "Flash Sale Đang Diễn Ra",
        ending_in: "Kết thúc trong:",
        voucher_list: "Kho Mã Giảm Giá",
        no_vouchers: "Hiện chưa có mã giảm giá nào.",
        copy: "Sao chép",
        copied: "Đã chép",
        use_now: "Dùng ngay",
        exp: "HSD",
        discount: "Giảm",
        min_order: "Đơn tối thiểu",
        sold: "Đã bán",
        original_price: "Giá gốc",
        sale_price: "Giá sale",
        "Giảm giá mùa hè": "Giảm giá mùa hè", "Miễn phí vận chuyển": "Miễn phí vận chuyển",
        apply_all: "Áp dụng cho tất cả đơn hàng."
    },
    en: {
        nav_home: "Home", nav_products: "Products", nav_promos: "Promotions", nav_services: "Services",
        promo_title: "Hot Deals - Big Rewards",
        promo_desc: "Collection of ongoing promotions, discount codes and Flash Sales.",
        flash_sale: "Ongoing Flash Sale",
        ending_in: "Ending in:",
        voucher_list: "Voucher Warehouse",
        no_vouchers: "No vouchers available.",
        copy: "Copy",
        copied: "Copied",
        use_now: "Use Now",
        exp: "Exp",
        discount: "Off",
        min_order: "Min order",
        sold: "Sold",
        original_price: "Original",
        sale_price: "Sale",
        "Giảm giá mùa hè": "Summer Sale", "Miễn phí vận chuyển": "Free Shipping",
        apply_all: "Applies to all orders."
    },
    zh: {
        nav_home: "首页", nav_products: "产品", nav_promos: "促销", nav_services: "服务",
        promo_title: "热门优惠 - 丰厚奖励",
        promo_desc: "汇集正在进行的促销活动、折扣代码和限时抢购。",
        flash_sale: "正在进行的限时抢购",
        ending_in: "距离结束：",
        voucher_list: "优惠券仓库",
        no_vouchers: "暂无可用优惠券。",
        copy: "复制",
        copied: "已复制",
        use_now: "立即使用",
        exp: "有效期",
        discount: "减",
        min_order: "最低订单",
        sold: "已售",
        original_price: "原价",
        sale_price: "特价",
        "Giảm giá mùa hè": "夏季特卖", "Miễn phí vận chuyển": "免费送货",
        apply_all: "适用于所有订单。"
    },
    ko: {
        nav_home: "홈", nav_products: "상품", nav_promos: "프로모션", nav_services: "서비스",
        promo_title: "핫 딜 - 큰 보상",
        promo_desc: "진행 중인 프로모션, 할인 코드 및 플래시 세일 모음.",
        flash_sale: "진행 중인 플래시 세일",
        ending_in: "종료까지:",
        voucher_list: "바우처 보관함",
        no_vouchers: "사용 가능한 바우처가 없습니다.",
        copy: "복사",
        copied: "복사됨",
        use_now: "지금 사용",
        exp: "만료",
        discount: "할인",
        min_order: "최소 주문",
        sold: "판매됨",
        original_price: "원래 가격",
        sale_price: "할인가",
        "Giảm giá mùa hè": "여름 세일", "Miễn phí vận chuyển": "무료 배송",
        apply_all: "모든 주문에 적용됩니다."
    },
    ja: {
        nav_home: "ホーム", nav_products: "商品", nav_promos: "プロモーション", nav_services: "サービス",
        promo_title: "ホットディール - 大きな報酬",
        promo_desc: "進行中のプロモーション、割引コード、フラッシュセールのコレクション。",
        flash_sale: "開催中のフラッシュセール",
        ending_in: "終了まで：",
        voucher_list: "クーポン倉庫",
        no_vouchers: "利用可能なクーポンはありません。",
        copy: "コピー",
        copied: "コピーしました",
        use_now: "今すぐ使用",
        exp: "有効期限",
        discount: "オフ",
        min_order: "最低注文",
        sold: "販売済み",
        original_price: "通常価格",
        sale_price: "セール価格",
        "Giảm giá mùa hè": "サマーセール", "Miễn phí vận chuyển": "送料無料",
        apply_all: "すべての注文に適用されます。"
    },
    ru: {
        nav_home: "Главная", nav_products: "Товары", nav_promos: "Акции", nav_services: "Услуги",
        promo_title: "Горячие предложения - Большие награды",
        promo_desc: "Сборник текущих акций, скидочных кодов и флэш-распродаж.",
        flash_sale: "Текущая флэш-распродажа",
        ending_in: "До конца:",
        voucher_list: "Склад купонов",
        no_vouchers: "Нет доступных купонов.",
        copy: "Копировать",
        copied: "Скопировано",
        use_now: "Использовать сейчас",
        exp: "Срок",
        discount: "Скидка",
        min_order: "Мин. заказ",
        sold: "Продано",
        original_price: "Оригинал",
        sale_price: "Распродажа",
        "Giảm giá mùa hè": "Летняя распродажа", "Miễn phí vận chuyển": "Бесплатная доставка",
        apply_all: "Применяется ко всем заказам."
    }
};

// Cấu hình tiền tệ
const currencyConfig = {
    vi: { rate: 1, code: 'VND', locale: 'vi-VN' },
    en: { rate: 0.000041, code: 'USD', locale: 'en-US' },
    zh: { rate: 0.00029, code: 'CNY', locale: 'zh-CN' },
    ko: { rate: 0.054, code: 'KRW', locale: 'ko-KR' },
    ja: { rate: 0.0060, code: 'JPY', locale: 'ja-JP' },
    ru: { rate: 0.0037, code: 'RUB', locale: 'ru-RU' }
};

function formatCurrency(amount) {
    const lang = localStorage.getItem('shop_language') || 'vi';
    const config = currencyConfig[lang] || currencyConfig.vi;
    return new Intl.NumberFormat(config.locale, { style: 'currency', currency: config.code }).format(amount * config.rate);
}

function getTrans(key) {
    const lang = localStorage.getItem('shop_language') || 'vi';
    return (promoTranslations[lang] && promoTranslations[lang][key]) ? promoTranslations[lang][key] : (promoTranslations['vi'][key] || key);
}

document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    setLanguage();
    updateCartCount();
    
    renderVouchers();
    renderFlashSales();

    // Dropdown ngôn ngữ
    const langBtn = document.getElementById('lang-btn');
    const langDropdown = document.getElementById('lang-dropdown');
    if(langBtn && langDropdown) {
        langBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            langDropdown.classList.toggle('hidden');
        });
        document.addEventListener('click', (e) => {
            if (!langBtn.contains(e.target) && !langDropdown.contains(e.target)) langDropdown.classList.add('hidden');
        });
    }
});

// --- Voucher Logic ---
function renderVouchers() {
    const container = document.getElementById('voucher-list');
    const emptyMsg = document.getElementById('empty-vouchers');
    
    // Lấy voucher từ localStorage (do Admin tạo)
    let vouchers = [];
    try {
        vouchers = JSON.parse(localStorage.getItem('shop_vouchers')) || [];
    } catch (e) { vouchers = []; }

    // Lọc voucher công khai và còn hạn
    const now = new Date();
    const activeVouchers = vouchers.filter(v => {
        const endDate = new Date(v.endDate || v.end);
        endDate.setHours(23, 59, 59, 999); // Tính đến hết ngày
        return v.active && 
        (v.scope === 'public' || !v.scope) && 
        (v.quantity > 0 || v.qty > 0) && 
        endDate >= now;
    });

    if (activeVouchers.length === 0) {
        container.classList.add('hidden');
        emptyMsg.classList.remove('hidden');
        return;
    }

    container.innerHTML = '';
    activeVouchers.forEach(v => {
        const lang = localStorage.getItem('shop_language') || 'vi';
        const config = currencyConfig[lang] || currencyConfig.vi;
        const discountText = v.type === 'percent' ? `${v.value}%` : formatCurrency(v.value);
        const expDate = new Date(v.endDate || v.end).toLocaleDateString(config.locale);

        const div = document.createElement('div');
        div.className = 'bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden flex flex-col relative group hover:shadow-md transition-shadow';
        div.innerHTML = `
            <div class="bg-gradient-to-r from-blue-500 to-blue-600 p-4 text-white text-center relative overflow-hidden">
                <div class="absolute -left-2 top-1/2 -translate-y-1/2 w-4 h-4 bg-gray-50 dark:bg-gray-900 rounded-full"></div>
                <div class="absolute -right-2 top-1/2 -translate-y-1/2 w-4 h-4 bg-gray-50 dark:bg-gray-900 rounded-full"></div>
                <h3 class="text-2xl font-bold"></h3>
                <p class="text-sm opacity-90">${getTrans(v.name)}</p>
            </div>
            <div class="p-4 flex-1 flex flex-col">
                <div class="flex justify-between items-center mb-2">
                    <span class="font-mono font-bold text-gray-800 dark:text-white bg-gray-100 dark:bg-gray-700 px-2 py-1 rounded border border-dashed border-gray-300 dark:border-gray-600">${v.code}</span>
                    <span class="text-xs text-gray-500 dark:text-gray-400">${getTrans('exp')}: ${expDate}</span>
                </div>
                <p class="text-xs text-gray-500 dark:text-gray-400 mb-4 flex-1">${getTrans('apply_all')}</p>
                <button onclick="copyCode('${v.code}', this)" class="w-full py-2 rounded-lg border border-blue-600 text-blue-600 hover:bg-blue-50 dark:hover:bg-gray-700 font-medium transition-colors text-sm">
                    ${getTrans('copy')}
                </button>
            </div>
        `;
        container.appendChild(div);
    });
}

function copyCode(code, btn) {
    navigator.clipboard.writeText(code).then(() => {
        const originalText = btn.innerText;
        btn.innerText = getTrans('copied');
        btn.classList.add('bg-green-50', 'text-green-600', 'border-green-600');
        btn.classList.remove('text-blue-600', 'border-blue-600');
        
        setTimeout(() => {
            btn.innerText = originalText;
            btn.classList.remove('bg-green-50', 'text-green-600', 'border-green-600');
            btn.classList.add('text-blue-600', 'border-blue-600');
        }, 2000);
    });
}

// --- Flash Sale Logic ---
function renderFlashSales() {
    const section = document.getElementById('flash-sale-section');
    const container = document.getElementById('flash-sale-list');
    const timerEl = document.getElementById('countdown-timer');

    let flashSales = JSON.parse(localStorage.getItem('shop_flash_sales')) || [];
    
    // Tìm sự kiện đang diễn ra
    const now = new Date();
    const activeEvent = flashSales.find(fs => 
        fs.active && 
        new Date(fs.start) <= now && 
        new Date(fs.end) > now
    );

    if (!activeEvent || !activeEvent.products || activeEvent.products.length === 0) {
        section.classList.add('hidden');
        return;
    }

    section.classList.remove('hidden');
    container.innerHTML = '';

    // Start Countdown
    startCountdown(new Date(activeEvent.end), timerEl);

    activeEvent.products.forEach(prod => {
        const discountPercent = Math.round(((prod.originalPrice - prod.salePrice) / prod.originalPrice) * 100);
        
        const div = document.createElement('div');
        div.className = 'bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden group cursor-pointer';
        div.onclick = () => window.location.href = `product-detail.html?id=${prod.id}`;
        
        // Giả lập ảnh (vì trong flash sale data có thể không lưu ảnh)
        // Trong thực tế nên join với bảng products để lấy ảnh
        const imgUrl = "https://via.placeholder.com/300?text=Flash+Sale"; 

        div.innerHTML = `
            <div class="relative h-48 bg-gray-100 dark:bg-gray-700 flex items-center justify-center overflow-hidden">
                <img src="" class="h-full w-full object-contain p-4 transition-transform duration-300 group-hover:scale-110">
                <span class="absolute top-2 right-2 bg-red-600 text-white text-xs font-bold px-2 py-1 rounded-md">-%</span>
                <div class="absolute bottom-0 left-0 right-0 bg-red-600/90 text-white text-center text-xs py-1">
                    <i class="fa-solid fa-fire mr-1"></i> Đang bán chạy
                </div>
            </div>
            <div class="p-4">
                <h3 class="font-medium text-gray-800 dark:text-white mb-2 line-clamp-2 h-10">${prod.name}</h3>
                <div class="flex items-end justify-between">
                    <div>
                        <p class="text-red-600 font-bold text-lg">${formatCurrency(prod.salePrice)}</p>
                        <p class="text-gray-400 text-xs line-through">${formatCurrency(prod.originalPrice)}</p>
                    </div>
                    <button class="w-8 h-8 rounded-full bg-red-100 text-red-600 flex items-center justify-center hover:bg-red-600 hover:text-white transition-colors">
                        <i class="fa-solid fa-cart-plus"></i>
                    </button>
                </div>
                <!-- Progress Bar -->
                <div class="mt-3 w-full bg-gray-200 dark:bg-gray-700 rounded-full h-1.5">
                    <div class="bg-red-500 h-1.5 rounded-full" style="width: ${Math.random() * 60 + 20}%"></div>
                </div>
            </div>
        `;
        container.appendChild(div);
    });
}

function startCountdown(endTime, element) {
    const update = () => {
        const now = new Date();
        const diff = endTime - now;

        if (diff <= 0) {
            element.innerText = "00:00:00";
            return;
        }

        const h = Math.floor(diff / (1000 * 60 * 60));
        const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const s = Math.floor((diff % (1000 * 60)) / 1000);

        element.innerText = `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
    };
    update();
    setInterval(update, 1000);
}

// --- Common Functions (Copy from other files) ---
function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('shop_cart')) || [];
    const total = cart.reduce((sum, item) => sum + item.quantity, 0);
    const badges = document.querySelectorAll('.fa-cart-shopping + span');
    badges.forEach(b => {
        b.innerText = total;
        if (total > 0) b.classList.remove('hidden'); else b.classList.add('hidden');
    });
}

function initTheme() {
    if (localStorage.getItem('shop_theme') === 'dark') document.documentElement.classList.add('dark');
    document.getElementById('theme-toggle').addEventListener('click', () => {
        document.documentElement.classList.toggle('dark');
        localStorage.setItem('shop_theme', document.documentElement.classList.contains('dark') ? 'dark' : 'light');
    });
}

function setLanguage(lang) {
    if (!lang) lang = localStorage.getItem('shop_language') || 'vi';
    localStorage.setItem('shop_language', lang);

    const data = promoTranslations[lang];
    if(data) document.querySelectorAll('[data-lang]').forEach(el => { if(data[el.dataset.lang]) el.innerText = data[el.dataset.lang]; });

    // Render lại để cập nhật tiền tệ và ngày tháng
    renderVouchers();
    renderFlashSales();

    const langDropdown = document.getElementById('lang-dropdown');
    if (langDropdown) langDropdown.classList.add('hidden');
}

// --- Real-time Updates ---
window.addEventListener('storage', (e) => {
    if (e.key === 'shop_vouchers') {
        renderVouchers();
    }
    if (e.key === 'shop_flash_sales') {
        renderFlashSales();
    }
});
