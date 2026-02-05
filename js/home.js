// Khai báo biến conversations toàn cục để đồng bộ tin nhắn
// No longer needed as messaging is removed
 
// Dữ liệu dịch thuật cho trang chủ
const translations = {
    vi: {
        search_placeholder: "Tìm kiếm sản phẩm...",
        welcome_title: "Chào mừng đến với Phone Shop",
        welcome_desc: "Khám phá công nghệ đỉnh cao với giá tốt nhất.",
        buy_now: "Mua ngay",
        product_categories: "Danh mục sản phẩm",
        featured_products: "Sản phẩm nổi bật",
        iphone_15: "iPhone 15 Pro Max",
        samsung_s24: "Samsung S24 Ultra",
        nav_home: "Trang chủ",
        nav_products: "Sản phẩm",
        nav_promos: "Khuyến mãi",
        nav_services: "Dịch vụ",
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
        footer_address: "123 Đường ABC, TP.HCM",
        flash_sale_title: "Flash Sale",
        ending_in: "Kết thúc trong",
        hours: "Giờ",
        minutes: "Phút",
        seconds: "Giây",
        view_all: "Xem tất cả",
        logout: "Đăng xuất"
    },
    en: {
        search_placeholder: "Search products...",
        welcome_title: "Welcome to Phone Shop",
        welcome_desc: "Discover top-notch technology at the best prices.",
        buy_now: "Buy Now",
        product_categories: "Product Categories",
        featured_products: "Featured Products",
        iphone_15: "iPhone 15 Pro Max",
        samsung_s24: "Samsung S24 Ultra",
        nav_home: "Home",
        nav_products: "Products",
        nav_promos: "Promotions",
        nav_services: "Services",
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
        footer_address: "123 ABC Street, HCMC",
        flash_sale_title: "Flash Sale",
        ending_in: "Ending in",
        hours: "Hours",
        minutes: "Mins",
        seconds: "Secs",
        view_all: "View All",
        logout: "Logout"
    },
    zh: {
        search_placeholder: "搜索产品...",
        welcome_title: "欢迎来到 Phone Shop",
        welcome_desc: "以最优惠的价格探索顶尖科技。",
        buy_now: "立即购买",
        product_categories: "产品分类",
        featured_products: "特色产品",
        iphone_15: "iPhone 15 Pro Max",
        samsung_s24: "Samsung S24 Ultra",
        nav_home: "首页",
        nav_products: "产品",
        nav_promos: "促销",
        nav_services: "服务",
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
        footer_address: "胡志明市 ABC 路 123 号",
        flash_sale_title: "限时抢购",
        ending_in: "距离结束",
        hours: "小时",
        minutes: "分钟",
        seconds: "秒",
        view_all: "查看全部",
        logout: "退出"
    },
    ko: {
        search_placeholder: "상품 검색...",
        welcome_title: "Phone Shop에 오신 것을 환영합니다",
        welcome_desc: "최고의 기술을 최저가로 만나보세요.",
        buy_now: "지금 구매",
        product_categories: "제품 카테고리",
        featured_products: "추천 상품",
        iphone_15: "iPhone 15 Pro Max",
        samsung_s24: "Samsung S24 Ultra",
        nav_home: "홈",
        nav_products: "상품",
        nav_promos: "프로모션",
        nav_services: "서비스",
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
        footer_address: "호치민시 ABC 거리 123",
        flash_sale_title: "플래시 세일",
        ending_in: "종료까지",
        hours: "시",
        minutes: "분",
        seconds: "초",
        view_all: "모두 보기",
        logout: "로그아웃"
    },
    ja: {
        search_placeholder: "商品を検索...",
        welcome_title: "Phone Shop へようこそ",
        welcome_desc: "最高のテクノロジーを最良の価格で。",
        buy_now: "今すぐ購入",
        product_categories: "商品カテゴリ",
        featured_products: "おすすめ商品",
        iphone_15: "iPhone 15 Pro Max",
        samsung_s24: "Samsung S24 Ultra",
        nav_home: "ホーム",
        nav_products: "商品",
        nav_promos: "プロモーション",
        nav_services: "サービス",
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
        footer_address: "ホーチミン市 ABC通り 123",
        flash_sale_title: "フラッシュセール",
        ending_in: "終了まで",
        hours: "時間",
        minutes: "分",
        seconds: "秒",
        view_all: "すべて見る",
        logout: "ログアウト"
    },
    ru: {
        search_placeholder: "Поиск товаров...",
        welcome_title: "Добро пожаловать в Phone Shop",
        welcome_desc: "Откройте для себя передовые технологии по лучшим ценам.",
        buy_now: "Купить сейчас",
        product_categories: "Категории товаров",
        featured_products: "Рекомендуемые товары",
        iphone_15: "iPhone 15 Pro Max",
        samsung_s24: "Samsung S24 Ultra",
        nav_home: "Главная",
        nav_products: "Товары",
        nav_promos: "Акции",
        nav_services: "Услуги",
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
        footer_address: "Улица ABC, 123, Хошимин",
        flash_sale_title: "Флэш-распродажа",
        ending_in: "До конца",
        hours: "Час",
        minutes: "Мин",
        seconds: "Сек",
        view_all: "Смотреть все",
        logout: "Выйти"
    }
};

// Cấu hình tiền tệ (Tỷ giá tham khảo)
const currencyConfig = {
    vi: { rate: 1, code: 'VND', locale: 'vi-VN' },
    en: { rate: 0.000041, code: 'USD', locale: 'en-US' },
    zh: { rate: 0.00029, code: 'CNY', locale: 'zh-CN' },
    ko: { rate: 0.054, code: 'KRW', locale: 'ko-KR' },
    ja: { rate: 0.0060, code: 'JPY', locale: 'ja-JP' },
    ru: { rate: 0.0037, code: 'RUB', locale: 'ru-RU' }
};

function formatCurrency(amount, lang) {
    const config = currencyConfig[lang] || currencyConfig.vi;
    return new Intl.NumberFormat(config.locale, { style: 'currency', currency: config.code }).format(amount * config.rate);
}

function updatePrices(lang) {
    document.querySelectorAll('[data-price]').forEach(el => {
        const price = parseFloat(el.getAttribute('data-price'));
        if (!isNaN(price)) {
            el.innerText = formatCurrency(price, lang);
        }
    });
}

