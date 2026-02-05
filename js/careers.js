// Dữ liệu dịch thuật
const careersTranslations = {
    vi: {
        nav_home: "Trang chủ", nav_products: "Sản phẩm", nav_promos: "Khuyến mãi", nav_services: "Dịch vụ",
        careers_title: "Gia nhập đội ngũ Phone Shop",
        careers_desc: "Cùng chúng tôi xây dựng tương lai của ngành bán lẻ công nghệ. Môi trường làm việc chuyên nghiệp, năng động và đầy cơ hội thăng tiến.",
        view_jobs: "Xem vị trí tuyển dụng",
        benefits_title: "Tại sao chọn chúng tôi?",
        benefit_1_title: "Thu nhập hấp dẫn",
        benefit_1_desc: "Lương thưởng cạnh tranh, thưởng doanh số, thưởng tháng 13 và các dịp lễ tết.",
        benefit_2_title: "Đào tạo chuyên sâu",
        benefit_2_desc: "Được tham gia các khóa đào tạo kỹ năng mềm và kiến thức chuyên môn định kỳ.",
        benefit_3_title: "Cơ hội thăng tiến",
        benefit_3_desc: "Lộ trình thăng tiến rõ ràng, minh bạch. Ưu tiên bổ nhiệm nhân sự nội bộ.",
        jobs_title: "Vị trí đang tuyển",
        apply_now: "Ứng tuyển ngay",
        location: "Địa điểm",
        salary: "Mức lương",
        deadline: "Hạn nộp",
        footer_desc: "Hệ thống bán lẻ điện thoại, máy tính bảng, laptop chính hãng với giá tốt nhất và dịch vụ chuyên nghiệp.",
        // Job Data Translations
        job_sales: "Nhân viên Tư vấn Bán hàng",
        job_tech: "Kỹ thuật viên Sửa chữa",
        job_marketing: "Chuyên viên Marketing Online",
        job_manager: "Quản lý Cửa hàng",
        loc_hcm: "TP.HCM",
        loc_hn: "Hà Nội",
        loc_dn: "Đà Nẵng",
        salary_range_1: "8 - 15 triệu", salary_range_2: "10 - 18 triệu", salary_range_3: "12 - 20 triệu", salary_range_4: "15 - 25 triệu",
        apply_alert: "Cảm ơn bạn đã quan tâm đến vị trí \"{job}\". Vui lòng gửi CV về email: tuyendung@phoneshop.com",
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
        // Modal Apply
        modal_apply_title: "Ứng tuyển vị trí",
        modal_apply_desc: "Vui lòng điền thông tin bên dưới",
        lbl_fullname: "Họ và tên",
        lbl_email: "Email",
        lbl_phone: "Số điện thoại",
        lbl_cv: "CV đính kèm (PDF, DOC)",
        btn_cancel: "Hủy",
        btn_submit: "Gửi hồ sơ",
        alert_cv_missing: "Vui lòng tải lên CV của bạn!",
        alert_success: "Hồ sơ của bạn đã được gửi thành công!",
        logout: "Đăng xuất"
    },
    en: {
        nav_home: "Home", nav_products: "Products", nav_promos: "Promotions", nav_services: "Services",
        careers_title: "Join Phone Shop Team",
        careers_desc: "Build the future of technology retail with us. Professional, dynamic working environment with full of promotion opportunities.",
        view_jobs: "View Open Positions",
        benefits_title: "Why Choose Us?",
        benefit_1_title: "Attractive Income",
        benefit_1_desc: "Competitive salary, sales bonus, 13th-month salary and holiday bonuses.",
        benefit_2_title: "In-depth Training",
        benefit_2_desc: "Participate in regular soft skills and professional knowledge training courses.",
        benefit_3_title: "Promotion Opportunities",
        benefit_3_desc: "Clear and transparent promotion roadmap. Priority for internal appointments.",
        jobs_title: "Open Positions",
        apply_now: "Apply Now",
        location: "Location",
        salary: "Salary",
        deadline: "Deadline",
        footer_desc: "Genuine retail system for phones, tablets, laptops with the best prices and professional service.",
        // Job Data Translations
        job_sales: "Sales Consultant",
        job_tech: "Repair Technician",
        job_marketing: "Online Marketing Specialist",
        job_manager: "Store Manager",
        loc_hcm: "Ho Chi Minh City",
        loc_hn: "Hanoi",
        loc_dn: "Da Nang",
        salary_range_1: "8 - 15 Million VND", salary_range_2: "10 - 18 Million VND", salary_range_3: "12 - 20 Million VND", salary_range_4: "15 - 25 Million VND",
        apply_alert: "Thank you for your interest in the \"{job}\" position. Please send your CV to email: tuyendung@phoneshop.com",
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
        // Modal Apply
        modal_apply_title: "Apply for Position",
        modal_apply_desc: "Please fill in the information below",
        lbl_fullname: "Full Name",
        lbl_email: "Email",
        lbl_phone: "Phone Number",
        lbl_cv: "Attach CV (PDF, DOC)",
        btn_cancel: "Cancel",
        btn_submit: "Submit Application",
        alert_cv_missing: "Please upload your CV!",
        alert_success: "Your application has been submitted successfully!",
        logout: "Logout"
    },
    zh: {
        nav_home: "首页", nav_products: "产品", nav_promos: "促销", nav_services: "服务",
        careers_title: "加入 Phone Shop 团队",
        careers_desc: "与我们一起构建科技零售的未来。专业、充满活力的工作环境，充满晋升机会。",
        view_jobs: "查看职位",
        benefits_title: "为什么选择我们？",
        benefit_1_title: "有吸引力的收入",
        benefit_1_desc: "具有竞争力的薪资、销售奖金、第13个月工资和假期奖金。",
        benefit_2_title: "深度培训",
        benefit_2_desc: "定期参加软技能和专业知识培训课程。",
        benefit_3_title: "晋升机会",
        benefit_3_desc: "清晰透明的晋升路线。优先内部任命。",
        jobs_title: "招聘职位",
        apply_now: "立即申请",
        location: "地点",
        salary: "薪资",
        deadline: "截止日期",
        footer_desc: "正品手机、平板电脑、笔记本电脑零售系统，价格最优，服务专业。",
        // Job Data Translations
        job_sales: "销售顾问",
        job_tech: "维修技术员",
        job_marketing: "网络营销专员",
        job_manager: "商店经理",
        loc_hcm: "胡志明市",
        loc_hn: "河内",
        loc_dn: "岘港",
        salary_range_1: "800 - 1500 万越南盾", salary_range_2: "1000 - 1800 万越南盾", salary_range_3: "1200 - 2000 万越南盾", salary_range_4: "1500 - 2500 万越南盾",
        apply_alert: "感谢您对“{job}”职位的兴趣。请将您的简历发送至邮箱：tuyendung@phoneshop.com",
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
        // Modal Apply
        modal_apply_title: "申请职位",
        modal_apply_desc: "请填写以下信息",
        lbl_fullname: "全名",
        lbl_email: "电子邮件",
        lbl_phone: "电话号码",
        lbl_cv: "附件简历 (PDF, DOC)",
        btn_cancel: "取消",
        btn_submit: "提交申请",
        alert_cv_missing: "请上传您的简历！",
        alert_success: "您的申请已成功提交！",
        logout: "退出"
    },
    ko: {
        nav_home: "홈", nav_products: "상품", nav_promos: "프로모션", nav_services: "서비스",
        careers_title: "Phone Shop 팀에 합류하세요",
        careers_desc: "우리와 함께 기술 소매의 미래를 만들어가세요. 전문적이고 역동적인 근무 환경과 승진 기회가 가득합니다.",
        view_jobs: "채용 공고 보기",
        benefits_title: "왜 우리를 선택해야 할까요?",
        benefit_1_title: "매력적인 수입",
        benefit_1_desc: "경쟁력 있는 급여, 판매 보너스, 13번째 월급 및 명절 보너스.",
        benefit_2_title: "심층 교육",
        benefit_2_desc: "정기적인 소프트 스킬 및 전문 지식 교육 과정에 참여하세요.",
        benefit_3_title: "승진 기회",
        benefit_3_desc: "명확하고 투명한 승진 로드맵. 내부 임명 우선.",
        jobs_title: "채용 중인 포지션",
        apply_now: "지금 지원하기",
        location: "위치",
        salary: "급여",
        deadline: "마감일",
        footer_desc: "최고의 가격과 전문적인 서비스를 제공하는 정품 휴대폰, 태블릿, 노트북 소매 시스템.",
        // Job Data Translations
        job_sales: "판매 컨설턴트",
        job_tech: "수리 기술자",
        job_marketing: "온라인 마케팅 전문가",
        job_manager: "매장 관리자",
        loc_hcm: "호치민시",
        loc_hn: "하노이",
        loc_dn: "다낭",
        salary_range_1: "800만 - 1500만 동", salary_range_2: "1000만 - 1800만 동", salary_range_3: "1200만 - 2000만 동", salary_range_4: "1500만 - 2500만 동",
        apply_alert: "\"{job}\" 직책에 관심을 가져주셔서 감사합니다. 이력서를 이메일(tuyendung@phoneshop.com)로 보내주세요.",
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
        // Modal Apply
        modal_apply_title: "지원하기",
        modal_apply_desc: "아래 정보를 입력해주세요",
        lbl_fullname: "성명",
        lbl_email: "이메일",
        lbl_phone: "전화번호",
        lbl_cv: "이력서 첨부 (PDF, DOC)",
        btn_cancel: "취소",
        btn_submit: "지원서 제출",
        alert_cv_missing: "이력서를 업로드해주세요!",
        alert_success: "지원서가 성공적으로 제출되었습니다!",
        logout: "로그아웃"
    },
    ja: {
        nav_home: "ホーム", nav_products: "商品", nav_promos: "プロモーション", nav_services: "サービス",
        careers_title: "Phone Shop チームに参加しよう",
        careers_desc: "私たちと一緒にテクノロジー小売の未来を築きましょう。プロフェッショナルでダイナミックな職場環境と、昇進の機会がたくさんあります。",
        view_jobs: "求人を見る",
        benefits_title: "なぜ私たちを選ぶのか？",
        benefit_1_title: "魅力的な収入",
        benefit_1_desc: "競争力のある給与、販売ボーナス、13ヶ月目の給与、および休日ボーナス。",
        benefit_2_title: "詳細なトレーニング",
        benefit_2_desc: "定期的なソフトスキルおよび専門知識のトレーニングコースに参加できます。",
        benefit_3_title: "昇進の機会",
        benefit_3_desc: "明確で透明な昇進ロードマップ。内部任命を優先。",
        jobs_title: "募集中の職種",
        apply_now: "今すぐ応募",
        location: "場所",
        salary: "給与",
        deadline: "締切",
        footer_desc: "最高の価格とプロフェッショナルなサービスを提供する、正規の携帯電話、タブレット、ラップトップの小売システム。",
        // Job Data Translations
        job_sales: "セールスコンサルタント",
        job_tech: "修理技術者",
        job_marketing: "オンラインマーケティングスペシャリスト",
        job_manager: "ストアマネージャー",
        loc_hcm: "ホーチミン市",
        loc_hn: "ハノイ",
        loc_dn: "ダナン",
        salary_range_1: "800万 - 1500万ドン", salary_range_2: "1000万 - 1800万ドン", salary_range_3: "1200万 - 2000万ドン", salary_range_4: "1500万 - 2500万ドン",
        apply_alert: "\"{job}\" のポジションにご関心をお寄せいただきありがとうございます。履歴書をメール（tuyendung@phoneshop.com）でお送りください。",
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
        // Modal Apply
        modal_apply_title: "応募する",
        modal_apply_desc: "以下の情報を入力してください",
        lbl_fullname: "氏名",
        lbl_email: "メールアドレス",
        lbl_phone: "電話番号",
        lbl_cv: "履歴書を添付 (PDF, DOC)",
        btn_cancel: "キャンセル",
        btn_submit: "応募する",
        alert_cv_missing: "履歴書をアップロードしてください！",
        alert_success: "応募が完了しました！",
        logout: "ログアウト"
    },
    ru: {
        nav_home: "Главная", nav_products: "Товары", nav_promos: "Акции", nav_services: "Услуги",
        careers_title: "Присоединяйтесь к команде Phone Shop",
        careers_desc: "Стройте будущее розничной торговли технологиями вместе с нами. Профессиональная, динамичная рабочая среда с множеством возможностей для карьерного роста.",
        view_jobs: "Посмотреть вакансии",
        benefits_title: "Почему выбирают нас?",
        benefit_1_title: "Привлекательный доход",
        benefit_1_desc: "Конкурентная зарплата, бонусы за продажи, 13-я зарплата и праздничные бонусы.",
        benefit_2_title: "Углубленное обучение",
        benefit_2_desc: "Участвуйте в регулярных курсах по развитию мягких навыков и профессиональных знаний.",
        benefit_3_title: "Возможности карьерного роста",
        benefit_3_desc: "Четкая и прозрачная карта карьерного роста. Приоритет внутренним назначениям.",
        jobs_title: "Открытые вакансии",
        apply_now: "Подать заявку",
        location: "Местоположение",
        salary: "Зарплата",
        deadline: "Срок",
        footer_desc: "Розничная сеть подлинных телефонов, планшетов и ноутбуков с лучшими ценами и профессиональным обслуживанием.",
        // Job Data Translations
        job_sales: "Консультант по продажам",
        job_tech: "Техник по ремонту",
        job_marketing: "Специалист по интернет-маркетингу",
        job_manager: "Управляющий магазином",
        loc_hcm: "Хошимин",
        loc_hn: "Ханой",
        loc_dn: "Дананг",
        salary_range_1: "8 - 15 млн донгов", salary_range_2: "10 - 18 млн донгов", salary_range_3: "12 - 20 млн донгов", salary_range_4: "15 - 25 млн донгов",
        apply_alert: "Спасибо за интерес к вакансии \"{job}\". Пожалуйста, отправьте свое резюме на email: tuyendung@phoneshop.com",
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
        // Modal Apply
        modal_apply_title: "Подать заявку",
        modal_apply_desc: "Пожалуйста, заполните информацию ниже",
        lbl_fullname: "ФИО",
        lbl_email: "Email",
        lbl_phone: "Номер телефона",
        lbl_cv: "Прикрепить резюме (PDF, DOC)",
        btn_cancel: "Отмена",
        btn_submit: "Отправить",
        alert_cv_missing: "Пожалуйста, загрузите ваше резюме!",
        alert_success: "Ваша заявка успешно отправлена!",
        logout: "Выйти"
    }
};

