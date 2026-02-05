// Khai báo biến ngôn ngữ ngay đầu file để tránh lỗi ReferenceError
let currentLang = localStorage.getItem('admin_language') || 'vi';
let pendingSecurityCallback = null;

const defaultAdminUsers = [
    { 
        id: 1, 
        name: 'Super Admin', 
        email: 'admin@phoneshop.com', 
        password: 'admin123', 
        isSuper: true,
        permissions: {} // Super admin có full quyền
    },
    { 
        id: 2, 
        name: 'Nhân viên Sale', 
        email: 'sale@phoneshop.com', 
        password: '123', 
        isSuper: false,
        permissions: {
            orders: { view: true, add: false, edit: true, delete: false },
            messages: { view: true, add: true, edit: true, delete: false },
            vouchers: { view: true, add: false, edit: false, delete: false }
        }
    }
];
let adminUsers = JSON.parse(localStorage.getItem('shop_admin_users')) || defaultAdminUsers;

// --- Permission Logic ---
function checkPermission(module, action) {
    const adminSession = localStorage.getItem('current_admin_user');
    if (!adminSession) return false;
    const admin = JSON.parse(adminSession);
    if (admin.isSuper) return true;
    
    const permissions = admin.permissions || {};
    let permKey = module;
    if (module === 'flash-sale') permKey = 'flashsale';
    
    if (!permissions[permKey]) return false;
    return permissions[permKey][action] === true;
}

function applyPermissions() {
    const adminSession = localStorage.getItem('current_admin_user');
    if (!adminSession) return;
    
    let admin = JSON.parse(adminSession);

    // [Mới] Đồng bộ quyền hạn từ database (shop_admin_users) nếu có thay đổi
    const allAdmins = JSON.parse(localStorage.getItem('shop_admin_users')) || [];
    const freshUser = allAdmins.find(u => u.id === admin.id);
    if (freshUser) {
        // So sánh quyền hạn hiện tại và mới
        if (JSON.stringify(freshUser.permissions) !== JSON.stringify(admin.permissions) || freshUser.isSuper !== admin.isSuper) {
            admin = freshUser;
            localStorage.setItem('current_admin_user', JSON.stringify(admin));
        }
    }

    const toggle = (selector, show) => {
        document.querySelectorAll(selector).forEach(el => {
            if (show) el.classList.remove('hidden');
            else el.classList.add('hidden');
        });
    };

    if (admin.isSuper) {
        document.querySelectorAll('.menu-item').forEach(el => el.classList.remove('hidden'));
        toggle('[onclick*="open"][onclick*="add"]', true);
        return;
    }

    const permissions = admin.permissions || {};
    let currentTab = localStorage.getItem('active_admin_tab') || 'dashboard';
    let isCurrentTabAllowed = true;

    // 1. Sidebar Menu
    document.querySelectorAll('.menu-item').forEach(item => {
        const target = item.getAttribute('data-target');
        if (!target || target === 'dashboard') return;
        
        if (target === 'permissions' || target === 'settings') {
            item.classList.add('hidden');
            if (currentTab === target) isCurrentTabAllowed = false;
            return;
        }

        let permKey = target;
        if (target === 'flash-sale') permKey = 'flashsale';
        
        if (permissions[permKey] && permissions[permKey].view) {
            item.classList.remove('hidden');
        } else {
            item.classList.add('hidden');
            if (currentTab === target) isCurrentTabAllowed = false;
        }
    });

    // 2. Add Buttons
    const addBtnMap = {
        'products': 'openProductModal',
        'categories': 'openCategoryModal',
        'orders': 'openModal',
        'banners': 'openBannerModal',
        'vouchers': 'openNewVoucherModal',
        'flashsale': 'openFlashSaleModal',
        'news': 'openNewsModal'
    };

    Object.keys(addBtnMap).forEach(key => {
        const fnName = addBtnMap[key];
        const canAdd = permissions[key] && permissions[key].add;
        const selector = `[onclick*="${fnName}"][onclick*="add"]`;
        toggle(selector, canAdd);
    });

    // [Mới] Tự động chuyển hướng nếu đang ở tab bị ẩn (mất quyền xem)
    if (!isCurrentTabAllowed) {
        const dashboardBtn = document.querySelector('.menu-item[data-target="dashboard"]');
        if (dashboardBtn) {
            // Chuyển thủ công về Dashboard
            localStorage.setItem('active_admin_tab', 'dashboard');
            
            // Ẩn tất cả section
            document.querySelectorAll('.content-section').forEach(s => s.classList.add('hidden'));
            // Hiện dashboard
            const dashSection = document.getElementById('dashboard');
            if (dashSection) dashSection.classList.remove('hidden');
            
            // Update menu active state
            document.querySelectorAll('.menu-item').forEach(menu => {
                menu.classList.remove('bg-gray-100', 'text-gray-700');
                menu.classList.add('text-gray-600', 'hover:bg-gray-50', 'hover:text-gray-900');
            });
            dashboardBtn.classList.remove('text-gray-600', 'hover:bg-gray-50', 'hover:text-gray-900');
            dashboardBtn.classList.add('bg-gray-100', 'text-gray-700');
            
            renderDashboard();
        }
    }
}

// Sidebar Toggle Logic
const sidebar = document.getElementById('sidebar');
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const sidebarBackdrop = document.getElementById('sidebar-backdrop');

// Hàm toggle sidebar dùng chung (có thể gọi từ HTML onclick)
window.toggleSidebar = function() {
    sidebar.classList.toggle('-translate-x-full');
    if (sidebarBackdrop) {
        sidebarBackdrop.classList.toggle('hidden');
    }
};

if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleSidebar();
    });
}

// Modal Logic
const modalOverlay = document.getElementById('modal-overlay');
const crudModal = document.getElementById('crud-modal');
const modalTitle = document.getElementById('modal-title');

function openModal(type) {
    modalOverlay.classList.remove('hidden');
    crudModal.classList.remove('hidden');
    if (type === 'add') {
        modalTitle.innerText = 'Thêm Đơn Hàng Mới';
    } else {
        modalTitle.innerText = 'Cập Nhật Đơn Hàng';
    }
}

function closeModal() {
    modalOverlay.classList.add('hidden');
    crudModal.classList.add('hidden');
}

function saveData() {
    openSecurityModal(() => {
        // Giả lập tạo thông báo đơn hàng mới để test tính năng Badge
        let notifs = JSON.parse(localStorage.getItem('admin_notifications')) || [];
        notifs.unshift({
            id: Date.now(),
            title: 'Đơn hàng mới (Demo)',
            desc: 'Vừa có đơn hàng mới được tạo thủ công.',
            target: 'orders',
            time: new Date().toLocaleTimeString('vi-VN', {hour: '2-digit', minute:'2-digit'}),
            read: false
        });
        localStorage.setItem('admin_notifications', JSON.stringify(notifs));
        
        alert('Đã lưu và gửi thông báo thành công!');
        renderNotifications(); // Cập nhật lại giao diện ngay lập tức
        closeModal();
    });
}

function startProcess() {
    alert('Đã bắt đầu xử lý!');
    closeModal();
}

function deleteItem() {
    openSecurityModal(() => {
        if(confirm(translations[currentLang].confirm_delete || 'Bạn có chắc chắn muốn xóa mục này không?')) {
            alert(translations[currentLang].delete_success || 'Đã xóa thành công!');
        }
    });
}

// Tab Switching Logic (Chuyển đổi giữa các mục menu)
document.addEventListener('DOMContentLoaded', () => {
    const menuItems = document.querySelectorAll('.menu-item');
    const sections = document.querySelectorAll('.content-section');

    // Logic ẩn badge đơn hàng khi đã xem (Mới thêm)
    const orderBadge = document.getElementById('order-badge');
    if (orderBadge && localStorage.getItem('orders_seen') === 'true') {
        orderBadge.classList.add('hidden');
    }

    menuItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault(); // Ngăn chặn hành vi thẻ a mặc định
            
            const targetId = item.getAttribute('data-target');
            
            // [Mới] Lưu tab đang mở vào localStorage
            localStorage.setItem('active_admin_tab', targetId);

            const targetSection = document.getElementById(targetId);

            // Xử lý ẩn badge khi bấm vào Đơn hàng
            if (targetId === 'orders' && orderBadge) {
                orderBadge.classList.add('hidden');
                localStorage.setItem('orders_seen', 'true');
            }

            if (targetSection) {
                // 1. Ẩn tất cả các section
                sections.forEach(section => section.classList.add('hidden'));
                
                // 2. Hiện section được chọn
                targetSection.classList.remove('hidden');

                // 3. Cập nhật trạng thái active cho menu
                menuItems.forEach(menu => {
                    menu.classList.remove('bg-gray-100', 'text-gray-700'); // Xóa style active
                    menu.classList.add('text-gray-600', 'hover:bg-gray-50', 'hover:text-gray-900'); // Thêm style thường
                });

                item.classList.remove('text-gray-600', 'hover:bg-gray-50', 'hover:text-gray-900');
                item.classList.add('bg-gray-100', 'text-gray-700'); // Thêm style active cho mục được chọn

                // Reset Search Input & Data khi chuyển tab
                const searchInput = document.getElementById('admin-search-input');
                if (searchInput) {
                    searchInput.value = '';
                    // [Mới] Xóa từ khóa tìm kiếm cũ khi chuyển sang tab khác
                    localStorage.removeItem('admin_search_query');
                }
                
                if (targetId === 'products') renderProducts();
                if (targetId === 'categories') renderCategories();
                if (targetId === 'orders') renderOrdersManagement();
                if (targetId === 'users') renderUsers();
                if (targetId === 'banners') renderBanners();
                if (targetId === 'vouchers') renderVouchers();
                if (targetId === 'flash-sale') renderFlashSales();
                if (targetId === 'news') renderNews();
                if (targetId === 'permissions') renderPermissions();
            }
        });
    });

    // [Mới] Tự động mở lại tab cũ khi tải lại trang
    const savedTab = localStorage.getItem('active_admin_tab');
    if (savedTab) {
        const tabToActivate = document.querySelector(`.menu-item[data-target="${savedTab}"]`);
        if (tabToActivate) {
            tabToActivate.click();
        }
    }
});

// --- Category Modal Logic (Mới thêm) ---
const categoryModal = document.getElementById('category-modal');
const parentInput = document.getElementById('parent-category-input');
const childInput = document.getElementById('child-category-input');
let currentCategoryMode = 'add'; // Biến theo dõi chế độ hiện tại (add/edit)
let editingCategoryName = ''; // Lưu tên danh mục đang sửa

// Dữ liệu mẫu (Giả lập Database)
const defaultCategories = [
    {
        id: 1,
        name: 'Điện thoại',
        children: [
            { name: 'iPhone', count: 12 },
            { name: 'Samsung', count: 8 },
            { name: 'OPPO', count: 0 },
            { name: 'Xiaomi', count: 0 }
        ]
    },
    {
        id: 2,
        name: 'Laptop',
        children: [
            { name: 'Macbook', count: 15 }
        ]
    }
];
let categories = JSON.parse(localStorage.getItem('shop_categories')) || defaultCategories;

// Hàm lưu danh mục vào localStorage
function saveCategoriesToStorage() {
    localStorage.setItem('shop_categories', JSON.stringify(categories));
}

// Dữ liệu dịch mẫu cho Danh mục và Màu sắc (Demo Data Translations)
const demoDataTranslations = {
    vi: { "Điện thoại": "Điện thoại", "Laptop": "Laptop", "iPhone": "iPhone", "Samsung": "Samsung", "Macbook": "Macbook", "OPPO": "OPPO", "Xiaomi": "Xiaomi", "Titan Xanh": "Titan Xanh", "Xám Titan": "Xám Titan", "Midnight": "Midnight", "Đen": "Đen", "Vàng": "Vàng", "Trắng": "Trắng", "Xanh Icy": "Xanh Icy", "Kem": "Kem", "Giảm giá mùa hè": "Giảm giá mùa hè", "Ưu đãi VIP": "Ưu đãi VIP", "Miễn phí vận chuyển": "Miễn phí vận chuyển" },
    en: { "Điện thoại": "Phone", "Laptop": "Laptop", "iPhone": "iPhone", "Samsung": "Samsung", "Macbook": "Macbook", "OPPO": "OPPO", "Xiaomi": "Xiaomi", "Titan Xanh": "Blue Titanium", "Xám Titan": "Grey Titanium", "Midnight": "Midnight", "Đen": "Black", "Vàng": "Gold", "Trắng": "White", "Xanh Icy": "Icy Blue", "Kem": "Cream", "Giảm giá mùa hè": "Summer Sale", "Ưu đãi VIP": "VIP Offer", "Miễn phí vận chuyển": "Free Shipping" },
    zh: { "Điện thoại": "手机", "Laptop": "笔记本电脑", "iPhone": "iPhone", "Samsung": "三星", "Macbook": "Macbook", "OPPO": "OPPO", "Xiaomi": "小米", "Titan Xanh": "蓝色钛金属", "Xám Titan": "灰色钛金属", "Midnight": "午夜色", "Đen": "黑色", "Vàng": "金色", "Trắng": "白色", "Xanh Icy": "冰蓝色", "Kem": "奶油色", "Giảm giá mùa hè": "夏季特卖", "Ưu đãi VIP": "VIP 优惠", "Miễn phí vận chuyển": "免费送货" },
    ko: { "Điện thoại": "휴대전화", "Laptop": "노트북", "iPhone": "아이폰", "Samsung": "삼성", "Macbook": "맥북", "OPPO": "OPPO", "Xiaomi": "샤오미", "Titan Xanh": "블루 티타늄", "Xám Titan": "그레이 티타늄", "Midnight": "미드나이트", "Đen": "블랙", "Vàng": "골드", "Trắng": "화이트", "Xanh Icy": "아이스 블루", "Kem": "크림", "Giảm giá mùa hè": "여름 세일", "Ưu đãi VIP": "VIP 혜택", "Miễn phí vận chuyển": "무료 배송" },
    ja: { "Điện thoại": "電話", "Laptop": "ノートパソコン", "iPhone": "iPhone", "Samsung": "サムスン", "Macbook": "Macbook", "OPPO": "OPPO", "Xiaomi": "シャオミ", "Titan Xanh": "ブルーチタン", "Xám Titan": "グレーチタン", "Midnight": "ミッドナイト", "Đen": "ブラック", "Vàng": "ゴールド", "Trắng": "ホワイト", "Xanh Icy": "アイシーブルー", "Kem": "クリーム", "Giảm giá mùa hè": "サマーセール", "Ưu đãi VIP": "VIPオファー", "Miễn phí vận chuyển": "送料無料" },
    ru: { "Điện thoại": "Телефон", "Laptop": "Ноутбук", "iPhone": "iPhone", "Samsung": "Samsung", "Macbook": "Macbook", "OPPO": "OPPO", "Xiaomi": "Xiaomi", "Titan Xanh": "Синий титан", "Xám Titan": "Серый титан", "Midnight": "Полночь", "Đen": "Черный", "Vàng": "Золотой", "Trắng": "Белый", "Xanh Icy": "Ледяной синий", "Kem": "Кремовый", "Giảm giá mùa hè": "Летняя распродажа", "Ưu đãi VIP": "VIP предложение", "Miễn phí vận chuyển": "Бесплатная доставка" }
};

function getTrans(text) {
    if (!text) return text;
    // Xử lý trường hợp danh mục ghép "Cha - Con" (Ví dụ: Điện thoại - iPhone)
    if (text.includes(' - ')) {
        return text.split(' - ').map(part => getTrans(part.trim())).join(' - ');
    }
    const langData = demoDataTranslations[currentLang];
    return (langData && langData[text]) ? langData[text] : text;
}

// Hàm render bảng danh mục
function renderCategories(data = categories) {
    const tbody = document.getElementById('category-table-body');
    if (!tbody) return;
    tbody.innerHTML = '';

    const canEdit = checkPermission('categories', 'edit');
    const canDelete = checkPermission('categories', 'delete');

    data.forEach(cat => {
        const clickToViewText = (typeof translations !== 'undefined' && translations[currentLang] && translations[currentLang].click_to_view) ? translations[currentLang].click_to_view : 'Bấm để xem chi tiết';

        const tr = document.createElement('tr');
        tr.className = 'hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer transition-colors';
        tr.onclick = () => openCategoryDetailsModal(cat.name);
        tr.innerHTML = `
            <td class="px-6 py-4 dark:text-gray-300">${cat.id}</td>
            <td class="px-6 py-4 font-bold text-gray-800 dark:text-white">${getTrans(cat.name)}</td>
            <td class="px-6 py-4 text-center"><span class="bg-blue-100 text-blue-800 py-1 px-2 rounded-full text-xs font-bold">${cat.children.length}</span></td>
            <td class="px-6 py-4 text-gray-500 italic text-sm">${clickToViewText}</td>
            <td class="px-6 py-4">
                ${canEdit ? `<button class="text-blue-500 hover:text-blue-700 mr-3" onclick="event.stopPropagation(); openCategoryModal('edit', '${cat.name}')"><i class="fa-solid fa-pen"></i></button>` : ''}
                ${canDelete ? `<button class="text-red-500 hover:text-red-700" onclick="event.stopPropagation(); openDeleteCategoryModal('${cat.name}')"><i class="fa-solid fa-trash"></i></button>` : ''}
            </td>
        `;
        tbody.appendChild(tr);
    });
}

