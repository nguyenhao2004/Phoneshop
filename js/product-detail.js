// Dữ liệu sản phẩm (Đồng bộ với home.js)
let productsData = JSON.parse(localStorage.getItem('shop_products')) || [];

// Cấu hình tiền tệ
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

// Helper xử lý đường dẫn ảnh cho trang chi tiết (nằm trong thư mục html/)
function resolveImgPath(path) {
    if (!path) return '';
    if (path.startsWith('http') || path.startsWith('data:')) return path;
    if (path.startsWith('../')) return path;
    return '../' + path;
}

// Dữ liệu dịch màu sắc (để hiển thị đúng ngôn ngữ)
const colorTranslations = {
    vi: { "Titan Xanh": "Titan Xanh", "Titan Tự Nhiên": "Titan Tự Nhiên", "Xám Titan": "Xám Titan", "Đen Titan": "Đen Titan", "Midnight": "Midnight", "Starlight": "Starlight", "Hồng": "Hồng", "Đen": "Đen", "Vàng": "Vàng", "Trắng": "Trắng", "Xanh Icy": "Xanh Icy", "Kem": "Kem", "Mặc định": "Mặc định" },
    en: { "Titan Xanh": "Blue Titanium", "Titan Tự Nhiên": "Natural Titanium", "Xám Titan": "Titanium Gray", "Đen Titan": "Titanium Black", "Midnight": "Midnight", "Starlight": "Starlight", "Hồng": "Pink", "Đen": "Black", "Vàng": "Gold", "Trắng": "White", "Xanh Icy": "Icy Blue", "Kem": "Cream", "Mặc định": "Default" },
    zh: { "Titan Xanh": "蓝色钛金属", "Titan Tự Nhiên": "原色钛金属", "Xám Titan": "灰色钛金属", "Đen Titan": "黑色钛金属", "Midnight": "午夜色", "Starlight": "星光色", "Hồng": "粉色", "Đen": "黑色", "Vàng": "金色", "Trắng": "白色", "Xanh Icy": "冰蓝色", "Kem": "奶油色", "Mặc định": "默认" },
    ko: { "Titan Xanh": "블루 티타늄", "Titan Tự Nhiên": "내추럴 티타늄", "Xám Titan": "티타늄 그레이", "Đen Titan": "티타늄 블랙", "Midnight": "미드나이트", "Starlight": "스타라이트", "Hồng": "핑크", "Đen": "블랙", "Vàng": "골드", "Trắng": "화이트", "Xanh Icy": "아이스 블루", "Kem": "크림", "Mặc định": "기본" },
    ja: { "Titan Xanh": "ブルーチタン", "Titan Tự Nhiên": "ナチュラルチタン", "Xám Titan": "チタングレー", "Đen Titan": "チタンブラック", "Midnight": "ミッドナイト", "Starlight": "スターライト", "Hồng": "ピンク", "Đen": "ブラック", "Vàng": "ゴールド", "Trắng": "ホワイト", "Xanh Icy": "アイシーブルー", "Kem": "クリーム", "Mặc định": "デフォルト" },
    ru: { "Titan Xanh": "Синий титан", "Titan Tự Nhiên": "Натуральный титан", "Xám Titan": "Серый титан", "Đen Titan": "Черный титан", "Midnight": "Полночь", "Starlight": "Звездный свет", "Hồng": "Розовый", "Đen": "Черный", "Vàng": "Золотой", "Trắng": "Белый", "Xanh Icy": "Ледяной синий", "Kem": "Кремовый", "Mặc định": "По умолчанию" }
};

function getColorTrans(text) {
    const lang = localStorage.getItem('shop_language') || 'vi';
    return (colorTranslations[lang] && colorTranslations[lang][text]) ? colorTranslations[lang][text] : text;
}

