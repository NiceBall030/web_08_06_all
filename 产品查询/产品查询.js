document// 文件名: 产品查询.js (已升级，支持分类筛选和自动滚动)
document.addEventListener("DOMContentLoaded", function () {

    // --- 状态管理 ---
    let currentPage = 1;
    let currentQuery = '';

    // --- 获取 DOM 元素 ---
    const mainContent = document.querySelector('.main-content'); // 获取主内容区，用于滚动
    const productGrid = document.getElementById('product-grid');
    const paginationControls = document.getElementById('pagination-controls');
    const searchForm = document.getElementById('search-form');
    const searchInput = document.getElementById('search-input');
    const categoryList = document.getElementById('category-list'); // 获取分类列表

    /**
     * 主函数：从后端获取数据、渲染并滚动页面
     * @param {number} page - 要请求的页码
     * @param {string} query - 搜索或分类的关键词
     */
    async function fetchAndRenderProducts(page, query) {
        try {
            // const response = await fetch(`http://localhost:3000/api/data3?page=${page}&limit=12&q=${query}`);

            // const response = await fetch(`http://100.68.153.175:3000/api/data3?page=${page}&limit=12&q=${query}`);

            const response = await fetch(`http://100.68.153.175:3000/api/data3?page=${page}&limit=12&q=${encodeURIComponent(query)}`);

            // const response = await fetch(`/api/data3?page=${page}&limit=12&q=${query}`);

            // const response = await fetch(`/api/data3?page=${page}&limit=12&q=${encodeURIComponent(query)}`);

            if (!response.ok) throw new Error(`网络响应错误: ${response.statusText}`);

            const { data, totalPages, currentPage: pageFromServer } = await response.json();
            currentPage = pageFromServer;

            renderProducts(data);
            renderPagination(totalPages, currentPage);

            // 【需求 2 实现】: 每次成功加载数据后，平滑滚动到内容区顶部
            mainContent.scrollIntoView({ behavior: 'smooth' });

        } catch (error) {
            console.error('获取产品数据失败:', error);
            productGrid.innerHTML = `<p style="color: red; grid-column: 1 / -1;">加载产品失败。请确保后端服务已启动。</p>`;
        }
    }

    /**
     * 渲染产品卡片 (这部分代码保持不变)
     */
    function renderProducts(products) {
        productGrid.innerHTML = '';
        if (products.length === 0) {
            productGrid.innerHTML = `<p style="grid-column: 1 / -1; text-align: center; padding: 40px;">没有找到符合条件的产品。</p>`;
            return;
        }
        products.forEach(product => {
            const card = document.createElement('div');
            card.className = 'product-card';
            // const imageUrl = "https://via.placeholder.com/250/7B848F/FFFFFF?text=Product"; // 使用一个更清晰的占位图
            const imageUrl = product.图片 || "https://via.placeholder.com/250/FFFFFF/000000?text=No+Image";
            const partCode = product.零件 || 'N/A'; // 使用 "零件" 字段

            card.innerHTML = `
                <div class="product-image">
                    <img src="${imageUrl}" alt="${product.品名}" onerror="this.onerror=null;this.src='https://via.placeholder.com/250/FF0000/FFFFFF?text=Load+Error';">
                </div>
                <div class="product-info">
                    <p class="product-title">${product.品名 || '无标题'}</p>
                    <p class="product-price">SIZE:${product.型号 || '未知'}</p>
                    <p class="product-moq">编码: ${product.零件编码 || 'N/A'}</p>
                    <p class="product-part">数量: ${product.数量 || 'N/A'}</p>
                </div>
                <button class="chat-button">Chat now</button>
            `;
            productGrid.appendChild(card);
        });
    }

    /**
     * 渲染分页控件 (这部分代码保持不变)
     */
    function renderPagination(totalPages, currentPage) {
        paginationControls.innerHTML = '';
        if (totalPages <= 1) return;

        const prevButton = document.createElement('button');
        prevButton.className = 'pagination-button';
        prevButton.textContent = '上一页';
        prevButton.disabled = currentPage === 1;
        prevButton.addEventListener('click', () => {
            fetchAndRenderProducts(currentPage - 1, currentQuery);
        });

        const nextButton = document.createElement('button');
        nextButton.className = 'pagination-button';
        nextButton.textContent = '下一页';
        nextButton.disabled = currentPage === totalPages;
        nextButton.addEventListener('click', () => {
            fetchAndRenderProducts(currentPage + 1, currentQuery);
        });

        const pageInfo = document.createElement('span');
        pageInfo.className = 'page-info';
        pageInfo.textContent = `第 ${currentPage} / ${totalPages} 页`;

        paginationControls.appendChild(prevButton);
        paginationControls.appendChild(pageInfo);
        paginationControls.appendChild(nextButton);
    }

    // --- 事件监听 ---

    // 搜索表单的提交事件
    searchForm.addEventListener('submit', (event) => {
        event.preventDefault();
        const newQuery = searchInput.value.trim();
        currentQuery = newQuery;

        // 当用户手动搜索时，清除左侧分类的选中状态
        const currentActive = categoryList.querySelector('a.active');
        if (currentActive) {
            currentActive.classList.remove('active');
        }
        // 如果搜索框为空，则让“全部产品”高亮
        if (currentQuery === '') {
            categoryList.querySelector('a[data-category=""]').classList.add('active');
        }

        fetchAndRenderProducts(1, currentQuery);
    });

    // 【需求 1 实现】: 分类列表的点击事件
    categoryList.addEventListener('click', (event) => {
        // 确保是点在 <a> 标签上
        if (event.target.tagName === 'A') {
            event.preventDefault();

            // 更新高亮状态
            const currentActive = categoryList.querySelector('a.active');
            if (currentActive) {
                currentActive.classList.remove('active');
            }
            event.target.classList.add('active');

            // 从 data-category 获取分类名作为搜索词
            const categoryQuery = event.target.dataset.category;

            // 更新搜索框和全局搜索词
            searchInput.value = categoryQuery;
            currentQuery = categoryQuery;

            // 从第一页开始，执行“搜索”
            fetchAndRenderProducts(1, currentQuery);
        }
    });

    // --- 页面初始化 ---
    fetchAndRenderProducts(currentPage, currentQuery);

    const navbar = document.getElementById('navbar');
    const sentinel = document.getElementById('sentinel');

    // 2. 创建一个 Intersection Observer 实例
    // 当哨兵元素(sentinel)离开视口时，回调函数将被触发
    const observer = new IntersectionObserver(entries => {
        // entries 是一个数组，包含了所有被观察的目标
        // 我们这里只观察一个，所以是 entries[0]
        const entry = entries[0];

        // 3. 判断哨兵元素是否还在视口内
        // isIntersecting 为 false 意味着哨兵已经滚动到屏幕上方看不见的位置了
        // 这也同时意味着导航栏已经 "stuck" 在顶部了
        if (!entry.isIntersecting) {
            // 为导航栏添加 'navbar-scrolled' 类
            navbar.classList.add('navbar-scrolled');
        } else {
            // 否则，移除该类，恢复透明背景
            navbar.classList.remove('navbar-scrolled');
        }
    }, {
        // rootMargin: '-1px' 确保在哨兵元素完全离开视口时才触发
        // threshold: [0] 表示当目标元素 0% 可见时触发
        threshold: [0],
        rootMargin: '-1px'
    });

    // 4. 开始观察哨兵元素
    observer.observe(sentinel);
});