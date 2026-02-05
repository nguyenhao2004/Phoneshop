// Dữ liệu dịch thuật
const trackingTranslations = {
    vi: {
        nav_home: "Trang chủ", nav_products: "Sản phẩm", nav_promos: "Khuyến mãi", nav_services: "Dịch vụ",
        tracking_title: "Tra cứu đơn hàng",
        tracking_desc: "Nhập mã đơn hàng của bạn để kiểm tra tình trạng vận chuyển.",
        input_placeholder: "Ví dụ: #ORD-123456",
        btn_track: "Tra cứu",
        result_title: "Thông tin đơn hàng",
        order_id: "Mã đơn hàng",
        order_date: "Ngày đặt",
        customer_name: "Khách hàng",
        order_total: "Tổng tiền",
        items: "Sản phẩm",
        not_found: "Không tìm thấy đơn hàng này. Vui lòng kiểm tra lại mã đơn hàng.",
        status_pending: "Chờ xử lý",
        status_shipping: "Đang giao hàng",
        status_delivered: "Đã giao hàng",
        footer_desc: "Hệ thống bán lẻ điện thoại, máy tính bảng, laptop chính hãng với giá tốt nhất và dịch vụ chuyên nghiệp.",
        footer_about: "Về chúng tôi",
        footer_about_us: "Giới thiệu",
        footer_careers: "Tuyển dụng",
        footer_news: "Tin tức",
        footer_support: "Hỗ trợ khách hàng",
        footer_guide: "Hướng dẫn mua hàng",
        footer_warranty: "Chính sách bảo hành",
        footer_privacy: "Chính sách bảo mật",
        footer_tracking: "Tra cứu đơn hàng",
        footer_contact: "Liên hệ",
        footer_address: "123 Đường ABC, TP.HCM"
    },
    en: {
        nav_home: "Home", nav_products: "Products", nav_promos: "Promotions", nav_services: "Services",
        tracking_title: "Order Tracking",
        tracking_desc: "Enter your order ID to check shipping status.",
        input_placeholder: "Ex: #ORD-123456",
        btn_track: "Track",
        result_title: "Order Information",
        order_id: "Order ID",
        order_date: "Order Date",
        customer_name: "Customer",
        order_total: "Total",
        items: "Items",
        not_found: "Order not found. Please check your order ID.",
        status_pending: "Pending",
        status_shipping: "Shipping",
        status_delivered: "Delivered",
        footer_desc: "Genuine retail system for phones, tablets, laptops with the best prices and professional service.",
        footer_about: "About Us",
        footer_about_us: "Introduction",
        footer_careers: "Careers",
        footer_news: "News",
        footer_support: "Customer Support",
        footer_guide: "Shopping Guide",
        footer_warranty: "Warranty Policy",
        footer_privacy: "Privacy Policy",
        footer_tracking: "Order Tracking",
        footer_contact: "Contact",
        footer_address: "123 ABC Street, HCMC"
    },
    zh: {
        nav_home: "首页", nav_products: "产品", nav_promos: "促销", nav_services: "服务",
        tracking_title: "订单查询",
        tracking_desc: "输入您的订单号以检查运输状态。",
        input_placeholder: "例如：#ORD-123456",
        btn_track: "查询",
        result_title: "订单信息",
        order_id: "订单号",
        order_date: "订购日期",
        customer_name: "客户",
        order_total: "总计",
        items: "产品",
        not_found: "未找到此订单。请检查订单号。",
        status_pending: "待处理",
        status_shipping: "配送中",
        status_delivered: "已送达",
        footer_desc: "正品手机、平板电脑、笔记本电脑零售系统，价格最优，服务专业。",
        footer_about: "关于我们",
        footer_about_us: "介绍",
        footer_careers: "招聘",
        footer_news: "新闻",
        footer_support: "客户支持",
        footer_guide: "购物指南",
        footer_warranty: "保修政策",
        footer_privacy: "隐私政策",
        footer_tracking: "订单查询",
        footer_contact: "联系方式",
        footer_address: "胡志明市 ABC 路 123 号"
    },
    ko: {
        nav_home: "홈", nav_products: "상품", nav_promos: "프로모션", nav_services: "서비스",
        tracking_title: "주문 조회",
        tracking_desc: "배송 상태를 확인하려면 주문 ID를 입력하세요.",
        input_placeholder: "예: #ORD-123456",
        btn_track: "조회",
        result_title: "주문 정보",
        order_id: "주문 ID",
        order_date: "주문 날짜",
        customer_name: "고객",
        order_total: "총계",
        items: "상품",
        not_found: "주문을 찾을 수 없습니다. 주문 ID를 확인해주세요.",
        status_pending: "처리 대기 중",
        status_shipping: "배송 중",
        status_delivered: "배송 완료",
        footer_desc: "최고의 가격과 전문적인 서비스를 제공하는 정품 휴대폰, 태블릿, 노트북 소매 시스템.",
        footer_about: "회사 소개",
        footer_about_us: "소개",
        footer_careers: "채용",
        footer_news: "뉴스",
        footer_support: "고객 지원",
        footer_guide: "쇼핑 가이드",
        footer_warranty: "보증 정책",
        footer_privacy: "개인 정보 보호 정책",
        footer_tracking: "주문 조회",
        footer_contact: "연락처",
        footer_address: "호치민시 ABC 거리 123"
    },
    ja: {
        nav_home: "ホーム", nav_products: "商品", nav_promos: "プロモーション", nav_services: "サービス",
        tracking_title: "注文追跡",
        tracking_desc: "配送状況を確認するには注文IDを入力してください。",
        input_placeholder: "例：#ORD-123456",
        btn_track: "追跡",
        result_title: "注文情報",
        order_id: "注文ID",
        order_date: "注文日",
        customer_name: "顧客",
        order_total: "合計",
        items: "商品",
        not_found: "注文が見つかりません。注文IDを確認してください。",
        status_pending: "処理待ち",
        status_shipping: "配送中",
        status_delivered: "配達済み",
        footer_desc: "最高の価格とプロフェッショナルなサービスを提供する、正規の携帯電話、タブレット、ラップトップの小売システム。",
        footer_about: "私たちについて",
        footer_about_us: "紹介",
        footer_careers: "採用情報",
        footer_news: "ニュース",
        footer_support: "カスタマーサポート",
        footer_guide: "ショッピングガイド",
        footer_warranty: "保証ポリシー",
        footer_privacy: "プライバシーポリシー",
        footer_tracking: "注文追跡",
        footer_contact: "お問い合わせ",
        footer_address: "ホーチミン市 ABC通り 123"
    },
    ru: {
        nav_home: "Главная", nav_products: "Товары", nav_promos: "Акции", nav_services: "Услуги",
        tracking_title: "Отслеживание заказа",
        tracking_desc: "Введите ID заказа, чтобы проверить статус доставки.",
        input_placeholder: "Например: #ORD-123456",
        btn_track: "Отследить",
        result_title: "Информация о заказе",
        order_id: "ID заказа",
        order_date: "Дата заказа",
        customer_name: "Клиент",
        order_total: "Итого",
        items: "Товары",
        not_found: "Заказ не найден. Пожалуйста, проверьте ID заказа.",
        status_pending: "В ожидании",
        status_shipping: "Доставка",
        status_delivered: "Доставлено",
        footer_desc: "Розничная сеть подлинных телефонов, планшетов и ноутбуков с лучшими ценами и профессиональным обслуживанием.",
        footer_about: "О нас",
        footer_about_us: "Введение",
        footer_careers: "Карьера",
        footer_news: "Новости",
        footer_support: "Поддержка клиентов",
        footer_guide: "Руководство по покупке",
        footer_warranty: "Гарантийная политика",
        footer_privacy: "Политика конфиденциальности",
        footer_tracking: "Отслеживание заказа",
        footer_contact: "Контакты",
        footer_address: "Улица ABC, 123, Хошимин"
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
    return (trackingTranslations[lang] && trackingTranslations[lang][key]) ? trackingTranslations[lang][key] : (trackingTranslations['vi'][key] || key);
}

function setLanguage(lang) {
    if (!lang) lang = localStorage.getItem('shop_language') || 'vi';
    localStorage.setItem('shop_language', lang);

    const data = trackingTranslations[lang];
    if (!data) return;

    document.querySelectorAll('[data-lang]').forEach(el => {
        const key = el.getAttribute('data-lang');
        if (data[key]) {
            el.innerText = data[key];
        }
    });

    document.querySelectorAll('[data-lang-placeholder]').forEach(el => {
        const key = el.getAttribute('data-lang-placeholder');
        if (data[key]) {
            el.placeholder = data[key];
        }
    });
    
    const langDropdown = document.getElementById('lang-dropdown');
    if (langDropdown) langDropdown.classList.add('hidden');
}

function initTheme() {
    const themeToggleBtn = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;

    if (localStorage.getItem('shop_theme') === 'dark') {
        htmlElement.classList.add('dark');
        if(themeToggleBtn) {
             const icon = themeToggleBtn.querySelector('i');
             icon.classList.remove('fa-moon');
             icon.classList.add('fa-sun');
        }
    }

    if(themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            htmlElement.classList.toggle('dark');
            const isDark = htmlElement.classList.contains('dark');
            localStorage.setItem('shop_theme', isDark ? 'dark' : 'light');
            
            const icon = themeToggleBtn.querySelector('i');
            if (isDark) {
                icon.classList.remove('fa-moon');
                icon.classList.add('fa-sun');
            } else {
                icon.classList.remove('fa-sun');
                icon.classList.add('fa-moon');
            }
        });
    }
}