function openCategoryModal(mode = 'add', parentName = '') {
    currentCategoryMode = mode;
    editingCategoryName = parentName;
    modalOverlay.classList.remove('hidden');
    categoryModal.classList.remove('hidden');
    
    const modalTitle = categoryModal.querySelector('h3');
    
    if (mode === 'edit') {
        modalTitle.innerText = 'Cập Nhật / Thêm Danh Mục Con';
        parentInput.value = parentName;
        childInput.value = ""; // Reset ô nhập con
        // Hiện phần nhập danh mục con để có thể thêm mới
        if(childInput.parentElement) childInput.parentElement.classList.remove('hidden');
        toggleChildInput(); // Cập nhật trạng thái input (sẽ enable vì parent có value)
        childInput.placeholder = "Nhập tên danh mục con mới (nếu có)...";
    } else {
        modalTitle.innerText = 'Thêm Danh Mục Mới';
        parentInput.value = "";
        childInput.value = "";
        // Hiện lại phần nhập danh mục con
        if(childInput.parentElement) childInput.parentElement.classList.remove('hidden');
        toggleChildInput();
    }
}

function closeCategoryModal() {
    modalOverlay.classList.add('hidden');
    categoryModal.classList.add('hidden');
    
    // Reset form về trạng thái ban đầu
    parentInput.value = "";
    childInput.value = "";
    toggleChildInput(); // Gọi hàm này để disable lại ô input
}

function toggleChildInput() {
    if (parentInput.value.trim() !== "") {
        // Nếu đã chọn danh mục cha -> Bật ô nhập liệu (Sáng lên)
        childInput.disabled = false;
        childInput.classList.remove('bg-gray-100', 'cursor-not-allowed');
        childInput.classList.add('bg-white', 'dark:bg-gray-700');
        childInput.placeholder = "Nhập tên danh mục con...";
    } else {
        // Nếu chưa chọn -> Tắt ô nhập liệu (Xám đi)
        childInput.disabled = true;
        childInput.classList.add('bg-gray-100', 'cursor-not-allowed');
        childInput.classList.remove('bg-white', 'dark:bg-gray-700');
        childInput.placeholder = "Vui lòng nhập danh mục cha trước...";
    }
}

function saveCategory() {
    if (parentInput.value.trim() === "") { 
        alert("Vui lòng nhập tên danh mục cha!");
        parentInput.focus();
        return;
    }
    
    const pName = parentInput.value.trim();
    const cName = childInput.value.trim();

    openSecurityModal(() => {
        if (currentCategoryMode === 'add') {
            // Logic thêm mới
            let cat = categories.find(c => c.name === pName);
            if (!cat) {
                cat = { id: categories.length + 1, name: pName, children: [] };
                categories.push(cat);
            }
            if (cName) {
                cat.children.push({ name: cName, count: 0 });
            }
            alert(`${translations[currentLang].save_success}`);
        } else {
            // Chế độ Edit
            const cat = categories.find(c => c.name === editingCategoryName);
            if (cat) {
                cat.name = pName;
                if (cName) {
                    cat.children.push({ name: cName, count: 0 });
                }
                alert(`${translations[currentLang].save_success}`);
            }
        }
        
        saveCategoriesToStorage(); // Lưu vào localStorage
        renderCategories(); // Cập nhật lại giao diện
        closeCategoryModal();
    });
}

// --- Delete Category Modal Logic (Mới thêm) ---
const deleteModal = document.getElementById('delete-category-modal');
const delParentNameSpan = document.getElementById('del-parent-name');
const delChildListDiv = document.getElementById('del-child-list');
const radioParent = document.getElementById('del-opt-parent');
const radioChild = document.getElementById('del-opt-child');
let currentDeleteParent = '';

function openDeleteCategoryModal(parentName) {
    currentDeleteParent = parentName;
    const cat = categories.find(c => c.name === parentName);
    const children = cat ? cat.children : [];

    modalOverlay.classList.remove('hidden');
    deleteModal.classList.remove('hidden');
    
    if(delParentNameSpan) delParentNameSpan.innerText = parentName;
    
    // Reset radio
    if(radioParent) radioParent.checked = true;
    toggleDeleteOptions();

    // Populate children checkboxes
    let html = '';
    if(children && children.length > 0) {
        children.forEach((child, index) => {
            html += `
            <div class="flex items-center">
                <input id="del-child-${index}" type="checkbox" value="${child.name}" class="del-child-checkbox h-4 w-4 text-red-600 focus:ring-red-500 border-gray-300 dark:border-gray-600 rounded">
                <label for="del-child-${index}" class="ml-2 block text-sm text-gray-700 dark:text-gray-300 cursor-pointer">${child.name}</label>
            </div>`;
        });
    } else {
        html = '<p class="text-sm text-gray-500 italic">Không có danh mục con nào để xóa.</p>';
    }
    if(delChildListDiv) delChildListDiv.innerHTML = html;
}

function closeDeleteCategoryModal() {
    modalOverlay.classList.add('hidden');
    deleteModal.classList.add('hidden');
}

function toggleDeleteOptions() {
    if(radioChild && radioChild.checked) {
        delChildListDiv.classList.remove('hidden');
    } else {
        delChildListDiv.classList.add('hidden');
    }
}

function confirmDeleteCategory() {
    openSecurityModal(() => {
        if (radioParent.checked) {
            // Xóa danh mục cha
            categories = categories.filter(c => c.name !== currentDeleteParent);
            alert(translations[currentLang].delete_success);
        } else {
            // Xóa danh mục con
            const checkboxes = document.querySelectorAll('.del-child-checkbox:checked');
            if (checkboxes.length === 0) {
                alert("Vui lòng chọn ít nhất một danh mục con để xóa!");
                return;
            }
            
            const cat = categories.find(c => c.name === currentDeleteParent);
            if (cat) {
                const selectedValues = Array.from(checkboxes).map(cb => cb.value);
                cat.children = cat.children.filter(child => !selectedValues.includes(child.name));
                alert(translations[currentLang].delete_success);
            }
        }
        saveCategoriesToStorage(); // Lưu vào localStorage
        renderCategories(); // Cập nhật lại giao diện
        closeDeleteCategoryModal();
    });
}

// --- Category Details Modal Logic (Mới thêm) ---
const categoryDetailsModal = document.getElementById('category-details-modal');
const detailModalTitle = document.getElementById('detail-modal-title');
const detailModalContent = document.getElementById('category-details-content');

function openCategoryDetailsModal(parentName) {
    const cat = categories.find(c => c.name === parentName);
    const childrenData = cat ? cat.children : [];

    modalOverlay.classList.remove('hidden');
    categoryDetailsModal.classList.remove('hidden');
    
    detailModalTitle.innerText = `Chi tiết: ${getTrans(parentName)}`;
    
    let html = '';
    if (childrenData && childrenData.length > 0) {
        childrenData.forEach(item => {
            html += `
            <div class="flex justify-between items-center bg-gray-50 dark:bg-gray-700 p-3 rounded-md border border-gray-200 dark:border-gray-600">
                <span class="font-medium text-gray-700 dark:text-gray-200">${getTrans(item.name)}</span>
                <span class="bg-blue-100 text-blue-800 py-1 px-2 rounded-full text-xs font-bold">${item.count} sản phẩm</span>
            </div>`;
        });
    } else {
        html = '<p class="text-gray-500 text-center italic">Chưa có danh mục con nào.</p>';
    }
    
    detailModalContent.innerHTML = html;
}

function closeCategoryDetailsModal() {
    modalOverlay.classList.add('hidden');
    categoryDetailsModal.classList.add('hidden');
}

// --- Product Management Logic (Mới thêm) ---
const productModal = document.getElementById('product-modal');
const prodNameInput = document.getElementById('prod-name');
const prodPriceInput = document.getElementById('prod-price');
const prodQuantityInput = document.getElementById('prod-quantity');
const prodBrandInput = document.getElementById('prod-brand');
const prodParentCategorySelect = document.getElementById('prod-parent-category');
const prodChildCategorySelect = document.getElementById('prod-child-category');
const prodImgInput = document.getElementById('prod-img');
const prodImgPreview = document.getElementById('prod-img-preview');
const prodColorNameInput = document.getElementById('prod-color-name');
const prodColorImgInput = document.getElementById('prod-color-img');
const prodColorPreview = document.getElementById('prod-color-preview');
const prodDescInput = document.getElementById('prod-desc');
const prodSpecsInput = document.getElementById('prod-specs');
const colorInputSection = document.getElementById('color-input-section');
const colorListDiv = document.getElementById('color-list');

let currentProductMode = 'add';
let editingProductId = null;
let tempColors = []; // Mảng tạm lưu màu sắc khi đang mở modal

// Dữ liệu mẫu sản phẩm (đồng bộ với ảnh trong thư mục img/)
const defaultProducts = [
     {
         id: 1,
         name: "iPhone 15 128GB",
         brand: "Apple",
         price: 22990000,
         quantity: 50,
         category: "Điện thoại - iPhone",
         image: "../img/sanpham/iphone15.webp",
         colors: [
             { name: "Đen", image: "../img/sanpham/iphone15.webp" },
             { name: "Trắng", image: "../img/sanpham/iphone15.webp" }
         ],
         desc: "iPhone 15 128GB với thiết kế viền mỏng hiện đại, chip A16 Bionic mạnh mẽ và cụm camera kép chụp đêm ấn tượng.",
         specs: "Màn hình: 6.1 inch, Super Retina XDR\nChip: Apple A16 Bionic\nRAM: 6 GB\nDung lượng: 128 GB\nCamera: 48 MP + 12 MP\nPin: 3349 mAh, sạc nhanh 20W"
     },
     {
         id: 2,
         name: "iPhone 17 Pro Max",
         brand: "Apple",
         price: 38990000,
         quantity: 5,
         category: "Điện thoại - iPhone",
         image: "../img/sanpham/iphone17.webp",
         colors: [
             { name: "Titan Tự Nhiên", image: "../img/sanpham/iphone17.webp" },
             { name: "Xanh Đậm", image: "../img/sanpham/iphone17.webp" }
         ],
         desc: "iPhone 17 Pro Max cao cấp với khung viền Titan, màn hình ProMotion 120Hz và hệ thống camera AI thế hệ mới.",
         specs: "Màn hình: 6.7 inch, OLED 120Hz\nChip: Apple A19 Pro\nRAM: 8 GB\nDung lượng: 256 GB\nCamera: 50 MP + 12 MP + 12 MP\nPin: 4800 mAh, sạc nhanh 30W"
     },
     {
         id: 3,
         name: "OPPO A18",
         brand: "OPPO",
         price: 4290000,
         quantity: 100,
         category: "Điện thoại - OPPO",
         image: "../img/sanpham/oppoA18.jpg",
         colors: [
             { name: "Đen", image: "../img/sanpham/oppoA18.jpg" },
             { name: "Xanh Dương", image: "../img/sanpham/oppoA18.jpg" }
         ],
         desc: "OPPO A18 giá rẻ với màn hình lớn 90Hz, pin trâu 5000 mAh phù hợp cho nhu cầu giải trí, học tập hằng ngày.",
         specs: "Màn hình: 6.56 inch, 90Hz\nChip: Helio G85\nRAM: 4 GB\nDung lượng: 128 GB\nCamera: 8 MP + 2 MP\nPin: 5000 mAh, sạc 18W"
     },
     {
         id: 4,
         name: "OPPO A5",
         brand: "OPPO",
         price: 3490000,
         quantity: 8,
         category: "Điện thoại - OPPO",
         image: "../img/sanpham/oppoA5.jpg",
         colors: [
             { name: "Đen", image: "../img/sanpham/oppoA5.jpg" },
             { name: "Xanh Lá", image: "../img/sanpham/oppoA5.jpg" }
         ],
         desc: "OPPO A5 nhỏ gọn, thiết kế trẻ trung với camera kép AI và giao diện ColorOS thân thiện, mượt mà.",
         specs: "Màn hình: 6.5 inch HD+\nChip: Snapdragon 665\nRAM: 3 GB\nDung lượng: 64 GB\nCamera: 12 MP + 2 MP\nPin: 4230 mAh"
     },
     {
         id: 5,
         name: "vivo X200 Pro Mini",
         brand: "vivo",
         price: 15990000,
         quantity: 20,
         category: "Điện thoại - Samsung",
         image: "../img/sanpham/vivox200promini.webp",
         colors: [
             { name: "Đen", image: "../img/sanpham/vivox200promini.webp" },
             { name: "Tím", image: "../img/sanpham/vivox200promini.webp" }
         ],
         desc: "vivo X200 Pro Mini với cụm camera cảm biến lớn, khả năng chụp đêm ấn tượng và hiệu năng mạnh mẽ cho game.",
         specs: "Màn hình: 6.4 inch AMOLED\nChip: Dimensity 9200\nRAM: 12 GB\nDung lượng: 256 GB\nCamera: 50 MP + 12 MP + 8 MP\nPin: 4700 mAh, sạc nhanh 80W"
     },
     {
         id: 6,
         name: "Xiaomi 15 Ultra 5G",
         brand: "Xiaomi",
         price: 22990000,
         quantity: 45,
         category: "Điện thoại - Xiaomi",
         image: "../img/sanpham/xiaomi15ultra5g.webp",
         colors: [
             { name: "Trắng", image: "../img/sanpham/xiaomi15ultra5g.webp" },
             { name: "Đen", image: "../img/sanpham/xiaomi15ultra5g.webp" }
         ],
         desc: "Xiaomi 15 Ultra 5G với cụm camera cao cấp, hỗ trợ quay 8K, hiệu năng mạnh và màn hình 120Hz siêu mượt.",
         specs: "Màn hình: 6.73 inch, AMOLED 120Hz\nChip: Snapdragon 8 Gen 3\nRAM: 12 GB\nDung lượng: 256 GB\nCamera: 50 MP + 50 MP + 50 MP\nPin: 5000 mAh, sạc 90W"
     },
     {
         id: 7,
         name: "Xiaomi 17 Pro Max",
         brand: "Xiaomi",
         price: 25990000,
         quantity: 60,
         category: "Điện thoại - Xiaomi",
         image: "../img/sanpham/xiaomi17promax.webp",
         colors: [
             { name: "Xanh Dương", image: "../img/sanpham/xiaomi17promax.webp" },
             { name: "Đen", image: "../img/sanpham/xiaomi17promax.webp" }
         ],
         desc: "Xiaomi 17 Pro Max thiết kế viền siêu mỏng, hỗ trợ 5G, màn hình lớn và pin dung lượng cao cho cả ngày dài sử dụng.",
         specs: "Màn hình: 6.78 inch, AMOLED 120Hz\nChip: Snapdragon 8 Gen 4\nRAM: 12 GB\nDung lượng: 512 GB\nCamera: 50 MP + 12 MP + 10 MP\nPin: 5200 mAh, sạc 120W"
     },
     {
         id: 8,
         name: "Xiaomi 17 Ultra",
         brand: "Xiaomi",
         price: 27990000,
         quantity: 3,
         category: "Điện thoại - Xiaomi",
         image: "../img/sanpham/xiaomi17ultra.webp",
         colors: [
             { name: "Trắng", image: "../img/sanpham/xiaomi17ultra.webp" },
             { name: "Vàng Champagne", image: "../img/sanpham/xiaomi17ultra.webp" }
         ],
         desc: "Xiaomi 17 Ultra tập trung vào khả năng nhiếp ảnh với cảm biến lớn, zoom xa và nhiều chế độ chụp chân dung đẹp.",
         specs: "Màn hình: 6.8 inch, AMOLED LTPO\nChip: Snapdragon 8 Gen 4\nRAM: 16 GB\nDung lượng: 512 GB\nCamera: 50 MP + 50 MP + 50 MP + 50 MP\nPin: 5300 mAh, sạc 120W"
     },
     {
         id: 9,
         name: "MSI Katana 15 Pro",
         brand: "MSI",
         price: 28990000,
         quantity: 12,
         category: "Laptop - Gaming",
         image: "../img/laptop/laptop_msi_katana15pro.webp",
         colors: [
             { name: "Đen", image: "../img/laptop/laptop_msi_katana15pro.webp" }
         ],
         desc: "Laptop gaming MSI Katana 15 Pro với thiết kế chiến binh, card đồ họa rời và bàn phím RGB dành cho game thủ.",
         specs: "Màn hình: 15.6 inch, IPS 144Hz\nCPU: Intel Core i7 thế hệ 13\nRAM: 16 GB\nỔ cứng: 512 GB SSD\nGPU: RTX 4060 8GB"
     },
     {
         id: 10,
         name: "Samsung Galaxy Book5 Pro",
         brand: "Samsung",
         price: 31990000,
         quantity: 25,
         category: "Laptop - Gaming",
         image: "../img/laptop/samsung_galaxy_box5pro.webp",
         colors: [
             { name: "Xám", image: "../img/laptop/samsung_galaxy_box5pro.webp" }
         ],
         desc: "Samsung Galaxy Book5 Pro mỏng nhẹ, màn hình AMOLED đẹp mắt, phù hợp cho công việc văn phòng và sáng tạo nội dung.",
         specs: "Màn hình: 15.6 inch, AMOLED\nCPU: Intel Core i7\nRAM: 16 GB\nỔ cứng: 1 TB SSD\nTrọng lượng: 1.4 kg"
     }
 ];
 
 // Random số lượng tồn kho cho dữ liệu mẫu (1-50) để test tính năng cảnh báo
 defaultProducts.forEach(p => p.quantity = Math.floor(Math.random() * 50) + 1);
 
 // Mới:
 let products = JSON.parse(localStorage.getItem('shop_products'));
 if (!products) {
     products = defaultProducts;
     localStorage.setItem('shop_products', JSON.stringify(products));
 }
 
// Hàm đồng bộ danh mục vào Select box
function populateParentCategories() {
    prodParentCategorySelect.innerHTML = '<option value="">-- Chọn danh mục cha --</option>';
    categories.forEach(cat => {
        const option = document.createElement('option');
        option.value = cat.name;
        option.innerText = getTrans(cat.name);
        prodParentCategorySelect.appendChild(option);
    });
}

