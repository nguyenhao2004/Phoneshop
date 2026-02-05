const historyTranslations = {
    vi: {
        page_title: "Lịch sử đơn hàng",
        back_home: "Trang chủ",
        no_orders: "Bạn chưa có đơn hàng nào.",
        shop_now: "Mua sắm ngay",
        order_id: "Mã đơn hàng",
        date: "Ngày đặt",
        total: "Tổng tiền",
        status: "Trạng thái",
        items: "Sản phẩm",
        status_pending: "Chờ xử lý",
        status_shipping: "Đang giao hàng",
        status_delivered: "Đã giao hàng",
        payment_cod: "Thanh toán khi nhận hàng",
        payment_banking: "Chuyển khoản",
        payment_ewallet: "Ví điện tử"
    },
    en: {
        page_title: "Order History",
        back_home: "Home",
        no_orders: "You have no orders yet.",
        shop_now: "Shop Now",
        order_id: "Order ID",
        date: "Date",
        total: "Total",
        status: "Status",
        items: "Items",
        status_pending: "Pending",
        status_shipping: "Shipping",
        status_delivered: "Delivered",
        payment_cod: "COD",
        payment_banking: "Banking",
        payment_ewallet: "E-Wallet"
    },
    zh: {
        page_title: "订单历史",
        back_home: "首页",
        no_orders: "您还没有订单。",
        shop_now: "立即购物",
        order_id: "订单号",
        date: "日期",
        total: "总计",
        status: "状态",
        items: "商品",
        status_pending: "待处理",
        status_shipping: "配送中",
        status_delivered: "已送达",
        payment_cod: "货到付款",
        payment_banking: "银行转账",
        payment_ewallet: "电子钱包"
    }
    // Add other languages (ko, ja, ru) if needed...
};

// Cấu hình tiền tệ (Copy từ các file khác để đồng bộ)
const currencyConfig = {
    vi: { rate: 1, code: 'VND', locale: 'vi-VN' },
    en: { rate: 0.000041, code: 'USD', locale: 'en-US' },
    zh: { rate: 0.00029, code: 'CNY', locale: 'zh-CN' },
    ko: { rate: 0.054, code: 'KRW', locale: 'ko-KR' },
    ja: { rate: 0.0060, code: 'JPY', locale: 'ja-JP' },
    ru: { rate: 0.0037, code: 'RUB', locale: 'ru-RU' }
};

// Dữ liệu dịch màu sắc
const colorTranslations = {
    vi: { "Titan Xanh": "Titan Xanh", "Titan Tự Nhiên": "Titan Tự Nhiên", "Xám Titan": "Xám Titan", "Đen Titan": "Đen Titan", "Midnight": "Midnight", "Starlight": "Starlight", "Hồng": "Hồng", "Mặc định": "Mặc định" },
    en: { "Titan Xanh": "Blue Titanium", "Titan Tự Nhiên": "Natural Titanium", "Xám Titan": "Titanium Gray", "Đen Titan": "Titanium Black", "Midnight": "Midnight", "Starlight": "Starlight", "Hồng": "Pink", "Mặc định": "Default" },
    zh: { "Titan Xanh": "蓝色钛金属", "Titan Tự Nhiên": "原色钛金属", "Xám Titan": "灰色钛金属", "Đen Titan": "黑色钛金属", "Midnight": "午夜色", "Starlight": "星光色", "Hồng": "粉色", "Mặc định": "默认" },
    ko: { "Titan Xanh": "블루 티타늄", "Titan Tự Nhiên": "내추럴 티타늄", "Xám Titan": "티타늄 그레이", "Đen Titan": "티타늄 블랙", "Midnight": "미드나이트", "Starlight": "스타라이트", "Hồng": "핑크", "Mặc định": "기본" },
    ja: { "Titan Xanh": "ブルーチタン", "Titan Tự Nhiên": "ナチュラルチタン", "Xám Titan": "チタングレー", "Đen Titan": "チタンブラック", "Midnight": "ミッドナイト", "Starlight": "スターライト", "Hồng": "ピンク", "Mặc định": "デフォルト" },
    ru: { "Titan Xanh": "Синий титан", "Titan Tự Nhiên": "Натуральный титан", "Xám Titan": "Серый титан", "Đen Titan": "Черный титан", "Midnight": "Полночь", "Starlight": "Звездный свет", "Hồng": "Розовый", "Mặc định": "По умолчанию" }
};