// Dữ liệu việc làm mẫu
const jobsData = [
    {
        id: 1,
        titleKey: "job_sales",
        locationKey: "loc_hcm",
        salaryKey: "salary_range_1",
        deadline: "30/12/2024",
        type: "Toàn thời gian"
    },
    {
        id: 2,
        titleKey: "job_tech",
        locationKey: "loc_hn",
        salaryKey: "salary_range_2",
        deadline: "15/01/2025",
        type: "Toàn thời gian"
    },
    {
        id: 3,
        titleKey: "job_marketing",
        locationKey: "loc_hcm",
        salaryKey: "salary_range_3",
        deadline: "31/12/2024",
        type: "Toàn thời gian"
    },
    {
        id: 4,
        titleKey: "job_manager",
        locationKey: "loc_dn",
        salaryKey: "salary_range_4",
        deadline: "20/12/2024",
        type: "Toàn thời gian"
    }
];

function setLanguage(lang) {
    if (!lang) lang = localStorage.getItem('shop_language') || 'vi';
    localStorage.setItem('shop_language', lang);

    const data = careersTranslations[lang];
    if (!data) return;

    document.querySelectorAll('[data-lang]').forEach(el => {
        const key = el.getAttribute('data-lang');
        if (data[key]) {
            el.innerText = data[key];
        }
    });
    
    // Render lại danh sách công việc để cập nhật ngôn ngữ
    renderJobs();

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

function renderJobs() {
    const container = document.getElementById('jobs-list');
    if (!container) return;
    container.innerHTML = '';

    const lang = localStorage.getItem('shop_language') || 'vi';
    const trans = careersTranslations[lang] || careersTranslations['vi'];

    jobsData.forEach(job => {
        const title = trans[job.titleKey] || job.titleKey;
        const location = trans[job.locationKey] || job.locationKey;
        const salary = trans[job.salaryKey] || job.salaryKey;

        const div = document.createElement('div');
        div.className = 'bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-md transition-all flex flex-col md:flex-row justify-between items-start md:items-center gap-4';
        div.innerHTML = `
            <div>
                <h3 class="text-lg font-bold text-gray-800 dark:text-white mb-2">${title}</h3>
                <div class="flex flex-wrap gap-4 text-sm text-gray-600 dark:text-gray-400">
                    <span class="flex items-center"><i class="fa-solid fa-location-dot mr-2 text-blue-500"></i> ${trans.location}: ${location}</span>
                    <span class="flex items-center"><i class="fa-solid fa-money-bill mr-2 text-green-500"></i> ${trans.salary}: ${salary}</span>
                    <span class="flex items-center"><i class="fa-regular fa-clock mr-2 text-orange-500"></i> ${trans.deadline}: ${job.deadline}</span>
                </div>
            </div>
            <button onclick="applyJob('${job.titleKey}')" class="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-colors whitespace-nowrap shadow-sm">
                ${trans.apply_now}
            </button>
        `;
        container.appendChild(div);
    });
}

function applyJob(jobTitleKey) {
    if (!checkLogin()) return;
    currentJobKey = jobTitleKey;

    const lang = localStorage.getItem('shop_language') || 'vi';
    const trans = careersTranslations[lang] || careersTranslations['vi'];
    const jobTitle = trans[jobTitleKey] || jobTitleKey;
    
    // Mở Modal thay vì Alert
    // Chỉ set tên công việc, không set tiền tố để tránh lặp (VD: Apply for: Apply for: ...)
    document.getElementById('modal-job-title').innerText = jobTitle;
    document.getElementById('apply-job-key').value = jobTitle; // Lưu tên vị trí (đã dịch)
    document.getElementById('apply-modal').classList.remove('hidden');
}

function closeApplyModal() {
    document.getElementById('apply-modal').classList.add('hidden');
}

function handleApplySubmit(e) {
    e.preventDefault();
    
    // Lấy ngôn ngữ hiện tại để hiển thị thông báo
    const lang = localStorage.getItem('shop_language') || 'vi';
    const trans = careersTranslations[lang] || careersTranslations['vi'];

    const jobTitle = document.getElementById('apply-job-key').value;
    const name = document.getElementById('apply-name').value;
    const email = document.getElementById('apply-email').value;
    const phone = document.getElementById('apply-phone').value;
    const cvFile = document.getElementById('apply-cv').files[0];

    if (!cvFile) {
        // Dùng trans.alert_cv_missing
        alert(trans.alert_cv_missing || "Vui lòng tải lên CV của bạn!");
        return;
    }

    // ... (Giữ nguyên phần tạo object application và lưu localStorage) ...
    const application = {
        id: Date.now(),
        jobTitle: jobTitle,
        name: name,
        email: email,
        phone: phone,
        cvName: cvFile.name,
        date: new Date().toLocaleDateString('vi-VN'),
        status: 'new'
    };

    let applications = JSON.parse(localStorage.getItem('shop_applications')) || [];
    applications.unshift(application);
    localStorage.setItem('shop_applications', JSON.stringify(applications));

    let adminNotifs = JSON.parse(localStorage.getItem('admin_notifications')) || [];
    adminNotifs.unshift({
        id: Date.now(),
        title: "Ứng viên mới: " + name,
        desc: `Ứng tuyển vị trí: ${jobTitle}`,
        target: "recruitment",
        time: new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }),
        read: false
    });
    localStorage.setItem('admin_notifications', JSON.stringify(adminNotifs));

    // Dùng trans.alert_success
    alert(trans.alert_success || "Hồ sơ của bạn đã được gửi thành công!");
    closeApplyModal();
    e.target.reset();
}

