// Dữ liệu dịch thuật cho trang thanh toán
const checkoutTranslations = {
    vi: {
        back_to_cart: "Quay lại giỏ hàng",
        checkout_title: "Thanh Toán",
        shipping_info: "Thông tin giao hàng",
        fullname: "Họ và tên",
        phone: "Số điện thoại",
        email: "Email",
        address: "Địa chỉ nhận hàng",
        note: "Ghi chú đơn hàng (Tùy chọn)",
        payment_method: "Phương thức thanh toán",
        payment_cod: "Thanh toán khi nhận hàng (COD)",
        payment_cod_desc: "Thanh toán bằng tiền mặt khi shipper giao hàng đến.",
        payment_banking: "Chuyển khoản ngân hàng",
        payment_banking_desc: "Quét mã QR VietQR để thanh toán nhanh chóng.",
        payment_ewallet: "Ví điện tử (Momo/ZaloPay)",
        payment_ewallet_desc: "Kết nối ví điện tử để thanh toán.",
        order_summary: "Đơn hàng của bạn",
        provisional: "Tạm tính",
        shipping_fee: "Phí vận chuyển",
        discount: "Giảm giá",
        total: "Tổng cộng",
        place_order: "Đặt hàng ngay",
        policy_note: "Bằng việc đặt hàng, bạn đồng ý với điều khoản sử dụng và chính sách bảo mật của chúng tôi.",
        free_ship: "Miễn phí",
        order_success: "Đặt hàng thành công! Cảm ơn bạn đã mua sắm.",
        cart_empty_alert: "Giỏ hàng trống! Vui lòng chọn sản phẩm trước.",
        color: "Màu",
        discount_placeholder: "Mã giảm giá",
        apply: "Áp dụng",
        discount_success: "Áp dụng mã giảm giá thành công!",
        discount_invalid: "Mã giảm giá không hợp lệ!",
        fullname_placeholder: "Nguyễn Văn A",
        phone_placeholder: "0901234567",
        email_placeholder: "email@example.com",
        address_placeholder: "Số nhà, tên đường...",
        note_placeholder: "Ví dụ: Giao hàng giờ hành chính...",
        select_address: "Chọn từ sổ địa chỉ",
        address_book: "Sổ địa chỉ",
        no_address_saved: "Chưa có địa chỉ nào được lưu.",
        close: "Đóng",
        footer_desc: "Hệ thống bán lẻ điện thoại, máy tính bảng, laptop chính hãng với giá tốt nhất và dịch vụ chuyên nghiệp."
    },
    en: {
        back_to_cart: "Back to Cart",
        checkout_title: "Checkout",
        shipping_info: "Shipping Information",
        fullname: "Full Name",
        phone: "Phone Number",
        email: "Email",
        address: "Shipping Address",
        note: "Order Note (Optional)",
        payment_method: "Payment Method",
        payment_cod: "Cash on Delivery (COD)",
        payment_cod_desc: "Pay with cash upon delivery.",
        payment_banking: "Bank Transfer",
        payment_banking_desc: "Scan VietQR code for quick payment.",
        payment_ewallet: "E-Wallet (Momo/ZaloPay)",
        payment_ewallet_desc: "Connect e-wallet to pay.",
        order_summary: "Your Order",
        provisional: "Subtotal",
        shipping_fee: "Shipping Fee",
        discount: "Discount",
        total: "Total",
        place_order: "Place Order",
        policy_note: "By placing an order, you agree to our terms of use and privacy policy.",
        free_ship: "Free",
        order_success: "Order placed successfully! Thank you for shopping.",
        cart_empty_alert: "Cart is empty! Please select products first.",
        color: "Color",
        discount_placeholder: "Discount Code",
        apply: "Apply",
        discount_success: "Discount code applied successfully!",
        discount_invalid: "Invalid discount code!",
        fullname_placeholder: "John Doe",
        phone_placeholder: "0901234567",
        email_placeholder: "email@example.com",
        address_placeholder: "House number, street name...",
        note_placeholder: "Ex: Delivery during office hours...",
        select_address: "Select from address book",
        address_book: "Address Book",
        no_address_saved: "No saved addresses.",
        close: "Close",
        footer_desc: "Genuine retail system for phones, tablets, laptops with the best prices and professional service."
    },
    zh: {
        back_to_cart: "返回购物车",
        checkout_title: "结账",
        shipping_info: "配送信息",
        fullname: "全名",
        phone: "电话号码",
        email: "电子邮件",
        address: "收货地址",
        note: "订单备注 (可选)",
        payment_method: "支付方式",
        payment_cod: "货到付款 (COD)",
        payment_cod_desc: "送货时用现金支付。",
        payment_banking: "银行转账",
        payment_banking_desc: "扫描 VietQR 码快速支付。",
        payment_ewallet: "电子钱包 (Momo/ZaloPay)",
        payment_ewallet_desc: "连接电子钱包支付。",
        order_summary: "您的订单",
        provisional: "小计",
        shipping_fee: "运费",
        discount: "折扣",
        total: "总计",
        place_order: "立即下单",
        policy_note: "下单即表示您同意我们的使用条款和隐私政策。",
        free_ship: "免费",
        order_success: "下单成功！感谢您的购物。",
        cart_empty_alert: "购物车为空！请先选择产品。",
        color: "颜色",
        discount_placeholder: "优惠码",
        apply: "应用",
        discount_success: "优惠码应用成功！",
        discount_invalid: "无效的优惠码！",
        fullname_placeholder: "张三",
        phone_placeholder: "0901234567",
        email_placeholder: "email@example.com",
        address_placeholder: "门牌号，街道名称...",
        note_placeholder: "例如：办公时间送货...",
        select_address: "从地址簿选择",
        address_book: "地址簿",
        no_address_saved: "没有保存的地址。",
        close: "关闭",
        footer_desc: "正品手机、平板电脑、笔记本电脑零售系统，价格最优，服务专业。"
    },
    ko: {
        back_to_cart: "장바구니로 돌아가기",
        checkout_title: "결제",
        shipping_info: "배송 정보",
        fullname: "성명",
        phone: "전화번호",
        email: "이메일",
        address: "배송 주소",
        note: "주문 메모 (선택 사항)",
        payment_method: "결제 방법",
        payment_cod: "착불 결제 (COD)",
        payment_cod_desc: "배송 시 현금으로 결제합니다.",
        payment_banking: "계좌 이체",
        payment_banking_desc: "VietQR 코드를 스캔하여 빠르게 결제하세요.",
        payment_ewallet: "전자 지갑 (Momo/ZaloPay)",
        payment_ewallet_desc: "전자 지갑을 연결하여 결제합니다.",
        order_summary: "주문 내역",
        provisional: "소계",
        shipping_fee: "배송비",
        discount: "할인",
        total: "총계",
        place_order: "주문하기",
        policy_note: "주문함으로써 귀하는 당사의 이용 약관 및 개인 정보 보호 정책에 동의하게 됩니다.",
        free_ship: "무료",
        order_success: "주문이 완료되었습니다! 쇼핑해 주셔서 감사합니다.",
        cart_empty_alert: "장바구니가 비어 있습니다! 먼저 상품을 선택해주세요.",
        color: "색상",
        discount_placeholder: "할인 코드",
        apply: "적용",
        discount_success: "할인 코드가 성공적으로 적용되었습니다!",
        discount_invalid: "유효하지 않은 할인 코드입니다!",
        fullname_placeholder: "홍길동",
        phone_placeholder: "010-1234-5678",
        email_placeholder: "email@example.com",
        address_placeholder: "집 번호, 거리 이름...",
        note_placeholder: "예: 업무 시간 중 배송...",
        select_address: "주소록에서 선택",
        address_book: "주소록",
        no_address_saved: "저장된 주소가 없습니다.",
        close: "닫기",
        footer_desc: "최고의 가격과 전문적인 서비스를 제공하는 정품 휴대폰, 태블릿, 노트북 소매 시스템."
    },
    ja: {
        back_to_cart: "カートに戻る",
        checkout_title: "お支払い",
        shipping_info: "配送情報",
        fullname: "氏名",
        phone: "電話番号",
        email: "メールアドレス",
        address: "配送先住所",
        note: "注文メモ（オプション）",
        payment_method: "お支払い方法",
        payment_cod: "代金引換 (COD)",
        payment_cod_desc: "配達時に現金でお支払いください。",
        payment_banking: "銀行振込",
        payment_banking_desc: "VietQRコードをスキャンして素早く支払います。",
        payment_ewallet: "電子ウォレット (Momo/ZaloPay)",
        payment_ewallet_desc: "電子ウォレットを接続して支払います。",
        order_summary: "注文内容",
        provisional: "小計",
        shipping_fee: "配送料",
        discount: "割引",
        total: "合計",
        place_order: "注文する",
        policy_note: "注文することにより、利用規約とプライバシーポリシーに同意したことになります。",
        free_ship: "無料",
        order_success: "注文が完了しました！お買い上げありがとうございます。",
        cart_empty_alert: "カートは空です！先に商品を選択してください。",
        color: "色",
        discount_placeholder: "割引コード",
        apply: "適用",
        discount_success: "割引コードが正常に適用されました！",
        discount_invalid: "無効な割引コードです！",
        fullname_placeholder: "山田 太郎",
        phone_placeholder: "090-1234-5678",
        email_placeholder: "email@example.com",
        address_placeholder: "番地、通り名...",
        note_placeholder: "例：営業時間内の配送...",
        select_address: "アドレス帳から選択",
        address_book: "アドレス帳",
        no_address_saved: "保存された住所はありません。",
        close: "閉じる",
        footer_desc: "最高の価格とプロフェッショナルなサービスを提供する、正規の携帯電話、タブレット、ラップトップの小売システム。"
    },
    ru: {
        back_to_cart: "Вернуться в корзину",
        checkout_title: "Оформление заказа",
        shipping_info: "Информация о доставке",
        fullname: "ФИО",
        phone: "Номер телефона",
        email: "Email",
        address: "Адрес доставки",
        note: "Примечание к заказу (необязательно)",
        payment_method: "Способ оплаты",
        payment_cod: "Оплата при получении (COD)",
        payment_cod_desc: "Оплата наличными курьеру при получении.",
        payment_banking: "Банковский перевод",
        payment_banking_desc: "Сканируйте QR-код VietQR для быстрой оплаты.",
        payment_ewallet: "Электронный кошелек (Momo/ZaloPay)",
        payment_ewallet_desc: "Подключите электронный кошелек для оплаты.",
        order_summary: "Ваш заказ",
        provisional: "Подытог",
        shipping_fee: "Доставка",
        discount: "Скидка",
        total: "Итого",
        place_order: "Оформить заказ",
        policy_note: "Оформляя заказ, вы соглашаетесь с нашими условиями использования и политикой конфиденциальности.",
        free_ship: "Бесплатно",
        order_success: "Заказ успешно оформлен! Спасибо за покупку.",
        cart_empty_alert: "Корзина пуста! Пожалуйста, сначала выберите товары.",
        color: "Цвет",
        discount_placeholder: "Код скидки",
        apply: "Применить",
        discount_success: "Код скидки успешно применен!",
        discount_invalid: "Неверный код скидки!",
        fullname_placeholder: "Иван Иванов",
        phone_placeholder: "+7 900 123 45 67",
        email_placeholder: "email@example.com",
        address_placeholder: "Номер дома, название улицы...",
        note_placeholder: "Например: Доставка в рабочее время...",
        select_address: "Выбрать из адресной книги",
        address_book: "Адресная книга",
        no_address_saved: "Нет сохраненных адресов.",
        close: "Закрыть",
        footer_desc: "Розничная сеть подлинных телефонов, планшетов и ноутбуков с лучшими ценами и профессиональным обслуживанием."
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

// Dữ liệu dịch màu sắc (để hiển thị đúng ngôn ngữ)
const colorTranslations = {
    vi: { "Titan Xanh": "Titan Xanh", "Titan Tự Nhiên": "Titan Tự Nhiên", "Xám Titan": "Xám Titan", "Đen Titan": "Đen Titan", "Midnight": "Midnight", "Starlight": "Starlight", "Hồng": "Hồng", "Mặc định": "Mặc định" },
    en: { "Titan Xanh": "Blue Titanium", "Titan Tự Nhiên": "Natural Titanium", "Xám Titan": "Titanium Gray", "Đen Titan": "Titanium Black", "Midnight": "Midnight", "Starlight": "Starlight", "Hồng": "Pink", "Mặc định": "Default" },
    zh: { "Titan Xanh": "蓝色钛金属", "Titan Tự Nhiên": "原色钛金属", "Xám Titan": "灰色钛金属", "Đen Titan": "黑色钛金属", "Midnight": "午夜色", "Starlight": "星光色", "Hồng": "粉色", "Mặc định": "默认" },
    ko: { "Titan Xanh": "블루 티타늄", "Titan Tự Nhiên": "내추럴 티타늄", "Xám Titan": "티타늄 그레이", "Đen Titan": "티타늄 블랙", "Midnight": "미드나이트", "Starlight": "스타라이트", "Hồng": "핑크", "Mặc định": "기본" },
    ja: { "Titan Xanh": "ブルーチタン", "Titan Tự Nhiên": "ナチュラルチタン", "Xám Titan": "チタングレー", "Đen Titan": "チタンブラック", "Midnight": "ミッドナイト", "Starlight": "スターライト", "Hồng": "ピンク", "Mặc định": "デフォルト" },
    ru: { "Titan Xanh": "Синий титан", "Titan Tự Nhiên": "Натуральный титан", "Xám Titan": "Серый титан", "Đen Titan": "Черный титан", "Midnight": "Полночь", "Starlight": "Звездный свет", "Hồng": "Розовый", "Mặc định": "По умолчанию" }
};

// Dữ liệu ngân hàng theo ngôn ngữ
const bankData = {
    vi: [
        { id: 'vcb', name: 'Vietcombank', logo: '../img/bank/Vietcombank.jpg', qr: '../img/bank/VietcombankQR.png' },
        { id: 'mb', name: 'MB Bank', logo: '../img/bank/MBBank.jpg', qr: '../img/bank/MBBankQR.jpg' }
    ],
    en: [
        { id: 'citi', name: 'Citibank', logo: '../img/bank/Citibank.png', qr: '../img/bank/Citibank.png' },
        { id: 'hsbc', name: 'HSBC', logo: '../img/bank/HSBC.png', qr: '../img/bank/HSBC.png' }
    ],
    zh: [
        { id: 'icbc', name: 'ICBC', logo: '../img/bank/ICBC.jpg', qr: '../img/bank/ICBC.jpg' },
        { id: 'boc', name: 'Bank of China', logo: '../img/bank/Bank_of_china.jpg', qr: '../img/bank/Bank_of_china.jpg' }
    ],
    ko: [
        { id: 'shinhan', name: 'Shinhan Bank', logo: '../img/bank/Shinhan_Bank.jpg', qr: '../img/bank/Shinhan_Bank.jpg' },
        { id: 'woori', name: 'Woori Bank', logo: '../img/bank/Woori_Bank.jpg', qr: '../img/bank/Woori_Bank.jpg' }
    ],
    ja: [
        { id: 'mufg', name: 'MUFG Bank', logo: '../img/bank/MUFG_Bank.png', qr: '../img/bank/MUFG_Bank.png' },
        { id: 'mizuho', name: 'Mizuho Bank', logo: '../img/bank/Mizuho_Bank.png', qr: '../img/bank/Mizuho_Bank.png' }
    ],
    ru: [
        { id: 'sber', name: 'Sberbank', logo: '../img/bank/Sberbank.png', qr: '../img/bank/Sberbank.png' },
        { id: 'vtb', name: 'VTB Bank', logo: '../img/bank/VTBBank.png', qr: '../img/bank/VTBBank.png' }
    ]
};

// Dữ liệu ví điện tử theo ngôn ngữ
const walletData = {
    vi: [
        { id: 'momo', name: 'Momo', logo: '../img/bank/Momo.png', qr: '../img/bank/Momo.png' },
        { id: 'zalopay', name: 'ZaloPay', logo: '../img/bank/ZaloPay.png', qr: '../img/bank/ZaloPay.png' }
    ],
    en: [
        { id: 'paypal', name: 'PayPal', logo: 'https://logo.clearbit.com/paypal.com', qr: 'https://via.placeholder.com/200?text=PayPal+QR' },
        { id: 'applepay', name: 'Apple Pay', logo: 'https://logo.clearbit.com/apple.com', qr: 'https://via.placeholder.com/200?text=ApplePay+QR' }
    ],
    zh: [
        { id: 'alipay', name: 'Alipay (支付宝)', logo: '../img/bank/Alipay.png', qr: '../img/bank/Alipay.png' },
        { id: 'wechat', name: 'WeChat Pay (微信支付)', logo: '../img/bank/WeChat_Pay.jpg', qr: '../img/bank/WeChat_Pay.jpg' }
    ],
    ko: [
        { id: 'kakaopay', name: 'KakaoPay', logo: '../img/bank/KakaoPay.png', qr: '../img/bank/KakaoPay.png' },
        { id: 'naverpay', name: 'Naver Pay', logo: '../img/bank/NaverPay.png', qr: '../img/bank/NaverPay.png' }
    ],
    ja: [
        { id: 'paypay', name: 'PayPay', logo: '../img/bank/PayPay.png', qr: '../img/bank/PayPay.png' },
        { id: 'linepay', name: 'LINE Pay', logo: '../img/bank/LINEPay.png', qr: '../img/bank/LINEPay.png' }
    ],
    ru: [
        { id: 'yoomoney', name: 'YooMoney', logo: '../img/bank/YooMoney.png', qr: '../img/bank/YooMoney.png' },
        { id: 'qiwi', name: 'Qiwi Wallet', logo: '../img/bank/QiwiWallet.jpg', qr: '../img/bank/QiwiWallet.jpg' }
    ]
};

function formatCurrency(amount) {
    const lang = localStorage.getItem('shop_language') || 'vi';
    const config = currencyConfig[lang] || currencyConfig.vi;
    return new Intl.NumberFormat(config.locale, { style: 'currency', currency: config.code }).format(amount * config.rate);
}

// Helper xử lý đường dẫn ảnh cho trang checkout.html (nằm trong thư mục html/)
function resolveImgPath(path) {
    if (!path) return '';
    if (path.startsWith('http') || path.startsWith('data:')) return path;
    if (path.startsWith('../')) return path;
    return '../' + path;
}

function getTrans(key) {
    const lang = localStorage.getItem('shop_language') || 'vi';
    return (checkoutTranslations[lang] && checkoutTranslations[lang][key]) ? checkoutTranslations[lang][key] : (checkoutTranslations['vi'][key] || key);
}

function getColorTrans(text) {
    const lang = localStorage.getItem('shop_language') || 'vi';
    return (colorTranslations[lang] && colorTranslations[lang][text]) ? colorTranslations[lang][text] : text;
}

function setLanguage(lang) {
    if (!lang) lang = localStorage.getItem('shop_language') || 'vi';
    localStorage.setItem('shop_language', lang);
    const langData = checkoutTranslations[lang];
    if (!langData) return;

    document.querySelectorAll('[data-lang]').forEach(el => {
        const key = el.getAttribute('data-lang');
        if (langData[key]) {
            el.innerText = langData[key];
        }
    });

    document.querySelectorAll('[data-lang-placeholder]').forEach(el => {
        const key = el.getAttribute('data-lang-placeholder');
        if (langData[key]) {
            el.placeholder = langData[key];
        }
    });

    // Render lại danh sách ngân hàng khi đổi ngôn ngữ
    renderBankOptions();
    renderWalletOptions();
    
    const langDropdown = document.getElementById('lang-dropdown');
    if (langDropdown) langDropdown.classList.add('hidden');
}

function renderBankOptions() {
    const lang = localStorage.getItem('shop_language') || 'vi';
    const banks = bankData[lang] || bankData['vi'];
    const container = document.getElementById('bank-options');
    
    if (!container) return;

    container.innerHTML = '';
    banks.forEach((bank, index) => {
        const div = document.createElement('div');
        div.className = 'flex items-center p-3 border border-gray-200 dark:border-gray-700 rounded-lg cursor-pointer hover:bg-blue-50 dark:hover:bg-gray-700 transition-all';
        div.onclick = () => {
            document.getElementById(`bank_${bank.id}`).checked = true;
            updateBankQR(bank);
        };

        div.innerHTML = `
            <input type="radio" name="bank_selection" id="bank_${bank.id}" value="${bank.id}" ${index === 0 ? 'checked' : ''} class="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 cursor-pointer">
            <img src="${bank.logo}" alt="${bank.name}" class="w-8 h-8 object-contain mx-3 bg-white rounded p-0.5" onerror="this.src='https://via.placeholder.com/32?text=Bank'">
            <label for="bank_${bank.id}" class="text-sm font-medium text-gray-700 dark:text-gray-300 cursor-pointer flex-1">${bank.name}</label>
        `;
        container.appendChild(div);

        // Mặc định hiển thị QR của ngân hàng đầu tiên nếu đang chọn banking
        if (index === 0) {
            updateBankQR(bank);
        }
    });
}

function updateBankQR(bank) {
    const qrContainer = document.getElementById('bank-qr-container');
    if (!qrContainer) return;

    // Tính tổng tiền để tạo QR động (nếu có)
    // Ở đây dùng QR tĩnh từ data để demo
    qrContainer.innerHTML = `
        <p class="text-sm text-gray-600 dark:text-gray-400 mb-2">Quét mã để thanh toán qua <strong>${bank.name}</strong></p>
        <img src="${bank.qr}" alt="QR Code ${bank.name}" class="w-48 h-48 object-contain border border-gray-200 rounded-lg shadow-sm">
        <p class="text-xs text-gray-500 mt-2">Nội dung: <strong>DH123456</strong></p>
    `;
}

function renderWalletOptions() {
    const lang = localStorage.getItem('shop_language') || 'vi';
    const wallets = walletData[lang] || walletData['vi'];
    const container = document.getElementById('wallet-options');
    
    if (!container) return;

    container.innerHTML = '';
    wallets.forEach((wallet, index) => {
        const div = document.createElement('div');
        div.className = 'flex items-center p-3 border border-gray-200 dark:border-gray-700 rounded-lg cursor-pointer hover:bg-pink-50 dark:hover:bg-gray-700 transition-all';
        div.onclick = () => {
            document.getElementById(`wallet_${wallet.id}`).checked = true;
            updateWalletQR(wallet);
        };

        div.innerHTML = `
            <input type="radio" name="wallet_selection" id="wallet_${wallet.id}" value="${wallet.id}" ${index === 0 ? 'checked' : ''} class="h-4 w-4 text-pink-600 focus:ring-pink-500 border-gray-300 cursor-pointer">
            <img src="${wallet.logo}" alt="${wallet.name}" class="w-8 h-8 object-contain mx-3 bg-white rounded p-0.5" onerror="this.src='https://via.placeholder.com/32?text=Wallet'">
            <label for="wallet_${wallet.id}" class="text-sm font-medium text-gray-700 dark:text-gray-300 cursor-pointer flex-1">${wallet.name}</label>
        `;
        container.appendChild(div);

        if (index === 0) {
            updateWalletQR(wallet);
        }
    });
}

function updateWalletQR(wallet) {
    const qrContainer = document.getElementById('wallet-qr-container');
    if (!qrContainer) return;

    qrContainer.innerHTML = `
        <p class="text-sm text-gray-600 dark:text-gray-400 mb-2">Quét mã để thanh toán qua <strong>${wallet.name}</strong></p>
        <img src="${wallet.qr}" alt="QR Code ${wallet.name}" class="w-48 h-48 object-contain border border-gray-200 rounded-lg shadow-sm">
        <p class="text-xs text-gray-500 mt-2">Nội dung: <strong>DH123456</strong></p>
    `;
}

function handlePaymentSelection() {
    const paymentValue = document.querySelector('input[name="payment"]:checked').value;
    
    // Xử lý hiển thị Ngân hàng
    const bankOptions = document.getElementById('bank-options');
    const bankQrContainer = document.getElementById('bank-qr-container');
    const isBanking = paymentValue === 'banking';
    bankOptions.classList.toggle('hidden', !isBanking);
    bankQrContainer.classList.toggle('hidden', !isBanking);

    // Xử lý hiển thị Ví điện tử
    const walletOptions = document.getElementById('wallet-options');
    const walletQrContainer = document.getElementById('wallet-qr-container');
    const isWallet = paymentValue === 'ewallet';
    walletOptions.classList.toggle('hidden', !isWallet);
    walletQrContainer.classList.toggle('hidden', !isWallet);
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

let cart = JSON.parse(localStorage.getItem('shop_cart')) || [];
let appliedDiscountAmount = 0;

function renderOrderSummary() {
    const container = document.getElementById('order-items');
    if (!container) return;

    if (cart.length === 0) {
        alert(getTrans('cart_empty_alert'));
        window.location.href = '../index.html';
        return;
    }

    container.innerHTML = '';
    let subtotal = 0;

    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        subtotal += itemTotal;

        const div = document.createElement('div');
        div.className = 'flex items-center justify-between';
        div.innerHTML = `
            <div class="flex items-center">
                <div class="relative">
                    <img src="${resolveImgPath(item.image)}" alt="${item.name}" class="w-12 h-12 object-cover rounded-md border border-gray-200 dark:border-gray-600">
                    <span class="absolute -top-2 -right-2 bg-gray-500 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">${item.quantity}</span>
                </div>
                <div class="ml-3">
                    <h4 class="text-sm font-medium text-gray-800 dark:text-white line-clamp-1 w-32 md:w-40">${item.name}</h4>
                    <p class="text-xs text-gray-500 dark:text-gray-400">${getColorTrans(item.color)}</p>
                </div>
            </div>
            <span class="text-sm font-medium text-gray-800 dark:text-white">${formatCurrency(itemTotal)}</span>
        `;
        container.appendChild(div);
    });

    document.getElementById('checkout-subtotal').innerText = formatCurrency(subtotal);
    document.getElementById('checkout-shipping').innerText = getTrans('free_ship');
    document.getElementById('checkout-discount').innerText = `-${formatCurrency(appliedDiscountAmount)}`;
    document.getElementById('checkout-total').innerText = formatCurrency(Math.max(0, subtotal - appliedDiscountAmount));
}

function applyDiscount() {
    const codeInput = document.getElementById('discount-code');
    const code = codeInput.value.trim().toUpperCase();
    
    // Giả lập logic mã giảm giá
    if (code === 'SALE50') {
        appliedDiscountAmount = 500000; // Giảm 500k
        alert(getTrans('discount_success'));
    } else if (code === 'SUMMER2024') {
        appliedDiscountAmount = 200000; // Giảm 200k
        alert(getTrans('discount_success'));
    } else if (code === '') {
        appliedDiscountAmount = 0;
    } else {
        alert(getTrans('discount_invalid'));
        appliedDiscountAmount = 0;
    }
    renderOrderSummary();
}

function handleCheckout(e) {
    e.preventDefault();
    
    // 1. Thu thập thông tin khách hàng
    const customerInfo = {
        fullname: document.getElementById('fullname').value,
        phone: document.getElementById('phone').value,
        email: document.getElementById('email').value,
        address: document.getElementById('address').value,
        note: document.getElementById('note').value,
        paymentMethod: document.querySelector('input[name="payment"]:checked').value
    };

    // 2. Tạo đối tượng đơn hàng
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const order = {
        id: 'ORD-' + Date.now().toString().slice(-6), // Tạo mã đơn đơn giản
        date: new Date().toISOString(),
        customer: customerInfo,
        items: cart,
        subtotal: subtotal,
        discount: appliedDiscountAmount,
        total: Math.max(0, subtotal - appliedDiscountAmount),
        status: 'pending' // Trạng thái mặc định: Chờ xử lý
    };

    // 3. Lưu vào localStorage
    let orders = JSON.parse(localStorage.getItem('shop_orders')) || [];
    orders.unshift(order); // Thêm vào đầu danh sách
    localStorage.setItem('shop_orders', JSON.stringify(orders));

    // Tạo thông báo cho Admin
    const newNotification = {
        id: Date.now(),
        title: `Đơn hàng mới ${order.id}`,
        desc: `Khách hàng ${customerInfo.fullname} vừa đặt hàng.`,
        target: 'orders',
        time: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }),
        read: false
    };
    let adminNotifs = JSON.parse(localStorage.getItem('admin_notifications')) || [];
    adminNotifs.unshift(newNotification);
    localStorage.setItem('admin_notifications', JSON.stringify(adminNotifs));

    // 4. Xóa giỏ hàng và chuyển hướng
    localStorage.removeItem('shop_cart'); // Xóa giỏ hàng
    window.location.href = 'thankyou.html';
}