// Dữ liệu sản phẩm mẫu (Giả lập Database) - sử dụng ảnh trong thư mục img/
const defaultProducts = [
    {
        id: 1,
        name: "iPhone 15 128GB",
        price: 22990000,
        category: "Điện thoại - iPhone",
        image: "img/sanpham/iphone15.webp",
        colors: [
            { name: "Đen", image: "img/sanpham/iphone15.webp" },
            { name: "Trắng", image: "img/sanpham/iphone15.webp" }
        ],
        desc: "iPhone 15 128GB với thiết kế viền mỏng hiện đại, chip A16 Bionic mạnh mẽ và cụm camera kép chụp đêm ấn tượng.",
        specs: "Màn hình: 6.1 inch, Super Retina XDR OLED\nChip: Apple A16 Bionic\nRAM: 6 GB\nDung lượng: 128 GB\nCamera: 48 MP + 12 MP\nPin: 3349 mAh, sạc nhanh 20W"
    },
    {
        id: 2,
        name: "iPhone 17 Pro Max",
        price: 38990000,
        category: "Điện thoại - iPhone",
        image: "img/sanpham/iphone17.webp",
        colors: [
            { name: "Titan Tự Nhiên", image: "img/sanpham/iphone17.webp" },
            { name: "Xanh Đậm", image: "img/sanpham/iphone17.webp" }
        ],
        desc: "iPhone 17 Pro Max cao cấp với khung viền Titan, màn hình ProMotion 120Hz và hệ thống camera AI thế hệ mới.",
        specs: "Màn hình: 6.7 inch, OLED 120Hz\nChip: Apple A19 Pro\nRAM: 8 GB\nDung lượng: 256 GB\nCamera: 50 MP + 12 MP + 12 MP\nPin: 4800 mAh, sạc nhanh 30W"
    },
    {
        id: 3,
        name: "OPPO A18",
        price: 4290000,
        category: "Điện thoại - OPPO",
        image: "img/sanpham/oppoA18.jpg",
        colors: [
            { name: "Đen", image: "img/sanpham/oppoA18.jpg" },
            { name: "Xanh Dương", image: "img/sanpham/oppoA18.jpg" }
        ],
        desc: "OPPO A18 giá rẻ với màn hình lớn 90Hz, pin trâu 5000 mAh phù hợp cho nhu cầu giải trí, học tập hằng ngày.",
        specs: "Màn hình: 6.56 inch, 90Hz\nChip: Helio G85\nRAM: 4 GB\nDung lượng: 128 GB\nCamera: 8 MP + 2 MP\nPin: 5000 mAh, sạc 18W"
    },
    {
        id: 4,
        name: "OPPO A5",
        price: 3490000,
        category: "Điện thoại - OPPO",
        image: "img/sanpham/oppoA5.jpg",
        colors: [
            { name: "Đen", image: "img/sanpham/oppoA5.jpg" },
            { name: "Xanh Lá", image: "img/sanpham/oppoA5.jpg" }
        ],
        desc: "OPPO A5 nhỏ gọn, thiết kế trẻ trung với camera kép AI và giao diện ColorOS thân thiện, mượt mà.",
        specs: "Màn hình: 6.5 inch HD+\nChip: Snapdragon 665\nRAM: 3 GB\nDung lượng: 64 GB\nCamera: 12 MP + 2 MP\nPin: 4230 mAh"
    },
    {
        id: 5,
        name: "vivo X200 Pro Mini",
        price: 15990000,
        category: "Điện thoại - Samsung",
        image: "img/sanpham/vivox200promini.webp",
        colors: [
            { name: "Đen", image: "img/sanpham/vivox200promini.webp" },
            { name: "Tím", image: "img/sanpham/vivox200promini.webp" }
        ],
        desc: "vivo X200 Pro Mini với cụm camera cảm biến lớn, khả năng chụp đêm ấn tượng và hiệu năng mạnh mẽ cho game.",
        specs: "Màn hình: 6.4 inch AMOLED\nChip: Dimensity 9200\nRAM: 12 GB\nDung lượng: 256 GB\nCamera: 50 MP + 12 MP + 8 MP\nPin: 4700 mAh, sạc nhanh 80W"
    },
    {
        id: 6,
        name: "Xiaomi 15 Ultra 5G",
        price: 22990000,
        category: "Điện thoại - Xiaomi",
        image: "img/sanpham/xiaomi15ultra5g.webp",
        colors: [
            { name: "Trắng", image: "img/sanpham/xiaomi15ultra5g.webp" },
            { name: "Đen", image: "img/sanpham/xiaomi15ultra5g.webp" }
        ],
        desc: "Xiaomi 15 Ultra 5G với cụm camera cao cấp, hỗ trợ quay 8K, hiệu năng mạnh và màn hình 120Hz siêu mượt.",
        specs: "Màn hình: 6.73 inch, AMOLED 120Hz\nChip: Snapdragon 8 Gen 3\nRAM: 12 GB\nDung lượng: 256 GB\nCamera: 50 MP + 50 MP + 50 MP\nPin: 5000 mAh, sạc 90W"
    },
    {
        id: 7,
        name: "Xiaomi 17 Pro Max",
        price: 25990000,
        category: "Điện thoại - Xiaomi",
        image: "img/sanpham/xiaomi17promax.webp",
        colors: [
            { name: "Xanh Dương", image: "img/sanpham/xiaomi17promax.webp" },
            { name: "Đen", image: "img/sanpham/xiaomi17promax.webp" }
        ],
        desc: "Xiaomi 17 Pro Max thiết kế viền siêu mỏng, hỗ trợ 5G, màn hình lớn và pin dung lượng cao cho cả ngày dài sử dụng.",
        specs: "Màn hình: 6.78 inch, AMOLED 120Hz\nChip: Snapdragon 8 Gen 4\nRAM: 12 GB\nDung lượng: 512 GB\nCamera: 50 MP + 12 MP + 10 MP\nPin: 5200 mAh, sạc 120W"
    },
    {
        id: 8,
        name: "Xiaomi 17 Ultra",
        price: 27990000,
        category: "Điện thoại - Xiaomi",
        image: "img/sanpham/xiaomi17ultra.webp",
        colors: [
            { name: "Trắng", image: "img/sanpham/xiaomi17ultra.webp" },
            { name: "Vàng Champagne", image: "img/sanpham/xiaomi17ultra.webp" }
        ],
        desc: "Xiaomi 17 Ultra tập trung vào khả năng nhiếp ảnh với cảm biến lớn, zoom xa và nhiều chế độ chụp chân dung đẹp.",
        specs: "Màn hình: 6.8 inch, AMOLED LTPO\nChip: Snapdragon 8 Gen 4\nRAM: 16 GB\nDung lượng: 512 GB\nCamera: 50 MP + 50 MP + 50 MP + 50 MP\nPin: 5300 mAh, sạc 120W"
    },
    {
        id: 9,
        name: "MSI Katana 15 Pro",
        price: 28990000,
        category: "Laptop - Gaming",
        image: "img/laptop/laptop_msi_katana15pro.webp",
        colors: [
            { name: "Đen", image: "img/laptop/laptop_msi_katana15pro.webp" }
        ],
        desc: "Laptop gaming MSI Katana 15 Pro với thiết kế chiến binh, card đồ họa rời và bàn phím RGB dành cho game thủ.",
        specs: "Màn hình: 15.6 inch, IPS 144Hz\nCPU: Intel Core i7 thế hệ 13\nRAM: 16 GB\nỔ cứng: 512 GB SSD\nGPU: RTX 4060 8GB"
    },
    {
        id: 10,
        name: "Samsung Galaxy Book5 Pro",
        price: 31990000,
        category: "Laptop - Gaming",
        image: "img/laptop/samsung_galaxy_box5pro.webp",
        colors: [
            { name: "Xám", image: "img/laptop/samsung_galaxy_box5pro.webp" }
        ],
        desc: "Samsung Galaxy Book5 Pro mỏng nhẹ, màn hình AMOLED đẹp mắt, phù hợp cho công việc văn phòng và sáng tạo nội dung.",
        specs: "Màn hình: 15.6 inch, AMOLED\nCPU: Intel Core i7\nRAM: 16 GB\nỔ cứng: 1 TB SSD\nTrọng lượng: 1.4 kg"
    }
];

// Load dữ liệu từ localStorage hoặc dùng dữ liệu mẫu
let productsData = JSON.parse(localStorage.getItem('shop_products'));
if (productsData === null) {
    // Chỉ dùng dữ liệu mẫu khi chưa có key 'shop_products' (Lần đầu chạy)
    // Nếu productsData là [] (mảng rỗng) nghĩa là Admin đã xóa hết, không restore lại default.
    productsData = defaultProducts;
    localStorage.setItem('shop_products', JSON.stringify(productsData));
}