// Dữ liệu dịch thuật cho trang chi tiết
const detailTranslations = {
    vi: {
        home: "Trang chủ",
        page_title: "Chi tiết sản phẩm",
        nav_home: "Trang chủ", nav_products: "Sản phẩm", nav_promos: "Khuyến mãi", nav_services: "Dịch vụ",
        product_not_found: "Không tìm thấy sản phẩm!",
        back_to_home: "Quay lại trang chủ",
        updating_desc: "Đang cập nhật mô tả...",
        updating_specs: "Đang cập nhật thông số...",
        no_color_options: "Không có tùy chọn màu",
        no_reviews: "Chưa có đánh giá nào. Hãy là người đầu tiên!",
        alert_select_rating: "Vui lòng chọn số sao để đánh giá!",
        alert_enter_comment: "Vui lòng nhập nội dung bình luận!",
        alert_review_success: "Cảm ơn bạn đã đánh giá {rating} sao! Bình luận của bạn đang chờ duyệt.",
        no_related_products: "Không có sản phẩm liên quan.",
        added_to_cart: "Đã thêm \"{name}\" ({color}) vào giỏ hàng!",
        sold: "Đã bán",
        color: "Màu sắc",
        desc_short: "Mô tả ngắn",
        add_to_cart: "Thêm vào giỏ",
        buy_now: "Mua ngay",
        specs: "Thông số kỹ thuật",
        reviews: "Đánh giá & Bình luận",
        write_review: "Viết đánh giá của bạn",
        review_placeholder: "Chia sẻ cảm nhận của bạn...",
        submit_review: "Gửi đánh giá",
        related_products: "Sản phẩm liên quan",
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
        footer_address: "123 Đường ABC, TP.HCM",
        // Specs
        spec_screen: "Màn hình", spec_chip: "Chip", spec_ram: "RAM", spec_storage: "Dung lượng", spec_camera: "Camera", spec_rear_camera: "Camera sau", spec_battery: "Pin", spec_charging: "Sạc", spec_weight: "Trọng lượng", spec_cpu: "CPU", spec_hard_drive: "Ổ cứng",
        logout: "Đăng xuất"
    },
    en: {
        home: "Home",
        page_title: "Product Detail",
        nav_home: "Home", nav_products: "Products", nav_promos: "Promotions", nav_services: "Services",
        product_not_found: "Product not found!",
        back_to_home: "Back to Home",
        updating_desc: "Updating description...",
        updating_specs: "Updating specs...",
        no_color_options: "No color options",
        no_reviews: "No reviews yet. Be the first!",
        alert_select_rating: "Please select a star rating!",
        alert_enter_comment: "Please enter your comment!",
        alert_review_success: "Thank you for rating {rating} stars! Your comment is pending approval.",
        no_related_products: "No related products.",
        added_to_cart: "Added \"{name}\" ({color}) to cart!",
        sold: "Sold",
        color: "Color",
        desc_short: "Short Description",
        add_to_cart: "Add to Cart",
        buy_now: "Buy Now",
        specs: "Technical Specs",
        reviews: "Reviews & Comments",
        write_review: "Write your review",
        review_placeholder: "Share your thoughts...",
        submit_review: "Submit Review",
        related_products: "Related Products",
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
        footer_address: "123 ABC Street, HCMC",
        // Specs
        spec_screen: "Screen", spec_chip: "Chip", spec_ram: "RAM", spec_storage: "Storage", spec_camera: "Camera", spec_rear_camera: "Rear Camera", spec_battery: "Battery", spec_charging: "Charging", spec_weight: "Weight", spec_cpu: "CPU", spec_hard_drive: "Hard Drive",
        logout: "Logout"
    },
    zh: {
        page_title: "产品详情",
        nav_home: "首页", nav_products: "产品", nav_promos: "促销", nav_services: "服务",
        product_not_found: "未找到产品！",
        back_to_home: "返回首页",
        updating_desc: "正在更新描述...",
        updating_specs: "正在更新规格...",
        no_color_options: "无颜色选项",
        no_reviews: "暂无评价。成为第一个评价的人！",
        alert_select_rating: "请选择星级！",
        alert_enter_comment: "请输入您的评论！",
        alert_review_success: "感谢您的 {rating} 星评价！您的评论正在审核中。",
        no_related_products: "没有相关产品。",
        added_to_cart: "已将 “{name}” ({color}) 加入购物车！",
        home: "首页", sold: "已售", color: "颜色", desc_short: "简短描述", add_to_cart: "加入购物车", buy_now: "立即购买", specs: "技术规格", reviews: "评价与评论", write_review: "撰写您的评价", review_placeholder: "分享您的想法...", submit_review: "提交评价", related_products: "相关产品",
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
        footer_address: "胡志明市 ABC 路 123 号",
        // Specs
        spec_screen: "屏幕", spec_chip: "芯片", spec_ram: "内存", spec_storage: "存储", spec_camera: "摄像头", spec_rear_camera: "后置摄像头", spec_battery: "电池", spec_charging: "充电", spec_weight: "重量", spec_cpu: "CPU", spec_hard_drive: "硬盘",
        logout: "退出"
    },
    ko: {
        page_title: "상품 상세",
        nav_home: "홈", nav_products: "상품", nav_promos: "프로모션", nav_services: "서비스",
        product_not_found: "상품을 찾을 수 없습니다!",
        back_to_home: "홈으로 돌아가기",
        updating_desc: "설명 업데이트 중...",
        updating_specs: "사양 업데이트 중...",
        no_color_options: "색상 옵션 없음",
        no_reviews: "아직 리뷰가 없습니다. 첫 번째 리뷰어가 되어보세요!",
        alert_select_rating: "별점을 선택해주세요!",
        alert_enter_comment: "댓글 내용을 입력해주세요!",
        alert_review_success: "{rating}점 평가 감사합니다! 댓글은 승인 대기 중입니다.",
        no_related_products: "관련 상품이 없습니다.",
        added_to_cart: "\"{name}\" ({color}) 상품이 장바구니에 추가되었습니다!",
        home: "홈", sold: "판매됨", color: "색상", desc_short: "간단 설명", add_to_cart: "장바구니 담기", buy_now: "지금 구매", specs: "기술 사양", reviews: "리뷰 및 댓글", write_review: "리뷰 작성", review_placeholder: "생각을 공유하세요...", submit_review: "리뷰 제출", related_products: "관련 상품",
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
        footer_address: "호치민시 ABC 거리 123",
        // Specs
        spec_screen: "화면", spec_chip: "칩", spec_ram: "RAM", spec_storage: "저장 용량", spec_camera: "카메라", spec_rear_camera: "후면 카메라", spec_battery: "배터리", spec_charging: "충전", spec_weight: "무게", spec_cpu: "CPU", spec_hard_drive: "하드 드라이브",
        logout: "로그아웃"
    },
    ja: {
        page_title: "商品詳細",
        nav_home: "ホーム", nav_products: "商品", nav_promos: "プロモーション", nav_services: "サービス",
        product_not_found: "商品が見つかりません！",
        back_to_home: "ホームに戻る",
        updating_desc: "説明を更新中...",
        updating_specs: "仕様を更新中...",
        no_color_options: "カラーオプションなし",
        no_reviews: "レビューはまだありません。最初のレビューを書きましょう！",
        alert_select_rating: "星評価を選択してください！",
        alert_enter_comment: "コメントを入力してください！",
        alert_review_success: "{rating}つ星の評価ありがとうございます！コメントは承認待ちです。",
        no_related_products: "関連商品はありません。",
        added_to_cart: "「{name}」 ({color}) をカートに追加しました！",
        home: "ホーム", sold: "販売済み", color: "色", desc_short: "短い説明", add_to_cart: "カートに追加", buy_now: "今すぐ購入", specs: "技術仕様", reviews: "レビューとコメント", write_review: "レビューを書く", review_placeholder: "感想を共有してください...", submit_review: "レビューを送信", related_products: "関連商品",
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
        footer_address: "ホーチミン市 ABC通り 123",
        // Specs
        spec_screen: "画面", spec_chip: "チップ", spec_ram: "RAM", spec_storage: "ストレージ", spec_camera: "カメラ", spec_rear_camera: "リアカメラ", spec_battery: "バッテリー", spec_charging: "充電", spec_weight: "重量", spec_cpu: "CPU", spec_hard_drive: "ハードドライブ",
        logout: "ログアウト"
    },
    ru: {
        page_title: "Детали продукта",
        nav_home: "Главная", nav_products: "Товары", nav_promos: "Акции", nav_services: "Услуги",
        product_not_found: "Товар не найден!",
        back_to_home: "Вернуться на главную",
        updating_desc: "Обновление описания...",
        updating_specs: "Обновление характеристик...",
        no_color_options: "Нет вариантов цвета",
        no_reviews: "Отзывов пока нет. Будьте первым!",
        alert_select_rating: "Пожалуйста, выберите рейтинг!",
        alert_enter_comment: "Пожалуйста, введите комментарий!",
        alert_review_success: "Спасибо за оценку {rating} звезд! Ваш комментарий ожидает одобрения.",
        no_related_products: "Нет похожих товаров.",
        added_to_cart: "Добавлено \"{name}\" ({color}) в корзину!",
        home: "Главная", sold: "Продано", color: "Цвет", desc_short: "Краткое описание", add_to_cart: "В корзину", buy_now: "Купить сейчас", specs: "Технические характеристики", reviews: "Отзывы и комментарии", write_review: "Написать отзыв", review_placeholder: "Поделитесь своими мыслями...", submit_review: "Отправить отзыв", related_products: "Похожие товары",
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
        footer_address: "Улица ABC, 123, Хошимин",
        // Specs
        spec_screen: "Экран", spec_chip: "Чип", spec_ram: "ОЗУ", spec_storage: "Память", spec_camera: "Камера", spec_rear_camera: "Задняя камера", spec_battery: "Аккумулятор", spec_charging: "Зарядка", spec_weight: "Вес", spec_cpu: "ЦП", spec_hard_drive: "Жесткий диск",
        logout: "Выйти"
    }
};