// --- Auth Logic Copy (Để hoạt động trên trang Careers) ---
function checkLogin() {
    const user = localStorage.getItem('shop_user');
    if (!user) {
        openAuthModal();
        return false;
    }
    return true;
}

function initAuthModal() {
    // Inject Modal HTML nếu chưa có
    if (!document.getElementById('auth-modal')) {
        const modalHTML = `
        <div id="auth-modal" class="fixed inset-0 z-[60] hidden flex items-center justify-center">
            <div class="absolute inset-0 bg-gray-900 bg-opacity-60 backdrop-blur-sm transition-opacity" onclick="closeAuthModal()"></div>
            <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl w-full max-w-md mx-4 relative z-10 overflow-hidden transform transition-all scale-100 flex flex-col">
                <button onclick="closeAuthModal()" class="absolute top-4 right-4 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 z-20">
                    <i class="fa-solid fa-xmark text-2xl"></i>
                </button>
                <div id="form-login" class="p-8 transition-all duration-300">
                    <div class="text-center mb-8">
                        <h3 class="text-2xl font-bold text-gray-800 dark:text-white mb-2">Đăng nhập để ứng tuyển</h3>
                        <p class="text-sm text-gray-500 dark:text-gray-400">Vui lòng đăng nhập để tiếp tục</p>
                    </div>
                    <div class="space-y-5">
                        <div class="relative">
                            <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"><i class="fa-regular fa-envelope text-gray-400"></i></div>
                            <input type="email" id="login-email" placeholder="Email của bạn" class="w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none dark:text-white transition-all">
                        </div>
                        <div class="relative">
                            <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"><i class="fa-solid fa-lock text-gray-400"></i></div>
                            <input type="password" id="login-pass" placeholder="Mật khẩu" class="w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none dark:text-white transition-all">
                        </div>
                        <button onclick="handleLogin()" class="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-xl shadow-lg shadow-blue-500/30 transition-all transform active:scale-[0.98]">Đăng nhập</button>
                    </div>
                    <div class="mt-8 text-center">
                        <p class="text-sm text-gray-500 dark:text-gray-400">Chưa có tài khoản? <button onclick="switchAuthTab('register')" class="text-blue-600 hover:underline font-bold ml-1">Đăng ký ngay</button></p>
                    </div>
                </div>
                <div id="form-register" class="p-8 hidden transition-all duration-300">
                    <div class="text-center mb-8">
                        <h3 class="text-2xl font-bold text-gray-800 dark:text-white mb-2">Tạo tài khoản</h3>
                        <p class="text-sm text-gray-500 dark:text-gray-400">Tham gia cùng chúng tôi ngay hôm nay</p>
                    </div>
                    <div class="space-y-4">
                        <div class="relative">
                            <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"><i class="fa-regular fa-user text-gray-400"></i></div>
                            <input type="text" id="reg-name" placeholder="Họ và tên" class="w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none dark:text-white transition-all">
                        </div>
                        <div class="relative">
                            <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"><i class="fa-regular fa-envelope text-gray-400"></i></div>
                            <input type="email" id="reg-email" placeholder="Email" class="w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none dark:text-white transition-all">
                        </div>
                        <div class="relative">
                            <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"><i class="fa-solid fa-lock text-gray-400"></i></div>
                            <input type="password" id="reg-pass" placeholder="Mật khẩu" class="w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none dark:text-white transition-all">
                        </div>
                        <div class="relative">
                            <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"><i class="fa-solid fa-lock text-gray-400"></i></div>
                            <input type="password" id="reg-confirm-pass" placeholder="Xác nhận mật khẩu" class="w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none dark:text-white transition-all">
                        </div>
                        <button onclick="handleRegister()" class="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-xl shadow-lg shadow-green-500/30 transition-all transform active:scale-[0.98]">Đăng ký</button>
                    </div>
                    <div class="mt-8 text-center">
                        <p class="text-sm text-gray-500 dark:text-gray-400">Đã có tài khoản? <button onclick="switchAuthTab('login')" class="text-blue-600 hover:underline font-bold ml-1">Đăng nhập</button></p>
                    </div>
                </div>
            </div>
        </div>`;
        document.body.insertAdjacentHTML('beforeend', modalHTML);
    }
}