function populateChildCategories(parentName) {
    const parentCat = categories.find(c => c.name === parentName);
    prodChildCategorySelect.innerHTML = '<option value="">-- Chọn danh mục con --</option>';
    if (parentCat && parentCat.children.length > 0) {
        prodChildCategorySelect.disabled = false;
        prodChildCategorySelect.classList.remove('bg-gray-100');
        parentCat.children.forEach(child => {
            const option = document.createElement('option');
            option.value = child.name;
            option.innerText = getTrans(child.name);
            prodChildCategorySelect.appendChild(option);
        });
    } else {
        prodChildCategorySelect.disabled = true;
        prodChildCategorySelect.classList.add('bg-gray-100');
    }
}

function handleParentCategoryChange(parentName) {
    populateChildCategories(parentName);
}

// Hàm định dạng tiền tệ và chuyển đổi tỷ giá theo ngôn ngữ
function formatCurrency(amount) {
    const rates = {
        vi: 1,
        en: 0.000041, // 1 VND ~= 0.000041 USD
        zh: 0.00029,  // 1 VND ~= 0.00029 CNY
        ko: 0.054,    // 1 VND ~= 0.054 KRW
        ja: 0.0060,   // 1 VND ~= 0.0060 JPY
        ru: 0.0037    // 1 VND ~= 0.0037 RUB
    };
    const currencyCodes = {
        vi: 'VND', en: 'USD', zh: 'CNY', ko: 'KRW', ja: 'JPY', ru: 'RUB'
    };
    const locales = {
        vi: 'vi-VN', en: 'en-US', zh: 'zh-CN', ko: 'ko-KR', ja: 'ja-JP', ru: 'ru-RU'
    };

    const rate = rates[currentLang] || 1;
    const code = currencyCodes[currentLang] || 'VND';
    const locale = locales[currentLang] || 'vi-VN';
    
    return new Intl.NumberFormat(locale, { style: 'currency', currency: code }).format(amount * rate);
}

function renderProducts(data = products) {
    const tbody = document.getElementById('product-table-body');
    if (!tbody) return;
    tbody.innerHTML = '';

    const canEdit = checkPermission('products', 'edit');
    const canDelete = checkPermission('products', 'delete');

    data.forEach(prod => {
        const tr = document.createElement('tr');
        tr.className = 'hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors';
        
        const colorName = prod.colors && prod.colors.length > 0 ? getTrans(prod.colors[0].name) : '';
        const noColorText = (typeof translations !== 'undefined' && translations[currentLang] && translations[currentLang].no_color) ? translations[currentLang].no_color : 'Không có màu';

        // Hiển thị màu đầu tiên hoặc số lượng màu
        const colorDisplay = prod.colors && prod.colors.length > 0 
            ? `<div class="flex items-center space-x-2"><img src="${resolveImgPath(prod.colors[0].image)}" class="w-6 h-6 rounded-full border border-gray-300 dark:border-gray-600"><span class="text-xs text-gray-600 dark:text-gray-400">${colorName} ${prod.colors.length > 1 ? `(+${prod.colors.length - 1})` : ''}</span></div>`
            : `<span class="text-xs text-gray-400">${noColorText}</span>`;

        const statusChecked = prod.active !== false ? 'checked' : '';

        // Logic hiển thị số lượng và cảnh báo
        const quantity = prod.quantity !== undefined ? prod.quantity : 0;
        let quantityDisplay = `<span class="font-medium text-gray-800 dark:text-gray-200">${quantity}</span>`;
        if (quantity <= 10) {
            quantityDisplay += `<br><span class="text-[10px] text-red-600 font-bold bg-red-100 dark:bg-red-900/30 px-1.5 py-0.5 rounded mt-1 inline-block">Cần nhập hàng</span>`;
        }

        tr.innerHTML = `
            <td class="px-6 py-4 text-gray-500 dark:text-gray-400">#${prod.id}</td>
            <td class="px-6 py-4">
                <img src="${resolveImgPath(prod.image)}" alt="${prod.name}" class="h-12 w-12 object-cover rounded border border-gray-200 dark:border-gray-600">
            </td>
            <td class="px-6 py-4 font-medium text-gray-800 dark:text-white">${prod.name}</td>
            <td class="px-6 py-4 text-blue-600 font-bold">${formatCurrency(prod.price)}</td>
            <td class="px-6 py-4">${quantityDisplay}</td>
            <td class="px-6 py-4 text-sm text-gray-600 dark:text-gray-300">${getTrans(prod.category || 'Chưa phân loại').replace(' - ', ' > ')}</td>
            <td class="px-6 py-4">${colorDisplay}</td>
            <td class="px-6 py-4">
                ${canEdit ? `<label class="relative inline-flex items-center cursor-pointer" title="Bật/Tắt sản phẩm">
                    <input type="checkbox" class="sr-only peer" onchange="toggleProductStatus(${prod.id})" ${statusChecked}>
                    <div class="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
                </label>` : `<span class="${prod.active !== false ? 'text-green-600' : 'text-red-600'} font-bold">${prod.active !== false ? 'Bật' : 'Tắt'}</span>`}
            </td>
            <td class="px-6 py-4">
                ${canEdit ? `<button class="text-blue-500 hover:text-blue-700 mr-3" onclick="openProductModal('edit', ${prod.id})"><i class="fa-solid fa-pen"></i></button>` : ''}
                ${canDelete ? `<button class="text-red-500 hover:text-red-700" onclick="deleteProduct(${prod.id})"><i class="fa-solid fa-trash"></i></button>` : ''}
            </td>
        `;
        tbody.appendChild(tr);
    });
}

function toggleProductStatus(id) {
    const prod = products.find(p => p.id === id);
    if (prod) {
        prod.active = prod.active === false ? true : false;
        localStorage.setItem('shop_products', JSON.stringify(products));
        // Không cần render lại toàn bộ để tránh mất focus, trạng thái checkbox đã tự đổi
    }
}

function updateImagePreview(inputId, imgId) {
    const input = document.getElementById(inputId);
    const img = document.getElementById(imgId);
    if (input.value.trim() !== "") {
        img.src = resolveImgPath(input.value);
    } else {
        img.src = "https://via.placeholder.com/150?text=No+Image";
    }
}

// --- Logic quản lý màu sắc trong Modal ---
function toggleColorSection() {
    colorInputSection.classList.toggle('hidden');
}

function addColorVariant() {
    const name = prodColorNameInput.value.trim();
    const img = prodColorImgInput.value.trim();

    if (!name) {
        alert("Vui lòng nhập tên màu!");
        return;
    }

    tempColors.push({ name: name, image: img || "https://via.placeholder.com/150?text=No+Image" });
    
    // Reset inputs
    prodColorNameInput.value = "";
    prodColorImgInput.value = "";
    prodColorPreview.src = "https://via.placeholder.com/150?text=Color+Preview";
    
    renderColorList();
}

function removeColorVariant(index) {
    tempColors.splice(index, 1);
    renderColorList();
}

function renderColorList() {
    colorListDiv.innerHTML = '';
    tempColors.forEach((color, index) => {
        const div = document.createElement('div');
        div.className = 'flex justify-between items-center bg-white dark:bg-gray-700 p-2 rounded border border-gray-200 dark:border-gray-600 shadow-sm';
        div.innerHTML = `
            <div class="flex items-center space-x-3">
                <img src="${resolveImgPath(color.image)}" class="w-8 h-8 rounded object-cover border border-gray-200 dark:border-gray-600">
                <span class="text-sm font-medium text-gray-700 dark:text-gray-200">${color.name}</span>
            </div>
            <button onclick="removeColorVariant(${index})" class="text-red-500 hover:text-red-700 text-xs px-2 py-1"><i class="fa-solid fa-times"></i></button>
        `;
        colorListDiv.appendChild(div);
    });
}

function openProductModal(mode, id = null) {
    currentProductMode = mode;
    modalOverlay.classList.remove('hidden');
    productModal.classList.remove('hidden');
    const title = document.getElementById('product-modal-title');
    
    // Load danh mục mới nhất
    populateParentCategories();
    // Ẩn phần thêm màu khi mới mở
    colorInputSection.classList.add('hidden');
    // Reset child category dropdown
    prodChildCategorySelect.innerHTML = '<option value="">-- Chọn danh mục con --</option>';
    prodChildCategorySelect.disabled = true;
    prodChildCategorySelect.classList.add('bg-gray-100', 'dark:bg-gray-600');

    if (mode === 'edit' && id) {
        title.innerText = "Cập Nhật Sản Phẩm";
        editingProductId = id;
        const prod = products.find(p => p.id === id);
        if (prod) {
            prodNameInput.value = prod.name;
            prodBrandInput.value = prod.brand || "";
            prodPriceInput.value = prod.price;
            prodQuantityInput.value = prod.quantity !== undefined ? prod.quantity : 0;
            if (prod.category) {
                const [parentCat, childCat] = prod.category.split(' - ');
                prodParentCategorySelect.value = parentCat || "";
                // Manually trigger child population
                populateChildCategories(parentCat);
                prodChildCategorySelect.value = childCat || "";
            } else {
                prodParentCategorySelect.value = "";
            }
            prodImgInput.value = prod.image;
            prodDescInput.value = prod.desc;
            prodSpecsInput.value = prod.specs;
            
            // Load colors
            tempColors = [...(prod.colors || [])]; // Copy mảng màu
            // Update previews
            prodImgPreview.src = resolveImgPath(prod.image) || "https://via.placeholder.com/150?text=No+Image";
        }
    } else {
        title.innerText = "Thêm Sản Phẩm Mới";
        editingProductId = null;
        // Reset form
        prodNameInput.value = "";
        prodBrandInput.value = "";
        prodPriceInput.value = "";
        prodQuantityInput.value = "";
        prodParentCategorySelect.value = "";
        prodImgInput.value = "";
        prodColorNameInput.value = "";
        prodColorImgInput.value = "";
        prodDescInput.value = "";
        prodSpecsInput.value = "";
        prodImgPreview.src = "https://via.placeholder.com/150?text=No+Image";
        prodColorPreview.src = "https://via.placeholder.com/150?text=Color+Preview";
        tempColors = [];
    }
    renderColorList();
}

function closeProductModal() {
    modalOverlay.classList.add('hidden');
    productModal.classList.add('hidden');
}

function saveProduct() {
    const parentCat = prodParentCategorySelect.value;
    const childCat = prodChildCategorySelect.value;

    if (!parentCat || !childCat) {
        alert('Vui lòng chọn đầy đủ danh mục!');
        return;
    }
    const category = `${parentCat} - ${childCat}`;

    const newProd = {
        id: currentProductMode === 'add' ? Date.now() : editingProductId,
        name: prodNameInput.value,
        brand: prodBrandInput.value.trim(),
        price: Number(prodPriceInput.value),
        quantity: Number(prodQuantityInput.value) || 0,
        category: category,
        image: prodImgInput.value,
        active: currentProductMode === 'add' ? true : (products.find(p => p.id === editingProductId)?.active ?? true),
        colors: tempColors, // Lưu mảng màu
        desc: prodDescInput.value,
        specs: prodSpecsInput.value
    };

    openSecurityModal(() => {
        if (currentProductMode === 'add') {
            products.push(newProd);
            alert(translations[currentLang].save_success);
        } else {
            const index = products.findIndex(p => p.id === editingProductId);
            if (index !== -1) {
                products[index] = newProd;
                alert(translations[currentLang].save_success);
            }
        }
        localStorage.setItem('shop_products', JSON.stringify(products)); // Lưu vào localStorage
        renderProducts();
        closeProductModal();
    });
}

function deleteProduct(id) {
    openSecurityModal(() => {
        if (confirm("Bạn có chắc chắn muốn xóa sản phẩm này không?")) {
            products = products.filter(p => p.id !== id);
            localStorage.setItem('shop_products', JSON.stringify(products)); // Lưu vào localStorage
            renderProducts();
            alert(translations[currentLang].delete_success);
        }
    });
}

// --- Order Management Logic (Mới thêm) ---

// Dữ liệu đơn hàng toàn cục (Global Order Data)
const defaultMockOrders = [
    { 
        id: '#ORD-009', 
        customer: 'Nguyễn Văn A', 
        phone: '0901234567',
        address: '123 Đường Lê Lợi, Quận 1, TP.HCM',
        date: '2023-10-25',
        items: [
            { name: 'iPhone 15 Pro Max', image: 'https://cdn.tgdd.vn/Products/Images/42/305658/iphone-15-pro-max-blue-thumbnew-600x600.jpg', color: 'Titan Xanh', price: 34990000, quantity: 1 }
        ],
        total: 34990000, 
        status: 'pending' 
    },
    { 
        id: '#ORD-008', 
        customer: 'Trần Thị B', 
        phone: '0912345678',
        address: '456 Đường Nguyễn Huệ, Quận 1, TP.HCM',
        date: '2023-10-24',
        items: [
            { name: 'Samsung S24 Ultra', image: 'https://cdn.tgdd.vn/Products/Images/42/307174/samsung-galaxy-s24-ultra-grey-thumbnew-600x600.jpg', color: 'Xám Titan', price: 29990000, quantity: 1 }
        ],
        total: 29990000, 
        status: 'shipping' 
    },
    { 
        id: '#ORD-007', 
        customer: 'Lê Văn C', 
        phone: '0987654321',
        address: '789 Đường Hai Bà Trưng, Quận 3, TP.HCM',
        date: '2023-10-23',
        items: [
            { name: 'Macbook Air M2', image: 'https://cdn.tgdd.vn/Products/Images/44/282827/apple-macbook-air-m2-2022-16gb-256gb-thumb-600x600.jpg', color: 'Midnight', price: 28990000, quantity: 1 }
        ],
        total: 28990000, 
        status: 'delivered' 
    },
];
let mockOrdersList = JSON.parse(localStorage.getItem('shop_mock_orders')) || defaultMockOrders;

// Load đơn hàng từ LocalStorage (từ trang Checkout) và gộp với dữ liệu mẫu
let localOrders = JSON.parse(localStorage.getItem('shop_orders')) || [];
let mappedLocalOrders = localOrders.map(o => ({
    id: o.id,
    customer: o.customer ? o.customer.fullname : 'Khách vãng lai',
    phone: o.customer ? o.customer.phone : '',
    address: o.customer ? o.customer.address : '',
    date: o.date ? new Date(o.date).toISOString().split('T')[0] : new Date().toISOString().split('T')[0],
    items: o.items || [],
    total: o.total || 0,
    status: o.status || 'pending'
}));
let ordersList = [...mappedLocalOrders, ...mockOrdersList];

const orderDetailsModal = document.getElementById('order-details-modal');
let currentEditingOrderId = null;

function renderOrdersManagement(data = ordersList) {
    const tbody = document.getElementById('orders-table-body');
    if (!tbody) return;
    tbody.innerHTML = '';

    const canEdit = checkPermission('orders', 'edit');

    data.forEach(order => {
        let statusText = order.status;
        let statusClass = 'bg-gray-100 text-gray-800';
        
        if (typeof translations !== 'undefined' && translations[currentLang]) {
            const key = order.status === 'pending' ? 'status_pending' : (order.status === 'shipping' ? 'status_shipping' : 'status_delivered');
            statusText = translations[currentLang][key] || order.status;
        }

        if (order.status === 'pending') statusClass = 'bg-yellow-100 text-yellow-800';
        else if (order.status === 'shipping') statusClass = 'bg-blue-100 text-blue-800';
        else if (order.status === 'delivered') statusClass = 'bg-green-100 text-green-800';

        const tr = document.createElement('tr');
        tr.className = 'hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors';
        tr.innerHTML = `
            <td class="px-6 py-4 font-medium text-gray-900 dark:text-white">${order.id}</td>
            <td class="px-6 py-4 text-gray-500 dark:text-gray-300">
                <div class="font-medium">${order.customer}</div>
                <div class="text-xs text-gray-400">${order.date}</div>
            </td>
            <td class="px-6 py-4 font-bold text-gray-800 dark:text-gray-200">${formatCurrency(order.total)}</td>
            <td class="px-6 py-4"><span class="${statusClass} py-1 px-2 rounded-full text-xs font-bold">${statusText}</span></td>
            <td class="px-6 py-4">
                <button onclick="openOrderDetails('${order.id}')" class="text-blue-600 hover:text-blue-900 flex items-center text-sm font-medium">
                    <i class="fa-solid fa-eye mr-1"></i> <span data-lang="click_to_view">Chi tiết</span>
                </button>
            </td>`;
        tbody.appendChild(tr);
    });
}

// --- Order Filter Logic (Mới thêm) ---
function filterOrdersByDate() {
    const start = document.getElementById('order-start-date').value;
    const end = document.getElementById('order-end-date').value;
    
    if (!start && !end) {
        alert("Vui lòng chọn ít nhất một mốc thời gian!");
        return;
    }

    const filtered = ordersList.filter(order => {
        let isValid = true;
        if (start) isValid = isValid && (order.date >= start);
        if (end) isValid = isValid && (order.date <= end);
        return isValid;
    });
    
    renderOrdersManagement(filtered);
}

function resetOrderFilter() {
    document.getElementById('order-start-date').value = '';
    document.getElementById('order-end-date').value = '';
    renderOrdersManagement(ordersList);
}

