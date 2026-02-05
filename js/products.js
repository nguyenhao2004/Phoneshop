// Dữ liệu dịch thuật
const translations = {
    vi: {
        search_placeholder: "Tìm tên sản phẩm...",
        nav_home: "Trang chủ", nav_products: "Sản phẩm", nav_promos: "Khuyến mãi", nav_services: "Dịch vụ",
        filter: "Bộ lọc", reset: "Đặt lại", categories: "Danh mục", brands: "Thương hiệu", price_range: "Khoảng giá",
        price_all: "Tất cả", price_under_10: "Dưới 10 triệu", price_10_20: "10 - 20 triệu", price_over_20: "Trên 20 triệu",
        showing: "Hiển thị", products_result: "sản phẩm", sort_by: "Sắp xếp:",
        sort_default: "Mặc định", sort_price_asc: "Giá tăng dần", sort_price_desc: "Giá giảm dần", sort_name_asc: "Tên A-Z",
        no_products_found: "Không tìm thấy sản phẩm nào phù hợp.",
        added_to_cart: "Đã thêm {name} vào giỏ hàng!",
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
        search_placeholder: "Search product name...",
        nav_home: "Home", nav_products: "Products", nav_promos: "Promotions", nav_services: "Services",
        filter: "Filter", reset: "Reset", categories: "Categories", brands: "Brands", price_range: "Price Range",
        price_all: "All", price_under_10: "Under 10M", price_10_20: "10M - 20M", price_over_20: "Over 20M",
        showing: "Showing", products_result: "products", sort_by: "Sort by:",
        sort_default: "Default", sort_price_asc: "Price: Low to High", sort_price_desc: "Price: High to Low", sort_name_asc: "Name: A-Z",
        no_products_found: "No matching products found.",
        added_to_cart: "Added {name} to cart!",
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
        search_placeholder: "搜索产品名称...",
        nav_home: "首页", nav_products: "产品", nav_promos: "促销", nav_services: "服务",
        filter: "筛选", reset: "重置", categories: "分类", brands: "品牌", price_range: "价格范围",
        price_all: "全部", price_under_10: "1000万以下", price_10_20: "1000万 - 2000万", price_over_20: "2000万以上",
        showing: "显示", products_result: "产品", sort_by: "排序:",
        sort_default: "默认", sort_price_asc: "价格从低到高", sort_price_desc: "价格从高到低", sort_name_asc: "名称 A-Z",
        no_products_found: "未找到匹配的产品。",
        added_to_cart: "已将 {name} 加入购物车！",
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
        search_placeholder: "상품명 검색...",
        nav_home: "홈", nav_products: "상품", nav_promos: "프로모션", nav_services: "서비스",
        filter: "필터", reset: "초기화", categories: "카테고리", brands: "브랜드", price_range: "가격 범위",
        price_all: "전체", price_under_10: "1000만 미만", price_10_20: "1000만 - 2000만", price_over_20: "2000만 이상",
        showing: "표시 중", products_result: "상품", sort_by: "정렬:",
        sort_default: "기본", sort_price_asc: "가격 낮은순", sort_price_desc: "가격 높은순", sort_name_asc: "이름 A-Z",
        no_products_found: "일치하는 상품이 없습니다.",
        added_to_cart: "{name}이(가) 장바구니에 추가되었습니다!",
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
        search_placeholder: "商品名を検索...",
        nav_home: "ホーム", nav_products: "商品", nav_promos: "プロモーション", nav_services: "サービス",
        filter: "フィルター", reset: "リセット", categories: "カテゴリ", brands: "ブランド", price_range: "価格帯",
        price_all: "すべて", price_under_10: "1000万未満", price_10_20: "1000万 - 2000万", price_over_20: "2000万以上",
        showing: "表示中", products_result: "商品", sort_by: "並び替え:",
        sort_default: "デフォルト", sort_price_asc: "価格の安い順", sort_price_desc: "価格の高い順", sort_name_asc: "名前 A-Z",
        no_products_found: "一致する商品は見つかりませんでした。",
        added_to_cart: "{name} をカートに追加しました！",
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
        search_placeholder: "Поиск по названию...",
        nav_home: "Главная", nav_products: "Товары", nav_promos: "Акции", nav_services: "Услуги",
        filter: "Фильтр", reset: "Сброс", categories: "Категории", brands: "Бренды", price_range: "Диапазон цен",
        price_all: "Все", price_under_10: "До 10 млн", price_10_20: "10 - 20 млн", price_over_20: "Более 20 млн",
        showing: "Показано", products_result: "товаров", sort_by: "Сортировка:",
        sort_default: "По умолчанию", sort_price_asc: "Цена: по возрастанию", sort_price_desc: "Цена: по убыванию", sort_name_asc: "Имя А-Я",
        no_products_found: "Товары не найдены.",
        added_to_cart: "{name} добавлен в корзину!",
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

// Dữ liệu dịch danh mục
const categoryTranslations = {
    vi: { "Điện thoại": "Điện thoại", "Laptop": "Laptop", "iPhone": "iPhone", "Samsung": "Samsung", "Macbook": "Macbook" },
    en: { "Điện thoại": "Phone", "Laptop": "Laptop", "iPhone": "iPhone", "Samsung": "Samsung", "Macbook": "Macbook" },
    zh: { "Điện thoại": "手机", "Laptop": "笔记本电脑", "iPhone": "iPhone", "Samsung": "三星", "Macbook": "Macbook" },
    ko: { "Điện thoại": "휴대전화", "Laptop": "노트북", "iPhone": "아이폰", "Samsung": "삼성", "Macbook": "맥북" },
    ja: { "Điện thoại": "電話", "Laptop": "ノートパソコン", "iPhone": "iPhone", "Samsung": "サムスン", "Macbook": "Macbook" },
    ru: { "Điện thoại": "Телефон", "Laptop": "Ноутбук", "iPhone": "iPhone", "Samsung": "Samsung", "Macbook": "Macbook" }
};

function getCategoryTrans(text) {
    const lang = localStorage.getItem('shop_language') || 'vi';
    if (!text) return text;
    // Xử lý danh mục ghép (VD: "Điện thoại - iPhone")
    if (text.includes(' - ')) {
        return text.split(' - ').map(part => getCategoryTrans(part.trim())).join(' - ');
    }
    const langData = categoryTranslations[lang];
    return (langData && langData[text]) ? langData[text] : text;
}

function formatCurrency(amount) {
    const lang = localStorage.getItem('shop_language') || 'vi';
    const config = currencyConfig[lang] || currencyConfig.vi;
    return new Intl.NumberFormat(config.locale, { style: 'currency', currency: config.code }).format(amount * config.rate);
}

// Helper xử lý đường dẫn ảnh cho trang products.html (nằm trong thư mục html/)
function resolveImgPath(path) {
    if (!path) return '';
    if (path.startsWith('http') || path.startsWith('data:')) return path;
    if (path.startsWith('../')) return path;
    return '../' + path;
}

// Dữ liệu sản phẩm mẫu (Fallback nếu không có localStorage) - sử dụng ảnh trong thư mục img/
const defaultProducts = [
    { id: 1, name: "iPhone 15 128GB", brand: "Apple", price: 22990000, category: "Điện thoại - iPhone", image: "../img/sanpham/iphone15.webp", rating: 4.6 },
    { id: 2, name: "iPhone 17 Pro Max", brand: "Apple", price: 38990000, category: "Điện thoại - iPhone", image: "../img/sanpham/iphone17.webp", rating: 4.8 },
    { id: 3, name: "OPPO A18", brand: "OPPO", price: 4290000, category: "Điện thoại - OPPO", image: "../img/sanpham/oppoA18.jpg", rating: 4.4 },
    { id: 4, name: "OPPO A5", brand: "OPPO", price: 3490000, category: "Điện thoại - OPPO", image: "../img/sanpham/oppoA5.jpg", rating: 4.3 },
    { id: 5, name: "vivo X200 Pro Mini", brand: "vivo", price: 15990000, category: "Điện thoại - Samsung", image: "../img/sanpham/vivox200promini.webp", rating: 4.5 },
    { id: 6, name: "Xiaomi 15 Ultra 5G", brand: "Xiaomi", price: 22990000, category: "Điện thoại - Xiaomi", image: "../img/sanpham/xiaomi15ultra5g.webp", rating: 4.7 },
    { id: 7, name: "Xiaomi 17 Pro Max", brand: "Xiaomi", price: 25990000, category: "Điện thoại - Xiaomi", image: "../img/sanpham/xiaomi17promax.webp", rating: 4.6 },
    { id: 8, name: "Xiaomi 17 Ultra", brand: "Xiaomi", price: 27990000, category: "Điện thoại - Xiaomi", image: "../img/sanpham/xiaomi17ultra.webp", rating: 4.8 },
    { id: 9, name: "MSI Katana 15 Pro", brand: "MSI", price: 28990000, category: "Laptop - Gaming", image: "../img/laptop/laptop_msi_katana15pro.webp", rating: 4.5 },
    { id: 10, name: "Samsung Galaxy Book5 Pro", brand: "Samsung", price: 31990000, category: "Laptop - Gaming", image: "../img/laptop/samsung_galaxy_box5pro.webp", rating: 4.6 }
];

// Lấy dữ liệu từ localStorage (ưu tiên) hoặc dùng mặc định
let productsData = JSON.parse(localStorage.getItem('shop_products')) || defaultProducts;

// Loại bỏ sản phẩm trùng lặp (nếu có) dựa trên ID
productsData = productsData.filter((product, index, self) =>
    index === self.findIndex((t) => (
        t.id === product.id
    ))
);

let currentFilteredProducts = [...productsData];

document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    
    const savedLang = localStorage.getItem('shop_language') || 'vi';
    setLanguage(savedLang);
    
    renderCategoriesFilter();
    renderBrandsFilter();
    applyFilters(); // Render lần đầu
    updateCartCount();

    // Event Listeners
    document.getElementById('filter-search').addEventListener('input', applyFilters);
    document.getElementById('sort-select').addEventListener('change', applyFilters);
    
    // Price Radio Listeners
    document.querySelectorAll('input[name="price"]').forEach(radio => {
        radio.addEventListener('change', applyFilters);
    });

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

function renderCategoriesFilter() {
    const container = document.getElementById('filter-categories');
    const lang = localStorage.getItem('shop_language') || 'vi';
    const allText = translations[lang].price_all || "Tất cả";
    
    // Lưu lại trạng thái checked hiện tại (nếu có) để restore sau khi render lại
    const checkedValues = Array.from(document.querySelectorAll('.cat-checkbox:checked')).map(cb => cb.value);

    // Lấy danh sách category duy nhất từ dữ liệu sản phẩm
    const categories = new Set();
    productsData.forEach(p => {
        if(p.category) {
            // Lấy cấp cha (VD: "Điện thoại" từ "Điện thoại - iPhone")
            const parent = p.category.split(' - ')[0];
            categories.add(parent);
        }
    });

    container.innerHTML = `
        <label class="flex items-center space-x-2 cursor-pointer">
            <input type="checkbox" value="all" checked class="cat-checkbox text-blue-600 focus:ring-blue-500 rounded" onchange="handleCatChange(this)">
            <span class="text-sm text-gray-600 dark:text-gray-400">${allText}</span>
        </label>
    `;

    categories.forEach(cat => {
        container.innerHTML += `
            <label class="flex items-center space-x-2 cursor-pointer">
                <input type="checkbox" value="${cat}" class="cat-checkbox text-blue-600 focus:ring-blue-500 rounded" onchange="handleCatChange(this)">
                <span class="text-sm text-gray-600 dark:text-gray-400">${getCategoryTrans(cat)}</span>
            </label>
        `;
    });
    
    // Restore checked state (nếu danh sách checked không rỗng và không phải chỉ có 'all')
    if (checkedValues.length > 0 && !checkedValues.includes('all')) {
        const allCb = container.querySelector('input[value="all"]');
        if(allCb) allCb.checked = false;
        
        checkedValues.forEach(val => {
            const cb = container.querySelector(`input[value="${val}"]`);
            if(cb) cb.checked = true;
        });
    }
}

function handleCatChange(checkbox) {
    const allCheckboxes = document.querySelectorAll('.cat-checkbox');
    if (checkbox.value === 'all') {
        if (checkbox.checked) {
            allCheckboxes.forEach(cb => { if(cb.value !== 'all') cb.checked = false; });
        }
    } else {
        document.querySelector('.cat-checkbox[value="all"]').checked = false;
    }
    // Nếu không chọn gì thì tự check lại All
    const anyChecked = Array.from(allCheckboxes).some(cb => cb.checked);
    if (!anyChecked) document.querySelector('.cat-checkbox[value="all"]').checked = true;

    applyFilters();
}

function renderBrandsFilter() {
    const container = document.getElementById('filter-brands');
    if (!container) return;
    const lang = localStorage.getItem('shop_language') || 'vi';
    const allText = translations[lang].price_all || "Tất cả";

    const checkedValues = Array.from(document.querySelectorAll('.brand-checkbox:checked')).map(cb => cb.value);
    const brands = new Set();
    productsData.forEach(p => {
        if (p.brand) brands.add(p.brand);
    });

    container.innerHTML = `
        <label class="flex items-center space-x-2 cursor-pointer">
            <input type="checkbox" value="all" checked class="brand-checkbox text-blue-600 focus:ring-blue-500 rounded" onchange="handleBrandChange(this)">
            <span class="text-sm text-gray-600 dark:text-gray-400">${allText}</span>
        </label>
    `;

    brands.forEach(brand => {
        container.innerHTML += `
            <label class="flex items-center space-x-2 cursor-pointer">
                <input type="checkbox" value="${brand}" class="brand-checkbox text-blue-600 focus:ring-blue-500 rounded" onchange="handleBrandChange(this)">
                <span class="text-sm text-gray-600 dark:text-gray-400">${brand}</span>
            </label>
        `;
    });

    if (checkedValues.length > 0 && !checkedValues.includes('all')) {
        const allCb = container.querySelector('input[value="all"]');
        if(allCb) allCb.checked = false;
        checkedValues.forEach(val => {
            const cb = container.querySelector(`input[value="${val}"]`);
            if(cb) cb.checked = true;
        });
    }
}

function handleBrandChange(checkbox) {
    const allCheckboxes = document.querySelectorAll('.brand-checkbox');
    if (checkbox.value === 'all') {
        if (checkbox.checked) {
            allCheckboxes.forEach(cb => { if(cb.value !== 'all') cb.checked = false; });
        }
    } else {
        document.querySelector('.brand-checkbox[value="all"]').checked = false;
    }
    const anyChecked = Array.from(allCheckboxes).some(cb => cb.checked);
    if (!anyChecked) document.querySelector('.brand-checkbox[value="all"]').checked = true;

    applyFilters();
}

function applyFilters() {
    const keyword = document.getElementById('filter-search').value.toLowerCase();
    const sortType = document.getElementById('sort-select').value;
    const priceRange = document.querySelector('input[name="price"]:checked').value;
    
    // Lấy danh sách category được chọn
    const selectedCats = Array.from(document.querySelectorAll('.cat-checkbox:checked')).map(cb => cb.value);
    const isAllCats = selectedCats.includes('all');

    // Lấy danh sách brand được chọn
    const selectedBrands = Array.from(document.querySelectorAll('.brand-checkbox:checked')).map(cb => cb.value);
    const isAllBrands = selectedBrands.includes('all');

    // 1. Filter
    currentFilteredProducts = productsData.filter(p => {
        // Search
        const matchName = p.name.toLowerCase().includes(keyword);
        
        // Category
        let matchCat = isAllCats;
        if (!isAllCats) {
            matchCat = selectedCats.some(cat => p.category.includes(cat));
        }

        // Brand
        let matchBrand = isAllBrands;
        if (!isAllBrands) {
            matchBrand = selectedBrands.includes(p.brand);
        }

        // Price
        let matchPrice = true;
        if (priceRange === 'under_10') matchPrice = p.price < 10000000;
        else if (priceRange === '10_20') matchPrice = p.price >= 10000000 && p.price <= 20000000;
        else if (priceRange === 'over_20') matchPrice = p.price > 20000000;

        return matchName && matchCat && matchBrand && matchPrice && p.active !== false;
    });

    // 2. Sort
    if (sortType === 'price_asc') {
        currentFilteredProducts.sort((a, b) => a.price - b.price);
    } else if (sortType === 'price_desc') {
        currentFilteredProducts.sort((a, b) => b.price - a.price);
    } else if (sortType === 'name_asc') {
        currentFilteredProducts.sort((a, b) => a.name.localeCompare(b.name));
    }

    renderProductsGrid();
}

function renderProductsGrid() {
    const grid = document.getElementById('products-grid');
    const countEl = document.getElementById('product-count');
    const emptyState = document.getElementById('empty-state');

    countEl.innerText = currentFilteredProducts.length;
    grid.innerHTML = '';

    if (currentFilteredProducts.length === 0) {
        emptyState.classList.remove('hidden');
        return;
    }
    emptyState.classList.add('hidden');

    currentFilteredProducts.forEach(prod => {
        const div = document.createElement('div');
        div.className = 'bg-white dark:bg-gray-800 rounded-xl p-3 shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md transition-all cursor-pointer group';
        div.onclick = () => window.location.href = `product-detail.html?id=${prod.id}`;
        
        div.innerHTML = `
            <div class="h-40 flex items-center justify-center relative overflow-hidden rounded-lg bg-gray-50 dark:bg-gray-700/50 mb-3">
                <img src="${resolveImgPath(prod.image)}" alt="${prod.name}" class="h-full w-full object-contain p-4 transition-transform duration-300 group-hover:scale-110 mix-blend-multiply dark:mix-blend-normal">
            </div>
            <div>
                <p class="text-xs text-gray-500 dark:text-gray-400 mb-1 truncate">${getCategoryTrans(prod.category)}</p>
                <h3 class="font-medium text-gray-800 dark:text-white text-sm mb-1 line-clamp-2 h-10 leading-5 group-hover:text-blue-600 transition-colors">${prod.name}</h3>
                <div class="flex items-center justify-between mt-2">
                    <span class="text-blue-600 font-bold text-base">${formatCurrency(prod.price)}</span>
                    <button class="w-8 h-8 flex items-center justify-center rounded-full bg-blue-50 dark:bg-gray-700 text-blue-600 dark:text-blue-400 hover:bg-blue-600 hover:text-white transition-colors" onclick="event.stopPropagation(); addToCart(${prod.id})">
                        <i class="fa-solid fa-cart-plus text-xs"></i>
                    </button>
                </div>
            </div>
        `;
        grid.appendChild(div);
    });
}

function resetFilters() {
    document.getElementById('filter-search').value = '';
    document.querySelector('.cat-checkbox[value="all"]').checked = true;
    document.querySelectorAll('.cat-checkbox:not([value="all"])').forEach(cb => cb.checked = false);
    document.querySelector('.brand-checkbox[value="all"]').checked = true;
    document.querySelectorAll('.brand-checkbox:not([value="all"])').forEach(cb => cb.checked = false);
    document.querySelector('input[name="price"][value="all"]').checked = true;
    document.getElementById('sort-select').value = 'default';
    applyFilters();
}

function addToCart(id) {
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
            id: product.id, name: product.name, price: product.price, image: product.image, quantity: 1, color: 'Mặc định'
        });
    }
    localStorage.setItem('shop_cart', JSON.stringify(cart));
    updateCartCount();
    
    const lang = localStorage.getItem('shop_language') || 'vi';
    const msg = translations[lang].added_to_cart.replace('{name}', product.name);
    alert(msg);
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

function setLanguage(lang) {
    localStorage.setItem('shop_language', lang);
    
    const langData = translations[lang];
    if (langData) {
        document.querySelectorAll('[data-lang]').forEach(el => {
            const key = el.getAttribute('data-lang');
            if (langData[key]) el.innerText = langData[key];
        });
        document.querySelectorAll('[data-lang-placeholder]').forEach(el => {
            const key = el.getAttribute('data-lang-placeholder');
            if (langData[key]) el.placeholder = langData[key];
        });
    }

    // Render lại bộ lọc và lưới sản phẩm để cập nhật ngôn ngữ
    renderCategoriesFilter();
    renderBrandsFilter();
    applyFilters(); 
    
    const langDropdown = document.getElementById('lang-dropdown');
    if (langDropdown) langDropdown.classList.add('hidden');
}