// --- Apply Modal Logic (Mới thêm) ---
function initApplyModal() {
    // Inject Modal HTML nếu chưa có
    if (!document.getElementById('apply-modal')) {
        const modalHTML = `
        <div id="apply-modal" class="fixed inset-0 hidden z-50 flex items-center justify-center overflow-y-auto">
            <div class="absolute inset-0 bg-gray-900 bg-opacity-50 transition-opacity" onclick="closeApplyModal()"></div>
            <div class="bg-white dark:bg-gray-800 rounded-xl shadow-xl w-full max-w-lg mx-4 transform transition-all relative z-10 my-8">
                <div class="flex justify-between items-center p-5 border-b border-gray-200 dark:border-gray-700">
                    <h3 class="text-lg font-bold text-gray-800 dark:text-white">
                        <span data-lang="modal_apply_prefix">Ứng tuyển:</span> 
                        <span id="modal-job-title" class="text-blue-600"></span>
                    </h3>
                    <button onclick="closeApplyModal()" class="text-gray-400 hover:text-gray-600 focus:outline-none">
                        <i class="fa-solid fa-times text-xl"></i>
                    </button>
                </div>
                <form onsubmit="handleApplySubmit(event)" class="p-6 space-y-4">
                    <input type="hidden" id="apply-job-key">
                    <div>
                        <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" data-lang="lbl_fullname">Họ và tên</label>
                        <input type="text" id="apply-name" required class="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white">
                    </div>
                    <div class="grid grid-cols-2 gap-4">
                        <div>
                             <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" data-lang="lbl_email">Email</label>
                            <input type="email" id="apply-email" required class="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white">
                        </div>
                        <div>
                             <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" data-lang="lbl_phone">Số điện thoại</label>
                            <input type="tel" id="apply-phone" required class="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white">
                        </div>
                    </div>
                    <div>
                         <label class="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1" data-lang="lbl_cv">CV đính kèm (PDF, DOC)</label>
                        <input type="file" id="apply-cv" accept=".pdf,.doc,.docx" required class="w-full text-sm text-gray-500 dark:text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 dark:file:bg-gray-700 dark:file:text-gray-300">
                    </div>
                    <div class="flex justify-end pt-4 space-x-3">
                         <button type="button" onclick="closeApplyModal()" class="px-4 py-2 text-gray-600 dark:text-gray-300 bg-gray-100 dark:bg-gray-700 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors font-medium" data-lang="btn_cancel">Hủy</button>
                        <button type="submit" class="px-4 py-2 text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors font-medium" data-lang="btn_submit">Gửi hồ sơ</button>
                    </div>
                </form>
            </div>
        </div>`;
        document.body.insertAdjacentHTML('beforeend', modalHTML);
    }
}