function openOrderDetails(orderId) {
    const order = ordersList.find(o => o.id === orderId);
    if (!order) return;

    currentEditingOrderId = orderId;
    modalOverlay.classList.remove('hidden');
    orderDetailsModal.classList.remove('hidden');

    // Fill Data
    document.getElementById('ord-detail-id').innerText = order.id;
    document.getElementById('ord-detail-customer').innerText = order.customer;
    document.getElementById('ord-detail-phone').innerText = order.phone;
    document.getElementById('ord-detail-address').innerText = order.address;
    document.getElementById('ord-detail-date').innerText = order.date;
    document.getElementById('ord-detail-status').value = order.status;
    document.getElementById('ord-detail-total').innerText = formatCurrency(order.total);

    // Check permission to enable/disable status update
    const canEdit = checkPermission('orders', 'edit');
    const statusSelect = document.getElementById('ord-detail-status');
    const saveBtn = document.querySelector('#order-details-modal button[onclick="updateOrderStatus()"]');
    if (statusSelect) statusSelect.disabled = !canEdit;
    if (saveBtn) saveBtn.style.display = canEdit ? 'inline-block' : 'none';

    // Render Items
    const itemsBody = document.getElementById('ord-detail-items');
    itemsBody.innerHTML = '';
    order.items.forEach(item => {
        itemsBody.innerHTML += `
            <tr class="border-b border-gray-100 dark:border-gray-700">
                <td class="py-2">
                    <div class="flex items-center">
                        <img src="${resolveImgPath(item.image) || 'https://via.placeholder.com/50'}" class="w-12 h-12 object-cover rounded mr-3 border border-gray-200 dark:border-gray-600">
                        <div>
                            <div class="text-gray-800 dark:text-gray-300 font-medium">${item.name}</div>
                            <div class="text-xs text-gray-500">(${getTrans(item.color)})</div>
                        </div>
                    </div>
                </td>
                <td class="py-2 text-center text-gray-600 dark:text-gray-400">x${item.quantity}</td>
                <td class="py-2 text-right font-medium text-gray-800 dark:text-gray-200">${formatCurrency(item.price * item.quantity)}</td>
            </tr>
        `;
    });
}

function closeOrderDetailsModal() {
    modalOverlay.classList.add('hidden');
    orderDetailsModal.classList.add('hidden');
}

function updateOrderStatus() {
    const newStatus = document.getElementById('ord-detail-status').value;
    const order = ordersList.find(o => o.id === currentEditingOrderId);
    
    if (order) {
        openSecurityModal(() => {
            order.status = newStatus;
            
            // Cập nhật vào localStorage tương ứng
            // 1. Kiểm tra trong đơn hàng thực (shop_orders)
            let realOrders = JSON.parse(localStorage.getItem('shop_orders')) || [];
            let foundInReal = false;
            realOrders.forEach(o => {
                if (o.id === order.id) { o.status = newStatus; foundInReal = true; }
            });
            if (foundInReal) {
                localStorage.setItem('shop_orders', JSON.stringify(realOrders));
            } else {
                // 2. Nếu không có, cập nhật trong đơn hàng mẫu (shop_mock_orders)
                let mOrders = JSON.parse(localStorage.getItem('shop_mock_orders')) || defaultMockOrders;
                mOrders.forEach(o => { if (o.id === order.id) o.status = newStatus; });
                localStorage.setItem('shop_mock_orders', JSON.stringify(mOrders));
            }

            // --- Gửi thông báo cho User (Mới thêm) ---
            const statusKey = newStatus === 'pending' ? 'status_pending' : (newStatus === 'shipping' ? 'status_shipping' : 'status_delivered');
            const statusText = (typeof translations !== 'undefined' && translations[currentLang] && translations[currentLang][statusKey]) ? translations[currentLang][statusKey] : newStatus;
            
            const userNotif = {
                id: Date.now(),
                title: `Cập nhật đơn hàng ${order.id}`,
                desc: `Trạng thái đơn hàng đã được chuyển sang: ${statusText}`,
                time: new Date().toISOString(),
                read: false,
                target: 'orders'
            };
            let userNotifs = JSON.parse(localStorage.getItem('user_notifications')) || [];
            userNotifs.unshift(userNotif);
            localStorage.setItem('user_notifications', JSON.stringify(userNotifs));
            // -----------------------------------------

            alert(translations[currentLang].save_success || "Đã lưu thành công!");
            
            // Re-render UI
            renderOrdersManagement();
            renderDashboard();
            closeOrderDetailsModal();
        });
    }
}

// --- Top Selling Logic (Mới thêm) ---
function renderTopSelling() {
    const tbody = document.getElementById('top-selling-table-body');
    if (!tbody) return;
    tbody.innerHTML = '';

    // Tính toán thống kê từ danh sách đơn hàng (ordersList)
    const productStats = {};

    ordersList.forEach(order => {
        // Có thể thêm điều kiện lọc đơn hàng đã hủy nếu cần
        if (order.items) {
            order.items.forEach(item => {
                if (!productStats[item.id]) {
                    productStats[item.id] = {
                        id: item.id,
                        name: item.name,
                        image: item.image,
                        sold: 0,
                        revenue: 0
                    };
                }
                productStats[item.id].sold += item.quantity;
                productStats[item.id].revenue += item.quantity * item.price;
            });
        }
    });

    // Chuyển sang mảng và sắp xếp giảm dần theo số lượng bán
    const sortedStats = Object.values(productStats).sort((a, b) => b.sold - a.sold);

    sortedStats.forEach((item, index) => {
        const tr = document.createElement('tr');
        tr.className = 'hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors';
        
        // Style cho Top 3
        let rankClass = "bg-gray-100 text-gray-800 dark:bg-gray-600 dark:text-gray-200";
        if (index === 0) rankClass = "bg-yellow-100 text-yellow-800";
        if (index === 1) rankClass = "bg-gray-300 text-gray-800"; // Bạc
        if (index === 2) rankClass = "bg-orange-100 text-orange-800"; // Đồng

        tr.innerHTML = `
            <td class="px-6 py-4"><span class="${rankClass} py-1 px-3 rounded-full text-xs font-bold">#${index + 1}</span></td>
            <td class="px-6 py-4">
                <div class="flex items-center">
                    <img src="${resolveImgPath(item.image)}" class="h-10 w-10 object-cover rounded border border-gray-200 dark:border-gray-600 mr-3">
                    <span class="font-medium text-gray-800 dark:text-white truncate max-w-xs" title="${item.name}">${item.name}</span>
                </div>
            </td>
            <td class="px-6 py-4 text-center font-bold text-blue-600">${item.sold}</td>
            <td class="px-6 py-4 text-right font-medium text-gray-800 dark:text-gray-200">${formatCurrency(item.revenue)}</td>
        `;
        tbody.appendChild(tr);
    });
}

// --- Banner Management Logic (Mới thêm) ---
// Helper xử lý đường dẫn ảnh trong Admin (thêm ../ nếu là ảnh local từ thư mục img)
function resolveImgPath(path) {
    if (path && !path.startsWith('http') && !path.startsWith('data:') && !path.startsWith('../')) {
        return '../' + path;
    }
    return path;
}

const defaultBanners = [
    // Lưu ý: Dùng ../ để thoát ra khỏi thư mục admin, sau đó vào img -> banner
    { id: 1, image: '../img/banner/banner1.png', link: '#', position: 'top', active: true },
    { id: 2, image: '../img/banner/banner2.png', link: '#', position: 'slider', active: true }
];
let banners = JSON.parse(localStorage.getItem('shop_banners')) || defaultBanners;

const bannerModal = document.getElementById('banner-modal');
let currentBannerMode = 'add';
let editingBannerId = null;

function renderBanners(data = banners) {
    const tbody = document.getElementById('banner-table-body');
    if (!tbody) return;
    tbody.innerHTML = '';

    const canEdit = checkPermission('banners', 'edit');
    const canDelete = checkPermission('banners', 'delete');

    data.forEach(banner => {
        const statusClass = banner.active ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800';
        const statusText = banner.active ? 'Active' : 'Inactive';
        
        const tr = document.createElement('tr');
        tr.className = 'hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors';
        tr.innerHTML = `
            <td class="px-6 py-4 font-medium text-gray-900 dark:text-white">#${banner.id}</td>
            <td class="px-6 py-4">
                <img src="${resolveImgPath(banner.image)}" class="h-16 w-32 object-cover rounded border border-gray-200 dark:border-gray-600">
            </td>
            <td class="px-6 py-4 text-gray-500 dark:text-gray-300 capitalize">${banner.position}</td>
            <td class="px-6 py-4"><span class="${statusClass} py-1 px-2 rounded-full text-xs font-bold">${statusText}</span></td>
            <td class="px-6 py-4">
                ${canEdit ? `<button onclick="openBannerModal('edit', ${banner.id})" class="text-blue-500 hover:text-blue-700 mr-3"><i class="fa-solid fa-pen"></i></button>` : ''}
                ${canDelete ? `<button onclick="deleteBanner(${banner.id})" class="text-red-500 hover:text-red-700"><i class="fa-solid fa-trash"></i></button>` : ''}
            </td>
        `;
        tbody.appendChild(tr);
    });
}

function openBannerModal(mode, id = null) {
    currentBannerMode = mode;
    modalOverlay.classList.remove('hidden');
    bannerModal.classList.remove('hidden');
    
    const title = document.getElementById('banner-modal-title');
    const imgInput = document.getElementById('banner-img');
    const linkInput = document.getElementById('banner-link');
    const posSelect = document.getElementById('banner-position');
    const activeCheck = document.getElementById('banner-active');
    const preview = document.getElementById('banner-preview');

    if (mode === 'edit' && id) {
        title.innerText = translations[currentLang].update_banner || "Cập Nhật Banner";
        editingBannerId = id;
        const banner = banners.find(b => b.id === id);
        if (banner) {
            imgInput.value = banner.image;
            linkInput.value = banner.link;
            posSelect.value = banner.position;
            activeCheck.checked = banner.active;
            preview.src = resolveImgPath(banner.image);
        }
    } else {
        title.innerText = translations[currentLang].add_banner || "Thêm Banner Mới";
        editingBannerId = null;
        imgInput.value = "";
        linkInput.value = "";
        posSelect.value = "top";
        activeCheck.checked = true;
        preview.src = "https://via.placeholder.com/300x100?text=Banner+Preview";
    }
}

function closeBannerModal() {
    modalOverlay.classList.add('hidden');
    bannerModal.classList.add('hidden');
}

function updateBannerPreview() {
    const imgInput = document.getElementById('banner-img');
    const preview = document.getElementById('banner-preview');
    if (imgInput.value.trim() !== "") {
        preview.src = resolveImgPath(imgInput.value);
    } else {
        preview.src = "https://via.placeholder.com/300x100?text=Banner+Preview";
    }
}

// Giả lập upload file (chỉ lấy tên file để demo)
function handleBannerFileUpload(input) {
    if (input.files && input.files[0]) {
        const reader = new FileReader();
        reader.onload = function(e) {
            document.getElementById('banner-img').value = e.target.result; // Data URL
            document.getElementById('banner-preview').src = e.target.result;
        }
        reader.readAsDataURL(input.files[0]);
    }
}

function saveBanner() {
    const img = document.getElementById('banner-img').value;
    const link = document.getElementById('banner-link').value;
    const pos = document.getElementById('banner-position').value;
    const active = document.getElementById('banner-active').checked;

    if (!img) {
        alert("Vui lòng nhập link ảnh hoặc tải ảnh lên!");
        return;
    }

    const newBanner = {
        id: currentBannerMode === 'add' ? Date.now() : editingBannerId,
        image: img,
        link: link,
        position: pos,
        active: active
    };

    openSecurityModal(() => {
        if (currentBannerMode === 'add') {
            banners.push(newBanner);
        } else {
            const index = banners.findIndex(b => b.id === editingBannerId);
            if (index !== -1) banners[index] = newBanner;
        }

        localStorage.setItem('shop_banners', JSON.stringify(banners)); // Lưu
        alert(translations[currentLang].save_success || "Đã lưu thành công!");
        renderBanners();
        closeBannerModal();
    });
}

function deleteBanner(id) {
    openSecurityModal(() => {
        if (confirm(translations[currentLang].confirm_delete || "Bạn có chắc chắn muốn xóa?")) {
            banners = banners.filter(b => b.id !== id);
            localStorage.setItem('shop_banners', JSON.stringify(banners)); // Lưu
            renderBanners();
            alert(translations[currentLang].delete_success || "Đã xóa thành công!");
        }
    });
}

// --- Voucher Management Logic (Mới thêm) ---
const defaultVouchers = [
    { id: 1, code: 'SALE50', name: 'Giảm giá mùa hè', type: 'percent', value: 50, quantity: 100, used: 45, endDate: '2024-12-31', active: true, scope: 'public' },
    { id: 2, code: 'FREESHIP', name: 'Miễn phí vận chuyển', type: 'fixed', value: 30000, quantity: 50, used: 12, endDate: '2024-11-30', active: true, scope: 'public' }
];
let vouchers = JSON.parse(localStorage.getItem('shop_vouchers')) || defaultVouchers;

function renderVouchers(data = vouchers) {
    const tbody = document.getElementById('voucher-table-body');
    if (!tbody) return;
    tbody.innerHTML = '';

    // Lấy từ khóa dịch thuật
    const t_total = (translations[currentLang] && translations[currentLang].voucher_total) || 'Tổng';
    const t_used = (translations[currentLang] && translations[currentLang].voucher_used) || 'Đã dùng';
    const t_remain = (translations[currentLang] && translations[currentLang].voucher_remaining) || 'Còn lại';

    const canEdit = checkPermission('vouchers', 'edit');
    const canDelete = checkPermission('vouchers', 'delete');

    data.forEach(v => {
        const typeText = v.type === 'percent' ? '%' : (translations[currentLang].type_fixed || 'Fixed');
        const valueDisplay = v.type === 'percent' ? `${v.value}%` : formatCurrency(v.value);
        
        const used = v.used || 0;
        const remaining = Math.max(0, v.quantity - used);

        // Logic trạng thái mới (Check hết hạn & hết số lượng)
        let statusClass = 'bg-gray-100 text-gray-800';
        let statusText = (translations[currentLang] && translations[currentLang].v_inactive) || 'Inactive';

        const now = new Date();
        const endDate = new Date(v.endDate);
        endDate.setHours(23, 59, 59, 999); // Tính đến cuối ngày

        if (!v.active) {
            statusClass = 'bg-gray-100 text-gray-800';
            statusText = (translations[currentLang] && translations[currentLang].v_inactive) || 'Inactive';
        } else if (now > endDate) {
            statusClass = 'bg-red-100 text-red-800';
            statusText = (translations[currentLang] && translations[currentLang].v_expired) || 'Expired';
        } else if (remaining === 0) {
            statusClass = 'bg-orange-100 text-orange-800';
            statusText = (translations[currentLang] && translations[currentLang].v_out_of_stock) || 'Out of Stock';
        } else {
            statusClass = 'bg-green-100 text-green-800';
            statusText = (translations[currentLang] && translations[currentLang].v_active) || 'Active';
        }

        const tr = document.createElement('tr');
        tr.className = 'hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors';
        tr.innerHTML = `
            <td class="px-6 py-4 font-medium text-gray-900 dark:text-white">#${v.id}</td>
            <td class="px-6 py-4 font-bold text-blue-600">${v.code}</td>
            <td class="px-6 py-4 text-gray-700 dark:text-gray-300">${valueDisplay}</td>
            <td class="px-6 py-4">
                <div class="text-xs">
                    <div class="text-gray-500 dark:text-gray-400">${t_total}: <span class="font-medium text-gray-700 dark:text-gray-300">${v.quantity}</span></div>
                    <div class="text-green-600 dark:text-green-400">${t_used}: <span class="font-bold">${used}</span></div>
                    <div class="text-blue-600 dark:text-blue-400">${t_remain}: <span class="font-bold">${remaining}</span></div>
                </div>
            </td>
            <td class="px-6 py-4 text-gray-500 dark:text-gray-400 text-sm">${v.endDate}</td>
            <td class="px-6 py-4"><span class="${statusClass} py-1 px-2 rounded-full text-xs font-bold">${statusText}</span></td>
            <td class="px-6 py-4">
                ${canEdit ? `<button onclick="openNewVoucherModal('edit', ${v.id})" class="text-blue-500 hover:text-blue-700 mr-3"><i class="fa-solid fa-pen"></i></button>` : ''}
                ${canDelete ? `<button onclick="deleteVoucher(${v.id})" class="text-red-500 hover:text-red-700"><i class="fa-solid fa-trash"></i></button>` : ''}
            </td>
        `;
        tbody.appendChild(tr);
    });
}

const newVoucherModal = document.getElementById('new-voucher-modal');
let currentVoucherMode = 'add';
let editingVoucherId = null;

function openNewVoucherModal(mode, id = null) {
    currentVoucherMode = mode;
    modalOverlay.classList.remove('hidden');
    newVoucherModal.classList.remove('hidden');
    
    const title = document.getElementById('new-voucher-title');
    const codeInput = document.getElementById('new-voucher-code');
    const nameInput = document.getElementById('new-voucher-name');
    const typeSelect = document.getElementById('new-voucher-type');
    const valueInput = document.getElementById('new-voucher-value');
    const qtyInput = document.getElementById('new-voucher-qty');
    const dateInput = document.getElementById('new-voucher-date');

    if (mode === 'edit' && id) {
        title.innerText = translations[currentLang].update_voucher || "Cập Nhật Voucher";
        editingVoucherId = id;
        const v = vouchers.find(item => item.id === id);
        if (v) {
            codeInput.value = v.code;
            nameInput.value = v.name;
            typeSelect.value = v.type;
            valueInput.value = v.value;
            qtyInput.value = v.quantity;
            dateInput.value = v.endDate;
            setNewVoucherScope(v.scope || 'public');
        }
    } else {
        title.innerText = translations[currentLang].add_voucher || "Thêm Voucher Mới";
        editingVoucherId = null;
        codeInput.value = "";
        nameInput.value = "";
        typeSelect.value = "percent";
        valueInput.value = "";
        qtyInput.value = "";
        dateInput.value = "";
        setNewVoucherScope('public');
    }
}

function closeNewVoucherModal() {
    modalOverlay.classList.add('hidden');
    newVoucherModal.classList.add('hidden');
}