// Mapping từ khóa tiếng Việt trong Database sang key dịch thuật
const specKeyMapping = {
    "Màn hình": "spec_screen",
    "Chip": "spec_chip",
    "RAM": "spec_ram",
    "Dung lượng": "spec_storage",
    "Camera": "spec_camera",
    "Camera sau": "spec_rear_camera",
    "Pin": "spec_battery",
    "Sạc": "spec_charging",
    "Trọng lượng": "spec_weight",
    "CPU": "spec_cpu",
    "Ổ cứng": "spec_hard_drive"
};

// Dữ liệu dịch mô tả sản phẩm (Mới thêm)
const productDescTranslations = {
    1: { // iPhone 15 Pro Max
        vi: "iPhone 15 Pro Max là chiếc điện thoại cao cấp nhất của Apple trong năm 2023, sở hữu khung viền Titan bền bỉ, chip A17 Pro mạnh mẽ và nút Action Button mới.",
        en: "iPhone 15 Pro Max is Apple's most advanced phone in 2023, featuring a durable Titanium frame, powerful A17 Pro chip, and the new Action Button.",
        zh: "iPhone 15 Pro Max 是 Apple 2023 年最先进的手机，采用耐用的钛金属边框、强大的 A17 Pro 芯片和全新的操作按钮。",
        ko: "iPhone 15 Pro Max는 2023년 Apple의 최고급 휴대폰으로, 내구성이 뛰어난 티타늄 프레임, 강력한 A17 Pro 칩, 새로운 동작 버튼을 갖추고 있습니다.",
        ja: "iPhone 15 Pro Maxは、耐久性のあるチタンフレーム、強力なA17 Proチップ、新しいアクションボタンを備えた、2023年のAppleの最先端の電話です。",
        ru: "iPhone 15 Pro Max — самый продвинутый телефон Apple 2023 года с прочной титановой рамкой, мощным чипом A17 Pro и новой кнопкой действия."
    },
    2: { // Samsung S24 Ultra
        vi: "Samsung Galaxy S24 Ultra là siêu phẩm AI Phone, tích hợp Galaxy AI, khung viền Titan, bút S-Pen quyền năng và camera zoom 100x.",
        en: "Samsung Galaxy S24 Ultra is an AI Phone masterpiece, integrating Galaxy AI, Titanium frame, powerful S-Pen, and 100x zoom camera.",
        zh: "三星 Galaxy S24 Ultra 是一款 AI 手机杰作，集成了 Galaxy AI、钛金属边框、强大的 S-Pen 和 100 倍变焦摄像头。",
        ko: "Samsung Galaxy S24 Ultra는 Galaxy AI, 티타늄 프레임, 강력한 S-Pen 및 100배 줌 카메라를 통합한 AI Phone 걸작입니다.",
        ja: "Samsung Galaxy S24 Ultraは、Galaxy AI、チタンフレーム、強力なSペン、100倍ズームカメラを統合したAIフォンの傑作です。",
        ru: "Samsung Galaxy S24 Ultra — это шедевр AI Phone, объединяющий Galaxy AI, титановую рамку, мощный S-Pen и камеру с 100-кратным зумом."
    },
    3: { // Macbook Air M2
        vi: "MacBook Air M2 2022 sở hữu thiết kế hoàn toàn mới, mỏng nhẹ, màn hình Liquid Retina tai thỏ và con chip Apple M2 mạnh mẽ.",
        en: "MacBook Air M2 2022 features a completely new design, thin and light, notched Liquid Retina display, and the powerful Apple M2 chip.",
        zh: "MacBook Air M2 2022 采用全新设计，轻薄，刘海屏 Liquid Retina 显示屏，以及强大的 Apple M2 芯片。",
        ko: "MacBook Air M2 2022는 완전히 새로운 디자인, 얇고 가벼운 무게, 노치형 Liquid Retina 디스플레이, 강력한 Apple M2 칩을 특징으로 합니다.",
        ja: "MacBook Air M2 2022は、完全に新しいデザイン、薄型軽量、ノッチ付きLiquid Retinaディスプレイ、強力なApple M2チップを特徴としています。",
        ru: "MacBook Air M2 2022 отличается совершенно новым дизайном, тонкостью и легкостью, дисплеем Liquid Retina с вырезом и мощным чипом Apple M2."
    },
    4: { // iPhone 13
        vi: "iPhone 13 vẫn là sự lựa chọn tuyệt vời với hiệu năng ổn định, camera kép chất lượng và thời lượng pin ấn tượng.",
        en: "iPhone 13 is still a great choice with stable performance, quality dual cameras, and impressive battery life.",
        zh: "iPhone 13 仍然是一个不错的选择，性能稳定，双摄质量高，电池续航令人印象深刻。",
        ko: "iPhone 13은 안정적인 성능, 고품질 듀얼 카메라, 인상적인 배터리 수명을 갖춘 여전히 훌륭한 선택입니다.",
        ja: "iPhone 13は、安定したパフォーマンス、高品質のデュアルカメラ、印象的なバッテリー寿命を備えた、依然として素晴らしい選択肢です。",
        ru: "iPhone 13 по-прежнему остается отличным выбором со стабильной производительностью, качественными двойными камерами и впечатляющим временем автономной работы."
    },
    5: { // OPPO Find N3
        vi: "OPPO Find N3 với thiết kế gập độc đáo, màn hình lớn và hiệu năng mạnh mẽ, mang đến trải nghiệm đa nhiệm đỉnh cao.",
        en: "OPPO Find N3 with a unique folding design, large screen, and powerful performance, delivers a top-notch multitasking experience.",
        zh: "OPPO Find N3 采用独特的折叠设计、大屏幕和强大的性能，提供顶级的多任务体验。",
        ko: "독특한 폴딩 디자인, 대형 화면, 강력한 성능을 갖춘 OPPO Find N3는 최고의 멀티태스킹 경험을 제공합니다.",
        ja: "ユニークな折りたたみデザイン、大画面、強力なパフォーマンスを備えたOPPO Find N3は、最高級のマルチタスク体験を提供します。",
        ru: "OPPO Find N3 с уникальным складным дизайном, большим экраном и высокой производительностью обеспечивает первоклассный многозадачный опыт."
    },
    6: { // Xiaomi 14 Ultra
        vi: "Xiaomi 14 Ultra - Tuyệt tác nhiếp ảnh di động với hệ thống camera Leica danh tiếng, hiệu năng hàng đầu và thiết kế sang trọng.",
        en: "Xiaomi 14 Ultra - A masterpiece of mobile photography with a renowned Leica camera system, top-tier performance, and elegant design.",
        zh: "小米14 Ultra - 移动摄影的杰作，拥有著名的徕卡相机系统、顶级的性能和优雅的设计。",
        ko: "Xiaomi 14 Ultra - 유명한 Leica 카메라 시스템, 최고 수준의 성능, 우아한 디자인을 갖춘 모바일 사진의 걸작입니다.",
        ja: "Xiaomi 14 Ultra - 有名なライカカメラシステム、最高級のパフォーマンス、エレガントなデザインを備えたモバイル写真の傑作です。",
        ru: "Xiaomi 14 Ultra — шедевр мобильной фотографии с известной системой камер Leica, первоклассной производительностью и элегантным дизайном."
    },
    7: { // Samsung Galaxy Z Fold5
        vi: "Galaxy Z Fold5 5G - Linh hoạt biến hóa, đa nhiệm tối thượng. Màn hình lớn, hiệu năng mạnh mẽ cùng bút S Pen cho trải nghiệm không giới hạn.",
        en: "Galaxy Z Fold5 5G - Flexibly transforms, ultimate multitasking. Large screen, powerful performance with S Pen for a limitless experience.",
        zh: "Galaxy Z Fold5 5G - 灵活变形，终极多任务。大屏幕，强大的性能以及S Pen，带来无限体验。",
        ko: "Galaxy Z Fold5 5G - 유연한 변신, 최고의 멀티태스킹. 대형 화면, 강력한 성능과 S펜으로 무한한 경험을 선사합니다.",
        ja: "Galaxy Z Fold5 5G - 柔軟に変形、究極のマルチタスク。大画面、Sペンによる強力なパフォーマンスで無限の体験を。",
        ru: "Galaxy Z Fold5 5G - Гибкая трансформация, непревзойденная многозадачность. Большой экран, мощная производительность с S Pen для безграничных возможностей."
    }
};

