// Khai báo biến conversations toàn cục để đồng bộ tin nhắn
// No longer needed as messaging is removed
 
const profileTranslations = {
    vi: {
        back_home: "Trang chủ",
        profile_title: "Hồ sơ cá nhân",
        account_info: "Thông tin tài khoản",
        order_history: "Lịch sử đơn hàng",
        address_book: "Sổ địa chỉ",
        voucher_warehouse: "Kho Voucher",
        logout: "Đăng xuất",
        personal_info: "Thông tin cá nhân",
        fullname: "Họ và tên",
        phone: "Số điện thoại",
        email: "Email",
        address: "Địa chỉ",
        save_changes: "Lưu thay đổi",
        update_success: "Cập nhật thông tin thành công!",
        add_new_address: "Thêm địa chỉ mới",
        edit: "Sửa",
        delete: "Xóa",
        default: "Mặc định",
        set_default: "Đặt làm mặc định",
        voucher_exp: "HSD",
        copy: "Sao chép",
        copied: "Đã sao chép",
        modal_add_address: "Thêm địa chỉ mới",
        modal_edit_address: "Cập nhật địa chỉ",
        cancel: "Hủy",
        save: "Lưu",
        order_id: "Mã đơn hàng",
        date: "Ngày đặt",
        total: "Tổng tiền",
        status: "Trạng thái",
        status_pending: "Chờ xử lý",
        status_shipping: "Đang giao hàng",
        status_delivered: "Đã giao hàng",
        footer_desc: "Hệ thống bán lẻ điện thoại, máy tính bảng, laptop chính hãng với giá tốt nhất và dịch vụ chuyên nghiệp.",
        view_details: "Xem chi tiết",
        buy_again: "Mua lại",
        order_status_label: "Tình trạng đơn hàng",
        order_details: "Chi tiết đơn hàng",
        customer_info: "Thông tin khách hàng",
        items: "Sản phẩm",
        close: "Đóng",
        admin_support: "Admin hỗ trợ",
        notifications: "Thông báo",
        mark_all_read: "Đọc tất cả",
        no_notifications: "Không có thông báo mới",
        "Giảm giá mùa hè": "Giảm giá mùa hè", "Miễn phí vận chuyển": "Miễn phí vận chuyển",
        discount_off: "Giảm",
        buy_again_confirm: "Xác nhận mua lại",
        buy_again_desc: "Các sản phẩm sau sẽ được thêm vào giỏ hàng:",
        add_to_cart: "Thêm vào giỏ"
    },
    en: {
        back_home: "Home",
        profile_title: "My Profile",
        account_info: "Account Info",
        order_history: "Order History",
        address_book: "Address Book",
        voucher_warehouse: "Voucher Warehouse",
        logout: "Logout",
        personal_info: "Personal Information",
        fullname: "Full Name",
        phone: "Phone Number",
        email: "Email",
        address: "Address",
        save_changes: "Save Changes",
        update_success: "Profile updated successfully!",
        add_new_address: "Add New Address",
        edit: "Edit",
        delete: "Delete",
        default: "Default",
        set_default: "Set as default",
        voucher_exp: "Exp",
        copy: "Copy",
        copied: "Copied",
        modal_add_address: "Add New Address",
        modal_edit_address: "Update Address",
        cancel: "Cancel",
        save: "Save",
        order_id: "Order ID",
        date: "Date",
        total: "Total",
        status: "Status",
        status_pending: "Pending",
        status_shipping: "Shipping",
        status_delivered: "Delivered",
        footer_desc: "Genuine retail system for phones, tablets, laptops with the best prices and professional service.",
        view_details: "View Details",
        buy_again: "Buy Again",
        order_status_label: "Order Status",
        order_details: "Order Details",
        customer_info: "Customer Info",
        items: "Items",
        close: "Close",
        admin_support: "Admin Support",
        notifications: "Notifications",
        mark_all_read: "Mark all as read",
        no_notifications: "No new notifications",
        "Giảm giá mùa hè": "Summer Sale", "Miễn phí vận chuyển": "Free Shipping",
        discount_off: "Off",
        buy_again_confirm: "Confirm Buy Again",
        buy_again_desc: "The following items will be added to your cart:",
        add_to_cart: "Add to Cart"
    },
    zh: {
        back_home: "首页",
        profile_title: "个人资料",
        account_info: "账户信息",
        order_history: "订单历史",
        address_book: "地址簿",
        voucher_warehouse: "优惠券仓库",
        logout: "退出",
        personal_info: "个人信息",
        fullname: "全名",
        phone: "电话号码",
        email: "电子邮件",
        address: "地址",
        save_changes: "保存更改",
        update_success: "个人资料更新成功！",
        add_new_address: "添加新地址",
        edit: "编辑",
        delete: "删除",
        default: "默认",
        set_default: "设为默认",
        voucher_exp: "有效期",
        copy: "复制",
        copied: "已复制",
        modal_add_address: "添加新地址",
        modal_edit_address: "更新地址",
        cancel: "取消",
        save: "保存",
        order_id: "订单号",
        date: "日期",
        total: "总计",
        status: "状态",
        status_pending: "待处理",
        status_shipping: "配送中",
        status_delivered: "已送达",
        footer_desc: "正品手机、平板电脑、笔记本电脑零售系统，价格最优，服务专业。",
        buy_again: "再次购买",
        view_details: "查看详情",
        order_status_label: "订单状态",
        order_details: "订单详情",
        customer_info: "客户信息",
        items: "产品",
        close: "关闭",
        admin_support: "管理员支持",
        notifications: "通知",
        mark_all_read: "全部标记为已读",
        no_notifications: "没有新通知",
        "Giảm giá mùa hè": "夏季特卖", "Miễn phí vận chuyển": "免费送货",
        discount_off: "减",
        buy_again_confirm: "确认再次购买",
        buy_again_desc: "以下商品将被添加到您的购物车：",
        add_to_cart: "加入购物车"
    },
    ko: {
        back_home: "홈",
        profile_title: "내 프로필",
        account_info: "계정 정보",
        order_history: "주문 내역",
        address_book: "주소록",
        voucher_warehouse: "바우처 보관함",
        logout: "로그아웃",
        personal_info: "개인 정보",
        fullname: "성명",
        phone: "전화번호",
        email: "이메일",
        address: "주소",
        save_changes: "변경 사항 저장",
        update_success: "프로필이 성공적으로 업데이트되었습니다!",
        add_new_address: "새 주소 추가",
        edit: "수정",
        delete: "삭제",
        default: "기본",
        set_default: "기본으로 설정",
        voucher_exp: "만료일",
        copy: "복사",
        copied: "복사됨",
        modal_add_address: "새 주소 추가",
        modal_edit_address: "주소 업데이트",
        cancel: "취소",
        save: "저장",
        order_id: "주문 ID",
        date: "날짜",
        total: "총계",
        status: "상태",
        status_pending: "처리 대기 중",
        status_shipping: "배송 중",
        status_delivered: "배송 완료",
        footer_desc: "최고의 가격과 전문적인 서비스를 제공하는 정품 휴대폰, 태블릿, 노트북 소매 시스템.",
        buy_again: "다시 구매",
        view_details: "세부 정보 보기",
        order_status_label: "주문 상태",
        order_details: "주문 상세",
        customer_info: "고객 정보",
        items: "상품",
        close: "닫기",
        admin_support: "관리자 지원",
        notifications: "알림",
        mark_all_read: "모두 읽음으로 표시",
        no_notifications: "새 알림 없음",
        "Giảm giá mùa hè": "여름 세일", "Miễn phí vận chuyển": "무료 배송",
        discount_off: "할인",
        buy_again_confirm: "재구매 확인",
        buy_again_desc: "다음 상품이 장바구니에 추가됩니다:",
        add_to_cart: "장바구니 담기"
    },
    ja: {
        back_home: "ホーム",
        profile_title: "プロフィール",
        account_info: "アカウント情報",
        order_history: "注文履歴",
        address_book: "アドレス帳",
        voucher_warehouse: "クーポン倉庫",
        logout: "ログアウト",
        personal_info: "個人情報",
        fullname: "氏名",
        phone: "電話番号",
        email: "メールアドレス",
        address: "住所",
        save_changes: "変更を保存",
        update_success: "プロフィールが正常に更新されました！",
        add_new_address: "新しい住所を追加",
        edit: "編集",
        delete: "削除",
        default: "デフォルト",
        set_default: "デフォルトに設定",
        voucher_exp: "有効期限",
        copy: "コピー",
        copied: "コピーしました",
        modal_add_address: "新しい住所を追加",
        modal_edit_address: "住所を更新",
        cancel: "キャンセル",
        save: "保存",
        order_id: "注文ID",
        date: "日付",
        total: "合計",
        status: "ステータス",
        status_pending: "処理待ち",
        status_shipping: "配送中",
        status_delivered: "配達済み",
        footer_desc: "最高の価格とプロフェッショナルなサービスを提供する、正規の携帯電話、タブレット、ラップトップの小売システム.",
        buy_again: "もう一度購入",
        view_details: "詳細を見る",
        order_status_label: "注文状況",
        order_details: "注文詳細",
        customer_info: "顧客情報",
        items: "商品",
        close: "閉じる",
        admin_support: "管理者サポート",
        notifications: "通知",
        mark_all_read: "すべて既読にする",
        no_notifications: "新しい通知はありません",
        "Giảm giá mùa hè": "サマーセール", "Miễn phí vận chuyển": "送料無料",
        discount_off: "オフ",
        buy_again_confirm: "再購入の確認",
        buy_again_desc: "以下の商品がカートに追加されます：",
        add_to_cart: "カートに追加"
    },
    ru: {
        back_home: "Главная",
        profile_title: "Мой профиль",
        account_info: "Информация об аккаунте",
        order_history: "История заказов",
        address_book: "Адресная книга",
        voucher_warehouse: "Склад купонов",
        logout: "Выйти",
        personal_info: "Личная информация",
        fullname: "ФИО",
        phone: "Номер телефона",
        email: "Email",
        address: "Адрес",
        save_changes: "Сохранить изменения",
        update_success: "Профиль успешно обновлен!",
        add_new_address: "Добавить новый адрес",
        edit: "Изменить",
        delete: "Удалить",
        default: "По умолчанию",
        set_default: "Установить по умолчанию",
        voucher_exp: "Срок",
        copy: "Копировать",
        copied: "Скопировано",
        modal_add_address: "Добавить новый адрес",
        modal_edit_address: "Обновить адрес",
        cancel: "Отмена",
        save: "Сохранить",
        order_id: "ID заказа",
        date: "Дата",
        total: "Итого",
        status: "Статус",
        status_pending: "В ожидании",
        status_shipping: "Доставка",
        status_delivered: "Доставлено",
        footer_desc: "Розничная сеть подлинных телефонов, планшетов и ноутбуков с лучшими ценами и профессиональным обслуживанием.",
        buy_again: "Купить снова",
        view_details: "Посмотреть детали",
        order_status_label: "Статус заказа",
        order_details: "Детали заказа",
        customer_info: "Информация о клиенте",
        items: "Товары",
        close: "Закрыть",
        admin_support: "Поддержка администратора",
        notifications: "Уведомления",
        mark_all_read: "Отметить все как прочитанные",
        no_notifications: "Нет новых уведомлений",
        "Giảm giá mùa hè": "Летняя распродажа", "Miễn phí vận chuyển": "Бесплатная доставка",
        discount_off: "Скидка",
        buy_again_confirm: "Подтвердить покупку снова",
        buy_again_desc: "Следующие товары будут добавлены в корзину:",
        add_to_cart: "В корзину"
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

// Helper xử lý đường dẫn ảnh cho trang profile.html (nằm trong thư mục html/)
function resolveImgPath(path) {
    if (!path) return '';
    if (path.startsWith('http') || path.startsWith('data:')) return path;
    if (path.startsWith('../')) return path;
    return '../' + path;
}

// Dữ liệu dịch màu sắc
const colorTranslations = {
    vi: { "Titan Xanh": "Titan Xanh", "Titan Tự Nhiên": "Titan Tự Nhiên", "Xám Titan": "Xám Titan", "Đen Titan": "Đen Titan", "Midnight": "Midnight", "Starlight": "Starlight", "Hồng": "Hồng", "Mặc định": "Mặc định" },
    en: { "Titan Xanh": "Blue Titanium", "Titan Tự Nhiên": "Natural Titanium", "Xám Titan": "Titanium Gray", "Đen Titan": "Titanium Black", "Midnight": "Midnight", "Starlight": "Starlight", "Hồng": "Pink", "Mặc định": "Default" },
    zh: { "Titan Xanh": "蓝色钛金属", "Titan Tự Nhiên": "原色钛金属", "Xám Titan": "灰色钛金属", "Đen Titan": "黑色钛金属", "Midnight": "午夜色", "Starlight": "星光色", "Hồng": "粉色", "Mặc định": "默认" },
    ko: { "Titan Xanh": "블루 티타늄", "Titan Tự Nhiên": "내추럴 티타늄", "Xám Titan": "티타늄 그레이", "Đen Titan": "티타늄 블랙", "Midnight": "미드나이트", "Starlight": "스타라이트", "Hồng": "핑크", "Mặc định": "기본" },
    ja: { "Titan Xanh": "ブルーチタン", "Titan Tự Nhiên": "ナチュラルチタン", "Xám Titan": "チタングレー", "Đen Titan": "チタンブラック", "Midnight": "ミッドナイト", "Starlight": "スターライト", "Hồng": "ピンク", "Mặc định": "デフォルト" },
    ru: { "Titan Xanh": "Синий титан", "Titan Tự Nhiên": "Натуральный титан", "Xám Titan": "Серый титан", "Đen Titan": "Черный титан", "Midnight": "Полночь", "Starlight": "Звездный свет", "Hồng": "Розовый", "Mặc định": "По умолчанию" }
};

function getColorTrans(text) {
    const lang = localStorage.getItem('shop_language') || 'vi';
    return (colorTranslations[lang] && colorTranslations[lang][text]) ? colorTranslations[lang][text] : text;
}

function setLanguage() {
    const lang = localStorage.getItem('shop_language') || 'vi';
    const langData = profileTranslations[lang];
    if (!langData) return;

    document.querySelectorAll('[data-lang]').forEach(el => {
        const key = el.getAttribute('data-lang');
        if (langData[key]) {
            el.innerText = langData[key];
        }
    });
    
    // Re-render orders to update language
    if (!document.getElementById('tab-orders').classList.contains('hidden')) {
        renderOrders();
    }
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

// Check Auth on Load
if (!localStorage.getItem('shop_user')) {
    alert("Vui lòng đăng nhập để truy cập hồ sơ!");
    window.location.href = '../index.html';
    throw new Error("Unauthorized");
}

// Mock User Data (In real app, fetch from API or localStorage)
let currentUser = JSON.parse(localStorage.getItem('shop_user')) || {
    fullname: "Nguyễn Văn A",
    email: "nguyenvana@example.com",
    phone: "0901234567",
    address: "123 Đường Lê Lợi, Quận 1, TP.HCM",
    avatar: "https://ui-avatars.com/api/?name=Nguyen+Van+A&background=random"
};

function loadUserProfile() {
    document.getElementById('profile-fullname').value = currentUser.fullname;
    document.getElementById('profile-email').value = currentUser.email;
    document.getElementById('profile-phone').value = currentUser.phone;
    document.getElementById('profile-address').value = currentUser.address;
    
    document.getElementById('profile-name-display').innerText = currentUser.fullname;
    document.getElementById('profile-email-display').innerText = currentUser.email;
    document.getElementById('profile-avatar').src = currentUser.avatar;
}

function handleAvatarUpload(input) {
    if (input.files && input.files[0]) {
        const reader = new FileReader();
        reader.onload = function(e) {
            const newAvatar = e.target.result;
            document.getElementById('profile-avatar').src = newAvatar;
            
            currentUser.avatar = newAvatar;
            localStorage.setItem('shop_user', JSON.stringify(currentUser));
        }
        reader.readAsDataURL(input.files[0]);
    }
}

function handleUpdateProfile(e) {
    e.preventDefault();
    
    currentUser.fullname = document.getElementById('profile-fullname').value;
    currentUser.phone = document.getElementById('profile-phone').value;
    currentUser.address = document.getElementById('profile-address').value;
    
    // Update display
    document.getElementById('profile-name-display').innerText = currentUser.fullname;
    
    // Save to localStorage
    localStorage.setItem('shop_user', JSON.stringify(currentUser));
    
    const lang = localStorage.getItem('shop_language') || 'vi';
    const msg = profileTranslations[lang] ? profileTranslations[lang].update_success : "Cập nhật thành công!";
    alert(msg);
}

function handleLogout() {
    // Clear user session (mock)
    // localStorage.removeItem('shop_user'); 
    window.location.href = '../index.html';
}

function switchTab(tabId) {
    // 1. Ẩn tất cả các tab
    const tabs = ['account', 'orders', 'address', 'voucher']; // Removed 'messages'
    tabs.forEach(id => {
        document.getElementById('tab-' + id).classList.add('hidden');
        
        // Reset style menu
        const btn = document.getElementById('nav-' + id);
        if(btn) {
            btn.className = 'flex items-center px-6 py-3 text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors border-l-4 border-transparent text-left w-full';
        }
    });

    // 2. Hiện tab được chọn
    document.getElementById('tab-' + tabId).classList.remove('hidden');

    // 3. Active style menu
    const activeBtn = document.getElementById('nav-' + tabId);
    if(activeBtn) {
        activeBtn.className = 'flex items-center px-6 py-3 text-blue-600 bg-blue-50 dark:bg-gray-700 dark:text-blue-400 font-medium border-l-4 border-blue-600 text-left w-full';
    }

    // 4. Load dữ liệu nếu cần
    if (tabId === 'orders') {
        renderOrders();
    } else if (tabId === 'address') {
        renderAddresses();
    } else if (tabId === 'voucher') {
        renderVouchers();
    }
}

function getTrans(key) {
    const lang = localStorage.getItem('shop_language') || 'vi';
    return (profileTranslations[lang] && profileTranslations[lang][key]) ? profileTranslations[lang][key] : (profileTranslations['vi'][key] || key);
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

    container.classList.remove('hidden');
    emptyMsg.classList.add('hidden');
    container.innerHTML = '';

    orders.forEach(order => {
        const date = new Date(order.date).toLocaleString();
        const statusKey = `status_${order.status}`;
        
        let itemsHtml = '';
        const items = order.items || [];
        items.forEach(item => {
            itemsHtml += `
                <div class="flex items-center py-3 border-b border-gray-100 dark:border-gray-700 last:border-0">
                    <img src="${resolveImgPath(item.image)}" class="w-16 h-16 object-cover rounded-md border border-gray-200 dark:border-gray-600 mr-4">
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
                <span class="px-3 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                    ${getTrans(statusKey)}
                </span>
            </div>
            <div class="p-6">
                <div class="mb-4">${itemsHtml}</div>
                
                <div class="mb-4 text-sm bg-blue-50 dark:bg-blue-900/20 p-3 rounded-lg border border-blue-100 dark:border-blue-800">
                    <span class="text-gray-600 dark:text-gray-300 font-medium">${getTrans('order_status_label')}:</span>
                    <span class="font-bold text-blue-700 dark:text-blue-300 ml-1">${getTrans(statusKey)}</span>
                </div>

                <div class="flex justify-between items-center pt-4 border-t border-gray-200 dark:border-gray-700 border-dashed">
                    <button onclick="openOrderModal('${order.id}')" class="text-blue-600 hover:text-blue-800 text-sm font-bold hover:underline flex items-center transition-colors">
                        <i class="fa-solid fa-eye mr-2"></i> ${getTrans('view_details')}
                    </button>
                    <div class="flex items-center">
                        <span class="text-gray-600 dark:text-gray-400 mr-3 text-sm">${getTrans('total')}:</span>
                        <span class="text-xl font-bold text-blue-600">${formatCurrency(order.total)}</span>
                    </div>
                    <button onclick="buyAgain('${order.id}')" class="text-green-600 hover:text-green-800 text-sm font-bold hover:underline flex items-center transition-colors">
                    <i class="fa-solid fa-rotate-left mr-2"></i> ${getTrans('buy_again')}
                    </button>
                </div>
            </div>
        `;
        container.appendChild(card);
    });
}

function openOrderModal(orderId) {
    const orders = JSON.parse(localStorage.getItem('shop_orders')) || [];
    const order = orders.find(o => o.id === orderId);
    if (!order) return;

    const modal = document.getElementById('order-detail-modal');
    if (!modal) return;

    document.getElementById('modal-order-id').innerText = order.id;
    document.getElementById('modal-order-date').innerText = new Date(order.date).toLocaleString();
    
    const statusKey = `status_${order.status}`;
    document.getElementById('modal-order-status').innerText = getTrans(statusKey);
    
    // Customer info
    if (order.customer) {
        document.getElementById('modal-customer-name').innerText = order.customer.fullname || '';
        document.getElementById('modal-customer-phone').innerText = order.customer.phone || '';
        document.getElementById('modal-customer-address').innerText = order.customer.address || '';
    }

    // Items
    const itemsContainer = document.getElementById('modal-order-items');
    itemsContainer.innerHTML = '';
    const items = order.items || [];
    items.forEach(item => {
        itemsContainer.innerHTML += `
            <div class="flex justify-between items-center border-b border-gray-100 dark:border-gray-700 py-3 last:border-0">
                <div class="flex items-center">
                    <img src="${resolveImgPath(item.image)}" class="w-12 h-12 object-cover rounded border border-gray-200 dark:border-gray-600 mr-3">
                    <div>
                        <p class="text-sm font-medium text-gray-800 dark:text-white">${item.name}</p>
                        <p class="text-xs text-gray-500 dark:text-gray-400">${getColorTrans(item.color)} x${item.quantity}</p>
                    </div>
                </div>
                <span class="text-sm font-medium text-gray-800 dark:text-white">${formatCurrency(item.price * item.quantity)}</span>
            </div>
        `;
    });

    document.getElementById('modal-order-total').innerText = formatCurrency(order.total);

    // Gán sự kiện cho nút Mua lại trong modal
    const buyAgainBtn = document.getElementById('modal-buy-again-btn');
    if(buyAgainBtn) buyAgainBtn.onclick = () => buyAgain(order.id);

    modal.classList.remove('hidden');
}

function closeOrderModal() {
    const modal = document.getElementById('order-detail-modal');
    if (modal) modal.classList.add('hidden');
}

// --- Buy Again Modal Logic ---
let currentBuyAgainOrderId = null;

function initBuyAgainModal() {
    if (document.getElementById('buy-again-modal')) return;

    const modalHTML = `
    <div id="buy-again-modal" class="fixed inset-0 z-50 hidden flex items-center justify-center">
        <div class="absolute inset-0 bg-gray-900 bg-opacity-50 transition-opacity" onclick="closeBuyAgainModal()"></div>
        <div class="bg-white dark:bg-gray-800 rounded-xl shadow-2xl w-full max-w-md mx-4 relative z-10 overflow-hidden transform transition-all scale-100 flex flex-col max-h-[90vh]">
            <div class="p-5 border-b border-gray-100 dark:border-gray-700 flex justify-between items-center">
                <h3 class="text-lg font-bold text-gray-800 dark:text-white" data-lang="buy_again_confirm">${getTrans('buy_again_confirm')}</h3>
                <button onclick="closeBuyAgainModal()" class="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200">
                    <i class="fa-solid fa-xmark text-xl"></i>
                </button>
            </div>
            <div class="p-5 overflow-y-auto">
                <p class="text-sm text-gray-600 dark:text-gray-300 mb-4" data-lang="buy_again_desc">${getTrans('buy_again_desc')}</p>
                <div id="buy-again-items" class="space-y-3"></div>
            </div>
            <div class="p-5 border-t border-gray-100 dark:border-gray-700 flex justify-end space-x-3 bg-gray-50 dark:bg-gray-700/50">
                <button onclick="closeBuyAgainModal()" class="px-4 py-2 text-gray-600 dark:text-gray-300 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 font-medium text-sm transition-colors" data-lang="cancel">${getTrans('cancel')}</button>
                <button onclick="confirmBuyAgain()" class="px-4 py-2 text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-lg shadow-blue-500/30 font-medium text-sm transition-colors flex items-center">
                    <i class="fa-solid fa-cart-plus mr-2"></i> <span data-lang="add_to_cart">${getTrans('add_to_cart')}</span>
                </button>
            </div>
        </div>
    </div>`;
    document.body.insertAdjacentHTML('beforeend', modalHTML);
}

function closeBuyAgainModal() {
    const modal = document.getElementById('buy-again-modal');
    if (modal) modal.classList.add('hidden');
    currentBuyAgainOrderId = null;
}

function buyAgain(orderId) {
    currentBuyAgainOrderId = orderId;
    const orders = JSON.parse(localStorage.getItem('shop_orders')) || [];
    const order = orders.find(o => o.id === orderId);

    if (!order || !order.items) return;

    initBuyAgainModal();

    const container = document.getElementById('buy-again-items');
    container.innerHTML = '';

    order.items.forEach(item => {
        container.innerHTML += `
            <div class="flex items-center p-2 border border-gray-100 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800">
                <img src="${resolveImgPath(item.image)}" class="w-12 h-12 object-cover rounded border border-gray-200 dark:border-gray-600 mr-3">
                <div class="flex-1 min-w-0">
                    <h4 class="text-sm font-medium text-gray-800 dark:text-white truncate">${item.name}</h4>
                    <p class="text-xs text-gray-500 dark:text-gray-400">${getColorTrans(item.color)} | x${item.quantity}</p>
                </div>
                <span class="text-sm font-bold text-blue-600 ml-2">${formatCurrency(item.price)}</span>
            </div>
        `;
    });

    document.getElementById('buy-again-modal').classList.remove('hidden');
}

function confirmBuyAgain() {
    if (!currentBuyAgainOrderId) return;
    
    const orders = JSON.parse(localStorage.getItem('shop_orders')) || [];
    const order = orders.find(o => o.id === currentBuyAgainOrderId);

    if (!order || !order.items) return;

    let cart = JSON.parse(localStorage.getItem('shop_cart')) || [];

    order.items.forEach(item => {
        const existingItem = cart.find(cartItem => cartItem.id === item.id && cartItem.color === item.color);
        if (existingItem) {
            existingItem.quantity += item.quantity;
        } else {
            cart.push({ ...item }); // Thêm bản sao của sản phẩm
        }
    });

    localStorage.setItem('shop_cart', JSON.stringify(cart));
    if (typeof updateCartCount === 'function') updateCartCount();
    
    closeBuyAgainModal();
    alert('Sản phẩm mua lại đã được thêm vào giỏ hàng!');
    window.location.href = 'cart.html';
}





// --- Address Book Logic ---
let userAddresses = JSON.parse(localStorage.getItem('shop_addresses'));
if (!userAddresses) {
    userAddresses = [
        { id: 1, name: 'Nguyễn Văn A', email: 'nguyenvana@example.com', phone: '0901234567', address: '123 Đường Lê Lợi, Quận 1, TP.HCM', isDefault: true },
        { id: 2, name: 'Văn phòng', email: 'office@example.com', phone: '0901234567', address: '456 Đường Nguyễn Huệ, Quận 1, TP.HCM', isDefault: false }
    ];
    localStorage.setItem('shop_addresses', JSON.stringify(userAddresses));
}

function renderAddresses() {
    const container = document.getElementById('address-list');
    if (!container) return;
    container.innerHTML = '';

    userAddresses.forEach(addr => {
        const defaultBadge = addr.isDefault ? `<span class="ml-2 bg-blue-100 text-blue-600 text-xs px-2 py-0.5 rounded border border-blue-200">${getTrans('default')}</span>` : '';
        const div = document.createElement('div');
        div.className = 'bg-white dark:bg-gray-800 p-4 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4';
        div.innerHTML = `
            <div>
                <div class="flex items-center mb-1">
                    <span class="font-bold text-gray-800 dark:text-white">${addr.name}</span>
                    <span class="mx-2 text-gray-300">|</span>
                    <span class="text-gray-600 dark:text-gray-400">${addr.phone}</span>
                    ${defaultBadge}
                </div>
                <p class="text-sm text-gray-500 dark:text-gray-400 mb-1">${addr.email || ''}</p>
                <p class="text-sm text-gray-500 dark:text-gray-400">${addr.address}</p>
            </div>
            <div class="flex items-center space-x-3">
                <button onclick="openAddressModal(${addr.id})" class="text-blue-600 hover:text-blue-700 text-sm font-medium">${getTrans('edit')}</button>
                ${!addr.isDefault ? `<button onclick="deleteAddress(${addr.id})" class="text-red-500 hover:text-red-600 text-sm font-medium">${getTrans('delete')}</button>` : ''}
                ${!addr.isDefault ? `<button onclick="setDefaultAddress(${addr.id})" class="text-gray-500 hover:text-gray-700 text-sm border border-gray-300 dark:border-gray-600 px-2 py-1 rounded hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">${getTrans('set_default')}</button>` : ''}
            </div>
        `;
        container.appendChild(div);
    });
}

function openAddressModal(id = null) {
    const modal = document.getElementById('address-modal');
    const title = document.getElementById('address-modal-title');
    const idInput = document.getElementById('addr-id');
    const nameInput = document.getElementById('addr-name');
    const phoneInput = document.getElementById('addr-phone');
    const emailInput = document.getElementById('addr-email');
    const detailInput = document.getElementById('addr-detail');
    const defaultInput = document.getElementById('addr-default');

    modal.classList.remove('hidden');
    
    if (id) {
        const addr = userAddresses.find(a => a.id === id);
        if (addr) {
            title.innerText = getTrans('modal_edit_address');
            idInput.value = addr.id;
            nameInput.value = addr.name;
            phoneInput.value = addr.phone;
            emailInput.value = addr.email || '';
            detailInput.value = addr.address;
            defaultInput.checked = addr.isDefault;
        }
    } else {
        title.innerText = getTrans('modal_add_address');
        idInput.value = '';
        nameInput.value = '';
        phoneInput.value = '';
        emailInput.value = '';
        detailInput.value = '';
        defaultInput.checked = false;
    }
}

function closeAddressModal() {
    document.getElementById('address-modal').classList.add('hidden');
}

function saveAddress(e) {
    e.preventDefault();
    const id = document.getElementById('addr-id').value;
    const name = document.getElementById('addr-name').value;
    const phone = document.getElementById('addr-phone').value;
    const email = document.getElementById('addr-email').value;
    const address = document.getElementById('addr-detail').value;
    const isDefault = document.getElementById('addr-default').checked;

    if (isDefault) {
        userAddresses.forEach(a => a.isDefault = false);
    }

    if (id) {
        const index = userAddresses.findIndex(a => a.id == id);
        if (index !== -1) {
            userAddresses[index] = { id: Number(id), name, email, phone, address, isDefault };
        }
    } else {
        const newId = userAddresses.length > 0 ? Math.max(...userAddresses.map(a => a.id)) + 1 : 1;
        userAddresses.push({ id: newId, name, email, phone, address, isDefault });
    }

    // Ensure at least one default
    if (!userAddresses.some(a => a.isDefault) && userAddresses.length > 0) {
        userAddresses[0].isDefault = true;
    }

    localStorage.setItem('shop_addresses', JSON.stringify(userAddresses));
    renderAddresses();
    closeAddressModal();
}

function deleteAddress(id) {
    if (confirm("Bạn có chắc muốn xóa địa chỉ này?")) {
        userAddresses = userAddresses.filter(a => a.id !== id);
        localStorage.setItem('shop_addresses', JSON.stringify(userAddresses));
        renderAddresses();
    }
}

function setDefaultAddress(id) {
    userAddresses.forEach(a => a.isDefault = (a.id === id));
    localStorage.setItem('shop_addresses', JSON.stringify(userAddresses));
    renderAddresses();
}

// --- Voucher Logic ---
function renderVouchers() {
    const container = document.getElementById('voucher-list');
    if (!container) return;
    container.innerHTML = '';
    
    // Lấy voucher từ localStorage (được tạo từ Admin)
    let vouchers = [];
    try {
        vouchers = JSON.parse(localStorage.getItem('shop_vouchers')) || [];
    } catch (e) { vouchers = []; }

    // Lọc voucher: Phải đang hoạt động, là voucher chung, còn số lượng và chưa hết hạn
    const now = new Date();
    const publicVouchers = vouchers.filter(v => {
        const endDate = new Date(v.endDate || v.end);
        endDate.setHours(23, 59, 59, 999); // So sánh đến cuối ngày
        return v.active && 
               (v.scope === 'public' || !v.scope) && 
               (v.quantity > 0) &&
               endDate >= now;
    });

    if (publicVouchers.length === 0) {
        container.innerHTML = '<div class="col-span-full text-center text-gray-500 py-8">Hiện chưa có mã giảm giá nào.</div>';
        return;
    }

    publicVouchers.forEach(v => {
        // Format mô tả
        let desc = getTrans(v.name);
        if (v.type === 'percent') {
            desc += ` (${getTrans('discount_off')} ${v.value}%)`;
        } else {
            desc += ` (${getTrans('discount_off')} ${formatCurrency(v.value)})`;
        }
    

        const div = document.createElement('div');
        div.className = 'bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-4 flex items-center shadow-sm relative overflow-hidden group';
        div.innerHTML = `
            <div class="absolute left-0 top-0 bottom-0 w-1.5 bg-blue-500"></div>
            <div class="flex-1 pl-3">
                <div class="flex justify-between items-start">
                    <h4 class="font-bold text-gray-800 dark:text-white text-lg">${v.code}</h4>
                    <button onclick="navigator.clipboard.writeText('${v.code}'); alert('${getTrans('copied')}: ${v.code}')" class="text-blue-600 hover:bg-blue-50 dark:hover:bg-gray-700 px-2 py-1 rounded text-xs font-medium transition-colors">${getTrans('copy')}</button>
                </div>
                <p class="text-sm text-gray-600 dark:text-gray-300 mt-1">${desc}</p>
                <p class="text-xs text-gray-400 mt-2">${getTrans('voucher_exp')}: ${v.endDate}</p>
            </div>
            <div class="absolute -right-3 -bottom-3 text-blue-50 dark:text-gray-700 opacity-50 transform rotate-12 group-hover:scale-110 transition-transform">
                <i class="fa-solid fa-ticket text-6xl"></i>
            </div>
        `;
        container.appendChild(div);
    });
}

// --- Notification Logic (Mới thêm) ---
const notifBtn = document.getElementById('notif-btn');
const notifDropdown = document.getElementById('notif-dropdown');
const notifCount = document.getElementById('notif-count');
const notifList = document.getElementById('notif-list');
const notifEmpty = document.getElementById('notif-empty');

function renderNotifications() {
    if (!notifList) return;
    
    let notifications = [];
    try {
        notifications = JSON.parse(localStorage.getItem('user_notifications')) || [];
    } catch (e) { notifications = []; }

    const unreadNotifs = notifications.filter(n => !n.read);
    
    if (unreadNotifs.length > 0) {
        notifCount.innerText = unreadNotifs.length;
        notifCount.classList.remove('hidden');
        notifEmpty.classList.add('hidden');
    } else {
        notifCount.classList.add('hidden');
        if (notifications.length === 0) notifEmpty.classList.remove('hidden');
        else notifEmpty.classList.add('hidden');
    }

    notifList.innerHTML = '';
    // Sắp xếp mới nhất lên đầu
    notifications.sort((a, b) => new Date(b.time) - new Date(a.time));

    notifications.forEach(n => {
        const div = document.createElement('div');
        div.className = `p-4 border-b border-gray-100 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer transition-colors ${n.read ? 'opacity-60' : 'bg-blue-50/30 dark:bg-blue-900/10'}`;
        div.onclick = () => handleNotificationClick(n.id);
        
        div.innerHTML = `
            <div class="flex items-start">
                <div class="flex-shrink-0 mt-1 mr-3 text-blue-500"><i class="fa-solid fa-bell"></i></div>
                <div>
                    <p class="text-sm font-semibold text-gray-800 dark:text-white">${n.title}</p>
                    <p class="text-xs text-gray-500 dark:text-gray-300 mt-1 line-clamp-2">${n.desc}</p>
                    <p class="text-[10px] text-gray-400 mt-1.5">${new Date(n.time).toLocaleString()}</p>
                </div>
            </div>
        `;
        notifList.appendChild(div);
    });
}

function handleNotificationClick(id) {
    let notifications = JSON.parse(localStorage.getItem('user_notifications')) || [];
    const notif = notifications.find(n => n.id === id);
    if (notif) {
        notif.read = true;
        localStorage.setItem('user_notifications', JSON.stringify(notifications));
        renderNotifications();

        // Chuyển hướng đến tab tương ứng
        if (notif.target === 'orders') {
            switchTab('orders');
        } else if (notif.target === 'voucher') {
            switchTab('voucher');
        }
    }
}

function markAllRead() {
    let notifications = JSON.parse(localStorage.getItem('user_notifications')) || [];
    notifications.forEach(n => n.read = true);
    localStorage.setItem('user_notifications', JSON.stringify(notifications));
    renderNotifications();
}

// --- Real-time Updates & Notifications (Mới thêm) ---
window.addEventListener('storage', (e) => {
    // 1. Cập nhật danh sách đơn hàng khi có thay đổi từ Admin
    if (e.key === 'shop_orders') {
        // Nếu đang ở tab đơn hàng thì render lại ngay
        if (!document.getElementById('tab-orders').classList.contains('hidden')) {
            renderOrders();
        }
    }
    
    // 2. Hiển thị thông báo khi có tin mới từ Admin
    if (e.key === 'user_notifications') {
        let newNotifs;
        try { newNotifs = JSON.parse(e.newValue); } catch (_) { newNotifs = null; }
        renderNotifications(); // Cập nhật dropdown
        if (newNotifs && newNotifs.length > 0) {
            const latest = newNotifs[0];
            // Chỉ hiện thông báo nếu nó mới được tạo (trong vòng 5 giây)
            const notifTime = new Date(latest.time).getTime();
            if (!Number.isNaN(notifTime) && Date.now() - notifTime < 5000) { 
                showToastNotification(latest.title, latest.desc);
            }
        }
    }

    // 4. Cập nhật Voucher khi Admin thêm mới (Mới thêm)
    if (e.key === 'shop_vouchers') {
        const voucherTab = document.getElementById('tab-voucher');
        if (voucherTab && !voucherTab.classList.contains('hidden')) {
            renderVouchers();
        }
    }
});

function showToastNotification(title, message) {
    const toast = document.createElement('div');
    toast.className = 'fixed bottom-5 right-5 bg-white dark:bg-gray-800 border-l-4 border-blue-600 shadow-lg p-4 rounded-md z-50 transform transition-all duration-500 translate-y-20 opacity-0 flex items-start max-w-sm';
    toast.innerHTML = `
        <div class="text-blue-600 mr-3 text-xl"><i class="fa-solid fa-bell"></i></div>
        <div>
            <h4 class="font-bold text-gray-800 dark:text-white text-sm">${title}</h4>
            <p class="text-sm text-gray-600 dark:text-gray-300 mt-1">${message}</p>
        </div>
    `;
    document.body.appendChild(toast);

    // Animation in
    requestAnimationFrame(() => {
        toast.classList.remove('translate-y-20', 'opacity-0');
    });

    // Auto remove
    setTimeout(() => {
        toast.classList.add('translate-y-20', 'opacity-0');
        setTimeout(() => toast.remove(), 500);
    }, 5000);
}

// Init
initTheme();
setLanguage();
renderNotifications();
loadUserProfile(); // Still load user profile

// Event Listeners for Notification Dropdown
if (notifBtn) {
    notifBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        notifDropdown.classList.toggle('hidden');
    });
}
document.addEventListener('click', (e) => {
    if (notifDropdown && !notifBtn.contains(e.target) && !notifDropdown.contains(e.target)) {
        notifDropdown.classList.add('hidden');
    }
});