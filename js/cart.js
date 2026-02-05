// Dữ liệu sản phẩm (Cần thiết để lấy danh sách màu sắc khi chỉnh sửa)
const productsData = [
    {
        id: 1,
        name: "iPhone 15 Pro Max",
        price: 34990000,
        image: "https://cdn.tgdd.vn/Products/Images/42/305658/iphone-15-pro-max-blue-thumbnew-600x600.jpg",
        colors: [{name: "Titan Xanh", image: "https://cdn.tgdd.vn/Products/Images/42/305658/iphone-15-pro-max-blue-thumbnew-600x600.jpg"}, {name: "Titan Tự Nhiên", image: "https://cdn.tgdd.vn/Products/Images/42/305658/iphone-15-pro-max-grey-thumbnew-600x600.jpg"}]
    },
    {
        id: 2,
        name: "Samsung Galaxy S24 Ultra",
        price: 29990000,
        image: "https://cdn.tgdd.vn/Products/Images/42/307174/samsung-galaxy-s24-ultra-grey-thumbnew-600x600.jpg",
        colors: [{name: "Xám Titan", image: "https://cdn.tgdd.vn/Products/Images/42/307174/samsung-galaxy-s24-ultra-grey-thumbnew-600x600.jpg"}, {name: "Đen Titan", image: "https://cdn.tgdd.vn/Products/Images/42/307174/samsung-galaxy-s24-ultra-black-thumbnew-600x600.jpg"}]
    },
    {
        id: 3,
        name: "Macbook Air M2",
        price: 28990000,
        image: "https://cdn.tgdd.vn/Products/Images/44/282827/apple-macbook-air-m2-2022-16gb-256gb-thumb-600x600.jpg",
        colors: [{name: "Midnight", image: "https://cdn.tgdd.vn/Products/Images/44/282827/apple-macbook-air-m2-2022-16gb-256gb-thumb-600x600.jpg"}, {name: "Starlight", image: "https://cdn.tgdd.vn/Products/Images/44/282827/apple-macbook-air-m2-2022-16gb-256gb-gold-thumb-600x600.jpg"}]
    },
    {
        id: 4,
        name: "iPhone 13",
        price: 15990000,
        image: "https://cdn.tgdd.vn/Products/Images/42/251192/iphone-13-pink-thumbnew-600x600.jpg",
        colors: [{name: "Hồng", image: "https://cdn.tgdd.vn/Products/Images/42/251192/iphone-13-pink-thumbnew-600x600.jpg"}]
    },
    {
        id: 5,
        name: "OPPO Find N3",
        price: 44990000,
        image: "img/sản phẩm/oppo-find-n3.jpg",
        colors: [
            { name: "Đen", image: "img/sản phẩm/oppo-find-n3-black.jpg" },
            { name: "Vàng", image: "img/sản phẩm/oppo-find-n3-gold.jpg" }
        ]
    },
    {
        id: 6,
        name: "Xiaomi 14 Ultra",
        price: 32990000,
        image: "img/sản phẩm/xiaomi-14-ultra.jpg",
        colors: [
            { name: "Trắng", image: "img/sản phẩm/xiaomi-14-ultra-white.jpg" },
            { name: "Đen", image: "img/sản phẩm/xiaomi-14-ultra-black.jpg" }
        ]
    },
    {
        id: 7,
        name: "Samsung Galaxy Z Fold5",
        price: 40990000,
        image: "img/sản phẩm/galaxy-z-fold5.jpg",
        colors: [
            { name: "Xanh Icy", image: "img/sản phẩm/galaxy-z-fold5-icy.jpg" },
            { name: "Kem", image: "img/sản phẩm/galaxy-z-fold5-cream.jpg" }
        ]
    }
];