function setNewVoucherScope(scope) {
    document.getElementById('new-voucher-scope').value = scope;
    const publicBtn = document.getElementById('scope-public-btn');
    const privateBtn = document.getElementById('scope-private-btn');
    const desc = document.getElementById('new-voucher-scope-desc');

    if (scope === 'public') {
        publicBtn.className = "px-3 py-1 text-xs font-bold rounded-md bg-indigo-600 text-white shadow-sm transition-all";
        privateBtn.className = "px-3 py-1 text-xs font-bold rounded-md text-gray-500 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-500 transition-all";
        desc.innerHTML = '<i class="fa-solid fa-bell mr-1"></i> Voucher sẽ được gửi thông báo đến toàn bộ khách hàng.';
        desc.className = "text-xs text-indigo-600 dark:text-indigo-300";
    } else {
        publicBtn.className = "px-3 py-1 text-xs font-bold rounded-md text-gray-500 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-500 transition-all";
        privateBtn.className = "px-3 py-1 text-xs font-bold rounded-md bg-gray-600 text-white shadow-sm transition-all";
        desc.innerHTML = '<i class="fa-solid fa-eye-slash mr-1"></i> Voucher chỉ được lưu vào hệ thống, không gửi thông báo.';
        desc.className = "text-xs text-gray-500 dark:text-gray-400";
    }
}

function saveNewVoucher() {
    try {
        console.log("Bắt đầu lưu Voucher...");
        
        // 1. Lấy giá trị từ các ô input
        const codeInput = document.getElementById('new-voucher-code');
        const nameInput = document.getElementById('new-voucher-name');
        const typeInput = document.getElementById('new-voucher-type');
        const valueInput = document.getElementById('new-voucher-value');
        const qtyInput = document.getElementById('new-voucher-qty');
        const dateInput = document.getElementById('new-voucher-date');
        const scopeInput = document.getElementById('new-voucher-scope');

        if (!codeInput || !nameInput || !typeInput || !valueInput || !qtyInput || !dateInput) {
            alert("Lỗi hệ thống: Không tìm thấy ô nhập liệu HTML (ID sai).");
            return;
        }

        const newVoucher = {
            id: currentVoucherMode === 'add' ? Date.now() : editingVoucherId,
            code: codeInput.value.trim().toUpperCase(),
            name: nameInput.value.trim(),
            type: typeInput.value,
            value: Number(valueInput.value),
            quantity: Number(qtyInput.value),
            endDate: dateInput.value,
            scope: scopeInput ? scopeInput.value : 'public',
            active: true,
            used: 0 // Mặc định khi tạo mới
        };

        // 2. Kiểm tra dữ liệu (Validation)
        if (!newVoucher.code || !newVoucher.name || !newVoucher.endDate) {
            alert("Vui lòng nhập Mã, Tên và Ngày hết hạn!");
            return;
        }
        
        // Lưu ý: Nếu người dùng để trống Số lượng hoặc Giá trị, Number("") sẽ là 0 -> Cần cảnh báo
        if (valueInput.value === "" || newVoucher.value < 0) {
            alert("Vui lòng nhập Giá trị giảm giá hợp lệ!");
            return;
        }
        if (qtyInput.value === "" || newVoucher.quantity < 0) {
             alert("Vui lòng nhập Số lượng hợp lệ!");
             return;
        }

        console.log("Validation OK. Đang mở Security Modal...");

        // 3. Gọi Modal bảo mật
        openSecurityModal(() => {
            console.log("Mật khẩu đúng. Đang lưu...");
            if (currentVoucherMode === 'add') {
                vouchers.push(newVoucher);
                // Logic thông báo...
                if (newVoucher.scope === 'public') {
                     let userNotifs = JSON.parse(localStorage.getItem('user_notifications')) || [];
                     const discountText = newVoucher.type === 'percent' ? `${newVoucher.value}%` : formatCurrency(newVoucher.value);
                     userNotifs.unshift({
                        id: Date.now(),
                        title: `🎁 Voucher mới: ${newVoucher.code}`,
                        desc: `Nhập mã ${newVoucher.code} giảm ${discountText}. ${newVoucher.name}`,
                        time: new Date().toISOString(),
                        read: false,
                        target: 'voucher'
                    });
                    localStorage.setItem('user_notifications', JSON.stringify(userNotifs));
                }
            } else {
                const index = vouchers.findIndex(v => v.id === editingVoucherId);
                if (index !== -1) {
                    // Giữ lại số lượng đã dùng khi cập nhật
                    newVoucher.used = vouchers[index].used || 0;
                    vouchers[index] = newVoucher;
                }
            }

            localStorage.setItem('shop_vouchers', JSON.stringify(vouchers));
            alert("Đã lưu thành công!");
            renderVouchers();
            closeNewVoucherModal();
        });

    } catch (e) {
        console.error("LỖI JS:", e);
        alert("Có lỗi xảy ra: " + e.message);
    }
}

function deleteVoucher(id) {
    openSecurityModal(() => {
        if (confirm(translations[currentLang].confirm_delete || "Bạn có chắc chắn muốn xóa?")) {
            vouchers = vouchers.filter(v => v.id !== id);
            localStorage.setItem('shop_vouchers', JSON.stringify(vouchers));
            renderVouchers();
            alert(translations[currentLang].delete_success || "Đã xóa thành công!");
        }
    });
}

// --- User Management Logic (Mới thêm) ---
const defaultAccounts = [
    { id: 1, fullname: 'Nguyễn Văn A', email: 'nguyenvana@example.com', password: 'password123', phone: '0901234567', date: '2023-10-20' },
    { id: 2, fullname: 'Trần Thị B', email: 'tranthib@example.com', password: 'securepass', phone: '0912345678', date: '2023-10-21' },
    { id: 3, fullname: 'Lê Văn C', email: 'levanc@example.com', password: 'mypassword', phone: '0987654321', date: '2023-10-22' }
];
// Lấy danh sách tài khoản từ localStorage hoặc dùng dữ liệu mẫu
let userAccounts = JSON.parse(localStorage.getItem('shop_accounts')) || defaultAccounts;
// Lưu lại ngay để đồng bộ nếu chưa có
if (!localStorage.getItem('shop_accounts')) {
    localStorage.setItem('shop_accounts', JSON.stringify(userAccounts));
}

function renderUsers(data = null) {
    const tbody = document.getElementById('users-table-body');
    if (!tbody) return;
    tbody.innerHTML = '';

    let list = data;
    if (!list) {
        // Cập nhật lại danh sách từ localStorage để thấy tài khoản mới đăng ký
        userAccounts = JSON.parse(localStorage.getItem('shop_accounts')) || [];
        list = userAccounts;
    }

    // Lấy từ khóa dịch thuật
    const t_view = (typeof translations !== 'undefined' && translations[currentLang] && translations[currentLang].view_info) ? translations[currentLang].view_info : "Xem thông tin";

    // Helper ẩn thông tin (Masking)
    const maskEmail = (email) => {
        if (!email) return '';
        const [name, domain] = email.split('@');
        if (!name || !domain) return email;
        return name.substring(0, 3) + '***@' + domain;
    };
    const maskPhone = (phone) => {
        if (!phone) return '---';
        return phone.length > 6 ? phone.substring(0, 3) + '****' + phone.substring(phone.length - 3) : phone;
    };

    list.forEach(user => {
        const tr = document.createElement('tr');
        tr.className = 'hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors';
        tr.innerHTML = `
            <td class="px-6 py-4 font-medium text-gray-900 dark:text-white">#${user.id}</td>
            <td class="px-6 py-4 text-gray-700 dark:text-gray-300">
                <div class="font-medium text-gray-800 dark:text-white">${user.fullname}</div>
                <div class="text-xs text-gray-500">${maskEmail(user.email)}</div>
            </td>
            <td class="px-6 py-4 text-gray-500 dark:text-gray-400">${maskPhone(user.phone)}</td>
            <td class="px-6 py-4 text-gray-500 dark:text-gray-400 text-sm">${user.date || '---'}</td>
            <td class="px-6 py-4">
                <button onclick="viewUserDetail(${user.id})" class="text-blue-600 hover:text-blue-800 font-medium text-sm flex items-center bg-blue-50 dark:bg-blue-900/30 px-3 py-1.5 rounded-md transition-colors">
                    <i class="fa-solid fa-lock mr-2"></i> <span data-lang="view_info">${t_view}</span>
                </button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

function viewUserDetail(id) {
    openSecurityModal(() => {
        const user = userAccounts.find(u => u.id === id);
        if (user) {
            document.getElementById('detail-user-name').innerText = user.fullname;
            document.getElementById('detail-user-email').innerText = user.email;
            document.getElementById('detail-user-phone').innerText = user.phone || '---';
            document.getElementById('detail-user-password').innerText = user.password || '******';
            
            document.getElementById('modal-overlay').classList.remove('hidden');
            document.getElementById('user-details-modal').classList.remove('hidden');
        }
    });
}

function closeUserDetailModal() {
    document.getElementById('modal-overlay').classList.add('hidden');
    document.getElementById('user-details-modal').classList.add('hidden');
}

// --- Message Management Logic (Mới thêm) ---
let conversations = JSON.parse(localStorage.getItem('shop_conversations')) || [];
let currentChatId = null;

// --- Helper Dịch thuật (Mới thêm) ---
async function autoTranslate(text, targetLang) {
    if (!text) return "";
    try {
        const res = await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=Autodetect|${targetLang}`);
        const data = await res.json();
        return data.responseData.translatedText || text;
    } catch (e) { return text; }
}

function renderMessages() {
    const tbody = document.getElementById('messages-table-body');
    const badge = document.getElementById('msg-badge');
    if (!tbody) return;
    tbody.innerHTML = '';

    // Cập nhật lại dữ liệu từ localStorage để đảm bảo realtime
    conversations = JSON.parse(localStorage.getItem('shop_conversations')) || [];

    // Đếm tin nhắn chưa đọc (unread > 0)
    const unreadCount = conversations.reduce((sum, c) => sum + (c.unread || 0), 0);
    if (badge) {
        badge.innerText = unreadCount;
        if (unreadCount > 0) badge.classList.remove('hidden');
        else badge.classList.add('hidden');
    }

    // Lấy từ khóa dịch thuật
    const t_new = (typeof translations !== 'undefined' && translations[currentLang] && translations[currentLang].msg_new) ? translations[currentLang].msg_new : "Mới";
    const t_seen = (typeof translations !== 'undefined' && translations[currentLang] && translations[currentLang].msg_seen) ? translations[currentLang].msg_seen : "Đã xem";
    const t_reply = (typeof translations !== 'undefined' && translations[currentLang] && translations[currentLang].action_reply) ? translations[currentLang].action_reply : "Trả lời";

    const canReply = checkPermission('messages', 'add') || checkPermission('messages', 'edit');

    conversations.forEach(conv => {
        const isUnread = conv.unread > 0;
        const rowClass = isUnread ? 'bg-blue-50 dark:bg-gray-700 font-semibold' : '';
        
        const tr = document.createElement('tr');
        tr.className = `hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors ${rowClass}`;
        tr.innerHTML = `
            <td class="px-6 py-4 text-gray-500 dark:text-gray-400">#${conv.id}</td>
            <td class="px-6 py-4">
                <div class="flex items-center">
                    <img src="${conv.avatar}" class="w-8 h-8 rounded-full mr-2">
                    <div>
                        <div class="text-gray-800 dark:text-white">${conv.user}</div>
                        <div class="text-xs text-gray-500">${conv.email || ''}</div>
                    </div>
                </div>
            </td>
            <td class="px-6 py-4 text-gray-600 dark:text-gray-300 truncate max-w-xs msg-preview-${conv.id}">${conv.lastMessage}</td>
            <td class="px-6 py-4 text-sm text-gray-500">${conv.time}</td>
            <td class="px-6 py-4">
                ${isUnread ? `<span class="bg-red-100 text-red-600 py-1 px-2 rounded-full text-xs font-bold">${t_new}</span>` : `<span class="bg-gray-100 text-gray-600 py-1 px-2 rounded-full text-xs font-bold">${t_seen}</span>`}
            </td>
            <td class="px-6 py-4">
                ${canReply ? `<button onclick="openReplyModal(${conv.id})" class="text-blue-600 hover:text-blue-800 font-medium text-sm"><i class="fa-solid fa-comment-dots mr-1"></i>${t_reply}</button>` : ''}
            </td>
        `;
        tbody.appendChild(tr);

        // Dịch tin nhắn cuối cùng
        const previewEl = tr.querySelector(`.msg-preview-${conv.id}`);
        if (previewEl) {
            autoTranslate(conv.lastMessage, currentLang).then(trans => previewEl.innerText = trans);
        }
    });
}

function openReplyModal(id) {
    currentChatId = id;
    const conv = conversations.find(c => c.id === id);
    if (!conv) return;

    // Đánh dấu đã đọc
    conv.unread = 0;
    localStorage.setItem('shop_conversations', JSON.stringify(conversations));
    renderMessages();

    document.getElementById('reply-username').innerText = conv.user;
    document.getElementById('reply-email').innerText = conv.email || '';
    document.getElementById('reply-avatar').src = conv.avatar;
    
    const chatHistory = document.getElementById('chat-history');
    chatHistory.innerHTML = '';

    conv.messages.forEach((msg, index) => {
        const isUser = msg.sender === 'user';
        const div = document.createElement('div');
        div.className = `flex ${isUser ? 'justify-start' : 'justify-end'}`;
        div.innerHTML = `
            <div class="max-w-[75%] px-4 py-2 rounded-lg text-sm ${isUser ? 'bg-white dark:bg-gray-700 text-gray-800 dark:text-white border border-gray-200 dark:border-gray-600' : 'bg-blue-600 text-white'}">
                <p id="chat-msg-${index}">${msg.text}</p>
                <p class="text-[10px] ${isUser ? 'text-gray-400' : 'text-blue-200'} mt-1 text-right">${msg.time}</p>
            </div>
        `;
        chatHistory.appendChild(div);

        // Dịch nội dung tin nhắn
        const msgEl = document.getElementById(`chat-msg-${index}`);
        if (msgEl) {
            autoTranslate(msg.text, currentLang).then(trans => msgEl.innerText = trans);
        }
    });

    document.getElementById('modal-overlay').classList.remove('hidden');
    document.getElementById('reply-modal').classList.remove('hidden');
    // Scroll to bottom
    setTimeout(() => chatHistory.scrollTop = chatHistory.scrollHeight, 100);
}

function closeReplyModal() {
    document.getElementById('modal-overlay').classList.add('hidden');
    document.getElementById('reply-modal').classList.add('hidden');
    currentChatId = null;
}

function sendAdminReply() {
    const input = document.getElementById('reply-input');
    const text = input.value.trim();
    if (!text || !currentChatId) return;

    const conv = conversations.find(c => c.id === currentChatId);
    if (conv) {
        const now = new Date();
        const timeString = now.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
        
        // Thêm tin nhắn vào hội thoại
        conv.messages.push({ sender: 'admin', text: text, time: timeString });
        const t_you = (typeof translations !== 'undefined' && translations[currentLang] && translations[currentLang].you_sender) ? translations[currentLang].you_sender : "Bạn";
        conv.lastMessage = `${t_you}: ${text}`;
        conv.time = timeString;
        
        // Lưu vào localStorage
        localStorage.setItem('shop_conversations', JSON.stringify(conversations));
        
        // Gửi thông báo cho User (qua localStorage)
        let userNotifs = JSON.parse(localStorage.getItem('user_notifications')) || [];
        userNotifs.unshift({
            id: Date.now(),
            title: "Tin nhắn mới từ Admin",
            desc: text,
            time: new Date().toISOString(),
            read: false,
            target: 'chat'
        });
        localStorage.setItem('user_notifications', JSON.stringify(userNotifs));

        // Cập nhật giao diện
        input.value = '';
        
        // Append tin nhắn mới vào khung chat ngay lập tức
        const chatHistory = document.getElementById('chat-history');
        const div = document.createElement('div');
        div.className = `flex justify-end`;
        div.innerHTML = `
            <div class="max-w-[75%] px-4 py-2 rounded-lg text-sm bg-blue-600 text-white">
                <p>${text}</p>
                <p class="text-[10px] text-blue-200 mt-1 text-right">${timeString}</p>
            </div>
        `;
        chatHistory.appendChild(div);
        chatHistory.scrollTop = chatHistory.scrollHeight;

        renderMessages(); // Cập nhật danh sách bên ngoài
    }
}

// --- News Management Logic (Mới thêm) ---
const defaultNews = [
    { 
        id: 1, 
        title: 'iPhone 15 Series chính thức ra mắt', 
        image: '../img/banner/banner1.png', 
        summary: 'Apple vừa công bố dòng iPhone 15 mới với cổng USB-C và khung viền Titan.', 
        content: 'Chi tiết về iPhone 15...', 
        date: '2023-09-13' 
    },
    { 
        id: 2, 
        title: 'Khuyến mãi mùa hè: Giảm đến 50%', 
        image: '../img/banner/banner2.png', 
        summary: 'Cơ hội sở hữu các sản phẩm công nghệ với giá cực hời trong tháng này.', 
        content: 'Chi tiết khuyến mãi...', 
        date: '2023-06-01' 
    }
];
let newsList = JSON.parse(localStorage.getItem('shop_news')) || defaultNews;
// Lưu ngay lần đầu để đồng bộ
if (!localStorage.getItem('shop_news')) {
    localStorage.setItem('shop_news', JSON.stringify(newsList));
}

const newsModal = document.getElementById('news-modal');
let currentNewsMode = 'add';
let editingNewsId = null;

function renderNews(data = newsList) {
    const tbody = document.getElementById('news-table-body');
    if (!tbody) return;
    tbody.innerHTML = '';

    const canEdit = checkPermission('news', 'edit');
    const canDelete = checkPermission('news', 'delete');

    data.forEach(item => {
        const tr = document.createElement('tr');
        tr.className = 'hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors';
        tr.innerHTML = `
            <td class="px-6 py-4 font-medium text-gray-900 dark:text-white">#${item.id}</td>
            <td class="px-6 py-4"><img src="${resolveImgPath(item.image)}" class="h-12 w-20 object-cover rounded border border-gray-200 dark:border-gray-600"></td>
            <td class="px-6 py-4 font-medium text-gray-800 dark:text-white">${item.title}</td>
            <td class="px-6 py-4 text-gray-500 dark:text-gray-400">${item.date}</td>
            <td class="px-6 py-4">
                ${canEdit ? `<button onclick="openNewsModal('edit', ${item.id})" class="text-blue-500 hover:text-blue-700 mr-3"><i class="fa-solid fa-pen"></i></button>` : ''}
                ${canDelete ? `<button onclick="deleteNews(${item.id})" class="text-red-500 hover:text-red-700"><i class="fa-solid fa-trash"></i></button>` : ''}
            </td>
        `;
        tbody.appendChild(tr);
    });
}