// Biến lưu trữ danh sách sản phẩm hiện tại đang hiển thị
let currentProducts = [...productsData];
let visibleCount = 10; // Mặc định hiển thị 10 sản phẩm (5x2)

// Helper xử lý đường dẫn ảnh (loại bỏ ../ nếu có để hiển thị đúng ở trang chủ)
function resolveImgPath(path) {
    if (path && path.startsWith('../')) {
        return path.replace('../', '');
    }
    return path;
}

// Dữ liệu dịch cho danh mục (Category Translations)
const categoryTranslations = {
    vi: { "Điện thoại": "Điện thoại", "Laptop": "Laptop", "iPhone": "iPhone", "Samsung": "Samsung", "Macbook": "Macbook", "OPPO": "OPPO", "Xiaomi": "Xiaomi" },
    en: { "Điện thoại": "Phone", "Laptop": "Laptop", "iPhone": "iPhone", "Samsung": "Samsung", "Macbook": "Macbook", "OPPO": "OPPO", "Xiaomi": "Xiaomi" },
    zh: { "Điện thoại": "手机", "Laptop": "笔记本电脑", "iPhone": "iPhone", "Samsung": "三星", "Macbook": "Macbook", "OPPO": "OPPO", "Xiaomi": "小米" },
    ko: { "Điện thoại": "휴대전화", "Laptop": "노트북", "iPhone": "아이폰", "Samsung": "삼성", "Macbook": "맥북", "OPPO": "OPPO", "Xiaomi": "샤오미" },
    ja: { "Điện thoại": "電話", "Laptop": "ノートパソコン", "iPhone": "iPhone", "Samsung": "サムスン", "Macbook": "Macbook", "OPPO": "OPPO", "Xiaomi": "シャオミ" },
    ru: { "Điện thoại": "Телефон", "Laptop": "Ноутбук", "iPhone": "iPhone", "Samsung": "Samsung", "Macbook": "Macbook", "OPPO": "OPPO", "Xiaomi": "Xiaomi" }
};

function getCategoryTrans(text, lang) {
    const langData = categoryTranslations[lang];
    return (langData && langData[text]) ? langData[text] : text;
}

// Dữ liệu danh mục toàn cục
const defaultCategories = [
    { id: 1, name: 'Điện thoại', children: [{ name: 'iPhone' }, { name: 'Samsung' }, { name: 'OPPO' }, { name: 'Xiaomi' }] },
    { id: 2, name: 'Laptop', children: [{ name: 'Macbook' }] }
];
let categories = JSON.parse(localStorage.getItem('shop_categories')) || defaultCategories;

// Hàm render danh sách sản phẩm
function renderProducts(list = currentProducts) {
    const container = document.getElementById('product-list');
    const loadMoreContainer = document.getElementById('load-more-container');
    if (!container) return;
    container.innerHTML = '';

    if (list.length === 0) {
        container.innerHTML = '<div class="col-span-full text-center text-gray-500 py-10">Không tìm thấy sản phẩm nào.</div>';
        if(loadMoreContainer) loadMoreContainer.classList.add('hidden');
        return;
    }

    const currentLang = localStorage.getItem('shop_language') || 'vi';
    
    // Check Flash Sale
    let flashSales = JSON.parse(localStorage.getItem('shop_flash_sales')) || [];
    const now = new Date();
    const activeEvent = flashSales.find(fs => 
        fs.active && 
        new Date(fs.start) <= now && 
        new Date(fs.end) > now
    );

    // Cắt danh sách theo số lượng hiển thị
    // [Mới] Lọc sản phẩm đang hoạt động (active !== false)
    const visibleList = list.filter(p => p.active !== false).slice(0, visibleCount);

    visibleList.forEach(prod => {
        const div = document.createElement('div');
        // Thiết kế mới: Bo góc lớn hơn (rounded-2xl), shadow nhẹ, border mỏng
        div.className = 'bg-white dark:bg-gray-800 rounded-2xl p-3 shadow-[0_2px_8px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_16px_rgba(0,0,0,0.08)] border border-gray-100 dark:border-gray-700 transition-all duration-300 group cursor-pointer relative flex flex-col';
        
        // Sự kiện click để chuyển sang trang chi tiết
        div.onclick = () => window.location.href = `html/product-detail.html?id=${prod.id}`;

        let discountBadge = '';
        let priceHtml = `<p class="text-blue-600 font-bold text-base" data-price="${prod.price}">${formatCurrency(prod.price, currentLang)}</p>`;

        if (activeEvent) {
            const saleItem = activeEvent.products.find(p => p.id === prod.id);
            if (saleItem) {
                const discountPercent = Math.round(((saleItem.originalPrice - saleItem.salePrice) / saleItem.originalPrice) * 100);
                discountBadge = `<span class="absolute top-3 left-3 bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full z-10 shadow-sm">-${discountPercent}%</span>`;
                priceHtml = `
                    <div>
                        <p class="text-red-600 font-bold text-base">${formatCurrency(saleItem.salePrice, currentLang)}</p>
                        <p class="text-gray-400 text-xs line-through decoration-gray-400">${formatCurrency(saleItem.originalPrice, currentLang)}</p>
                    </div>
                `;
            }
        }

        div.innerHTML = `
            ${discountBadge}

            <div class="h-48 flex items-center justify-center relative overflow-hidden rounded-xl bg-gray-50 dark:bg-gray-700/50 mb-3">
                <img src="${resolveImgPath(prod.image)}" alt="${prod.name}" class="h-full w-full object-contain p-4 transition-transform duration-500 group-hover:scale-110 mix-blend-multiply dark:mix-blend-normal" onerror="this.closest('.group').remove()">
                
                <!-- Favorite Icon -->
                <button class="absolute top-2 right-2 w-8 h-8 flex items-center justify-center rounded-full bg-white dark:bg-gray-800 text-gray-400 hover:text-red-500 shadow-sm border border-gray-100 dark:border-gray-600 transition-colors z-10 opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 duration-300" onclick="event.stopPropagation(); toggleFavorite(this)">
                    <i class="fa-regular fa-heart"></i>
                </button>
            </div>
            <div class="flex-1 flex flex-col">
                <h3 class="font-medium text-gray-800 dark:text-white text-sm mb-1 line-clamp-2 h-10 leading-5 group-hover:text-blue-600 transition-colors" title="${prod.name}">${prod.name}</h3>
                
                <div class="mt-auto">
                    <div class="flex items-end justify-between">
                        ${priceHtml}
                    <!-- Add to Cart Icon -->
                <button class="w-8 h-8 flex items-center justify-center rounded-full bg-blue-50 dark:bg-gray-700 text-blue-600 dark:text-blue-400 hover:bg-blue-600 hover:text-white dark:hover:bg-blue-600 dark:hover:text-white transition-colors shadow-sm" onclick="event.stopPropagation(); addToCart(${prod.id})">
                            <i class="fa-solid fa-cart-plus text-sm"></i>
                        </button>
                    </div>
                    
                    <!-- Rating Mini -->
                    <div class="flex items-center mt-2 space-x-1">
                        <i class="fa-solid fa-star text-yellow-400 text-[10px]"></i>
                        <span class="text-xs text-gray-500 dark:text-gray-400 font-medium">${prod.rating || '4.5'}</span>
                        <span class="text-[10px] text-gray-400">(${Math.floor(Math.random() * 100) + 10} đánh giá)</span>
                    </div>
                </div>
            </div>
        `;
        container.appendChild(div);
    });

    // Xử lý nút Xem thêm
    if (loadMoreContainer) {
        if (visibleCount < list.length) {
            loadMoreContainer.classList.remove('hidden');
        } else {
            loadMoreContainer.classList.add('hidden');
        }
    }
}