// Dữ liệu dịch thuật cho trang giỏ hàng
const cartTranslations = {
    vi: {
        continue_shopping: "Tiếp tục mua sắm",
        your_cart: "Giỏ hàng của bạn",
        product: "Sản phẩm",
        quantity: "Số lượng",
        subtotal: "Thành tiền",
        action_delete: "Xóa",
        table_action: "Hành động",
        update_item: "Cập nhật sản phẩm",
        select_color: "Chọn màu sắc:",
        cancel: "Hủy",
        save: "Lưu thay đổi",
        cart_empty: "Giỏ hàng của bạn đang trống.",
        shop_now: "Mua sắm ngay",
        order_summary: "Tổng quan đơn hàng",
        provisional: "Tạm tính",
        discount: "Giảm giá",
        total: "Tổng cộng",
        checkout: "Thanh toán",
        confirm_delete: "Bạn có chắc chắn muốn xóa sản phẩm này?",
        color: "Màu"
    },
    en: {
        continue_shopping: "Continue Shopping",
        your_cart: "Your Cart",
        product: "Product",
        quantity: "Quantity",
        subtotal: "Subtotal",
        action_delete: "Delete",
        table_action: "Actions",
        update_item: "Update Product",
        select_color: "Select Color:",
        cancel: "Cancel",
        save: "Save Changes",
        cart_empty: "Your cart is empty.",
        shop_now: "Shop Now",
        order_summary: "Order Summary",
        provisional: "Provisional",
        discount: "Discount",
        total: "Total",
        checkout: "Checkout",
        confirm_delete: "Are you sure you want to remove this item?",
        color: "Color"
    },
    zh: {
        continue_shopping: "继续购物",
        your_cart: "您的购物车",
        product: "产品",
        quantity: "数量",
        subtotal: "小计",
        action_delete: "删除",
        table_action: "操作",
        update_item: "更新产品",
        select_color: "选择颜色:",
        cancel: "取消",
        save: "保存更改",
        cart_empty: "您的购物车是空的。",
        shop_now: "立即购买",
        order_summary: "订单摘要",
        provisional: "暂定",
        discount: "折扣",
        total: "总计",
        checkout: "结账",
        confirm_delete: "您确定要删除此商品吗？",
        color: "颜色"
    },
    ko: {
        continue_shopping: "쇼핑 계속하기",
        your_cart: "장바구니",
        product: "상품",
        quantity: "수량",
        subtotal: "소계",
        action_delete: "삭제",
        table_action: "작업",
        update_item: "상품 업데이트",
        select_color: "색상 선택:",
        cancel: "취소",
        save: "변경 사항 저장",
        cart_empty: "장바구니가 비어 있습니다.",
        shop_now: "지금 쇼핑하기",
        order_summary: "주문 요약",
        provisional: "잠정",
        discount: "할인",
        total: "합계",
        checkout: "결제",
        confirm_delete: "이 항목을 삭제하시겠습니까?",
        color: "색상"
    },
    ja: {
        continue_shopping: "買い物を続ける",
        your_cart: "カート",
        product: "商品",
        quantity: "数量",
        subtotal: "小計",
        action_delete: "削除",
        table_action: "操作",
        update_item: "商品を更新",
        select_color: "色を選択:",
        cancel: "キャンセル",
        save: "変更を保存",
        cart_empty: "カートは空です。",
        shop_now: "今すぐ購入",
        order_summary: "注文概要",
        provisional: "暫定",
        discount: "割引",
        total: "合計",
        checkout: "チェックアウト",
        confirm_delete: "この商品を削除してもよろしいですか？",
        color: "色"
    },
    ru: {
        continue_shopping: "Продолжить покупки",
        your_cart: "Ваша корзина",
        product: "Товар",
        quantity: "Количество",
        subtotal: "Подытог",
        action_delete: "Удалить",
        table_action: "Действия",
        update_item: "Обновить товар",
        select_color: "Выберите цвет:",
        cancel: "Отмена",
        save: "Сохранить",
        cart_empty: "Ваша корзина пуста.",
        shop_now: "Купить сейчас",
        order_summary: "Сводка заказа",
        provisional: "Предварительно",
        discount: "Скидка",
        total: "Итого",
        checkout: "Оформить",
        confirm_delete: "Вы уверены, что хотите удалить этот товар?",
        color: "Цвет"
    }
};