function openNewsModal(mode, id = null) {
    currentNewsMode = mode;
    modalOverlay.classList.remove('hidden');
    newsModal.classList.remove('hidden');
    const title = document.getElementById('news-modal-title');
    
    if (mode === 'edit' && id) {
        title.innerText = translations[currentLang].update_news || "Cập Nhật Tin Tức";
        editingNewsId = id;
        const item = newsList.find(n => n.id === id);
        if (item) {
            document.getElementById('news-title').value = item.title;
            document.getElementById('news-image').value = item.image;
            document.getElementById('news-summary').value = item.summary;
            document.getElementById('news-content').value = item.content;
        }
    } else {
        title.innerText = translations[currentLang].add_news || "Thêm Tin Tức Mới";
        editingNewsId = null;
        document.getElementById('news-title').value = "";
        document.getElementById('news-image').value = "";
        document.getElementById('news-summary').value = "";
        document.getElementById('news-content').value = "";
    }
}

function closeNewsModal() {
    modalOverlay.classList.add('hidden');
    newsModal.classList.add('hidden');
}

function saveNews() {
    const title = document.getElementById('news-title').value;
    const image = document.getElementById('news-image').value;
    const summary = document.getElementById('news-summary').value;
    const content = document.getElementById('news-content').value;

    if (!title || !summary) {
        alert("Vui lòng nhập tiêu đề và tóm tắt!");
        return;
    }

    const newItem = {
        id: currentNewsMode === 'add' ? Date.now() : editingNewsId,
        title, image, summary, content,
        date: currentNewsMode === 'add' ? new Date().toISOString().split('T')[0] : newsList.find(n => n.id === editingNewsId).date
    };

    openSecurityModal(() => {
        if (currentNewsMode === 'add') {
            newsList.unshift(newItem);
        } else {
            const index = newsList.findIndex(n => n.id === editingNewsId);
            if (index !== -1) newsList[index] = newItem;
        }
        localStorage.setItem('shop_news', JSON.stringify(newsList));
        renderNews();
        closeNewsModal();
        alert(translations[currentLang].save_success || "Đã lưu thành công!");
    });
}

function deleteNews(id) {
    openSecurityModal(() => {
        if (confirm(translations[currentLang].confirm_delete || "Bạn có chắc chắn muốn xóa?")) {
            newsList = newsList.filter(n => n.id !== id);
            localStorage.setItem('shop_news', JSON.stringify(newsList));
            renderNews();
            alert(translations[currentLang].delete_success || "Đã xóa thành công!");
        }
    });
}

// --- Flash Sale Management Logic ---
// KHAI BÁO CÁC BIẾN CÒN THIẾU Ở ĐÂY
const fsModal = document.getElementById('flash-sale-modal');
let currentFSMode = 'add';
let editingFSId = null;

// Dữ liệu mẫu cho Flash Sale
const defaultFlashSales = [
    { 
        id: 1, 
        name: 'Siêu Sale Giữa Tháng', 
        start: '2024-06-15T12:00', 
        end: '2024-06-15T14:00', 
        active: true, 
        products: [] 
    }
];
let flashSales = JSON.parse(localStorage.getItem('shop_flash_sales')) || defaultFlashSales;

function renderFlashSales(data = flashSales) {
    const tbody = document.getElementById('flash-sale-table-body');
    if (!tbody) return;
    tbody.innerHTML = '';

    const canEdit = checkPermission('flashsale', 'edit');
    const canDelete = checkPermission('flashsale', 'delete');

    data.forEach(fs => {
        const now = new Date();
        const start = new Date(fs.start);
        const end = new Date(fs.end);
        let statusClass = 'bg-gray-100 text-gray-800';
        let statusText = 'Inactive';

        if (!fs.active) {
            statusText = translations[currentLang].v_inactive || 'Inactive';
        } else if (now < start) {
            statusClass = 'bg-yellow-100 text-yellow-800';
            statusText = translations[currentLang].v_scheduled || 'Scheduled';
        } else if (now >= start && now <= end) {
            statusClass = 'bg-green-100 text-green-800';
            statusText = translations[currentLang].v_active || 'Active';
        } else {
            statusClass = 'bg-red-100 text-red-800';
            statusText = translations[currentLang].v_expired || 'Expired';
        }

        const tr = document.createElement('tr');
        tr.className = 'hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors';
        tr.innerHTML = `
            <td class="px-6 py-4 font-medium text-gray-900 dark:text-white">#${fs.id}</td>
            <td class="px-6 py-4 font-bold text-blue-600">${fs.name}</td>
            <td class="px-6 py-4 text-gray-700 dark:text-gray-300">${new Date(fs.start).toLocaleString()}</td>
            <td class="px-6 py-4 text-gray-700 dark:text-gray-300">${new Date(fs.end).toLocaleString()}</td>
            <td class="px-6 py-4"><span class="${statusClass} py-1 px-2 rounded-full text-xs font-bold">${statusText}</span></td>
            <td class="px-6 py-4">
                ${canEdit ? `<button onclick="openFlashSaleModal('edit', ${fs.id})" class="text-blue-500 hover:text-blue-700 mr-3"><i class="fa-solid fa-pen"></i></button>` : ''}
                ${canDelete ? `<button onclick="deleteFlashSale(${fs.id})" class="text-red-500 hover:text-red-700"><i class="fa-solid fa-trash"></i></button>` : ''}
            </td>
        `;
        tbody.appendChild(tr);
    });
}

function renderFSProductList(selectedProducts = []) {
    const container = document.getElementById('fs-product-list');
    if (!container) return;
    container.innerHTML = '';

    products.forEach(prod => {
        const selected = selectedProducts.find(p => p.id === prod.id);
        const isChecked = !!selected;
        
        // Lấy dữ liệu đã lưu hoặc mặc định
        const discountType = selected ? (selected.discountType || 'fixed') : 'fixed';
        const discountValue = selected ? (selected.discountValue || prod.price) : prod.price;
        const finalPrice = selected ? selected.salePrice : prod.price;

        const div = document.createElement('div');
        div.className = 'grid grid-cols-12 gap-2 px-4 py-3 items-center hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors';
        div.innerHTML = `
            <div class="col-span-1 text-center">
                <input type="checkbox" class="fs-prod-check w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500" value="${prod.id}" ${isChecked ? 'checked' : ''} onchange="toggleFSPriceInput(this)">
            </div>
            <div class="col-span-4 flex items-center overflow-hidden">
                <img src="${resolveImgPath(prod.image)}" class="w-8 h-8 rounded object-cover border border-gray-200 mr-2">
                <span class="text-sm font-medium text-gray-800 dark:text-white truncate" title="${prod.name}">${prod.name}</span>
            </div>
            <div class="col-span-2 text-sm text-gray-500 dark:text-gray-400 text-right">
                ${formatCurrency(prod.price)}
                <input type="hidden" id="fs-orig-price-${prod.id}" value="${prod.price}">
            </div>
            <div class="col-span-2">
                <select id="fs-type-${prod.id}" onchange="calculateFSFinalPrice(${prod.id})" class="w-full px-2 py-1 text-xs border border-gray-300 dark:border-gray-600 rounded focus:outline-none focus:ring-1 focus:ring-blue-500 dark:bg-gray-600 dark:text-white" ${isChecked ? '' : 'disabled'}>
                    <option value="fixed" ${discountType === 'fixed' ? 'selected' : ''} data-lang="fs_type_fixed">Giá bán</option>
                    <option value="percent" ${discountType === 'percent' ? 'selected' : ''} data-lang="fs_type_percent">Giảm %</option>
                    <option value="amount" ${discountType === 'amount' ? 'selected' : ''} data-lang="fs_type_amount">Giảm tiền</option>
                </select>
            </div>
            <div class="col-span-2">
                <input type="number" id="fs-value-${prod.id}" oninput="calculateFSFinalPrice(${prod.id})" class="w-full px-2 py-1 text-sm border border-gray-300 dark:border-gray-600 rounded focus:outline-none focus:ring-1 focus:ring-blue-500 dark:bg-gray-600 dark:text-white" value="${discountValue}" ${isChecked ? '' : 'disabled'}>
            </div>
            <div class="col-span-1 text-right text-sm font-bold text-blue-600 dark:text-blue-400 truncate" id="fs-final-${prod.id}">
                ${formatCurrency(finalPrice)}
            </div>
        `;
        container.appendChild(div);
    });
    
    // Cập nhật ngôn ngữ cho các option mới render
    if (typeof translations !== 'undefined' && translations[currentLang]) {
        const langData = translations[currentLang];
        container.querySelectorAll('[data-lang]').forEach(el => {
            const key = el.getAttribute('data-lang');
            if (langData[key]) el.innerText = langData[key];
        });
    }
}

function toggleFSPriceInput(checkbox) {
    const id = checkbox.value;
    const typeSelect = document.getElementById(`fs-type-${id}`);
    const valueInput = document.getElementById(`fs-value-${id}`);
    
    if (typeSelect && valueInput) {
        typeSelect.disabled = !checkbox.checked;
        valueInput.disabled = !checkbox.checked;
        
        if (checkbox.checked) {
            calculateFSFinalPrice(id);
        } else {
            // Reset về mặc định khi bỏ chọn
            typeSelect.value = 'fixed';
            const origPrice = document.getElementById(`fs-orig-price-${id}`).value;
            valueInput.value = origPrice;
            document.getElementById(`fs-final-${id}`).innerText = formatCurrency(origPrice);
        }
    }
}

function calculateFSFinalPrice(id) {
    const origPrice = parseFloat(document.getElementById(`fs-orig-price-${id}`).value);
    const type = document.getElementById(`fs-type-${id}`).value;
    const valueInput = document.getElementById(`fs-value-${id}`);
    let value = parseFloat(valueInput.value);
    
    if (isNaN(value) || value < 0) value = 0;

    let finalPrice = origPrice;

    if (type === 'fixed') {
        finalPrice = value;
    } else if (type === 'percent') {
        if (value > 100) value = 100; // Max 100%
        finalPrice = origPrice * (1 - value / 100);
    } else if (type === 'amount') {
        finalPrice = origPrice - value;
    }

    if (finalPrice < 0) finalPrice = 0;

    document.getElementById(`fs-final-${id}`).innerText = formatCurrency(finalPrice);
    return finalPrice;
}

function openFlashSaleModal(mode, id = null) {
    currentFSMode = mode;
    modalOverlay.classList.remove('hidden');
    fsModal.classList.remove('hidden');
    
    const title = document.getElementById('fs-modal-title');
    const nameInput = document.getElementById('fs-name');
    const startInput = document.getElementById('fs-start-date');
    const endInput = document.getElementById('fs-end-date');

    if (mode === 'edit' && id) {
        title.innerText = translations[currentLang].update_flash_sale || "Cập Nhật Flash Sale";
        editingFSId = id;
        const fs = flashSales.find(item => item.id === id);
        if (fs) {
            nameInput.value = fs.name;
            startInput.value = fs.start;
            endInput.value = fs.end;
            renderFSProductList(fs.products);
        }
    } else {
        title.innerText = translations[currentLang].add_flash_sale || "Thêm Flash Sale Mới";
        editingFSId = null;
        nameInput.value = "";
        startInput.value = "";
        endInput.value = "";
        renderFSProductList([]);
    }
}

function closeFlashSaleModal() {
    modalOverlay.classList.add('hidden');
    fsModal.classList.add('hidden');
}

function saveFlashSale() {
    const name = document.getElementById('fs-name').value.trim();
    const start = document.getElementById('fs-start-date').value;
    const end = document.getElementById('fs-end-date').value;

    if (!name || !start || !end) {
        alert(translations[currentLang].fill_all_fields || "Vui lòng điền đầy đủ thông tin!");
        return;
    }

    if (new Date(start) >= new Date(end)) {
        alert("Ngày kết thúc phải sau ngày bắt đầu!");
        return;
    }

    const selectedProducts = [];
    const checkboxes = document.querySelectorAll('.fs-prod-check:checked');
    checkboxes.forEach(cb => {
        const id = parseInt(cb.value);
        const origPrice = parseFloat(document.getElementById(`fs-orig-price-${id}`).value);
        const type = document.getElementById(`fs-type-${id}`).value;
        const value = parseFloat(document.getElementById(`fs-value-${id}`).value);
        
        // Tính lại giá cuối cùng để lưu
        let salePrice = origPrice;
        if (type === 'fixed') salePrice = value;
        else if (type === 'percent') salePrice = origPrice * (1 - value / 100);
        else if (type === 'amount') salePrice = origPrice - value;
        
        if (salePrice < 0) salePrice = 0;
        
        selectedProducts.push({
            id: id,
            originalPrice: origPrice,
            salePrice: salePrice,
            discountType: type,
            discountValue: value
        });
    });

    if (selectedProducts.length === 0) {
        alert("Vui lòng chọn ít nhất một sản phẩm cho sự kiện!");
        return;
    }

    const newFS = {
        id: currentFSMode === 'add' ? Date.now() : editingFSId,
        name, start, end,
        active: true,
        products: selectedProducts
    };

    openSecurityModal(() => {
        if (currentFSMode === 'add') {
            flashSales.push(newFS);
        } else {
            const index = flashSales.findIndex(f => f.id === editingFSId);
            if (index !== -1) flashSales[index] = newFS;
        }

        localStorage.setItem('shop_flash_sales', JSON.stringify(flashSales));
        alert(translations[currentLang].save_success || "Đã lưu thành công!");
        renderFlashSales();
        closeFlashSaleModal();
    });
}

function deleteFlashSale(id) {
    openSecurityModal(() => {
        if (confirm(translations[currentLang].confirm_delete || "Bạn có chắc chắn muốn xóa?")) {
            flashSales = flashSales.filter(f => f.id !== id);
            localStorage.setItem('shop_flash_sales', JSON.stringify(flashSales));
            renderFlashSales();
            alert(translations[currentLang].delete_success || "Đã xóa thành công!");
        }
    });
}

// --- Revenue Chart Logic (Mới thêm) ---
let revenueChartInstance = null;

function renderRevenueChart() {
    const ctx = document.getElementById('revenueChart');
    if (!ctx) return;

    // Lấy dữ liệu 7 ngày gần nhất
    const labels = [];
    const data = [];
    const now = new Date();
    
    for (let i = 6; i >= 0; i--) {
        const d = new Date(now);
        d.setDate(now.getDate() - i);
        const dateStr = d.toISOString().split('T')[0]; // YYYY-MM-DD
        // Format DD/MM cho label
        const labelStr = `${d.getDate()}/${d.getMonth() + 1}`;
        labels.push(labelStr);

        // Tính tổng tiền các đơn hàng trong ngày đó
        const dailyTotal = ordersList
            .filter(o => o.date && o.date.startsWith(dateStr))
            .reduce((sum, o) => sum + (Number(o.total) || 0), 0);
        data.push(dailyTotal);
    }

    // Cấu hình màu sắc theo theme
    const isDark = document.documentElement.classList.contains('dark');
    const textColor = isDark ? '#e5e7eb' : '#374151';
    const gridColor = isDark ? '#374151' : '#e5e7eb';

    if (revenueChartInstance) {
        revenueChartInstance.destroy();
    }

    revenueChartInstance = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [{
                label: (typeof translations !== 'undefined' && translations[currentLang]) ? translations[currentLang].revenue_today : 'Doanh thu',
                data: data,
                borderColor: '#3b82f6', // blue-500
                backgroundColor: 'rgba(59, 130, 246, 0.1)',
                borderWidth: 2,
                fill: true,
                tension: 0.4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    labels: { color: textColor }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: { color: gridColor },
                    ticks: { color: textColor, callback: function(value) { return value.toLocaleString(); } }
                },
                x: {
                    grid: { color: gridColor },
                    ticks: { color: textColor }
                }
            }
        }
    });
}

// --- Theme Toggle Logic (Mới thêm) ---
const themeToggleBtn = document.getElementById('theme-toggle');
const htmlElement = document.documentElement;

themeToggleBtn.addEventListener('click', () => {
    htmlElement.classList.toggle('dark');
    const icon = themeToggleBtn.querySelector('i');
    if (htmlElement.classList.contains('dark')) {
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
    } else {
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
    }
    renderRevenueChart(); // Vẽ lại biểu đồ để cập nhật màu chữ
});

// --- Language Dropdown Logic (Mới thêm) ---
const langBtn = document.getElementById('lang-btn');
const langDropdown = document.getElementById('lang-dropdown');

if (langBtn && langDropdown) {
    langBtn.addEventListener('click', (e) => {
        e.stopPropagation(); // Ngăn chặn sự kiện click lan ra ngoài
        langDropdown.classList.toggle('hidden');
    });

    document.addEventListener('click', (e) => {
        if (!langBtn.contains(e.target) && !langDropdown.contains(e.target)) {
            langDropdown.classList.add('hidden');
        }
    });
}