function renderHomeCategories(lang) {
    const categoryMenu = document.getElementById('category-menu');
    const subCategoryMenu = document.getElementById('subcategory-menu');
    if (!categoryMenu) return;

    categoryMenu.innerHTML = '';
    categories.forEach(cat => {
        const btn = document.createElement('button');
        btn.className = 'flex-shrink-0 px-5 py-2.5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-gray-700 dark:text-gray-200 font-medium hover:border-blue-500 hover:text-blue-600 transition-all shadow-sm whitespace-nowrap focus:outline-none';
        btn.innerText = getCategoryTrans(cat.name, lang);
        
        btn.onclick = () => {
            Array.from(categoryMenu.children).forEach(c => {
                c.classList.remove('border-blue-500', 'text-blue-600', 'bg-blue-50', 'dark:bg-gray-700');
                c.classList.add('border-gray-200', 'dark:border-gray-700', 'bg-white', 'dark:bg-gray-800');
            });
            btn.classList.remove('border-gray-200', 'dark:border-gray-700', 'bg-white', 'dark:bg-gray-800');
            btn.classList.add('border-blue-500', 'text-blue-600', 'bg-blue-50', 'dark:bg-gray-700');
            
            // Lọc sản phẩm theo danh mục cha
            filterProductsByCategory(cat.name);

            if (subCategoryMenu) {
                subCategoryMenu.innerHTML = '';
                if (cat.children && cat.children.length > 0) {
                    subCategoryMenu.classList.remove('hidden');
                    cat.children.forEach(child => {
                        const childBtn = document.createElement('button');
                        childBtn.className = 'flex-shrink-0 px-4 py-1.5 bg-gray-100 dark:bg-gray-700 rounded-full text-sm font-medium text-gray-600 dark:text-gray-300 hover:bg-blue-100 hover:text-blue-600 dark:hover:bg-gray-600 transition-colors whitespace-nowrap';
                        childBtn.innerText = getCategoryTrans(child.name, lang);
                        
                        // Lọc sản phẩm theo danh mục con
                        childBtn.onclick = () => filterProductsByCategory(child.name);

                        subCategoryMenu.appendChild(childBtn);
                    });
                } else {
                    subCategoryMenu.classList.add('hidden');
                }
            }
        };
        categoryMenu.appendChild(btn);
    });
    
    // Ẩn sub menu khi đổi ngôn ngữ (reset trạng thái)
    if(subCategoryMenu) subCategoryMenu.classList.add('hidden');
}

// Hàm lọc sản phẩm theo danh mục
function filterProductsByCategory(categoryName) {
    visibleCount = 10; // Reset lại số lượng khi lọc
    if (!categoryName) {
        currentProducts = [...productsData];
    } else {
        // Lọc nếu category của sản phẩm chứa tên danh mục (Ví dụ: "Điện thoại - iPhone" chứa "Điện thoại" hoặc "iPhone")
        currentProducts = productsData.filter(p => p.category.includes(categoryName));
    }
    renderProducts(currentProducts);
}

// --- Admin Icon Visibility Logic (Mới thêm) ---
function checkAdminIconVisibility() {
    const adminLink = document.getElementById('admin-link');
    if (!adminLink) return;

    try {
        const adminSession = localStorage.getItem('current_admin_user');
        if (adminSession) {
            const admin = JSON.parse(adminSession);
            // Chỉ hiển thị nếu là Super Admin
            if (admin && admin.isSuper) {
                adminLink.classList.remove('hidden');
            } else {
                adminLink.classList.add('hidden');
            }
        } else {
            adminLink.classList.add('hidden');
        }
    } catch (e) {
        if (adminLink) adminLink.classList.add('hidden');
    }
}

// Hàm chuyển đổi ngôn ngữ
function setLanguage(lang) {
    localStorage.setItem('shop_language', lang); // Lưu ngôn ngữ vào localStorage

    const langData = translations[lang];
    if (!langData) return;

    // Cập nhật text
    document.querySelectorAll('[data-lang]').forEach(el => {
        const key = el.getAttribute('data-lang');
        if (langData[key]) {
            el.innerText = langData[key];
        }
    });

    // Cập nhật placeholder
    document.querySelectorAll('[data-lang-placeholder]').forEach(el => {
        const key = el.getAttribute('data-lang-placeholder');
        if (langData[key]) {
            el.placeholder = langData[key];
        }
    });

    // Cập nhật tiền tệ
    updatePrices(lang);

    // Cập nhật danh mục
    renderHomeCategories(lang);

    // Cập nhật lại giá sản phẩm trong danh sách
    renderProducts(currentProducts);
    
    // Cập nhật lại widget chat
    renderWidgetChat();

    // Ẩn dropdown sau khi chọn
    const langDropdown = document.getElementById('lang-dropdown');
    if (langDropdown) langDropdown.classList.add('hidden');
}