// Dữ liệu dịch cho màu sắc
const colorTranslations = {
    vi: { "Titan Xanh": "Titan Xanh", "Titan Tự Nhiên": "Titan Tự Nhiên", "Xám Titan": "Xám Titan", "Đen Titan": "Đen Titan", "Midnight": "Midnight", "Starlight": "Starlight", "Hồng": "Hồng", "Mặc định": "Mặc định" },
    en: { "Titan Xanh": "Blue Titanium", "Titan Tự Nhiên": "Natural Titanium", "Xám Titan": "Titanium Gray", "Đen Titan": "Titanium Black", "Midnight": "Midnight", "Starlight": "Starlight", "Hồng": "Pink", "Mặc định": "Default" },
    zh: { "Titan Xanh": "蓝色钛金属", "Titan Tự Nhiên": "原色钛金属", "Xám Titan": "灰色钛金属", "Đen Titan": "黑色钛金属", "Midnight": "午夜色", "Starlight": "星光色", "Hồng": "粉色", "Mặc định": "默认" },
    ko: { "Titan Xanh": "블루 티타늄", "Titan Tự Nhiên": "내추럴 티타늄", "Xám Titan": "그레이 티타늄", "Đen Titan": "블랙 티타늄", "Midnight": "미드나이트", "Starlight": "스타라이트", "Hồng": "핑크", "Mặc định": "기본" },
    ja: { "Titan Xanh": "ブルーチタニウム", "Titan Tự Nhiên": "ナチュラルチタニウム", "Xám Titan": "グレーチタニウム", "Đen Titan": "ブラックチタニウム", "Midnight": "ミッドナイト", "Starlight": "スターライト", "Hồng": "ピンク", "Mặc định": "デフォルト" },
    ru: { "Titan Xanh": "Синий титан", "Titan Tự Nhiên": "Натуральный титан", "Xám Titan": "Серый титан", "Đen Titan": "Черный титан", "Midnight": "Полночь", "Starlight": "Сияющая звезда", "Hồng": "Розовый", "Mặc định": "По умолчанию" }
};

function getColorTrans(text) {
    const lang = localStorage.getItem('shop_language') || 'vi';
    return (colorTranslations[lang] && colorTranslations[lang][text]) ? colorTranslations[lang][text] : text;
}

// Cấu hình tiền tệ (Copy từ home.js để dùng chung)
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

// Helper xử lý đường dẫn ảnh cho trang cart.html (nằm trong thư mục html/)
function resolveImgPath(path) {
    if (!path) return '';
    if (path.startsWith('http') || path.startsWith('data:')) return path;
    if (path.startsWith('../')) return path;
    return '../' + path;
}

function getTrans(key) {
    const lang = localStorage.getItem('shop_language') || 'vi';
    return cartTranslations[lang] ? cartTranslations[lang][key] : cartTranslations['vi'][key];
}

function setLanguage(lang) {
    if (!lang) lang = localStorage.getItem('shop_language') || 'vi';
    localStorage.setItem('shop_language', lang);
    const langData = cartTranslations[lang];
    if (!langData) return;

    document.querySelectorAll('[data-lang]').forEach(el => {
        const key = el.getAttribute('data-lang');
        if (langData[key]) {
            el.innerText = langData[key];
        }
    });
    
    const langDropdown = document.getElementById('lang-dropdown');
    if (langDropdown) langDropdown.classList.add('hidden');
}

let cart = JSON.parse(localStorage.getItem('shop_cart')) || [];

function renderCart() {
    const tbody = document.getElementById('cart-items-body');
    const emptyMsg = document.getElementById('cart-empty-msg');
    
    if (cart.length === 0) {
        tbody.parentElement.classList.add('hidden'); // Ẩn bảng
        emptyMsg.classList.remove('hidden');
        updateSummary();
        return;
    }

    tbody.parentElement.classList.remove('hidden');
    emptyMsg.classList.add('hidden');
    tbody.innerHTML = '';

    cart.forEach((item, index) => {
        const tr = document.createElement('tr');
        tr.className = 'border-b border-gray-100 dark:border-gray-700 last:border-0';
        tr.innerHTML = `
            <td class="px-6 py-4">
                <div class="flex items-center">
                    <img src="${resolveImgPath(item.image)}" alt="${item.name}" class="w-16 h-16 object-cover rounded-md border border-gray-200 dark:border-gray-600 mr-4">
                    <div>
                        <h3 class="font-medium text-gray-800 dark:text-white">${item.name}</h3>
                        <p class="text-xs text-gray-500 dark:text-gray-400">${getTrans('color')}: ${getColorTrans(item.color)}</p>
                        <p class="text-sm text-blue-600 font-bold mt-1">${formatCurrency(item.price)}</p>
                    </div>
                </div>
            </td>
            <td class="px-6 py-4">
                <div class="flex items-center justify-center border border-gray-300 dark:border-gray-600 rounded-lg w-fit mx-auto">
                    <button onclick="changeQuantity(${index}, -1)" class="px-3 py-1 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-l-lg">-</button>
                    <input type="text" value="${item.quantity}" readonly class="w-10 text-center bg-transparent border-none focus:ring-0 text-gray-800 dark:text-white font-medium text-sm">
                    <button onclick="changeQuantity(${index}, 1)" class="px-3 py-1 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-r-lg">+</button>
                </div>
            </td>
            <td class="px-6 py-4 text-right font-bold text-gray-800 dark:text-white">
                ${formatCurrency(item.price * item.quantity)}
            </td>
            <td class="px-6 py-4 text-center">
                <button onclick="openEditModal(${index})" class="text-blue-500 hover:text-blue-700 transition-colors p-2 rounded-full hover:bg-blue-50 dark:hover:bg-blue-900/20 mr-1">
                    <i class="fa-solid fa-pen"></i>
                </button>
                <button onclick="removeItem(${index})" class="text-red-500 hover:text-red-700 transition-colors p-2 rounded-full hover:bg-red-50 dark:hover:bg-red-900/20">
                    <i class="fa-solid fa-trash"></i>
                </button>
            </td>
        `;
        tbody.appendChild(tr);
    });

    updateSummary();
}