function setLanguage() {
    const lang = localStorage.getItem('shop_language') || 'vi';
    const langData = detailTranslations[lang];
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

    // Cập nhật lại thông số kỹ thuật và tiêu đề trang khi đổi ngôn ngữ
    if (currentProductDetail) {
        document.title = `${currentProductDetail.name} - ${getTranslation('page_title')} - Phone Shop`;
        document.getElementById('product-specs').innerText = translateSpecs(currentProductDetail.specs, lang);
        document.getElementById('product-desc').innerText = getProductDescription(currentProductDetail, lang);
    }
}

function getTranslation(key) {
    const lang = localStorage.getItem('shop_language') || 'vi';
    return (detailTranslations[lang] && detailTranslations[lang][key]) ? detailTranslations[lang][key] : key;
}

// Hàm dịch thông số kỹ thuật
function translateSpecs(specsStr, lang) {
    if (!specsStr) return getTranslation('updating_specs');
    const lines = specsStr.split('\n');
    return lines.map(line => {
        const parts = line.split(':');
        if (parts.length < 2) return line;
        
        const key = parts[0].trim(); // Lấy tên thông số (VD: Màn hình)
        const val = parts.slice(1).join(':').trim(); // Lấy giá trị
        
        // Tìm key dịch thuật tương ứng
        const transKey = specKeyMapping[key];
        const translatedKey = (transKey && detailTranslations[lang] && detailTranslations[lang][transKey]) ? detailTranslations[lang][transKey] : key;
            
        return `${translatedKey}: ${val}`;
    }).join('\n');
}