// --- Authentication Logic (Mới thêm) ---
function initAuthModal() {
    const modalHTML = `
    <div id="auth-modal" class="fixed inset-0 z-[60] hidden flex items-center justify-center">
        <div class="absolute inset-0 bg-gray-900 bg-opacity-60 backdrop-blur-sm transition-opacity" onclick="closeAuthModal()"></div>
        
        <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl w-full max-w-md mx-4 relative z-10 overflow-hidden transform transition-all scale-100 flex flex-col">
            
            <!-- Close Button -->
            <button onclick="closeAuthModal()" class="absolute top-4 right-4 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 z-20">
                <i class="fa-solid fa-xmark text-2xl"></i>
            </button>

            <!-- Login Form -->
            <div id="form-login" class="p-8 transition-all duration-300">
                <div class="text-center mb-8">
                    <h3 class="text-2xl font-bold text-gray-800 dark:text-white mb-2">Chào mừng trở lại</h3>
                    <p class="text-sm text-gray-500 dark:text-gray-400">Vui lòng đăng nhập để tiếp tục</p>
                </div>

                <div class="space-y-5">
                    <div class="relative">
                        <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <i class="fa-regular fa-envelope text-gray-400"></i>
                        </div>
                        <input type="email" id="login-email" placeholder="Email của bạn" class="w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none dark:text-white transition-all">
                    </div>
                    <div class="relative">
                        <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <i class="fa-solid fa-lock text-gray-400"></i>
                        </div>
                        <input type="password" id="login-pass" placeholder="Mật khẩu" class="w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none dark:text-white transition-all">
                    </div>
                    
                    <div class="flex justify-between items-center text-sm">
                        <label class="flex items-center text-gray-500 dark:text-gray-400 cursor-pointer">
                            <input type="checkbox" class="mr-2 rounded text-blue-600 focus:ring-blue-500">
                            Ghi nhớ tôi
                        </label>
                        <a href="#" class="text-blue-600 hover:underline font-medium">Quên mật khẩu?</a>
                    </div>

                    <button onclick="handleLogin()" class="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl shadow-lg shadow-blue-500/30 transition-all transform active:scale-[0.98]">
                        Đăng nhập
                    </button>
                </div>

                <div class="mt-8 text-center">
                    <p class="text-sm text-gray-500 dark:text-gray-400">
                        Chưa có tài khoản? 
                        <button onclick="switchAuthTab('register')" class="text-blue-600 hover:underline font-bold ml-1">Đăng ký ngay</button>
                    </p>
                </div>
            </div>

            <!-- Register Form -->
            <div id="form-register" class="p-8 hidden transition-all duration-300">
                <div class="text-center mb-8">
                    <h3 class="text-2xl font-bold text-gray-800 dark:text-white mb-2">Tạo tài khoản</h3>
                    <p class="text-sm text-gray-500 dark:text-gray-400">Tham gia cùng chúng tôi ngay hôm nay</p>
                </div>

                <div class="space-y-4">
                    <div class="relative">
                        <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <i class="fa-regular fa-user text-gray-400"></i>
                        </div>
                        <input type="text" id="reg-name" placeholder="Họ và tên" class="w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none dark:text-white transition-all">
                    </div>
                    <div class="relative">
                        <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <i class="fa-regular fa-envelope text-gray-400"></i>
                        </div>
                        <input type="email" id="reg-email" placeholder="Email" class="w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none dark:text-white transition-all">
                    </div>
                    <div class="relative">
                        <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <i class="fa-solid fa-phone text-gray-400"></i>
                        </div>
                        <input type="text" id="reg-phone" placeholder="Số điện thoại" class="w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none dark:text-white transition-all">
                    </div>
                    <div class="relative">
                        <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <i class="fa-solid fa-lock text-gray-400"></i>
                        </div>
                        <input type="password" id="reg-pass" placeholder="Mật khẩu" class="w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none dark:text-white transition-all">
                    </div>
                    <div class="relative">
                        <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"><i class="fa-solid fa-lock text-gray-400"></i></div>
                        <input type="password" id="reg-confirm-pass" placeholder="Xác nhận mật khẩu" class="w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none dark:text-white transition-all">
                    </div>

                    <button onclick="handleRegister()" class="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-xl shadow-lg shadow-green-500/30 transition-all transform active:scale-[0.98]">
                        Đăng ký
                    </button>
                </div>

                <div class="mt-8 text-center">
                    <p class="text-sm text-gray-500 dark:text-gray-400">
                        Đã có tài khoản? 
                        <button onclick="switchAuthTab('login')" class="text-blue-600 hover:underline font-bold ml-1">Đăng nhập</button>
                    </p>
                </div>
            </div>
        </div>
    </div>`;
    document.body.insertAdjacentHTML('beforeend', modalHTML);
    renderHeaderAuth();
}

function openAuthModal() {
    document.getElementById('auth-modal').classList.remove('hidden');
}

function closeAuthModal() {
    document.getElementById('auth-modal').classList.add('hidden');
}

function switchAuthTab(tab) {
    const loginForm = document.getElementById('form-login');
    const regForm = document.getElementById('form-register');

    if (tab === 'login') {
        loginForm.classList.remove('hidden');
        regForm.classList.add('hidden');
    } else {
        regForm.classList.remove('hidden');
        loginForm.classList.add('hidden');
    }
}

function checkLogin() {
    const user = localStorage.getItem('shop_user');
    if (!user) {
        openAuthModal();
        return false;
    }
    return true;
}

function handleLogin() {
    const email = document.getElementById('login-email').value;
    const pass = document.getElementById('login-pass').value;
    
    // Mock Login (Chấp nhận mọi email/pass không rỗng trong demo)
    // Thực tế cần check với localStorage['shop_users']
    if (email && pass) {
        const user = {
            fullname: email.split('@')[0],
            email: email,
            phone: "0901234567",
            address: "",
            avatar: `https://ui-avatars.com/api/?name=${email}&background=random`
        };
        localStorage.setItem('shop_user', JSON.stringify(user));
        closeAuthModal();
        renderHeaderAuth();
        alert("Đăng nhập thành công!");
        window.location.reload(); // Reload để cập nhật trạng thái chat/cart
    } else {
        alert("Vui lòng nhập Email và Mật khẩu!");
    }
}

function handleRegister() {
    const nameInput = document.getElementById('reg-name');
    const emailInput = document.getElementById('reg-email');
    const phoneInput = document.getElementById('reg-phone');
    const passInput = document.getElementById('reg-pass');
    const confirmPassInput = document.getElementById('reg-confirm-pass');

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const phone = phoneInput.value.trim();
    const pass = passInput.value;
    const confirmPass = confirmPassInput.value;

    // Reset error styles
    [nameInput, emailInput, phoneInput, passInput, confirmPassInput].forEach(input => {
        if(input) {
            input.classList.remove('border-red-500', 'focus:ring-red-500');
            input.classList.add('border-gray-200', 'dark:border-gray-600');
        }
    });

    if (!name || !email || !phone || !pass || !confirmPass) {
        alert("Vui lòng điền đầy đủ thông tin!");
        return;
    }

    if (!email.includes('@') || !email.endsWith('.com')) {
        emailInput.classList.add('border-red-500', 'focus:ring-red-500');
        alert("Email không hợp lệ! Phải chứa '@' và kết thúc bằng '.com'");
        return;
    }

    if (pass.length < 8) {
        passInput.classList.add('border-red-500', 'focus:ring-red-500');
        alert("Mật khẩu phải có ít nhất 8 ký tự!");
        return;
    }

    if (pass !== confirmPass) {
        confirmPassInput.classList.add('border-red-500', 'focus:ring-red-500');
        alert("Mật khẩu xác nhận không khớp!");
        return;
    }

    if (name && email && pass && confirmPass) {
        const user = {
            fullname: name,
            email: email,
            phone: phone,
            address: "",
            avatar: `https://ui-avatars.com/api/?name=${name}&background=random`
        };
        localStorage.setItem('shop_user', JSON.stringify(user));

        // --- CẬP NHẬT: Lưu tài khoản vào danh sách chung cho Admin quản lý ---
        let accounts = JSON.parse(localStorage.getItem('shop_accounts')) || [];
        const newAccount = {
            id: Date.now(),
            fullname: name,
            email: email,
            password: pass,
            phone: phone,
            date: new Date().toLocaleDateString('vi-VN')
        };
        accounts.push(newAccount);
        localStorage.setItem('shop_accounts', JSON.stringify(accounts));
        // --------------------------------------------------------------------

        closeAuthModal();
        renderHeaderAuth();
        alert("Đăng ký thành công!");
        window.location.reload();
    }
}

function handleLogout() {
    localStorage.removeItem('shop_user');
    window.location.href = 'index.html';
}

function renderHeaderAuth() {
    const container = document.getElementById('header-user-section');
    if (!container) return;

    const user = JSON.parse(localStorage.getItem('shop_user'));
    if (user) {
        container.innerHTML = `
            <div class="relative group">
                <a href="html/profile.html" class="flex items-center space-x-2 cursor-pointer p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                    <img src="${user.avatar}" class="w-8 h-8 rounded-full border border-gray-200">
                    <span class="text-sm font-medium text-gray-700 dark:text-gray-200 hidden md:block max-w-[100px] truncate">${user.fullname}</span>
                </a>
            </div>
        `;
    } else {
        container.innerHTML = `
            <button onclick="openAuthModal()" class="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200 p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors relative group" title="Đăng nhập">
                <i class="fa-regular fa-user text-xl"></i>
            </button>
        `;
    }
}