// Hàm render Dashboard để cập nhật tiền tệ và trạng thái
function renderDashboard() {
    // 0. Cập nhật dữ liệu mới nhất từ LocalStorage
    let localOrders = JSON.parse(localStorage.getItem('shop_orders')) || [];
    let mappedLocalOrders = localOrders.map(o => ({
        id: o.id,
        customer: o.customer ? o.customer.fullname : 'Khách vãng lai',
        phone: o.customer ? o.customer.phone : '',
        address: o.customer ? o.customer.address : '',
        date: o.date ? new Date(o.date).toISOString().split('T')[0] : new Date().toISOString().split('T')[0],
        items: o.items || [],
        total: o.total || 0,
        status: o.status || 'pending'
    }));
    // Cập nhật lại biến toàn cục ordersList để các hàm khác cũng dùng dữ liệu mới
    mockOrdersList = JSON.parse(localStorage.getItem('shop_mock_orders')) || defaultMockOrders;
    ordersList = [...mappedLocalOrders, ...mockOrdersList];

    // 1. Cập nhật Doanh thu hôm nay
    const now = new Date();
    // Lấy ngày hiện tại định dạng YYYY-MM-DD
    const today = now.toISOString().split('T')[0]; 
    
    const revenueToday = ordersList
        .filter(o => o.date && o.date.startsWith(today))
        .reduce((sum, o) => sum + (Number(o.total) || 0), 0);

    const revenueEl = document.getElementById('stat-revenue');
    if (revenueEl) {
        revenueEl.innerText = formatCurrency(revenueToday);
    }

    // 2. Cập nhật Đơn hàng mới (Pending)
    const pendingCount = ordersList.filter(o => o.status === 'pending').length;
    const ordersEl = document.getElementById('stat-orders');
    if (ordersEl) {
        ordersEl.innerText = pendingCount;
    }

    // 3. Cập nhật Sản phẩm (Inventory - Tổng số sản phẩm)
    const inventoryEl = document.getElementById('stat-inventory');
    if (inventoryEl) {
        // Cập nhật lại products từ localStorage
        products = JSON.parse(localStorage.getItem('shop_products')) || defaultProducts;
        inventoryEl.innerText = products.length;
    }

    // 4. Render Đơn hàng gần đây (Top 5 mới nhất)
    const recentBody = document.getElementById('recent-orders-body');
    if (recentBody) {
        recentBody.innerHTML = '';
        // Sắp xếp theo ngày mới nhất
        const sortedOrders = [...ordersList].sort((a, b) => new Date(b.date) - new Date(a.date));
        const recentOrders = sortedOrders.slice(0, 5);

        recentOrders.forEach(order => {
            let statusText = order.status;
            let statusClass = 'bg-gray-100 text-gray-800';
            
            if (typeof translations !== 'undefined' && translations[currentLang]) {
                const key = order.status === 'pending' ? 'status_pending' : (order.status === 'shipping' ? 'status_shipping' : 'status_delivered');
                statusText = translations[currentLang][key] || order.status;
            }

            if (order.status === 'pending') statusClass = 'bg-yellow-100 text-yellow-800';
            else if (order.status === 'shipping') statusClass = 'bg-blue-100 text-blue-800';
            else if (order.status === 'delivered') statusClass = 'bg-green-100 text-green-800';

            // Lấy danh sách tên sản phẩm
            const productNames = order.items && order.items.length > 0 
                ? order.items.map(i => i.name).join(', ') 
                : (typeof translations !== 'undefined' && translations[currentLang] ? translations[currentLang].items : 'Sản phẩm');

            const tr = document.createElement('tr');
            tr.className = 'hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors';
            tr.innerHTML = `
                <td class="px-6 py-4 font-medium text-gray-900 dark:text-white">${order.id}</td>
                <td class="px-6 py-4 text-gray-500 dark:text-gray-300">${order.customer}</td>
                <td class="px-6 py-4 text-gray-500 dark:text-gray-300 truncate max-w-[150px]" title="${productNames}">${productNames}</td>
                <td class="px-6 py-4 font-bold text-gray-800 dark:text-gray-200">${formatCurrency(order.total)}</td>
                <td class="px-6 py-4"><span class="${statusClass} py-1 px-2 rounded-full text-xs font-bold">${statusText}</span></td>
                <td class="px-6 py-4">
                    <button onclick="openOrderDetails('${order.id}')" class="text-blue-600 hover:text-blue-900 flex items-center text-sm font-medium">
                        <i class="fa-solid fa-eye"></i>
                    </button>
                </td>`;
            recentBody.appendChild(tr);
        });
    }

    // 5. Render Biểu đồ doanh thu
    renderRevenueChart();
}

// --- Multi-language Logic ---
// Biến currentLang đã được khai báo ở đầu file
function setLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('admin_language', lang);
    
    // Kiểm tra xem biến translations có tồn tại không (tránh lỗi nếu file languages.js chưa tải)
    if (typeof translations === 'undefined') return;

    const langData = translations[lang];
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

    // Dịch title (tooltip) cho các nút
    document.querySelectorAll('[data-lang-title]').forEach(el => {
        const key = el.getAttribute('data-lang-title');
        if (langData[key]) {
            el.title = langData[key];
        }
    });

    // Re-render tables to apply language changes (like currency)
    renderCategories(); // Cập nhật danh mục
    renderProducts();
    renderDashboard(); // Render lại dashboard để cập nhật tiền tệ và trạng thái
    renderOrdersManagement(); // Render lại bảng quản lý đơn hàng
    renderBanners(); // Render lại bảng banner
    renderVouchers(); // Render lại bảng voucher
    renderFlashSales(); // Render lại bảng flash sale
    renderMessages(); // Render lại bảng tin nhắn
    renderUsers(); // Render lại bảng người dùng
    renderNews(); // Render lại bảng tin tức
    renderPermissions(); // Render lại bảng phân quyền
    renderTopSelling(); // Render lại bảng top bán chạy
    if (currentChatId) openReplyModal(currentChatId); // Render lại modal chat nếu đang mở
    if (langDropdown) langDropdown.classList.add('hidden');
}

// Khởi chạy render lần đầu
renderCategories();
renderProducts();
renderDashboard();
renderOrdersManagement();
renderBanners();
renderVouchers();
renderFlashSales();
renderMessages();
renderUsers();
renderNews();
renderPermissions();
renderTopSelling();