function getProductDescription(product, lang) {
    if (!product) return "";
    // Ưu tiên lấy từ từ điển dịch nếu có ID
    if (productDescTranslations[product.id] && productDescTranslations[product.id][lang]) {
        return productDescTranslations[product.id][lang];
    }
    // Nếu không có trong từ điển, trả về mô tả gốc (thường là tiếng Việt)
    return product.desc || getTranslation('updating_desc');
}

let currentProductDetail = null; // Biến toàn cục lưu sản phẩm hiện tại
let currentSelectedColorName = ''; // Biến lưu tên màu gốc đang chọn

document.addEventListener('DOMContentLoaded', () => {
    // 1. Lấy ID từ URL
    const urlParams = new URLSearchParams(window.location.search);
    const productId = parseInt(urlParams.get('id'));
    const currentLang = localStorage.getItem('shop_language') || 'vi';

    // 2. Tìm sản phẩm
    const product = productsData.find(p => p.id === productId);
    currentProductDetail = product; // Lưu lại để dùng cho addToCart

    if (!product || product.active === false) {
        document.querySelector('main').innerHTML = `<div class="text-center py-20 text-xl text-gray-500">${getTranslation('product_not_found')} <a href="../index.html" class="text-blue-600 hover:underline">${getTranslation('back_to_home')}</a></div>`;
        return;
    }

    // 3. Render dữ liệu
    document.title = `${product.name} - ${getTranslation('page_title')} - Phone Shop`;
    document.getElementById('breadcrumb-name').innerText = product.name;
    document.getElementById('product-name').innerText = product.name;
    document.getElementById('product-price').innerText = formatCurrency(product.price, currentLang);
    document.getElementById('product-desc').innerText = getProductDescription(product, currentLang);
    document.getElementById('product-specs').innerText = translateSpecs(product.specs, currentLang);
    
    // Check Flash Sale
    let flashSales = JSON.parse(localStorage.getItem('shop_flash_sales')) || [];
    const now = new Date();
    const activeEvent = flashSales.find(fs => 
        fs.active && 
        new Date(fs.start) <= now && 
        new Date(fs.end) > now
    );

    const badge = document.getElementById('product-discount-badge');
    const originalPriceEl = document.getElementById('product-original-price');
    const priceEl = document.getElementById('product-price');

    if (activeEvent) {
        const saleItem = activeEvent.products.find(p => p.id === product.id);
        if (saleItem) {
            const discountPercent = Math.round(((saleItem.originalPrice - saleItem.salePrice) / saleItem.originalPrice) * 100);
            
            if (badge) {
                badge.innerText = `-${discountPercent}%`;
                badge.classList.remove('hidden');
            }
            
            if (priceEl) {
                priceEl.innerText = formatCurrency(saleItem.salePrice, currentLang);
                priceEl.classList.remove('text-blue-600');
                priceEl.classList.add('text-red-600');
            }

            if (originalPriceEl) {
                originalPriceEl.innerText = formatCurrency(saleItem.originalPrice, currentLang);
                originalPriceEl.classList.remove('hidden');
            }
        }
    }
    
    // Render Rating Stars (Header)
    const ratingContainer = document.getElementById('product-rating-container');
    if(ratingContainer) ratingContainer.innerHTML = renderStars(product.rating || 4.6) + `<span class="text-gray-500 dark:text-gray-400 ml-1">(${product.rating || 4.6})</span>`;

    // Render Main Image
    const mainImg = document.getElementById('main-image');
    mainImg.src = resolveImgPath(product.image);

    // Render Colors & Thumbnails
    const colorContainer = document.getElementById('color-options');
    const thumbContainer = document.getElementById('thumbnail-container');
    const selectedColorName = document.getElementById('selected-color-name');

    if (product.colors && product.colors.length > 0) {
        currentSelectedColorName = product.colors[0].name; // Lưu tên gốc
        selectedColorName.innerText = getColorTrans(product.colors[0].name); // Hiển thị tên dịch

        product.colors.forEach((color, index) => {
            // Color Option Button
            const btn = document.createElement('button');
            btn.className = `w-10 h-10 rounded-full border-2 focus:outline-none transition-transform hover:scale-110 ${index === 0 ? 'border-blue-600 ring-2 ring-blue-100' : 'border-gray-200 dark:border-gray-600'}`;
            btn.style.backgroundImage = `url('${resolveImgPath(color.image)}')`;
            btn.style.backgroundSize = 'cover';
            btn.title = getColorTrans(color.name);
            
            btn.onclick = () => {
                // Update Main Image
                mainImg.src = resolveImgPath(color.image);
                currentSelectedColorName = color.name; // Cập nhật tên gốc
                selectedColorName.innerText = getColorTrans(color.name); // Cập nhật tên hiển thị
                
                // Update Active State
                Array.from(colorContainer.children).forEach(c => c.classList.remove('border-blue-600', 'ring-2', 'ring-blue-100'));
                Array.from(colorContainer.children).forEach(c => c.classList.add('border-gray-200', 'dark:border-gray-600'));
                btn.classList.remove('border-gray-200', 'dark:border-gray-600');
                btn.classList.add('border-blue-600', 'ring-2', 'ring-blue-100');
            };
            colorContainer.appendChild(btn);
        });
    } else {
        colorContainer.innerHTML = `<span class="text-sm text-gray-500 italic">${getTranslation('no_color_options')}</span>`;
    }

    // 4. Render Reviews
    renderReviews(product.reviews || []);

    // 5. Render Related Products
    renderRelatedProducts(product);

    // 6. Init User Rating Stars
    renderUserRatingStars();

    // Cập nhật số lượng giỏ hàng
    updateCartCount();

    // Cập nhật ngôn ngữ
    setLanguage();

    // Theme Toggle Logic (Copy từ home.js để hoạt động độc lập)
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

    // Logic tăng giảm số lượng
    const qtyInput = document.getElementById('product-qty');
    const btnDecrease = document.getElementById('btn-decrease-qty');
    const btnIncrease = document.getElementById('btn-increase-qty');

    if (qtyInput && btnDecrease && btnIncrease) {
        btnDecrease.onclick = () => {
            let val = parseInt(qtyInput.value) || 1;
            if (val > 1) qtyInput.value = val - 1;
        };
        btnIncrease.onclick = () => {
            let val = parseInt(qtyInput.value) || 1;
            qtyInput.value = val + 1;
        };
    }
});