function renderSidebarAuth() {
    const container = document.getElementById('sidebar-user-section');
    const footer = document.getElementById('sidebar-footer');
    if (!container) return;

    const user = JSON.parse(localStorage.getItem('shop_user'));
    if (user) {
        container.innerHTML = `
            <a href="html/profile.html" class="flex items-center p-3 bg-gray-50 dark:bg-gray-700/50 rounded-xl border border-gray-100 dark:border-gray-600">
                <img src="${user.avatar}" class="w-10 h-10 rounded-full border border-gray-200 dark:border-gray-500 mr-3">
                <div class="flex-1 min-w-0">
                    <p class="font-bold text-gray-800 dark:text-white text-sm truncate">${user.fullname}</p>
                    <p class="text-xs text-gray-500 dark:text-gray-400 truncate">${user.email}</p>
                </div>
                <i class="fa-solid fa-chevron-right text-gray-400 text-xs"></i>
            </a>
        `;
        if(footer) footer.classList.remove('hidden');
    } else {
        container.innerHTML = `
            <button onclick="openAuthModal(); closeSidebar()" class="w-full flex items-center justify-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl shadow-lg shadow-blue-500/30 transition-all">
                <i class="fa-regular fa-user"></i>
                <span>Đăng nhập / Đăng ký</span>
            </button>
        `;
        if(footer) footer.classList.add('hidden');
    }
}

document.addEventListener('DOMContentLoaded', () => {
    // Tự động tải ngôn ngữ đã lưu
    const savedLang = localStorage.getItem('shop_language') || 'vi';
    setLanguage(savedLang);

    // Cập nhật số lượng giỏ hàng khi tải trang
    updateCartCount();
    
    // Init Auth
    initAuthModal();
    renderSidebarAuth();

    // Check admin icon visibility on page load
    checkAdminIconVisibility();

    // Render sản phẩm ban đầu
    renderProducts(productsData);

    renderBanners(); // Render banners từ Admin
    renderHomeFlashSale(); // Render Flash Sale Timer

    // --- Search Logic ---
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const keyword = e.target.value.toLowerCase();
            visibleCount = 10; // Reset lại số lượng khi tìm kiếm
            if (keyword === '') {
                currentProducts = [...productsData];
            } else {
                currentProducts = productsData.filter(p => p.name.toLowerCase().includes(keyword));
            }
            renderProducts(currentProducts);
        });
    }

    // --- Microphone Logic ---
    const micBtn = document.getElementById('mic-btn');
    if (micBtn) {
        // Kiểm tra trình duyệt có hỗ trợ SpeechRecognition không
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        
        if (SpeechRecognition) {
            const recognition = new SpeechRecognition();
            recognition.continuous = false;
            recognition.lang = savedLang === 'vi' ? 'vi-VN' : 'en-US'; // Chỉnh ngôn ngữ giọng nói theo ngôn ngữ web

            micBtn.addEventListener('click', () => {
                micBtn.classList.add('text-red-500'); // Hiệu ứng đang nghe
                recognition.start();
            });

            recognition.onresult = (event) => {
                const transcript = event.results[0][0].transcript;
                if (searchInput) {
                    searchInput.value = transcript;
                    // Trigger sự kiện input để lọc
                    searchInput.dispatchEvent(new Event('input'));
                }
                micBtn.classList.remove('text-red-500');
            };

            recognition.onerror = () => {
                micBtn.classList.remove('text-red-500');
                alert("Không nhận diện được giọng nói hoặc lỗi quyền truy cập micro.");
            };
            
            recognition.onend = () => {
                 micBtn.classList.remove('text-red-500');
            };
        } else {
            micBtn.style.display = 'none'; // Ẩn nếu trình duyệt không hỗ trợ
            console.log("Trình duyệt không hỗ trợ Web Speech API");
        }
    }

    // --- Theme Toggle Logic ---
    const themeToggleBtn = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;

    // Load saved theme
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
            if (htmlElement.classList.contains('dark')) {
                icon.classList.remove('fa-moon');
                icon.classList.add('fa-sun');
            } else {
                icon.classList.remove('fa-sun');
                icon.classList.add('fa-moon');
            }
        });
    }

    // --- Language Dropdown Logic ---
    const langBtn = document.getElementById('lang-btn');
    const langDropdown = document.getElementById('lang-dropdown');

    if(langBtn && langDropdown) {
        langBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            langDropdown.classList.toggle('hidden');
        });

        document.addEventListener('click', (e) => {
            if (!langBtn.contains(e.target) && !langDropdown.contains(e.target)) {
                langDropdown.classList.add('hidden');
            }
        });
    }

    // --- Load More Logic ---
    const loadMoreBtn = document.getElementById('load-more-btn');
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', () => {
            visibleCount += 10; // Tăng thêm 10 sản phẩm (thêm 2 hàng)
            renderProducts(currentProducts);
        });
    }
});

// --- Banner Logic (Đồng bộ từ Admin) ---
let currentSlide = 0;
let bannerInterval;

function renderBanners() {
    const heroBanner = document.getElementById('hero-banner');
    if (!heroBanner) return;

    // Dữ liệu mặc định nếu chưa có localStorage (giống bên Admin)
    const defaultBanners = [
        // Lưu ý: index.html nằm cùng cấp với thư mục img nên không cần ../
        { id: 1, image: 'img/banner/banner1.png', link: '#', position: 'top', active: true },
        { id: 2, image: 'img/banner/banner2.png', link: '#', position: 'slider', active: true }
    ];
    
    const banners = JSON.parse(localStorage.getItem('shop_banners')) || defaultBanners;
    // Lấy các banner đang hoạt động và có vị trí là 'top' hoặc 'slider'
    const activeBanners = banners.filter(b => b.active && (b.position === 'top' || b.position === 'slider'));

    if (activeBanners.length === 0) return; // Giữ nguyên banner tĩnh nếu không có banner động

    heroBanner.innerHTML = '';
    heroBanner.className = "relative rounded-2xl shadow-lg mb-8 mx-auto max-w-[1200px] h-[200px] md:h-[400px] overflow-hidden group bg-gray-100 dark:bg-gray-800";

    activeBanners.forEach((banner, index) => {
        const slide = document.createElement('div');
        slide.className = `absolute inset-0 transition-opacity duration-1000 ease-in-out ${index === 0 ? 'opacity-100' : 'opacity-0'}`;
        slide.dataset.index = index;
        
        const link = document.createElement('a');
        link.href = banner.link || '#';
        link.className = "block w-full h-full";
        
        const img = document.createElement('img');
        img.src = resolveImgPath(banner.image);
        img.className = "w-full h-full object-cover";
        img.alt = "Banner";
        
        link.appendChild(img);
        slide.appendChild(link);
        heroBanner.appendChild(slide);
    });

    if (activeBanners.length > 1) {
        // Nút Prev/Next
        const prevBtn = document.createElement('button');
        prevBtn.className = "absolute left-4 top-1/2 -translate-y-1/2 bg-white/50 hover:bg-white text-gray-800 p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity z-10";
        prevBtn.innerHTML = '<i class="fa-solid fa-chevron-left"></i>';
        prevBtn.onclick = () => changeSlide(-1);
        
        const nextBtn = document.createElement('button');
        nextBtn.className = "absolute right-4 top-1/2 -translate-y-1/2 bg-white/50 hover:bg-white text-gray-800 p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity z-10";
        nextBtn.innerHTML = '<i class="fa-solid fa-chevron-right"></i>';
        nextBtn.onclick = () => changeSlide(1);

        heroBanner.appendChild(prevBtn);
        heroBanner.appendChild(nextBtn);

        // Indicators (Dấu chấm)
        const indicators = document.createElement('div');
        indicators.className = "absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2 z-10";
        activeBanners.forEach((_, index) => {
            const dot = document.createElement('button');
            dot.className = `w-2.5 h-2.5 rounded-full transition-colors ${index === 0 ? 'bg-white' : 'bg-white/50'}`;
            dot.onclick = () => goToSlide(index);
            indicators.appendChild(dot);
        });
        heroBanner.appendChild(indicators);

        startBannerInterval();
    }
}

