document.addEventListener('DOMContentLoaded', () => {
    // Theme Toggle Logic
    const themeToggleBtn = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;
    
    if (localStorage.getItem('shop_theme') === 'dark') {
        htmlElement.classList.add('dark');
        if(themeToggleBtn) themeToggleBtn.querySelector('i').classList.replace('fa-moon', 'fa-sun');
    }

    if(themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            htmlElement.classList.toggle('dark');
            const isDark = htmlElement.classList.contains('dark');
            localStorage.setItem('shop_theme', isDark ? 'dark' : 'light');
            themeToggleBtn.querySelector('i').classList.toggle('fa-moon');
            themeToggleBtn.querySelector('i').classList.toggle('fa-sun');
        });
    }
});

// Helper xử lý đường dẫn ảnh (Fix lỗi hiển thị)
function resolveImgPath(path) {
    if (!path) return 'https://via.placeholder.com/50';
    // Nếu là link tuyệt đối (http) hoặc base64 (data:) thì giữ nguyên
    if (path.startsWith('http') || path.startsWith('data:')) return path;
    // Nếu đã có ../ thì giữ nguyên
    if (path.startsWith('../')) return path;
    // Nếu là đường dẫn từ root (img/...) -> thêm ../ để thoát khỏi thư mục html/
    return '../' + path;
}

// Định dạng tiền tệ
function formatCurrency(amount) {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }).format(amount);
}

function viewOrder() {
    const orders = JSON.parse(localStorage.getItem('shop_orders')) || [];
    if (orders.length === 0) {
        alert("Không tìm thấy đơn hàng nào!");
        return;
    }

    // Lấy đơn hàng mới nhất (Sắp xếp theo ngày giảm dần)
    orders.sort((a, b) => new Date(b.date) - new Date(a.date));
    const order = orders[0];

    if (!order) return;

    const modal = document.getElementById('order-modal');
    modal.classList.remove('hidden');

    // Fill Data
    document.getElementById('modal-order-id').innerText = order.id;
    document.getElementById('modal-order-date').innerText = new Date(order.date).toLocaleString();
    document.getElementById('modal-order-status').innerText = order.status || 'Pending';
    document.getElementById('modal-order-payment').innerText = order.paymentMethod || 'COD';
    
    if (order.customer) {
        document.getElementById('modal-customer-name').innerText = order.customer.fullname;
        document.getElementById('modal-customer-phone').innerText = order.customer.phone;
        document.getElementById('modal-customer-address').innerText = order.customer.address;
    }

    const itemsContainer = document.getElementById('modal-order-items');
    itemsContainer.innerHTML = '';
    
    if (order.items) {
        order.items.forEach(item => {
            itemsContainer.innerHTML += `
                <div class="flex items-center justify-between border-b border-gray-100 dark:border-gray-700 py-2 last:border-0">
                    <div class="flex items-center">
                        <img src="${resolveImgPath(item.image)}" class="w-12 h-12 object-cover rounded border border-gray-200 dark:border-gray-600 mr-3">
                        <div>
                            <p class="text-sm font-medium text-gray-800 dark:text-white">${item.name}</p>
                            <p class="text-xs text-gray-500 dark:text-gray-400">${item.color || 'Mặc định'} x${item.quantity}</p>
                        </div>
                    </div>
                    <span class="text-sm font-medium text-gray-800 dark:text-white">${formatCurrency(item.price * item.quantity)}</span>
                </div>
            `;
        });
    }

    document.getElementById('modal-order-total').innerText = formatCurrency(order.total);
}

function closeOrderModal() {
    document.getElementById('order-modal').classList.add('hidden');
}