// --- Helper Functions ---

function renderStars(rating) {
    let html = '';
    for (let i = 1; i <= 5; i++) {
        if (i <= rating) {
            html += '<i class="fa-solid fa-star text-yellow-400"></i>';
        } else if (i - 0.5 <= rating) {
            html += '<i class="fa-solid fa-star-half-stroke text-yellow-400"></i>';
        } else {
            html += '<i class="fa-regular fa-star text-gray-300"></i>';
        }
    }
    return html;
}

function renderReviews(reviews) {
    const container = document.getElementById('reviews-list');
    if (!container) return;
    
    if (reviews.length === 0) {
        container.innerHTML = `<p class="text-gray-500 italic">${getTranslation('no_reviews')}</p>`;
        return;
    }

    container.innerHTML = '';
    reviews.forEach(review => {
        const div = document.createElement('div');
        div.className = 'border-b border-gray-100 dark:border-gray-700 pb-4 mb-4 last:border-0';
        div.innerHTML = `
            <div class="flex items-center mb-2">
                <div class="font-bold text-gray-800 dark:text-white mr-2">${review.user}</div>
                <div class="text-xs text-yellow-400">${renderStars(review.rating)}</div>
                <div class="text-xs text-gray-400 ml-auto">${review.date}</div>
            </div>
            <p class="text-gray-600 dark:text-gray-300 text-sm">${review.comment}</p>
        `;
        container.appendChild(div);
    });
}

