document.addEventListener('DOMContentLoaded', () => {
    renderNewsPage();

    // Lắng nghe sự kiện thay đổi từ Admin để cập nhật realtime
    window.addEventListener('storage', (e) => {
        if (e.key === 'shop_news') {
            renderNewsPage();
        }
    });
});

function resolveImgPath(path) {
    if (!path) return 'https://via.placeholder.com/400x250?text=No+Image';
    if (path.startsWith('http') || path.startsWith('data:')) return path;
    // Xử lý đường dẫn tương đối từ thư mục html/
    if (path.startsWith('../')) return path; 
    return '../' + path;
}

function renderNewsPage() {
    const container = document.getElementById('news-grid');
    if (!container) return;

    const defaultNews = [
        { id: 1, title: 'iPhone 15 ra mắt', image: '../img/banner/banner1.png', summary: 'Apple vừa công bố dòng iPhone 15 mới...', date: '2023-09-13' }
    ];
    const newsList = JSON.parse(localStorage.getItem('shop_news')) || defaultNews;

    if (newsList.length === 0) {
        container.innerHTML = '<div class="col-span-full text-center text-gray-500 py-10">Chưa có tin tức nào.</div>';
        return;
    }

    container.innerHTML = '';
    newsList.forEach(item => {
        const div = document.createElement('div');
        div.className = 'bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow border border-gray-100 dark:border-gray-700 flex flex-col';
        div.innerHTML = `
            <div class="h-48 overflow-hidden">
                <img src="${resolveImgPath(item.image)}" alt="${item.title}" class="w-full h-full object-cover transition-transform duration-500 hover:scale-110">
            </div>
            <div class="p-5 flex-1 flex flex-col">
                <div class="text-xs text-gray-400 mb-2"><i class="fa-regular fa-calendar mr-1"></i> ${item.date}</div>
                <h3 class="text-xl font-bold text-gray-800 dark:text-white mb-2 line-clamp-2 hover:text-blue-600 transition-colors cursor-pointer">${item.title}</h3>
                <p class="text-gray-600 dark:text-gray-300 text-sm line-clamp-3 mb-4 flex-1">${item.summary}</p>
                <button class="text-blue-600 dark:text-blue-400 font-medium text-sm hover:underline self-start mt-auto">
                    Đọc tiếp <i class="fa-solid fa-arrow-right ml-1"></i>
                </button>
            </div>
        `;
        container.appendChild(div);
    });
}