function formatCurrency(amount) {
    const lang = localStorage.getItem('shop_language') || 'vi';
    const config = currencyConfig[lang] || currencyConfig.vi;
    return new Intl.NumberFormat(config.locale, { style: 'currency', currency: config.code }).format(amount * config.rate);
}

function getColorTrans(text) {
    const lang = localStorage.getItem('shop_language') || 'vi';
    return (colorTranslations[lang] && colorTranslations[lang][text]) ? colorTranslations[lang][text] : text;
}

function getTrans(key) {
    const lang = localStorage.getItem('shop_language') || 'vi';
    return (historyTranslations[lang] && historyTranslations[lang][key]) ? historyTranslations[lang][key] : (historyTranslations['vi'][key] || key);
}

function setLanguage() {
    const lang = localStorage.getItem('shop_language') || 'vi';
    const langData = historyTranslations[lang];
    if (!langData) return;

    document.querySelectorAll('[data-lang]').forEach(el => {
        const key = el.getAttribute('data-lang');
        if (langData[key]) {
            el.innerText = langData[key];
        }
    });
}

function renderOrders() {
    const container = document.getElementById('orders-container');
    const emptyMsg = document.getElementById('empty-orders');
    const orders = JSON.parse(localStorage.getItem('shop_orders')) || [];

    if (orders.length === 0) {
        container.classList.add('hidden');
        emptyMsg.classList.remove('hidden');
        return;
    }

    container.innerHTML = '';
    orders.forEach(order => {
        const date = new Date(order.date).toLocaleString();
        const statusKey = `status_${order.status}`;
        const paymentKey = `payment_${order.customer.paymentMethod}`;
        
        let itemsHtml = '';
        order.items.forEach(item => {
            itemsHtml += `
                <div class="flex items-center py-3 border-b border-gray-100 dark:border-gray-700 last:border-0">
                    <img src="${item.image}" class="w-16 h-16 object-cover rounded-md border border-gray-200 dark:border-gray-600 mr-4">
                    <div class="flex-1">
                        <h4 class="text-sm font-medium text-gray-800 dark:text-white">${item.name}</h4>
                        <p class="text-xs text-gray-500 dark:text-gray-400">${getColorTrans(item.color)} | x${item.quantity}</p>
                    </div>
                    <span class="text-sm font-medium text-gray-800 dark:text-white">${formatCurrency(item.price * item.quantity)}</span>
                </div>
            `;
        });

        const card = document.createElement('div');
        card.className = 'bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden';
        card.innerHTML = `
            <div class="bg-gray-50 dark:bg-gray-700/50 px-6 py-4 border-b border-gray-200 dark:border-gray-700 flex flex-col md:flex-row justify-between md:items-center gap-2">
                <div>
                    <span class="font-bold text-gray-800 dark:text-white mr-2">${order.id}</span>
                    <span class="text-xs text-gray-500 dark:text-gray-400">${date}</span>
                </div>
                <div class="flex items-center gap-3">
                    <span class="px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                        ${getTrans(statusKey)}
                    </span>
                    <span class="text-xs text-gray-500 dark:text-gray-400 border border-gray-200 dark:border-gray-600 px-2 py-1 rounded">
                        ${getTrans(paymentKey)}
                    </span>
                </div>
            </div>
            <div class="p-6">
                <div class="mb-4">
                    ${itemsHtml}
                </div>
                <div class="flex justify-end items-center pt-4 border-t border-gray-200 dark:border-gray-700 border-dashed">
                    <span class="text-gray-600 dark:text-gray-400 mr-3 text-sm">${getTrans('total')}:</span>
                    <span class="text-xl font-bold text-blue-600">${formatCurrency(order.total)}</span>
                </div>
            </div>
        `;
        container.appendChild(card);
    });
}

function initTheme() {
    // Logic theme giống các file khác
    if (localStorage.getItem('shop_theme') === 'dark') {
        document.documentElement.classList.add('dark');
    }
}

// Init
initTheme();
setLanguage();
renderOrders();