let userRating = 0; // Mặc định 0 sao

function submitReview() {
    const commentInput = document.getElementById('review-comment');
    const comment = commentInput.value;

    if (userRating === 0) {
        alert(getTranslation('alert_select_rating'));
        return;
    }
    if (!comment.trim()) {
        alert(getTranslation('alert_enter_comment'));
        return;
    }

    // Tạo review mới
    const user = JSON.parse(localStorage.getItem('shop_user'));
    const newReview = {
        user: user ? user.fullname : "Khách vãng lai",
        rating: userRating,
        date: new Date().toLocaleDateString('vi-VN'),
        comment: comment.trim()
    };

    // Cập nhật dữ liệu
    if (!currentProductDetail.reviews) currentProductDetail.reviews = [];
    currentProductDetail.reviews.unshift(newReview);

    // Lưu vào localStorage
    const index = productsData.findIndex(p => p.id === currentProductDetail.id);
    if (index !== -1) {
        productsData[index] = currentProductDetail;
        localStorage.setItem('shop_products', JSON.stringify(productsData));
    }

    // Render lại giao diện
    renderReviews(currentProductDetail.reviews);

    // Reset form
    commentInput.value = '';
    userRating = 0;
    renderUserRatingStars();
}

function renderRelatedProducts(currentProduct) {
    const container = document.getElementById('related-products-list');
    if (!container) return;

    // Lọc sản phẩm cùng danh mục (dựa trên chuỗi category) và khác ID hiện tại
    // Lấy phần đầu của category (VD: "Điện thoại" từ "Điện thoại - iPhone") để tìm rộng hơn
    const mainCategory = currentProduct.category.split(' - ')[0];
    
    const related = productsData.filter(p => 
        p.id !== currentProduct.id && 
        p.category.includes(mainCategory)
        && p.active !== false
    ).slice(0, 4); // Lấy tối đa 4 sản phẩm

    if (related.length === 0) {
        container.innerHTML = `<p class="col-span-full text-center text-gray-500">${getTranslation('no_related_products')}</p>`;
        return;
    }

    container.innerHTML = '';
    const currentLang = localStorage.getItem('shop_language') || 'vi';

    related.forEach(prod => {
        const div = document.createElement('div');
        div.className = 'bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden hover:shadow-md transition-shadow group cursor-pointer';
        div.onclick = () => window.location.href = `product-detail.html?id=${prod.id}`;
        div.innerHTML = `
            <div class="h-40 bg-gray-200 dark:bg-gray-700 flex items-center justify-center relative overflow-hidden">
                <img src="${resolveImgPath(prod.image)}" alt="${prod.name}" class="h-full w-full object-contain p-4 transition-transform duration-300 group-hover:scale-110">
            </div>
            <div class="p-3">
                <h3 class="font-semibold text-gray-800 dark:text-white mb-1 truncate text-sm" title="${prod.name}">${prod.name}</h3>
                <div class="flex justify-between items-center mt-1">
                    <p class="text-blue-600 font-bold text-sm">${formatCurrency(prod.price, currentLang)}</p>
                    <button class="w-7 h-7 flex items-center justify-center rounded-full bg-blue-50 dark:bg-gray-700 text-blue-600 dark:text-blue-400 hover:bg-blue-600 hover:text-white transition-colors shadow-sm" onclick="event.stopPropagation(); addToCart(${prod.id})">
                        <i class="fa-solid fa-cart-plus text-xs"></i>
                    </button>
                </div>
            </div>
        `;
        container.appendChild(div);
    });
}