// --- Admin Login Logic (Mới thêm) ---
function checkAdminLogin() {
    const adminSession = localStorage.getItem('current_admin_user');
    const loginModal = document.getElementById('admin-login-modal');
    const mainLayout = document.querySelector('.flex.h-screen.overflow-hidden');
    
    if (!adminSession) {
        if (mainLayout) mainLayout.classList.add('hidden');
        if (loginModal) {
            loginModal.classList.remove('hidden');
            // Nền đặc hoàn toàn
            loginModal.classList.remove('bg-opacity-90');
            loginModal.classList.add('bg-opacity-100');
        }
    } else {
        if (mainLayout) mainLayout.classList.remove('hidden');
        if (loginModal) loginModal.classList.add('hidden');
        // Update Admin Profile in Sidebar
        const admin = JSON.parse(adminSession);
        applyPermissions(); // Apply permissions on load
        const profileName = document.querySelector('.flex.items-center.space-x-2.cursor-pointer span');
        const profileImg = document.querySelector('.flex.items-center.space-x-2.cursor-pointer img');
        if (profileName) profileName.innerText = admin.name;
        if (profileImg) profileImg.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(admin.name)}&background=374151&color=fff`;
    }
}

function handleAdminLogin(e) {
    e.preventDefault();
    
    // Kiểm tra khóa tài khoản
    const lockUntil = parseInt(localStorage.getItem('admin_lock_until') || 0);
    if (Date.now() < lockUntil) {
        const diff = lockUntil - Date.now();
        const minutes = Math.floor(diff / 60000);
        const seconds = Math.floor((diff % 60000) / 1000);
        alert(`Tài khoản đang bị khóa tạm thời. Vui lòng thử lại sau ${minutes} phút ${seconds} giây.`);
        return;
    }

    const email = document.getElementById('admin-login-email').value;
    const pass = document.getElementById('admin-login-pass').value;
    
    const user = adminUsers.find(u => u.email === email && u.password === pass);
    
    if (user) {
        localStorage.setItem('current_admin_user', JSON.stringify(user));
        
        // Reset các biến theo dõi đăng nhập sai khi thành công
        localStorage.removeItem('admin_login_attempts');
        localStorage.removeItem('admin_lock_until');
        localStorage.removeItem('admin_lock_duration');

        document.getElementById('admin-login-modal').classList.add('hidden');
        applyPermissions(); // Apply permissions after login
        checkAdminLogin(); // Update UI
        alert("Đăng nhập thành công!");
    } else {
        // Xử lý đăng nhập sai
        let attempts = parseInt(localStorage.getItem('admin_login_attempts') || 0) + 1;
        localStorage.setItem('admin_login_attempts', attempts);

        if (attempts >= 3) {
            // Khóa tài khoản
            let duration = parseInt(localStorage.getItem('admin_lock_duration') || 60000); // Mặc định 1 phút
            const newLockUntil = Date.now() + duration;
            localStorage.setItem('admin_lock_until', newLockUntil);
            
            // Tính thời gian khóa cho lần tiếp theo (nhân đôi, tối đa 1 ngày)
            let nextDuration = duration * 2;
            const maxDuration = 24 * 60 * 60 * 1000; // 1 ngày
            if (nextDuration > maxDuration) nextDuration = maxDuration;
            localStorage.setItem('admin_lock_duration', nextDuration);
            
            localStorage.setItem('admin_login_attempts', 0); // Reset số lần thử để bắt đầu chu kỳ mới sau khi hết khóa
            
            alert(`Bạn đã nhập sai 3 lần. Tài khoản bị khóa trong ${duration / 60000} phút.`);
        } else {
            const remaining = 3 - attempts;
            alert(`Thông tin đăng nhập không đúng! Bạn còn ${remaining} lần thử.`);
        }
    }
}

function handleAdminLogout() {
    if(confirm("Bạn có chắc chắn muốn đăng xuất?")) {
        localStorage.removeItem('current_admin_user');
        window.location.href = '../index.html';
    }
}

// Kiểm tra đăng nhập ngay khi tải trang
checkAdminLogin();
// --- Admin Permissions Logic (Mới thêm) ---
const permModal = document.getElementById('permission-modal');
let currentPermMode = 'add';
let editingAdminId = null;

const permModules = [
    { key: 'products', label: 'Sản phẩm' },
    { key: 'orders', label: 'Đơn hàng' },
    { key: 'categories', label: 'Danh mục' },
    { key: 'banners', label: 'Banner' },
    { key: 'vouchers', label: 'Voucher' },
    { key: 'flashsale', label: 'Flash Sale' },
    { key: 'news', label: 'Tin tức' },
    { key: 'messages', label: 'Tin nhắn' },
    { key: 'users', label: 'Người dùng' }
];

function renderPermissions(data = adminUsers) {
    const tbody = document.getElementById('permissions-table-body');
    if (!tbody) return;
    tbody.innerHTML = '';

    // Lấy từ khóa dịch thuật
    const t_super = (typeof translations !== 'undefined' && translations[currentLang] && translations[currentLang].role_super_admin) ? translations[currentLang].role_super_admin : "Super Admin";
    const t_staff = (typeof translations !== 'undefined' && translations[currentLang] && translations[currentLang].role_staff) ? translations[currentLang].role_staff : "Nhân viên";
    const t_full = (typeof translations !== 'undefined' && translations[currentLang] && translations[currentLang].full_permission) ? translations[currentLang].full_permission : "Toàn quyền hệ thống";
    const t_rights = (typeof translations !== 'undefined' && translations[currentLang] && translations[currentLang].access_rights) ? translations[currentLang].access_rights : "quyền truy cập";

    data.forEach(user => {
        const roleBadge = user.isSuper 
            ? `<span class="bg-purple-100 text-purple-800 py-1 px-2 rounded-full text-xs font-bold">${t_super}</span>` 
            : `<span class="bg-blue-100 text-blue-800 py-1 px-2 rounded-full text-xs font-bold">${t_staff}</span>`;
        
        // Đếm số quyền
        let permCount = 0;
        if (user.permissions) {
            Object.values(user.permissions).forEach(p => {
                if(p.view) permCount++;
                if(p.add) permCount++;
                if(p.edit) permCount++;
                if(p.delete) permCount++;
            });
        }
        const permText = user.isSuper ? t_full : `${permCount} ${t_rights}`;

        const tr = document.createElement('tr');
        tr.className = 'hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors';
        tr.innerHTML = `
            <td class="px-6 py-4 font-medium text-gray-900 dark:text-white">#${user.id}</td>
            <td class="px-6 py-4 font-bold text-gray-800 dark:text-white">
                ${user.name} ${roleBadge}
            </td>
            <td class="px-6 py-4 text-gray-600 dark:text-gray-300">${user.email}</td>
            <td class="px-6 py-4 text-gray-500 dark:text-gray-400 text-sm">${permText}</td>
            <td class="px-6 py-4">
                <button onclick="editAdminUser(${user.id})" class="text-blue-500 hover:text-blue-700 mr-3"><i class="fa-solid fa-pen"></i></button>
                ${!user.isSuper ? `
                <button onclick="deleteAdminUser(${user.id})" class="text-red-500 hover:text-red-700"><i class="fa-solid fa-trash"></i></button>
                ` : ''}
            </td>
        `;
        tbody.appendChild(tr);
    });
}

function editAdminUser(id) {
    openSecurityModal(() => {
        openPermissionModal('edit', id);
    });
}

function openPermissionModal(mode, id = null) {
    currentPermMode = mode;
    modalOverlay.classList.remove('hidden');
    permModal.classList.remove('hidden');
    
    const title = document.getElementById('perm-modal-title');
    const nameInput = document.getElementById('perm-name');
    const emailInput = document.getElementById('perm-email');
    const passInput = document.getElementById('perm-password');
    const matrixBody = document.getElementById('perm-matrix-body');

    let userData = { permissions: {} };

    if (mode === 'edit' && id) {
        title.innerText = (typeof translations !== 'undefined' && translations[currentLang]) ? translations[currentLang].update_admin : "Cập nhật Nhân viên";
        editingAdminId = id;
        userData = adminUsers.find(u => u.id === id) || userData;
        nameInput.value = userData.name;
        emailInput.value = userData.email;
        passInput.value = userData.password;
    } else {
        title.innerText = (typeof translations !== 'undefined' && translations[currentLang]) ? translations[currentLang].add_admin : "Thêm Nhân viên";
        editingAdminId = null;
        nameInput.value = "";
        emailInput.value = "";
        passInput.value = "";
    }

    // Render Matrix Checkboxes
    matrixBody.innerHTML = '';
    permModules.forEach(mod => {
        const p = userData.permissions[mod.key] || { view: false, add: false, edit: false, delete: false };
        // Lấy tên module theo ngôn ngữ nếu có
        const modLabel = (typeof translations !== 'undefined' && translations[currentLang] && translations[currentLang][mod.key]) ? translations[currentLang][mod.key] : mod.label;

        matrixBody.innerHTML += `
            <tr class="hover:bg-gray-50 dark:hover:bg-gray-600">
                <td class="px-4 py-2 font-medium text-gray-700 dark:text-gray-200">${modLabel}</td>
                <td class="px-4 py-2 text-center"><input type="checkbox" class="perm-check w-4 h-4" data-mod="${mod.key}" data-act="view" ${p.view ? 'checked' : ''}></td>
                <td class="px-4 py-2 text-center"><input type="checkbox" class="perm-check w-4 h-4" data-mod="${mod.key}" data-act="add" ${p.add ? 'checked' : ''}></td>
                <td class="px-4 py-2 text-center"><input type="checkbox" class="perm-check w-4 h-4" data-mod="${mod.key}" data-act="edit" ${p.edit ? 'checked' : ''}></td>
                <td class="px-4 py-2 text-center"><input type="checkbox" class="perm-check w-4 h-4" data-mod="${mod.key}" data-act="delete" ${p.delete ? 'checked' : ''}></td>
            </tr>
        `;
    });
}

function closePermissionModal() {
    modalOverlay.classList.add('hidden');
    permModal.classList.add('hidden');
}

function saveAdminUser() {
    const name = document.getElementById('perm-name').value.trim();
    const email = document.getElementById('perm-email').value.trim();
    const password = document.getElementById('perm-password').value.trim();

    if (!name || !email || !password) {
        alert("Vui lòng điền đầy đủ thông tin!");
        return;
    }

    // Collect Permissions
    const permissions = {};
    permModules.forEach(mod => {
        permissions[mod.key] = {
            view: document.querySelector(`.perm-check[data-mod="${mod.key}"][data-act="view"]`).checked,
            add: document.querySelector(`.perm-check[data-mod="${mod.key}"][data-act="add"]`).checked,
            edit: document.querySelector(`.perm-check[data-mod="${mod.key}"][data-act="edit"]`).checked,
            delete: document.querySelector(`.perm-check[data-mod="${mod.key}"][data-act="delete"]`).checked
        };
    });

    // Giữ nguyên trạng thái Super Admin nếu đang sửa
    let isSuper = false;
    if (currentPermMode === 'edit' && editingAdminId) {
        const existingUser = adminUsers.find(u => u.id === editingAdminId);
        if (existingUser) isSuper = existingUser.isSuper;
    }

    const newUser = {
        id: currentPermMode === 'add' ? Date.now() : editingAdminId,
        name, email, password,
        isSuper: isSuper,
        permissions
    };

    openSecurityModal(() => {
        if (currentPermMode === 'add') {
            adminUsers.push(newUser);
        } else {
            const index = adminUsers.findIndex(u => u.id === editingAdminId);
            if (index !== -1) adminUsers[index] = newUser;
        }
        localStorage.setItem('shop_admin_users', JSON.stringify(adminUsers));
        alert(translations[currentLang].save_success || "Đã lưu thành công!");
        renderPermissions();
        closePermissionModal();
    });
}

function deleteAdminUser(id) {
    openSecurityModal(() => {
        if (confirm(translations[currentLang].confirm_delete || "Bạn có chắc chắn muốn xóa?")) {
            adminUsers = adminUsers.filter(u => u.id !== id);
            localStorage.setItem('shop_admin_users', JSON.stringify(adminUsers));
            renderPermissions();
            alert(translations[currentLang].delete_success || "Đã xóa thành công!");
        }
    });
}

// --- Refresh Data Logic (Mới thêm) ---
function refreshData() {
    // Hiệu ứng xoay icon
    const btnIcon = document.querySelector('button[onclick="refreshData()"] i');
    if(btnIcon) btnIcon.classList.add('fa-spin');

    // 1. Lấy lại toàn bộ dữ liệu từ localStorage
    adminUsers = JSON.parse(localStorage.getItem('shop_admin_users')) || defaultAdminUsers;
    categories = JSON.parse(localStorage.getItem('shop_categories')) || defaultCategories;
    products = JSON.parse(localStorage.getItem('shop_products')) || defaultProducts;
    
    // Cập nhật Orders
    let localOrders = JSON.parse(localStorage.getItem('shop_orders')) || [];
    let mappedLocalOrders = localOrders.map(o => ({
        id: o.id,
        customer: o.customer ? o.customer.fullname : 'Khách vãng lai',
        phone: o.customer ? o.customer.phone : '',
        address: o.customer ? o.customer.address : '',
        date: o.date ? new Date(o.date).toISOString().split('T')[0] : new Date().toISOString().split('T')[0],
        items: o.items || [],
        total: o.total || 0,
        status: o.status || 'pending'
    }));
    mockOrdersList = JSON.parse(localStorage.getItem('shop_mock_orders')) || defaultMockOrders;
    ordersList = [...mappedLocalOrders, ...mockOrdersList];

    banners = JSON.parse(localStorage.getItem('shop_banners')) || defaultBanners;
    vouchers = JSON.parse(localStorage.getItem('shop_vouchers')) || defaultVouchers;
    flashSales = JSON.parse(localStorage.getItem('shop_flash_sales')) || defaultFlashSales;
    newsList = JSON.parse(localStorage.getItem('shop_news')) || defaultNews;
    userAccounts = JSON.parse(localStorage.getItem('shop_accounts')) || defaultAccounts;
    conversations = JSON.parse(localStorage.getItem('shop_conversations')) || [];
    notificationsData = JSON.parse(localStorage.getItem('admin_notifications')) || defaultNotifications;
    websiteSettings = JSON.parse(localStorage.getItem('shop_settings')) || { name: 'Phone Shop', effect: '2d', shadow: false };

    // 2. Render lại toàn bộ giao diện
    renderDashboard();
    renderProducts();
    renderCategories();
    renderOrdersManagement();
    renderBanners();
    renderVouchers();
    renderFlashSales();
    renderNews();
    renderUsers();
    renderPermissions();
    renderMessages();
    renderNotifications();
    renderTopSelling();
    applySettings();

    // Tắt hiệu ứng xoay sau 500ms
    setTimeout(() => {
        if(btnIcon) btnIcon.classList.remove('fa-spin');
    }, 500);
}

// --- Security Modal Logic (Mới thêm) ---
function openSecurityModal(callback) {
    pendingSecurityCallback = callback;
    document.getElementById('security-modal').classList.remove('hidden');
    // Không ẩn modal-overlay chung vì có thể đang mở modal khác bên dưới
    document.getElementById('security-pass-input').value = '';
    setTimeout(() => document.getElementById('security-pass-input').focus(), 100);
}

function closeSecurityModal() {
    document.getElementById('security-modal').classList.add('hidden');
    pendingSecurityCallback = null;
}

function confirmSecurityAction() {
    try {
        console.log("Đang xác thực bảo mật...");
        const input = document.getElementById('security-pass-input').value;
        
        // 1. Lấy mật khẩu an toàn (Tránh lỗi nếu adminUsers bị null/undefined)
        let adminPass = 'admin123'; // Mật khẩu mặc định
        if (typeof adminUsers !== 'undefined' && Array.isArray(adminUsers)) {
             const superAdmin = adminUsers.find(u => u.isSuper);
             if (superAdmin && superAdmin.password) {
                 adminPass = superAdmin.password;
             }
        }

        // 2. So sánh mật khẩu
        if (input === adminPass) {
            console.log("Mật khẩu đúng. Đang thực thi tác vụ...");
            const callback = pendingSecurityCallback; // Lấy hàm callback đã lưu
            
            closeSecurityModal(); // Đóng modal trước
            
            if (typeof callback === 'function') {
                callback(); // Chạy lệnh lưu
            } else {
                console.warn("Lỗi: Không tìm thấy hành động tiếp theo (Callback is null).");
            }
        } else {
            // 3. Xử lý mật khẩu sai (Tránh lỗi nếu file ngôn ngữ chưa load)
            const errorMsg = (typeof translations !== 'undefined' && translations[currentLang] && translations[currentLang].wrong_password) 
                             ? translations[currentLang].wrong_password 
                             : 'Mật khẩu không đúng! (Mặc định: admin123)';
            alert(errorMsg);
        }
    } catch (e) {
        console.error("LỖI SYSTEM:", e);
        alert("Có lỗi xảy ra khi xác nhận: " + e.message);
    }
}

function handleSecurityEnter(e) {
    if (e.key === 'Enter') {
        confirmSecurityAction();
    }
}

function closeSettingsModal() {
    modalOverlay.classList.add('hidden');
    const settingsModal = document.getElementById('settings-modal');
    if (settingsModal) settingsModal.classList.add('hidden');
}

let websiteSettings = JSON.parse(localStorage.getItem('shop_settings')) || { name: 'Phone Shop', effect: '2d', shadow: false };

function saveSettings() {
    websiteSettings.name = document.getElementById('set-web-name').value;
    websiteSettings.effect = document.getElementById('set-web-effect').value;
    websiteSettings.shadow = document.getElementById('set-web-shadow').checked;

    localStorage.setItem('shop_settings', JSON.stringify(websiteSettings)); // Lưu
    applySettings();
    alert(translations[currentLang].save_success || "Đã lưu thành công!");
    closeSettingsModal();
}

function applySettings() {
    const logoText = document.getElementById('sidebar-logo-text');
    const previewText = document.getElementById('preview-logo-text');
    const displayWebName = document.getElementById('display-web-name');

    const updateElement = (el) => {
        if(!el) return;
        el.innerHTML = `<i class="fa-solid fa-mobile-screen-button mr-2"></i>${websiteSettings.name}`;
        
        // Reset classes
        el.classList.remove('text-3d', 'text-shadow-custom');
        
        if (websiteSettings.effect === '3d') {
            el.classList.add('text-3d');
        }
        if (websiteSettings.shadow) {
            el.classList.add('text-shadow-custom');
        }
    };

    updateElement(logoText);
    updateElement(previewText);
    
    if(displayWebName) displayWebName.innerText = websiteSettings.name;
}

// Init settings
applySettings();

// --- Notification Logic (Mới thêm) ---
const notifBtn = document.getElementById('notif-btn');
const notifDropdown = document.getElementById('notif-dropdown');
const notifCount = document.getElementById('notif-count');
const notifList = document.getElementById('notif-list');
const notifEmpty = document.getElementById('notif-empty');

// Dữ liệu mẫu ban đầu (nếu chưa có trong localStorage)
const defaultNotifications = [
    { id: 1, title: 'Đơn hàng mới #ORD-009', desc: 'Khách hàng Nguyễn Văn A vừa đặt hàng.', target: 'orders', time: '10:30', read: false },
    { id: 2, title: 'Tin nhắn mới', desc: 'Trần Thị B: Cảm ơn shop đã tư vấn...', target: 'messages', time: '09:15', read: false },
    { id: 3, title: 'Sản phẩm sắp hết hàng', desc: 'iPhone 15 Pro Max chỉ còn 2 sản phẩm.', target: 'products', time: 'Hôm qua', read: false },
    { id: 4, title: 'Hệ thống', desc: 'Cập nhật bảo mật thành công.', target: 'settings', time: 'Hôm qua', read: false }
];

// Lấy dữ liệu từ localStorage để đảm bảo trạng thái đã đọc được lưu lại
let notificationsData = JSON.parse(localStorage.getItem('admin_notifications'));
if (!notificationsData) {
    notificationsData = defaultNotifications;
    // Lưu ngay vào localStorage để đồng bộ với trang khách hàng
    localStorage.setItem('admin_notifications', JSON.stringify(notificationsData));
}

function saveNotifications() {
    localStorage.setItem('admin_notifications', JSON.stringify(notificationsData));
    renderNotifications();
}

function renderNotifications() {
    if (!notifList) return;
    
    // Chỉ lấy thông báo chưa đọc (read: false)
    const unreadNotifs = notificationsData.filter(n => !n.read);
    
    // Cập nhật badge số lượng
    if (unreadNotifs.length > 0) {
        notifCount.innerText = unreadNotifs.length;
        notifCount.classList.remove('hidden');
        notifEmpty.classList.add('hidden');
    } else {
        notifCount.classList.add('hidden');
        notifEmpty.classList.remove('hidden');
    }

    // Cập nhật Badge cho menu Đơn hàng ở Sidebar (Mới thêm)
    const orderBadge = document.getElementById('order-badge');
    if (orderBadge) {
        // Đếm số thông báo chưa đọc có target là 'orders'
        const unreadOrders = unreadNotifs.filter(n => n.target === 'orders').length;
        if (unreadOrders > 0) {
            orderBadge.innerText = unreadOrders;
            orderBadge.classList.remove('hidden');
            localStorage.setItem('orders_seen', 'false'); // Đánh dấu là chưa xem hết
        } else {
            orderBadge.classList.add('hidden');
        }
    }

    // Cập nhật Badge cho menu Tuyển dụng
    const cvBadge = document.getElementById('cv-badge');
    if (cvBadge) {
        const unreadCVs = unreadNotifs.filter(n => n.target === 'recruitment').length;
        if (unreadCVs > 0) {
            cvBadge.innerText = unreadCVs;
            cvBadge.classList.remove('hidden');
            localStorage.setItem('cv_seen', 'false');
        } else {
            cvBadge.classList.add('hidden');
        }
    }

    notifList.innerHTML = '';
    unreadNotifs.forEach(n => {
        const div = document.createElement('div');
        div.className = 'p-3 border-b border-gray-100 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-600 cursor-pointer transition-colors';
        div.onclick = () => handleNotificationClick(n.id, n.target);
        
        let iconClass = 'fa-bell text-blue-500';
        if(n.target === 'orders') iconClass = 'fa-cart-shopping text-green-500';
        if(n.target === 'messages') iconClass = 'fa-comment text-purple-500';
        if(n.target === 'products') iconClass = 'fa-box text-orange-500';
        if(n.target === 'settings') iconClass = 'fa-gear text-gray-500';
        if(n.target === 'recruitment') iconClass = 'fa-briefcase text-indigo-500';

        div.innerHTML = `
            <div class="flex items-start">
                <div class="flex-shrink-0 mt-1 mr-3"><i class="fa-solid ${iconClass}"></i></div>
                <div>
                    <p class="text-sm font-semibold text-gray-800 dark:text-white">${n.title}</p>
                    <p class="text-xs text-gray-500 dark:text-gray-300 mt-0.5 line-clamp-2">${n.desc}</p>
                    <p class="text-[10px] text-gray-400 mt-1">${n.timeLabel || n.time}</p>
                </div>
            </div>
        `;
        notifList.appendChild(div);
    });
}

function handleNotificationClick(id, targetId) {
    // 1. Đánh dấu đã đọc và lưu vào localStorage
    const notif = notificationsData.find(n => n.id === id);
    if (notif) {
        notif.read = true;
        saveNotifications();
    }

    // 2. Chuyển hướng đến mục quản lý tương ứng
    if (targetId) {
        const menuItem = document.querySelector(`.menu-item[data-target="${targetId}"]`);
        if (menuItem) {
            menuItem.click(); // Kích hoạt sự kiện click của menu để chuyển tab
        }
    }

    // 3. Đóng dropdown
    if(notifDropdown) notifDropdown.classList.add('hidden');
}

function markAllRead() {
    notificationsData.forEach(n => n.read = true);
    saveNotifications();
}

// --- Polling Fallback (Mới thêm) ---
// Kiểm tra dữ liệu mới mỗi 2 giây để đảm bảo Admin nhận được tin nhắn ngay cả khi sự kiện storage không nổ
// Event Listeners cho Notification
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

// Khởi tạo render thông báo
renderNotifications();

// Khởi tạo ngôn ngữ (Load từ localStorage và render lại toàn bộ)
setLanguage(currentLang);

// --- LOGIC CẬP NHẬT REALTIME (Sửa lỗi không nhận thông báo) ---

// 1. Lắng nghe sự kiện thay đổi từ localStorage (Khi tab khác gửi tin)
window.addEventListener('storage', (e) => {
    // Nếu có thông báo mới (Cho cái Chuông)
    if (e.key === 'admin_notifications') {
        try {
            const newData = JSON.parse(e.newValue);
            if (newData) {
                notificationsData = newData;
                renderNotifications();
            }
        } catch (err) { console.error(err); }
    }
    
    // Nếu có tin nhắn mới (Cho mục Tin nhắn)
    if (e.key === 'shop_conversations') {
        try {
            const newData = JSON.parse(e.newValue);
            if (newData) {
                conversations = newData;
                renderMessages();
            }
        } catch (err) { console.error(err); }
    }
});

// 2. Chế độ Polling (Tự động kiểm tra mỗi 2 giây)
// Giúp cập nhật ngay cả khi sự kiện 'storage' bị trình duyệt chặn hoặc không ổn định
setInterval(() => {
    // Kiểm tra Tin nhắn mới
    const currentConvs = localStorage.getItem('shop_conversations');
    if (currentConvs) {
        const parsedConvs = JSON.parse(currentConvs);
        // So sánh đơn giản độ dài hoặc nội dung để xem có gì mới không
        if (JSON.stringify(parsedConvs) !== JSON.stringify(conversations)) {
            conversations = parsedConvs;
            renderMessages();
        }
    }

    // Kiểm tra Thông báo mới (Chuông)
    const currentNotifs = localStorage.getItem('admin_notifications');
    if (currentNotifs) {
        const parsedNotifs = JSON.parse(currentNotifs);
        if (JSON.stringify(parsedNotifs) !== JSON.stringify(notificationsData)) {
            notificationsData = parsedNotifs;
            renderNotifications();
        }
    }

    // [Mới] Kiểm tra cập nhật quyền hạn liên tục
    applyPermissions();
}, 2000);

// Hàm tiện ích để reset dữ liệu sản phẩm (Chạy từ Console: resetProductData())
window.resetProductData = function() {
    if(confirm("Bạn có chắc chắn muốn khôi phục danh sách sản phẩm về mặc định (10 sản phẩm)? Dữ liệu cũ sẽ bị xóa.")) {
        localStorage.removeItem('shop_products');
        alert("Đã khôi phục dữ liệu thành công! Trang sẽ tải lại.");
        location.reload();
    }
};

// --- Admin Search Logic (Mới thêm) ---
const adminSearchInput = document.getElementById('admin-search-input');
if (adminSearchInput) {
    // [Mới] Khôi phục từ khóa tìm kiếm khi tải lại trang
    const savedSearch = localStorage.getItem('admin_search_query');
    if (savedSearch) {
        adminSearchInput.value = savedSearch;
        // Đợi tab load xong rồi mới trigger tìm kiếm
        setTimeout(() => {
            adminSearchInput.dispatchEvent(new Event('input'));
        }, 100);
    }

    adminSearchInput.addEventListener('input', (e) => {
        const keyword = e.target.value.toLowerCase();
        localStorage.setItem('admin_search_query', keyword); // [Mới] Lưu từ khóa

        const activeSection = document.querySelector('.content-section:not(.hidden)');
        if (!activeSection) return;

        switch (activeSection.id) {
            case 'products':
                const filteredProducts = products.filter(p => 
                    p.name.toLowerCase().includes(keyword) || 
                    (p.brand && p.brand.toLowerCase().includes(keyword)) ||
                    (p.category && p.category.toLowerCase().includes(keyword))
                );
                renderProducts(filteredProducts);
                break;
            case 'categories':
                const filteredCats = categories.filter(c => 
                    c.name.toLowerCase().includes(keyword) ||
                    c.children.some(child => child.name.toLowerCase().includes(keyword))
                );
                renderCategories(filteredCats);
                break;
            case 'orders':
                const filteredOrders = ordersList.filter(o => 
                    o.id.toLowerCase().includes(keyword) ||
                    o.customer.toLowerCase().includes(keyword) ||
                    o.phone.includes(keyword)
                );
                renderOrdersManagement(filteredOrders);
                break;
            case 'users':
                // Ensure userAccounts is up to date
                let currentUsers = JSON.parse(localStorage.getItem('shop_accounts')) || [];
                const filteredUsers = currentUsers.filter(u => 
                    u.fullname.toLowerCase().includes(keyword) ||
                    u.email.toLowerCase().includes(keyword) ||
                    (u.phone && u.phone.includes(keyword))
                );
                renderUsers(filteredUsers);
                break;
            case 'banners':
                const filteredBanners = banners.filter(b => 
                    b.position.toLowerCase().includes(keyword) ||
                    (b.link && b.link.toLowerCase().includes(keyword))
                );
                renderBanners(filteredBanners);
                break;
            case 'vouchers':
                const filteredVouchers = vouchers.filter(v => 
                    v.code.toLowerCase().includes(keyword) ||
                    v.name.toLowerCase().includes(keyword)
                );
                renderVouchers(filteredVouchers);
                break;
            case 'flash-sale':
                const filteredFS = flashSales.filter(fs => 
                    fs.name.toLowerCase().includes(keyword)
                );
                renderFlashSales(filteredFS);
                break;
            case 'news':
                const filteredNews = newsList.filter(n => 
                    n.title.toLowerCase().includes(keyword) ||
                    n.summary.toLowerCase().includes(keyword)
                );
                renderNews(filteredNews);
                break;
            case 'permissions':
                const filteredAdmins = adminUsers.filter(u => 
                    u.name.toLowerCase().includes(keyword) ||
                    u.email.toLowerCase().includes(keyword)
                );
                renderPermissions(filteredAdmins);
                break;
        }
    });
}