function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('shop_cart')) || [];
    const total = cart.reduce((sum, item) => sum + item.quantity, 0);
    const badges = document.querySelectorAll('.fa-cart-shopping + span');
    badges.forEach(b => {
        b.innerText = total;
        if (total > 0) b.classList.remove('hidden'); else b.classList.add('hidden');
    });
}

function handleTracking() {
    const input = document.getElementById('tracking-input');
    const resultDiv = document.getElementById('tracking-result');
    const errorDiv = document.getElementById('tracking-error');
    const orderId = input.value.trim();

    if (!orderId) {
        alert("Vui lòng nhập mã đơn hàng!");
        return;
    }

    // Tìm trong localStorage (đơn hàng thực và đơn hàng mẫu)
    const realOrders = JSON.parse(localStorage.getItem('shop_orders')) || [];
    const mockOrders = JSON.parse(localStorage.getItem('shop_mock_orders')) || [];
    const allOrders = [...realOrders, ...mockOrders];

    const order = allOrders.find(o => o.id === orderId);

    if (order) {
        errorDiv.classList.add('hidden');
        resultDiv.classList.remove('hidden');

        // Fill data
        document.getElementById('res-id').innerText = order.id;
        document.getElementById('res-date').innerText = new Date(order.date).toLocaleDateString();
        document.getElementById('res-customer').innerText = order.customer ? (order.customer.fullname || order.customer) : 'N/A';
        document.getElementById('res-total').innerText = formatCurrency(order.total);
        
        // Status
        const statusEl = document.getElementById('res-status');
        const statusKey = `status_${order.status}`;
        statusEl.innerText = getTrans(statusKey);
        
        if (order.status === 'pending') statusEl.className = 'px-3 py-1 rounded-full text-xs font-bold bg-yellow-100 text-yellow-800';
        else if (order.status === 'shipping') statusEl.className = 'px-3 py-1 rounded-full text-xs font-bold bg-blue-100 text-blue-800';
        else if (order.status === 'delivered') statusEl.className = 'px-3 py-1 rounded-full text-xs font-bold bg-green-100 text-green-800';

        // Items
        const itemsDiv = document.getElementById('res-items');
        itemsDiv.innerHTML = '';
        order.items.forEach(item => {
            itemsDiv.innerHTML += `
                <div class="flex items-center justify-between bg-gray-50 dark:bg-gray-700/50 p-3 rounded-lg">
                    <div class="flex items-center">
                        <img src="${item.image}" class="w-12 h-12 object-cover rounded border border-gray-200 dark:border-gray-600 mr-3">
                        <div>
                            <p class="text-sm font-medium text-gray-800 dark:text-white">${item.name}</p>
                            <p class="text-xs text-gray-500 dark:text-gray-400">x${item.quantity}</p>
                        </div>
                    </div>
                    <span class="text-sm font-medium text-gray-800 dark:text-white">${formatCurrency(item.price * item.quantity)}</span>
                </div>
            `;
        });

    } else {
        resultDiv.classList.add('hidden');
        errorDiv.classList.remove('hidden');
    }
}

document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    
    const savedLang = localStorage.getItem('shop_language') || 'vi';
    setLanguage(savedLang);
    
    updateCartCount();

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