function addToCart(id) {
    // Nếu id được truyền vào (từ list liên quan), dùng id đó. Nếu không (từ nút chính), dùng currentProductDetail
    let product = currentProductDetail;
    let quantityToAdd = 1;

    if (typeof id === 'number') {
        product = productsData.find(p => p.id === id);
    } else {
        // Lấy số lượng từ input nếu đang ở trang chi tiết và thêm sản phẩm chính
        const qtyInput = document.getElementById('product-qty');
        if (qtyInput) {
            quantityToAdd = parseInt(qtyInput.value) || 1;
        }
    }

    if (!product) return;

    if (product.active === false) {
        alert("Sản phẩm này hiện đang tạm ngừng kinh doanh!");
        return;
    }

    let cart = JSON.parse(localStorage.getItem('shop_cart')) || [];
    
    // Lấy màu sắc đang chọn (nếu là sản phẩm chính)
    let selectedColor = 'Mặc định';
    if (product === currentProductDetail && typeof id !== 'number') {
        if (currentSelectedColorName) selectedColor = currentSelectedColorName;
    } else if (product.colors && product.colors.length > 0) {
        selectedColor = product.colors[0].name;
    }

    const existingItem = cart.find(item => item.id === product.id && item.color === selectedColor);

    if (existingItem) {
        existingItem.quantity += quantityToAdd;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            quantity: quantityToAdd,
            color: selectedColor
        });
    }

    localStorage.setItem('shop_cart', JSON.stringify(cart));
    updateCartCount();
    
    const msg = getTranslation('added_to_cart')
        .replace('{name}', product.name)
        .replace('{color}', getColorTrans(selectedColor));
    alert(msg);
}

function toggleFavorite(btn) {
    // Logic yêu thích (Placeholder)
}

function renderUserRatingStars() {
    const container = document.getElementById('user-rating-stars');
    if (!container) return;
    container.innerHTML = '';
    for (let i = 1; i <= 5; i++) {
        const star = document.createElement('i');
        if (i <= userRating) {
            star.className = 'fa-solid fa-star text-yellow-400 transition-transform hover:scale-110';
        } else {
            star.className = 'fa-regular fa-star text-gray-300 hover:text-yellow-400 transition-transform hover:scale-110';
        }
        star.onclick = () => {
            userRating = i;
            renderUserRatingStars();
        };
        container.appendChild(star);
    }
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

// Lắng nghe sự kiện thay đổi dữ liệu từ Admin (Realtime Update)
window.addEventListener('storage', (e) => {
    if (e.key === 'shop_products') {
        // Cập nhật lại dữ liệu mới nhất
        productsData = JSON.parse(e.newValue) || [];
        
        // Nếu đang xem sản phẩm bị sửa, reload lại trang để cập nhật thông tin
        if (currentProductDetail) {
            const updatedProduct = productsData.find(p => p.id === currentProductDetail.id);
            // Nếu sản phẩm bị xóa hoặc thay đổi, reload trang
            if (!updatedProduct || JSON.stringify(updatedProduct) !== JSON.stringify(currentProductDetail)) {
                location.reload();
            }
        }
    }
});