// Dữ liệu dịch thuật
const guideTranslations = {
    vi: {
        nav_home: "Trang chủ", nav_products: "Sản phẩm", nav_promos: "Khuyến mãi", nav_services: "Dịch vụ",
        guide_title: "Hướng dẫn mua hàng",
        step1_title: "Tìm kiếm sản phẩm",
        step1_desc: "Sử dụng thanh tìm kiếm hoặc duyệt qua các danh mục để tìm sản phẩm bạn mong muốn. Bạn có thể lọc theo giá, thương hiệu để tìm nhanh hơn.",
        step2_title: "Thêm vào giỏ hàng",
        step2_desc: "Tại trang chi tiết sản phẩm, chọn màu sắc, số lượng và nhấn nút \"Thêm vào giỏ\" để tiếp tục mua sắm hoặc \"Mua ngay\" để thanh toán.",
        step3_title: "Kiểm tra giỏ hàng",
        step3_desc: "Kiểm tra lại các sản phẩm trong giỏ hàng. Tại đây bạn có thể điều chỉnh số lượng hoặc xóa sản phẩm. Nhập mã giảm giá (nếu có).",
        step4_title: "Thanh toán & Giao hàng",
        step4_desc: "Điền đầy đủ thông tin giao hàng, chọn phương thức thanh toán (COD, Chuyển khoản, Ví điện tử) và hoàn tất đơn hàng.",
        start_shopping: "Bắt đầu mua sắm ngay",
        footer_desc: "Hệ thống bán lẻ điện thoại, máy tính bảng, laptop chính hãng với giá tốt nhất và dịch vụ chuyên nghiệp.",
        footer_about: "Về chúng tôi",
        footer_about_us: "Giới thiệu",
        footer_careers: "Tuyển dụng",
        footer_news: "Tin tức",
        footer_support: "Hỗ trợ khách hàng",
        footer_guide: "Hướng dẫn mua hàng",
        footer_warranty: "Chính sách bảo hành",
        footer_tracking: "Tra cứu đơn hàng",
        footer_contact: "Liên hệ",
        footer_address: "123 Đường ABC, TP.HCM"
    },
    en: {
        nav_home: "Home", nav_products: "Products", nav_promos: "Promotions", nav_services: "Services",
        guide_title: "Shopping Guide",
        step1_title: "Search for Products",
        step1_desc: "Use the search bar or browse categories to find your desired product. You can filter by price, brand for faster results.",
        step2_title: "Add to Cart",
        step2_desc: "On the product detail page, select color, quantity and click \"Add to Cart\" to continue shopping or \"Buy Now\" to checkout.",
        step3_title: "Check Your Cart",
        step3_desc: "Review items in your cart. Here you can adjust quantities or remove items. Enter discount code (if any).",
        step4_title: "Payment & Delivery",
        step4_desc: "Fill in delivery information, select payment method (COD, Bank Transfer, E-Wallet) and complete the order.",
        start_shopping: "Start Shopping Now",
        footer_desc: "Genuine retail system for phones, tablets, laptops with the best prices and professional service.",
        footer_about: "About Us",
        footer_about_us: "Introduction",
        footer_careers: "Careers",
        footer_news: "News",
        footer_support: "Customer Support",
        footer_guide: "Shopping Guide",
        footer_warranty: "Warranty Policy",
        footer_tracking: "Order Tracking",
        footer_contact: "Contact",
        footer_address: "123 ABC Street, HCMC"
    },
    zh: {
        nav_home: "首页", nav_products: "产品", nav_promos: "促销", nav_services: "服务",
        guide_title: "购物指南",
        step1_title: "搜索产品",
        step1_desc: "使用搜索栏或浏览分类以查找您想要的产品。您可以按价格、品牌筛选以更快找到。",
        step2_title: "加入购物车",
        step2_desc: "在产品详情页，选择颜色、数量并点击“加入购物车”继续购物或“立即购买”进行结算。",
        step3_title: "检查购物车",
        step3_desc: "检查购物车中的商品。在这里您可以调整数量或删除商品。输入优惠码（如有）。",
        step4_title: "支付与配送",
        step4_desc: "填写配送信息，选择支付方式（货到付款、银行转账、电子钱包）并完成订单。",
        start_shopping: "立即开始购物",
        footer_desc: "正品手机、平板电脑、笔记本电脑零售系统，价格最优，服务专业。",
        footer_about: "关于我们",
        footer_about_us: "介绍",
        footer_careers: "招聘",
        footer_news: "新闻",
        footer_support: "客户支持",
        footer_guide: "购物指南",
        footer_warranty: "保修政策",
        footer_tracking: "订单查询",
        footer_contact: "联系方式",
        footer_address: "胡志明市 ABC 路 123 号"
    },
    ko: {
        nav_home: "홈", nav_products: "상품", nav_promos: "프로모션", nav_services: "서비스",
        guide_title: "쇼핑 가이드",
        step1_title: "상품 검색",
        step1_desc: "검색창을 사용하거나 카테고리를 탐색하여 원하는 상품을 찾으세요. 가격, 브랜드별로 필터링하여 더 빠르게 찾을 수 있습니다.",
        step2_title: "장바구니 담기",
        step2_desc: "상품 상세 페이지에서 색상, 수량을 선택하고 \"장바구니 담기\"를 클릭하여 쇼핑을 계속하거나 \"지금 구매\"를 클릭하여 결제하세요.",
        step3_title: "장바구니 확인",
        step3_desc: "장바구니에 있는 상품을 확인하세요. 여기서 수량을 조정하거나 상품을 삭제할 수 있습니다. 할인 코드를 입력하세요(있는 경우).",
        step4_title: "결제 및 배송",
        step4_desc: "배송 정보를 입력하고 결제 방법(COD, 계좌 이체, 전자 지갑)을 선택한 후 주문을 완료하세요.",
        start_shopping: "지금 쇼핑 시작하기",
        footer_desc: "최고의 가격과 전문적인 서비스를 제공하는 정품 휴대폰, 태블릿, 노트북 소매 시스템.",
        footer_about: "회사 소개",
        footer_about_us: "소개",
        footer_careers: "채용",
        footer_news: "뉴스",
        footer_support: "고객 지원",
        footer_guide: "쇼핑 가이드",
        footer_warranty: "보증 정책",
        footer_tracking: "주문 조회",
        footer_contact: "연락처",
        footer_address: "호치민시 ABC 거리 123"
    },
    ja: {
        nav_home: "ホーム", nav_products: "商品", nav_promos: "プロモーション", nav_services: "サービス",
        guide_title: "ショッピングガイド",
        step1_title: "商品を検索",
        step1_desc: "検索バーを使用するか、カテゴリを閲覧して希望の商品を見つけます。価格やブランドでフィルタリングして素早く見つけることができます。",
        step2_title: "カートに追加",
        step2_desc: "商品詳細ページで色、数量を選択し、「カートに追加」をクリックして買い物を続けるか、「今すぐ購入」をクリックして支払います。",
        step3_title: "カートを確認",
        step3_desc: "カート内の商品を確認します。ここで数量を調整したり、商品を削除したりできます。割引コードを入力します（ある場合）。",
        step4_title: "支払いと配送",
        step4_desc: "配送情報を入力し、支払い方法（代金引換、銀行振込、電子ウォレット）を選択して注文を完了します。",
        start_shopping: "今すぐショッピングを開始",
        footer_desc: "最高の価格とプロフェッショナルなサービスを提供する、正規の携帯電話、タブレット、ラップトップの小売システム。",
        footer_about: "私たちについて",
        footer_about_us: "紹介",
        footer_careers: "採用情報",
        footer_news: "ニュース",
        footer_support: "カスタマーサポート",
        footer_guide: "ショッピングガイド",
        footer_warranty: "保証ポリシー",
        footer_tracking: "注文追跡",
        footer_contact: "お問い合わせ",
        footer_address: "ホーチミン市 ABC通り 123"
    },
    ru: {
        nav_home: "Главная", nav_products: "Товары", nav_promos: "Акции", nav_services: "Услуги",
        guide_title: "Руководство по покупке",
        step1_title: "Поиск товаров",
        step1_desc: "Используйте строку поиска или просматривайте категории, чтобы найти нужный товар. Вы можете фильтровать по цене и бренду для быстрого поиска.",
        step2_title: "Добавить в корзину",
        step2_desc: "На странице товара выберите цвет, количество и нажмите «В корзину», чтобы продолжить покупки, или «Купить сейчас», чтобы оформить заказ.",
        step3_title: "Проверка корзины",
        step3_desc: "Проверьте товары в корзине. Здесь вы можете изменить количество или удалить товары. Введите код скидки (если есть).",
        step4_title: "Оплата и доставка",
        step4_desc: "Заполните информацию о доставке, выберите способ оплаты (COD, банковский перевод, электронный кошелек) и завершите заказ.",
        start_shopping: "Начать покупки",
        footer_desc: "Розничная сеть подлинных телефонов, планшетов и ноутбуков с лучшими ценами и профессиональным обслуживанием.",
        footer_about: "О нас",
        footer_about_us: "Введение",
        footer_careers: "Карьера",
        footer_news: "Новости",
        footer_support: "Поддержка клиентов",
        footer_guide: "Руководство по покупке",
        footer_warranty: "Гарантийная политика",
        footer_tracking: "Отслеживание заказа",
        footer_contact: "Контакты",
        footer_address: "Улица ABC, 123, Хошимин"
    }
};

function setLanguage(lang) {
    if (!lang) lang = localStorage.getItem('shop_language') || 'vi';
    localStorage.setItem('shop_language', lang);

    const data = guideTranslations[lang];
    if (!data) return;

    document.querySelectorAll('[data-lang]').forEach(el => {
        const key = el.getAttribute('data-lang');
        if (data[key]) {
            el.innerText = data[key];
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