function changeSlide(direction) {
    const slides = document.querySelectorAll('#hero-banner > div[data-index]');
    if (slides.length === 0) return;
    
    slides[currentSlide].classList.remove('opacity-100');
    slides[currentSlide].classList.add('opacity-0');
    
    currentSlide = (currentSlide + direction + slides.length) % slides.length;
    
    slides[currentSlide].classList.remove('opacity-0');
    slides[currentSlide].classList.add('opacity-100');
    
    updateIndicators();
    resetBannerInterval();
}

function goToSlide(index) {
    const slides = document.querySelectorAll('#hero-banner > div[data-index]');
    if (slides.length === 0 || index === currentSlide) return;

    slides[currentSlide].classList.remove('opacity-100');
    slides[currentSlide].classList.add('opacity-0');
    
    currentSlide = index;
    
    slides[currentSlide].classList.remove('opacity-0');
    slides[currentSlide].classList.add('opacity-100');
    
    updateIndicators();
    resetBannerInterval();
}

function updateIndicators() {
    const indicators = document.querySelectorAll('#hero-banner .absolute.bottom-4 button');
    indicators.forEach((dot, index) => {
        if (index === currentSlide) {
            dot.className = 'w-2.5 h-2.5 rounded-full transition-colors bg-white';
        } else {
            dot.className = 'w-2.5 h-2.5 rounded-full transition-colors bg-white/50';
        }
    });
}

function startBannerInterval() {
    if (bannerInterval) clearInterval(bannerInterval);
    bannerInterval = setInterval(() => changeSlide(1), 5000);
}

function resetBannerInterval() {
    clearInterval(bannerInterval);
    startBannerInterval();
}

// --- Flash Sale Timer Logic (Mới thêm) ---
let flashSaleInterval;

function renderHomeFlashSale() {
    const container = document.getElementById('home-flash-sale');
    if (!container) return;

    let flashSales = JSON.parse(localStorage.getItem('shop_flash_sales')) || [];
    const now = new Date();
    // Tìm sự kiện đang diễn ra
    const activeEvent = flashSales.find(fs => 
        fs.active && 
        new Date(fs.start) <= now && 
        new Date(fs.end) > now
    );

    if (!activeEvent) {
        container.classList.add('hidden');
        return;
    }

    container.classList.remove('hidden');
    startHomeCountdown(new Date(activeEvent.end));
}

function startHomeCountdown(endTime) {
    if (flashSaleInterval) clearInterval(flashSaleInterval);

    const update = () => {
        const now = new Date();
        const diff = endTime - now;
        if (diff <= 0) {
            document.getElementById('home-flash-sale').classList.add('hidden');
            clearInterval(flashSaleInterval);
            renderProducts(); // Render lại danh sách sản phẩm để xóa thẻ giảm giá ngay lập tức
            return;
        }
        const h = Math.floor(diff / (1000 * 60 * 60));
        const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
        const s = Math.floor((diff % (1000 * 60)) / 1000);
        document.getElementById('fs-hours').innerText = h.toString().padStart(2, '0');
        document.getElementById('fs-minutes').innerText = m.toString().padStart(2, '0');
        document.getElementById('fs-seconds').innerText = s.toString().padStart(2, '0');
    };
    update();
    flashSaleInterval = setInterval(update, 1000);
}

// Listen for admin replies
window.addEventListener('storage', (e) => {
    if (e.key === 'current_admin_user') {
        checkAdminIconVisibility();
    }
    if (e.key === 'user_notifications') {
        updateChatBadge();
    }
    if (e.key === 'shop_conversations') {
        const box = document.getElementById('chat-box');
        if (box && !box.classList.contains('hidden')) {
            renderWidgetChat();
        }
    }
    // Đồng bộ sản phẩm realtime từ Admin
    if (e.key === 'shop_products') {
        productsData = JSON.parse(e.newValue) || [];
        currentProducts = [...productsData]; // Reset bộ lọc về mặc định để thấy thay đổi
        renderProducts(currentProducts);
    }
});

function updateChatBadge() {
    const badge = document.getElementById('chat-badge');
    if (!badge) return;

    const notifs = JSON.parse(localStorage.getItem('user_notifications')) || [];
    const unreadCount = notifs.filter(n => !n.read && n.title === "Tin nhắn mới từ Admin").length;

    if (unreadCount > 0) {
        badge.innerText = unreadCount;
        badge.classList.remove('hidden');
    } else {
        badge.classList.add('hidden');
    }
}

// --- Helper Functions ---
function toggleFavorite(btn) {
    const icon = btn.querySelector('i');
    if (icon.classList.contains('fa-regular')) {
        icon.classList.remove('fa-regular');
        icon.classList.add('fa-solid', 'text-red-500');
    } else {
        icon.classList.remove('fa-solid', 'text-red-500');
        icon.classList.add('fa-regular');
    }
}

function addToCart(id) {
    if (!checkLogin()) return;

    let cart = JSON.parse(localStorage.getItem('shop_cart')) || [];
    const product = productsData.find(p => p.id === id);
    
    if (!product) return;

    if (product.active === false) {
        alert("Sản phẩm này hiện đang tạm ngừng kinh doanh!");
        return;
    }

    const existingItem = cart.find(item => item.id === id);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: 1,
            color: product.colors && product.colors.length > 0 ? product.colors[0].name : 'Mặc định'
        });
    }

    localStorage.setItem('shop_cart', JSON.stringify(cart));
    updateCartCount();
    alert(`Đã thêm "${product.name}" vào giỏ hàng!`);
}

function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('shop_cart')) || [];
    const total = cart.reduce((sum, item) => sum + item.quantity, 0);
    const badges = document.querySelectorAll('.fa-cart-shopping + span');
    badges.forEach(b => {
        b.innerText = total;
        if (total > 0) {
            b.classList.remove('hidden');
        } else {
            b.classList.add('hidden');
        }
    });
}