function openAddressBookModal() {
    const modal = document.getElementById('address-book-modal');
    modal.classList.remove('hidden');
    renderCheckoutAddressList();
}

function closeAddressBookModal() {
    document.getElementById('address-book-modal').classList.add('hidden');
}

function renderCheckoutAddressList() {
    const container = document.getElementById('checkout-address-list');
    let addresses = JSON.parse(localStorage.getItem('shop_addresses'));
    
    if (!addresses) {
        addresses = [
            { id: 1, name: 'Nguyễn Văn A', email: 'nguyenvana@example.com', phone: '0901234567', address: '123 Đường Lê Lợi, Quận 1, TP.HCM', isDefault: true },
            { id: 2, name: 'Văn phòng', email: 'office@example.com', phone: '0901234567', address: '456 Đường Nguyễn Huệ, Quận 1, TP.HCM', isDefault: false }
        ];
        localStorage.setItem('shop_addresses', JSON.stringify(addresses));
    }
    
    container.innerHTML = '';
    if (addresses.length === 0) {
        container.innerHTML = `<p class="text-center text-gray-500 dark:text-gray-400 py-4">${getTrans('no_address_saved')}</p>`;
        return;
    }

    addresses.forEach(addr => {
        const div = document.createElement('div');
        div.className = 'p-3 border border-gray-200 dark:border-gray-700 rounded-lg cursor-pointer hover:bg-blue-50 dark:hover:bg-gray-700 transition-colors flex justify-between items-center group';
        div.onclick = () => selectCheckoutAddress(addr);
        div.innerHTML = `
            <div>
                <div class="font-bold text-gray-800 dark:text-white text-sm">${addr.name} <span class="font-normal text-gray-500">| ${addr.phone}</span></div>
                <div class="text-xs text-gray-500 dark:text-gray-400 mt-0.5">${addr.email || ''}</div>
                <div class="text-xs text-gray-500 dark:text-gray-400 mt-1">${addr.address}</div>
            </div>
            <i class="fa-solid fa-check-circle text-blue-600 opacity-0 group-hover:opacity-100 transition-opacity"></i>
        `;
        container.appendChild(div);
    });
}

function selectCheckoutAddress(addr) {
    document.getElementById('fullname').value = addr.name;
    document.getElementById('phone').value = addr.phone;
    document.getElementById('email').value = addr.email || '';
    document.getElementById('address').value = addr.address;
    closeAddressBookModal();
}

// Lắng nghe sự kiện thay đổi địa chỉ từ tab khác (Ví dụ: Trang cá nhân)
window.addEventListener('storage', (e) => {
    if (e.key === 'shop_addresses') {
        if (!document.getElementById('address-book-modal').classList.contains('hidden')) {
            renderCheckoutAddressList();
        }
    }
});

// Init
initTheme();
setLanguage();
handlePaymentSelection(); // Kiểm tra trạng thái ban đầu
renderOrderSummary();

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