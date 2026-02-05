// Dữ liệu dịch thuật
const serviceTranslations = {
    vi: {
        nav_home: "Trang chủ", nav_products: "Sản phẩm", nav_promos: "Khuyến mãi", nav_services: "Dịch vụ",
        service_title: "Dịch vụ & Hỗ trợ",
        service_desc: "Chúng tôi cam kết mang đến trải nghiệm tốt nhất cho khách hàng với các dịch vụ chuyên nghiệp và tận tâm.",
        warranty_title: "Chính sách bảo hành",
        warranty_desc: "Bảo hành chính hãng 12 tháng, lỗi 1 đổi 1 trong 30 ngày đầu tiên.",
        repair_title: "Sửa chữa & Kỹ thuật",
        repair_desc: "Đội ngũ kỹ thuật viên chuyên nghiệp, linh kiện chính hãng, sửa chữa lấy ngay.",
        installment_title: "Trả góp 0%",
        installment_desc: "Hỗ trợ trả góp qua thẻ tín dụng hoặc công ty tài chính với lãi suất ưu đãi.",
        tradein_title: "Thu cũ đổi mới",
        tradein_desc: "Trợ giá lên đời siêu hấp dẫn cho các dòng máy cũ, thủ tục nhanh gọn.",
        shipping_title: "Giao hàng hỏa tốc",
        shipping_desc: "Giao hàng trong 1h nội thành, miễn phí vận chuyển toàn quốc cho đơn từ 500k.",
        support_title: "Hỗ trợ 24/7",
        support_desc: "Tổng đài hỗ trợ giải đáp thắc mắc và khiếu nại của khách hàng mọi lúc mọi nơi.",
        contact_us: "Liên hệ với chúng tôi",
        name_placeholder: "Họ tên của bạn",
        email_placeholder: "Email của bạn",
        message_placeholder: "Nội dung tin nhắn...",
        send_btn: "Gửi ngay",
        footer_desc: "Hệ thống bán lẻ điện thoại, máy tính bảng, laptop chính hãng với giá tốt nhất và dịch vụ chuyên nghiệp."
    },
    en: {
        nav_home: "Home", nav_products: "Products", nav_promos: "Promotions", nav_services: "Services",
        service_title: "Services & Support",
        service_desc: "We are committed to providing the best experience for customers with professional and dedicated services.",
        warranty_title: "Warranty Policy",
        warranty_desc: "12-month genuine warranty, 1-to-1 exchange within the first 30 days for defects.",
        repair_title: "Repair & Technical",
        repair_desc: "Professional technicians, genuine parts, instant repair service.",
        installment_title: "0% Installment",
        installment_desc: "Support installment via credit card or finance company with preferential rates.",
        tradein_title: "Trade-in",
        tradein_desc: "Attractive subsidy for upgrading from old devices, quick procedure.",
        shipping_title: "Express Shipping",
        shipping_desc: "1h delivery in inner city, free nationwide shipping for orders over 500k.",
        support_title: "24/7 Support",
        support_desc: "Support center to answer questions and complaints anytime, anywhere.",
        contact_us: "Contact Us",
        name_placeholder: "Your Name",
        email_placeholder: "Your Email",
        message_placeholder: "Message content...",
        send_btn: "Send Now",
        footer_desc: "Genuine retail system for phones, tablets, laptops with the best prices and professional service."
    },
    zh: {
        nav_home: "首页", nav_products: "产品", nav_promos: "促销", nav_services: "服务",
        service_title: "服务与支持",
        service_desc: "我们致力于通过专业和专注的服务为客户提供最佳体验。",
        warranty_title: "保修政策",
        warranty_desc: "12个月正品保修，前30天内故障1换1。",
        repair_title: "维修与技术",
        repair_desc: "专业技术人员，正品配件，即时维修服务。",
        installment_title: "0% 分期付款",
        installment_desc: "支持通过信用卡或金融公司分期付款，利率优惠。",
        tradein_title: "以旧换新",
        tradein_desc: "旧设备升级极具吸引力的补贴，手续快捷。",
        shipping_title: "极速发货",
        shipping_desc: "市区1小时送达，订单满50万全国免运费。",
        support_title: "24/7 支持",
        support_desc: "支持中心随时随地解答疑问和投诉。",
        contact_us: "联系我们",
        name_placeholder: "您的姓名",
        email_placeholder: "您的电子邮件",
        message_placeholder: "消息内容...",
        send_btn: "立即发送",
        footer_desc: "正品手机、平板电脑、笔记本电脑零售系统，价格最优，服务专业。"
    },
    ko: {
        nav_home: "홈", nav_products: "상품", nav_promos: "프로모션", nav_services: "서비스",
        service_title: "서비스 및 지원",
        service_desc: "전문적이고 헌신적인 서비스로 고객에게 최고의 경험을 제공하기 위해 최선을 다하고 있습니다.",
        warranty_title: "보증 정책",
        warranty_desc: "12개월 정품 보증, 결함 시 처음 30일 이내 1:1 교환.",
        repair_title: "수리 및 기술",
        repair_desc: "전문 기술자, 정품 부품, 즉시 수리 서비스.",
        installment_title: "0% 할부",
        installment_desc: "신용카드 또는 금융사를 통한 우대 금리 할부 지원.",
        tradein_title: "보상 판매",
        tradein_desc: "구형 기기 업그레이드를 위한 매력적인 보조금, 빠른 절차.",
        shipping_title: "특급 배송",
        shipping_desc: "시내 1시간 배송, 50만 동 이상 주문 시 전국 무료 배송.",
        support_title: "24/7 지원",
        support_desc: "언제 어디서나 질문과 불만 사항을 해결하는 지원 센터.",
        contact_us: "문의하기",
        name_placeholder: "성명",
        email_placeholder: "이메일",
        message_placeholder: "메시지 내용...",
        send_btn: "지금 보내기",
        footer_desc: "최고의 가격과 전문적인 서비스를 제공하는 정품 휴대폰, 태블릿, 노트북 소매 시스템."
    },
    ja: {
        nav_home: "ホーム", nav_products: "商品", nav_promos: "プロモーション", nav_services: "サービス",
        service_title: "サービスとサポート",
        service_desc: "専門的で献身的なサービスにより、お客様に最高の体験を提供することをお約束します。",
        warranty_title: "保証ポリシー",
        warranty_desc: "12ヶ月の正規保証、欠陥がある場合は最初の30日以内に1対1で交換。",
        repair_title: "修理と技術",
        repair_desc: "専門の技術者、純正部品、即時修理サービス。",
        installment_title: "0% 分割払い",
        installment_desc: "クレジットカードまたは金融会社を通じた優遇金利での分割払いをサポート。",
        tradein_title: "下取り",
        tradein_desc: "古いデバイスからのアップグレードに対する魅力的な補助金、迅速な手続き。",
        shipping_title: "特急配送",
        shipping_desc: "市内1時間配送、50万ドン以上の注文で全国送料無料。",
        support_title: "24/7 サポート",
        support_desc: "いつでもどこでも質問や苦情を解決するサポートセンター。",
        contact_us: "お問い合わせ",
        name_placeholder: "お名前",
        email_placeholder: "メールアドレス",
        message_placeholder: "メッセージ内容...",
        send_btn: "今すぐ送信",
        footer_desc: "最高の価格とプロフェッショナルなサービスを提供する、正規の携帯電話、タブレット、ラップトップの小売システム。"
    },
    ru: {
        nav_home: "Главная", nav_products: "Товары", nav_promos: "Акции", nav_services: "Услуги",
        service_title: "Сервис и поддержка",
        service_desc: "Мы стремимся предоставить клиентам лучший опыт благодаря профессиональным услугам.",
        warranty_title: "Гарантийная политика",
        warranty_desc: "Официальная гарантия 12 месяцев, обмен 1 на 1 в течение первых 30 дней при дефектах.",
        repair_title: "Ремонт и техника",
        repair_desc: "Профессиональные техники, оригинальные запчасти, срочный ремонт.",
        installment_title: "Рассрочка 0%",
        installment_desc: "Поддержка рассрочки через кредитную карту или финансовую компанию.",
        tradein_title: "Трейд-ин",
        tradein_desc: "Выгодная субсидия на обновление старых устройств, быстрая процедура.",
        shipping_title: "Экспресс-доставка",
        shipping_desc: "Доставка за 1 час по городу, бесплатная доставка по стране при заказе от 500к.",
        support_title: "Поддержка 24/7",
        support_desc: "Центр поддержки для решения вопросов и жалоб в любое время.",
        contact_us: "Связаться с нами",
        name_placeholder: "Ваше имя",
        email_placeholder: "Ваш Email",
        message_placeholder: "Текст сообщения...",
        send_btn: "Отправить",
        footer_desc: "Розничная сеть подлинных телефонов, планшетов и ноутбуков с лучшими ценами и профессиональным обслуживанием."
    }
};

