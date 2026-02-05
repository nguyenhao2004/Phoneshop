// Dữ liệu dịch thuật
const warrantyTranslations = {
    vi: {
        nav_home: "Trang chủ", nav_products: "Sản phẩm", nav_promos: "Khuyến mãi", nav_services: "Dịch vụ",
        warranty_page_title: "Chính sách bảo hành",
        warranty_period_title: "1. Thời hạn bảo hành",
        warranty_period_desc: "Tất cả sản phẩm điện thoại, máy tính bảng, laptop mua tại Phone Shop đều được bảo hành chính hãng 12 tháng kể từ ngày kích hoạt hoặc ngày mua hàng (tùy điều kiện nào đến trước).",
        warranty_period_item1: "Phụ kiện đi kèm (cáp, sạc): Bảo hành 6 tháng.",
        warranty_period_item2: "Pin: Bảo hành 12 tháng hoặc theo tiêu chuẩn của hãng.",
        warranty_condition_title: "2. Điều kiện bảo hành",
        warranty_condition_desc: "Sản phẩm sẽ được bảo hành miễn phí nếu đáp ứng các điều kiện sau:",
        warranty_condition_item1: "Sản phẩm còn trong thời hạn bảo hành.",
        warranty_condition_item2: "Hư hỏng do lỗi kỹ thuật của nhà sản xuất.",
        warranty_condition_item3: "Sản phẩm còn nguyên tem bảo hành (nếu có), số IMEI/Serial nguyên vẹn.",
        warranty_condition_item4: "Không có dấu hiệu cạy mở, sửa chữa bên ngoài hệ thống ủy quyền.",
        warranty_reject_title: "3. Từ chối bảo hành",
        warranty_reject_desc: "Chúng tôi xin phép từ chối bảo hành trong các trường hợp:",
        warranty_reject_item1: "Sản phẩm bị rơi vỡ, va đập, móp méo, biến dạng.",
        warranty_reject_item2: "Sản phẩm bị vào nước hoặc các chất lỏng khác.",
        warranty_reject_item3: "Hư hỏng do thiên tai, hỏa hoạn, sét đánh.",
        warranty_reject_item4: "Sử dụng sai điện áp quy định hoặc phụ kiện không chính hãng gây chập cháy.",
        return_policy_title: "4. Chính sách đổi trả",
        return_policy_desc: "Trong vòng 30 ngày đầu tiên, nếu sản phẩm phát sinh lỗi phần cứng từ nhà sản xuất, khách hàng sẽ được đổi sản phẩm mới tương đương (cùng mẫu, cùng màu, cùng dung lượng). Nếu không còn sản phẩm tương đương, chúng tôi sẽ hoàn tiền 100%.",
        warranty_center_title: "5. Trung tâm bảo hành",
        warranty_center_desc: "Quý khách có thể mang sản phẩm đến bất kỳ cửa hàng nào thuộc hệ thống Phone Shop hoặc gửi trực tiếp về trung tâm bảo hành chính hãng của thiết bị.",
        last_updated: "Cập nhật lần cuối: 20/05/2024",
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
        warranty_page_title: "Warranty Policy",
        warranty_period_title: "1. Warranty Period",
        warranty_period_desc: "All phones, tablets, and laptops purchased at Phone Shop come with a 12-month genuine warranty from the activation date or purchase date (whichever comes first).",
        warranty_period_item1: "Included accessories (cable, charger): 6-month warranty.",
        warranty_period_item2: "Battery: 12-month warranty or according to manufacturer standards.",
        warranty_condition_title: "2. Warranty Conditions",
        warranty_condition_desc: "Products will be warrantied free of charge if they meet the following conditions:",
        warranty_condition_item1: "The product is still within the warranty period.",
        warranty_condition_item2: "Damage due to manufacturer's technical defects.",
        warranty_condition_item3: "Product has intact warranty seal (if any), intact IMEI/Serial number.",
        warranty_condition_item4: "No signs of prying or repair outside authorized systems.",
        warranty_reject_title: "3. Warranty Rejection",
        warranty_reject_desc: "We reserve the right to refuse warranty in the following cases:",
        warranty_reject_item1: "Product is dropped, impacted, dented, or deformed.",
        warranty_reject_item2: "Product has water or other liquid ingress.",
        warranty_reject_item3: "Damage caused by natural disasters, fire, lightning.",
        warranty_reject_item4: "Using incorrect voltage or non-genuine accessories causing short circuit.",
        return_policy_title: "4. Return Policy",
        return_policy_desc: "Within the first 30 days, if the product develops a hardware defect from the manufacturer, customers will be exchanged for an equivalent new product (same model, color, capacity). If an equivalent product is not available, we will refund 100%.",
        warranty_center_title: "5. Warranty Center",
        warranty_center_desc: "You can bring the product to any store in the Phone Shop system or send it directly to the device's genuine warranty center.",
        last_updated: "Last updated: 05/20/2024",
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
        warranty_page_title: "保修政策",
        warranty_period_title: "1. 保修期限",
        warranty_period_desc: "在 Phone Shop 购买的所有手机、平板电脑和笔记本电脑均享有自激活日或购买日（以先到者为准）起 12 个月的正品保修。",
        warranty_period_item1: "随附配件（线缆、充电器）：6 个月保修。",
        warranty_period_item2: "电池：12 个月保修或按制造商标准。",
        warranty_condition_title: "2. 保修条件",
        warranty_condition_desc: "如果满足以下条件，产品将免费保修：",
        warranty_condition_item1: "产品仍在保修期内。",
        warranty_condition_item2: "因制造商技术缺陷造成的损坏。",
        warranty_condition_item3: "产品保修封条（如有）完好，IMEI/序列号完好。",
        warranty_condition_item4: "无授权系统外拆卸、维修迹象。",
        warranty_reject_title: "3. 拒绝保修",
        warranty_reject_desc: "在以下情况下，我们保留拒绝保修的权利：",
        warranty_reject_item1: "产品跌落、撞击、凹陷、变形。",
        warranty_reject_item2: "产品进水或其他液体。",
        warranty_reject_item3: "因自然灾害、火灾、雷击造成的损坏。",
        warranty_reject_item4: "使用不正确的电压或非正品配件导致短路。",
        return_policy_title: "4. 退换货政策",
        return_policy_desc: "在前 30 天内，如果产品出现制造商的硬件缺陷，客户将获换同等新产品（同型号、同颜色、同容量）。如果没有同等产品，我们将 100% 退款。",
        warranty_center_title: "5. 保修中心",
        warranty_center_desc: "您可以将产品带到 Phone Shop 系统的任何门店，或直接寄送至设备的正品保修中心。",
        last_updated: "最后更新：2024年5月20日",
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
        warranty_page_title: "보증 정책",
        warranty_period_title: "1. 보증 기간",
        warranty_period_desc: "Phone Shop에서 구매한 모든 휴대폰, 태블릿, 노트북은 활성화일 또는 구매일(먼저 도래하는 날짜 기준)로부터 12개월 정품 보증이 제공됩니다.",
        warranty_period_item1: "포함된 액세서리(케이블, 충전기): 6개월 보증.",
        warranty_period_item2: "배터리: 12개월 보증 또는 제조업체 표준에 따름.",
        warranty_condition_title: "2. 보증 조건",
        warranty_condition_desc: "다음 조건을 충족하는 경우 제품은 무료로 보증됩니다:",
        warranty_condition_item1: "제품이 보증 기간 내에 있습니다.",
        warranty_condition_item2: "제조업체의 기술적 결함으로 인한 손상.",
        warranty_condition_item3: "제품의 보증 봉인(있는 경우)이 온전하고 IMEI/일련 번호가 온전합니다.",
        warranty_condition_item4: "공인 시스템 외부에서 분해하거나 수리한 흔적이 없습니다.",
        warranty_reject_title: "3. 보증 거부",
        warranty_reject_desc: "다음과 같은 경우 보증을 거부할 권리가 있습니다:",
        warranty_reject_item1: "제품이 떨어지거나 충격을 받거나 찌그러지거나 변형된 경우.",
        warranty_reject_item2: "제품에 물이나 기타 액체가 들어간 경우.",
        warranty_reject_item3: "천재지변, 화재, 낙뢰로 인한 손상.",
        warranty_reject_item4: "잘못된 전압을 사용하거나 정품이 아닌 액세서리를 사용하여 합선된 경우.",
        return_policy_title: "4. 교환 및 반품 정책",
        return_policy_desc: "처음 30일 이내에 제품에 제조업체의 하드웨어 결함이 발생하면 고객은 동등한 새 제품(동일 모델, 동일 색상, 동일 용량)으로 교환받을 수 있습니다. 동등한 제품이 없는 경우 100% 환불해 드립니다.",
        warranty_center_title: "5. 보증 센터",
        warranty_center_desc: "Phone Shop 시스템의 모든 매장으로 제품을 가져오거나 기기의 정품 보증 센터로 직접 보낼 수 있습니다.",
        last_updated: "마지막 업데이트: 2024년 5월 20일",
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
        warranty_page_title: "保証ポリシー",
        warranty_period_title: "1. 保証期間",
        warranty_period_desc: "Phone Shopで購入されたすべての携帯電話、タブレット、ラップトップには、アクティベーション日または購入日（いずれか早い方）から12ヶ月の正規保証が付いています。",
        warranty_period_item1: "付属アクセサリー（ケーブル、充電器）：6ヶ月保証。",
        warranty_period_item2: "バッテリー：12ヶ月保証またはメーカー基準に準拠。",
        warranty_condition_title: "2. 保証条件",
        warranty_condition_desc: "以下の条件を満たす場合、製品は無料で保証されます：",
        warranty_condition_item1: "製品が保証期間内であること。",
        warranty_condition_item2: "メーカーの技術的欠陥による損傷。",
        warranty_condition_item3: "製品の保証シール（ある場合）が無傷で、IMEI/シリアル番号が無傷であること。",
        warranty_condition_item4: "認定システム外での分解や修理の形跡がないこと。",
        warranty_reject_title: "3. 保証の拒否",
        warranty_reject_desc: "以下の場合、保証をお断りする権利を留保します：",
        warranty_reject_item1: "製品が落下、衝撃、へこみ、変形した場合。",
        warranty_reject_item2: "製品に水やその他の液体が浸入した場合。",
        warranty_reject_item3: "自然災害、火災、落雷による損傷。",
        warranty_reject_item4: "不適切な電圧の使用や非純正アクセサリーの使用によるショート。",
        return_policy_title: "4. 返品・交換ポリシー",
        return_policy_desc: "最初の30日以内に製品にメーカーのハードウェア欠陥が発生した場合、お客様は同等の新品（同モデル、同色、同容量）と交換できます。同等の製品がない場合は、100%返金いたします。",
        warranty_center_title: "5. 保証センター",
        warranty_center_desc: "Phone Shopシステムのどの店舗にも製品をお持ちいただくか、デバイスの正規保証センターに直接送ることができます。",
        last_updated: "最終更新日：2024年5月20日",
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
        warranty_page_title: "Гарантийная политика",
        warranty_period_title: "1. Гарантийный срок",
        warranty_period_desc: "На все телефоны, планшеты и ноутбуки, приобретенные в Phone Shop, предоставляется 12-месячная официальная гарантия с даты активации или даты покупки (в зависимости от того, что наступит раньше).",
        warranty_period_item1: "Комплектные аксессуары (кабель, зарядное устройство): гарантия 6 месяцев.",
        warranty_period_item2: "Аккумулятор: гарантия 12 месяцев или в соответствии со стандартами производителя.",
        warranty_condition_title: "2. Условия гарантии",
        warranty_condition_desc: "Товары подлежат бесплатному гарантийному обслуживанию при соблюдении следующих условий:",
        warranty_condition_item1: "Товар находится в пределах гарантийного срока.",
        warranty_condition_item2: "Повреждение вызвано техническим дефектом производителя.",
        warranty_condition_item3: "Гарантийная пломба (если есть) не повреждена, IMEI/серийный номер не поврежден.",
        warranty_condition_item4: "Нет признаков вскрытия или ремонта вне авторизованной системы.",
        warranty_reject_title: "3. Отказ в гарантии",
        warranty_reject_desc: "Мы оставляем за собой право отказать в гарантии в следующих случаях:",
        warranty_reject_item1: "Товар упал, подвергся удару, помят или деформирован.",
        warranty_reject_item2: "Попадание воды или других жидкостей в товар.",
        warranty_reject_item3: "Повреждение вызвано стихийными бедствиями, пожаром, молнией.",
        warranty_reject_item4: "Использование неправильного напряжения или неоригинальных аксессуаров, вызвавшее короткое замыкание.",
        return_policy_title: "4. Политика возврата",
        return_policy_desc: "В течение первых 30 дней, если у товара обнаружится аппаратный дефект производителя, клиенты могут обменять его на аналогичный новый товар (той же модели, цвета, емкости). Если аналогичного товара нет, мы вернем 100% средств.",
        warranty_center_title: "5. Гарантийный центр",
        warranty_center_desc: "Вы можете принести товар в любой магазин сети Phone Shop или отправить его непосредственно в официальный гарантийный центр устройства.",
        last_updated: "Последнее обновление: 20.05.2024",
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

function setLanguage(lang) {
    if (!lang) lang = localStorage.getItem('shop_language') || 'vi';
    localStorage.setItem('shop_language', lang);

    const data = warrantyTranslations[lang];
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