function openAuthModal() { document.getElementById('auth-modal').classList.remove('hidden'); }
function closeAuthModal() { document.getElementById('auth-modal').classList.add('hidden'); }
function switchAuthTab(tab) {
    const loginForm = document.getElementById('form-login');
    const regForm = document.getElementById('form-register');
    if (tab === 'login') {
        loginForm.classList.remove('hidden'); regForm.classList.add('hidden');
    } else {
        regForm.classList.remove('hidden'); loginForm.classList.add('hidden');
    }
}
function handleLogin() {
    const email = document.getElementById('login-email').value;
    if(email) {
        localStorage.setItem('shop_user', JSON.stringify({fullname: email.split('@')[0], email: email}));
        closeAuthModal();
        alert("Đăng nhập thành công!");
    }
}
function handleRegister() {
    const nameInput = document.getElementById('reg-name');
    const emailInput = document.getElementById('reg-email');
    const passInput = document.getElementById('reg-pass');
    const confirmPassInput = document.getElementById('reg-confirm-pass');

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const pass = passInput.value;
    const confirmPass = confirmPassInput.value;

    // Reset styles
    [nameInput, emailInput, passInput, confirmPassInput].forEach(input => {
        if(input) {
            input.classList.remove('border-red-500', 'focus:ring-red-500');
            input.classList.add('border-gray-200', 'dark:border-gray-600');
        }
    });

    if (!name || !email || !pass || !confirmPass) { alert("Vui lòng điền đầy đủ thông tin!"); return; }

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

    if(name && email && pass) {
        localStorage.setItem('shop_user', JSON.stringify({fullname: name, email: email}));
        closeAuthModal();
        alert("Đăng ký thành công!");
    }
}

document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    
    updateCartCount();
    initAuthModal();
    initApplyModal(); // Khởi tạo modal ứng tuyển

    const savedLang = localStorage.getItem('shop_language') || 'vi';
    setLanguage(savedLang); // Dịch ngôn ngữ sau khi đã tạo xong các modal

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
function updateModalText(lang) {
    const data = careersTranslations[lang] || careersTranslations['vi'];
    const jobTitle = data[currentJobKey] || currentJobKey;
    document.getElementById('modal-job-title').innerText = jobTitle;
    document.getElementById('apply-job-key').value = jobTitle;
}