function setLanguage(lang) {
    if (!lang) lang = localStorage.getItem('shop_language') || 'vi';
    localStorage.setItem('shop_language', lang);

    const data = serviceTranslations[lang];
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

function handleContactSubmit() {
    const name = document.getElementById('contact-name').value.trim();
    const email = document.getElementById('contact-email').value.trim();
    const message = document.getElementById('contact-message').value.trim();

    if (!name || !email || !message) {
        alert("Vui lòng điền đầy đủ thông tin!");
        return;
    }

    // 1. Lấy danh sách hội thoại hiện có
    let conversations = JSON.parse(localStorage.getItem('shop_conversations')) || [];
    const now = new Date();
    const timeString = now.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });

    // 2. Kiểm tra xem người dùng này đã có hội thoại chưa (dựa trên tên - demo đơn giản)
    // Trong thực tế nên dựa trên ID hoặc Email
    let conv = conversations.find(c => c.user === name);

    if (conv) {
        conv.lastMessage = message;
        conv.time = timeString;
        conv.unread = (conv.unread || 0) + 1;
        conv.messages.push({ sender: 'user', text: message, time: timeString });
    } else {
        const newId = conversations.length > 0 ? Math.max(...conversations.map(c => c.id)) + 1 : 1;
        conv = {
            id: newId,
            user: name,
            email: email,
            avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=random`,
            status: "online",
            lastMessage: message,
            time: timeString,
            unread: 1,
            messages: [
                { sender: "user", text: message, time: timeString }
            ]
        };
        conversations.unshift(conv);
    }

    localStorage.setItem('shop_conversations', JSON.stringify(conversations));

    // 3. Tạo thông báo cho Admin
    let notifications = JSON.parse(localStorage.getItem('admin_notifications')) || [];
    notifications.unshift({
        id: Date.now(),
        title: "Tin nhắn mới từ " + name,
        desc: message,
        target: "messages",
        time: timeString,
        read: false
    });
    localStorage.setItem('admin_notifications', JSON.stringify(notifications));

    // 4. Phản hồi giao diện
    alert("Tin nhắn của bạn đã được gửi! Chúng tôi sẽ phản hồi sớm nhất.");
    document.getElementById('contact-message').value = '';
}

// --- Lắng nghe phản hồi từ Admin (Real-time) ---
window.addEventListener('storage', (e) => {
    if (e.key === 'user_notifications') {
        const newNotifs = JSON.parse(e.newValue);
        if (newNotifs && newNotifs.length > 0) {
            const latest = newNotifs[0];
            const notifTime = new Date(latest.time).getTime();
            if (Date.now() - notifTime < 5000) { 
                showToastNotification(latest.title, latest.desc);
            }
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
    requestAnimationFrame(() => toast.classList.remove('translate-y-20', 'opacity-0'));
    setTimeout(() => {
        toast.classList.add('translate-y-20', 'opacity-0');
        setTimeout(() => toast.remove(), 500);
    }, 5000);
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