function changeQuantity(index, delta) {
    if (cart[index]) {
        cart[index].quantity += delta;
        if (cart[index].quantity < 1) cart[index].quantity = 1;
        saveCart();
        renderCart();
    }
}

function removeItem(index) {
    if (confirm(getTrans('confirm_delete'))) {
        cart.splice(index, 1);
        saveCart();
        renderCart();
    }
}

// --- Edit Modal Logic ---
const editModal = document.getElementById('edit-modal');
let currentEditIndex = null;
let selectedEditColor = null;
let selectedEditImage = null;

function openEditModal(index) {
    currentEditIndex = index;
    const item = cart[index];
    const product = productsData.find(p => p.id === item.id);

    if (!product) {
        alert("Không tìm thấy thông tin sản phẩm!");
        return;
    }

    document.getElementById('edit-item-name').innerText = item.name;
    document.getElementById('edit-img-preview').src = resolveImgPath(item.image);
    
    const colorContainer = document.getElementById('edit-color-options');
    colorContainer.innerHTML = '';

    // Mặc định chọn màu hiện tại
    selectedEditColor = item.color;
    selectedEditImage = item.image;

    if (product.colors && product.colors.length > 0) {
        product.colors.forEach(color => {
            const btn = document.createElement('button');
            const isSelected = color.name === item.color;
            btn.className = `w-10 h-10 rounded-full border-2 focus:outline-none transition-transform hover:scale-110 ${isSelected ? 'border-blue-600 ring-2 ring-blue-100' : 'border-gray-200 dark:border-gray-600'}`;
            btn.style.backgroundImage = `url('${resolveImgPath(color.image)}')`;
            btn.style.backgroundSize = 'cover';
            btn.title = color.name;
            
            btn.onclick = () => {
                selectedEditColor = color.name;
                selectedEditImage = color.image;
                document.getElementById('edit-img-preview').src = resolveImgPath(color.image);
                
                // Update UI active state
                Array.from(colorContainer.children).forEach(c => c.classList.remove('border-blue-600', 'ring-2', 'ring-blue-100'));
                Array.from(colorContainer.children).forEach(c => c.classList.add('border-gray-200', 'dark:border-gray-600'));
                btn.classList.remove('border-gray-200', 'dark:border-gray-600');
                btn.classList.add('border-blue-600', 'ring-2', 'ring-blue-100');
            };
            colorContainer.appendChild(btn);
        });
    } else {
        colorContainer.innerHTML = '<span class="text-sm text-gray-500 italic">Sản phẩm này không có tùy chọn màu.</span>';
    }

    editModal.classList.remove('hidden');
}

function closeEditModal() {
    editModal.classList.add('hidden');
}

function saveCartItem() {
    if (currentEditIndex !== null && cart[currentEditIndex]) {
        cart[currentEditIndex].color = selectedEditColor;
        cart[currentEditIndex].image = selectedEditImage;
        saveCart();
        renderCart();
        closeEditModal();
    }
}

function saveCart() {
    localStorage.setItem('shop_cart', JSON.stringify(cart));
}

function updateSummary() {
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    document.getElementById('cart-subtotal').innerText = formatCurrency(total);
    document.getElementById('cart-discount').innerText = formatCurrency(0);
    document.getElementById('cart-total').innerText = formatCurrency(total);
}

// Theme Toggle Logic (Copy để hoạt động độc lập)
function initTheme() {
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

// Init (Gọi setLanguage trước khi render để đảm bảo text đúng)
setLanguage();
renderCart();
initTheme();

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