// --- Chat Widget Logic (Mới thêm) ---
function initChatWidget() {
    // 1. Inject HTML vào body
    const chatHTML = `
        <div id="chat-widget" class="fixed bottom-6 right-6 z-50 flex flex-col items-end">
            <!-- Chat Box -->
            <div id="chat-box" class="hidden bg-white dark:bg-gray-800 w-80 h-96 rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-700 flex flex-col mb-4 overflow-hidden transition-all transform origin-bottom-right">
                <!-- Header -->
                <div class="bg-blue-600 p-4 flex justify-between items-center text-white">
                    <div class="flex items-center">
                        <div class="w-2 h-2 bg-green-400 rounded-full mr-2"></div>
                        <span class="font-bold">Hỗ trợ trực tuyến</span>
                    </div>
                    <button onclick="toggleChat()" class="hover:text-gray-200"><i class="fa-solid fa-minus"></i></button>
                </div>
                <!-- Messages Area -->
                <div id="chat-messages" class="flex-1 p-4 overflow-y-auto space-y-3 bg-gray-50 dark:bg-gray-900">
                    <div class="text-center text-xs text-gray-400 my-2">Hôm nay</div>
                    <div class="flex justify-start">
                        <div class="bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 text-gray-800 dark:text-white px-3 py-2 rounded-lg rounded-tl-none text-sm shadow-sm max-w-[80%]">
                            Xin chào! Chúng tôi có thể giúp gì cho bạn?
                        </div>
                    </div>
                </div>
                <!-- Input Area -->
                <div class="p-3 bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 flex">
                    <input type="text" id="chat-input" class="flex-1 px-3 py-2 bg-gray-100 dark:bg-gray-700 border-none rounded-l-lg focus:ring-0 text-sm dark:text-white" placeholder="Nhập tin nhắn..." onkeypress="if(event.key === 'Enter') sendUserMessage()">
                    <button onclick="sendUserMessage()" class="bg-blue-600 text-white px-3 rounded-r-lg hover:bg-blue-700 transition-colors"><i class="fa-solid fa-paper-plane"></i></button>
                </div>
            </div>
            <!-- Chat Button -->
            <button onclick="toggleChat()" class="w-14 h-14 bg-blue-600 hover:bg-blue-700 text-white rounded-full shadow-lg flex items-center justify-center transition-transform hover:scale-110 relative group">
                <i class="fa-solid fa-comments text-2xl"></i>
                <span id="chat-badge" class="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold w-5 h-5 flex items-center justify-center rounded-full hidden">0</span>
                <span class="absolute right-16 bg-gray-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">Chat với Admin</span>
            </button>
        </div>
    `;
    document.body.insertAdjacentHTML('beforeend', chatHTML);
    renderWidgetChat();
    updateChatBadge();
}

function toggleChat() {
    if (!checkLogin()) {
        // alert("Vui lòng đăng nhập để chat với nhân viên!");
        return;
    }

    const box = document.getElementById('chat-box');
    box.classList.toggle('hidden');
    if (!box.classList.contains('hidden')) {
        document.getElementById('chat-input').focus();
        renderWidgetChat(); // Load tin nhắn khi mở
        
        // Đánh dấu đã đọc các thông báo tin nhắn
        let notifs = JSON.parse(localStorage.getItem('user_notifications')) || [];
        let changed = false;
        notifs.forEach(n => {
            if (!n.read && n.title === "Tin nhắn mới từ Admin") {
                n.read = true;
                changed = true;
            }
        });
        if (changed) {
            localStorage.setItem('user_notifications', JSON.stringify(notifs));
        }
        updateChatBadge();
    }
}

function sendUserMessage() {
    if (!checkLogin()) return;
    const input = document.getElementById('chat-input');
    const text = input.value.trim();
    if (!text) return;

    // Lấy thông tin user giả lập hoặc Guest
    const user = JSON.parse(localStorage.getItem('shop_user')) || { fullname: 'Khách vãng lai', email: 'guest@example.com' };
    let conversations = JSON.parse(localStorage.getItem('shop_conversations')) || [];
    
    // Tìm hội thoại của user này (giả sử 1 user 1 hội thoại, định danh bằng email hoặc tên)
    let conv = conversations.find(c => c.user === user.fullname);
    const now = new Date();
    const timeString = now.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });

    if (conv) {
        conv.messages.push({ sender: 'user', text: text, time: timeString });
        conv.lastMessage = text;
        conv.time = timeString;
        conv.unread = (conv.unread || 0) + 1; // Tăng số tin chưa đọc cho Admin
    } else {
        conv = {
            id: Date.now(),
            user: user.fullname,
            email: user.email,
            avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(user.fullname)}&background=random`,
            messages: [{ sender: 'user', text: text, time: timeString }],
            lastMessage: text,
            time: timeString,
            unread: 1
        };
        conversations.unshift(conv);
    }

    localStorage.setItem('shop_conversations', JSON.stringify(conversations));

    // --- Gửi thông báo đến Chuông Admin ---
    let adminNotifs = JSON.parse(localStorage.getItem('admin_notifications')) || [];
    adminNotifs.unshift({
        id: Date.now(),
        title: `Tin nhắn mới từ ${user.fullname}`,
        desc: text,
        target: 'messages',
        time: timeString,
        read: false
    });
    localStorage.setItem('admin_notifications', JSON.stringify(adminNotifs));
    // --------------------------------------

    input.value = '';
    renderWidgetChat();
}

// --- Helper Dịch thuật (Mới thêm) ---
async function autoTranslate(text, targetLang) {
    if (!text) return "";
    try {
        const res = await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=Autodetect|${targetLang}`);
        const data = await res.json();
        return data.responseData.translatedText || text;
    } catch (e) { return text; }
}

function renderWidgetChat() {
    const container = document.getElementById('chat-messages');
    if (!container) return;
    
    const user = JSON.parse(localStorage.getItem('shop_user')) || { fullname: 'Khách vãng lai' };
    const conversations = JSON.parse(localStorage.getItem('shop_conversations')) || [];
    const conv = conversations.find(c => c.user === user.fullname);

    if (conv) {
        container.innerHTML = '<div class="text-center text-xs text-gray-400 my-2">Hội thoại</div>';
        const currentLang = localStorage.getItem('shop_language') || 'vi';

        conv.messages.forEach((msg, index) => {
            const isUser = msg.sender === 'user';
            const div = document.createElement('div');
            div.className = `flex ${isUser ? 'justify-end' : 'justify-start'}`;
            div.innerHTML = `
                <div class="max-w-[80%] px-3 py-2 rounded-lg text-sm shadow-sm ${isUser ? 'bg-blue-600 text-white rounded-tr-none' : 'bg-white dark:bg-gray-700 text-gray-800 dark:text-white border border-gray-200 dark:border-gray-600 rounded-tl-none'}">
                    <p id="widget-msg-${index}">${msg.text}</p>
                    <p class="text-[10px] ${isUser ? 'text-blue-200' : 'text-gray-400'} mt-1 text-right">${msg.time}</p>
                </div>
            `;
            container.appendChild(div);

            // Dịch tin nhắn
            const msgEl = document.getElementById(`widget-msg-${index}`);
            if (msgEl) {
                autoTranslate(msg.text, currentLang).then(trans => msgEl.innerText = trans);
            }
        });
        // Scroll to bottom
        container.scrollTop = container.scrollHeight;
    }
}

// Khởi tạo Chat Widget khi load trang
document.addEventListener('DOMContentLoaded', () => {
    initChatWidget();
});

// --- Sidebar Logic (Mới thêm) ---
function openSidebar() {
    document.getElementById('mobile-sidebar').classList.remove('-translate-x-full');
    document.getElementById('sidebar-overlay').classList.remove('hidden');
    document.body.classList.add('overflow-hidden'); // Khóa cuộn trang
}

function closeSidebar() {
    document.getElementById('mobile-sidebar').classList.add('-translate-x-full');
    document.getElementById('sidebar-overlay').classList.add('hidden');
    document.body.classList.remove('overflow-hidden');
}
// e:\PhoneShop\js\home.js

// 1. Thêm hàm xử lý đường dẫn ảnh ở đầu file hoặc trước renderProducts
function resolveImgPath(path) {
    if (path && path.startsWith('../')) {
        return path.replace('../', '');
    }
    return path;
}

// 2. Sửa trong hàm renderProducts để dùng resolveImgPath
// 3. Thêm lắng nghe sự kiện 'storage' để cập nhật realtime
