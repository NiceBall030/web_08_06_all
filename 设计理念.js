document.addEventListener('DOMContentLoaded', function () {
    const prevButton = document.querySelector('.carousel-control-prev');
    const nextButton = document.querySelector('.carousel-control-next');
    const carouselInner = document.querySelector('.carousel-inner');
    const carouselItems = document.querySelectorAll('.carousel-item');
    const indicatorsContainer = document.querySelector('.carousel-indicators');
    const navbar = document.getElementById('navbar');
    const sentinel = document.getElementById('sentinel');

    // 创建指示器
    carouselItems.forEach((_, index) => {
        const indicator = document.createElement('div');
        indicator.classList.add('indicator');
        if (index === 0) indicator.classList.add('active');
        indicator.addEventListener('click', () => moveToIndex(index));
        indicatorsContainer.appendChild(indicator);
    });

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

    const indicators = document.querySelectorAll('.indicator');
    let currentIndex = 0;
    const itemWidth = carouselItems[0].offsetWidth;
    const gap = 30; // 与CSS中的gap值一致
    const totalWidth = itemWidth + gap;

    // 初始居中
    centerActiveItem();

    // 上一张
    prevButton.addEventListener('click', () => {
        moveToPrevious();
    });

    // 下一张
    nextButton.addEventListener('click', () => {
        moveToNext();
    });

    // 自动轮播
    let autoPlay = setInterval(() => {
        moveToNext();
    }, 4000);

    // 鼠标悬停时暂停自动轮播
    carouselInner.addEventListener('mouseenter', () => {
        clearInterval(autoPlay);
    });

    // 鼠标离开时恢复自动轮播
    carouselInner.addEventListener('mouseleave', () => {
        autoPlay = setInterval(() => {
            moveToNext();
        }, 4000);
    });

    // 窗口大小改变时重新居中
    window.addEventListener('resize', () => {
        centerActiveItem();
    });

    // 切换到指定索引
    function moveToIndex(index) {
        currentIndex = index;
        updateCarousel();
    }

    // 切换到上一张
    function moveToPrevious() {
        currentIndex = (currentIndex === 0) ? carouselItems.length - 1 : currentIndex - 1;
        updateCarousel();
    }

    // 切换到下一张
    function moveToNext() {
        currentIndex = (currentIndex === carouselItems.length - 1) ? 0 : currentIndex + 1;
        updateCarousel();
    }

    // 居中当前活动项
    function centerActiveItem() {
        const carouselWidth = carouselInner.parentElement.offsetWidth;
        const offset = (carouselWidth / 2) - (itemWidth / 2) - (currentIndex * totalWidth);
        carouselInner.style.transform = `translateX(${offset}px)`;
    }

    // 更新轮播图位置和激活状态
    function updateCarousel() {
        centerActiveItem();

        // 更新项目激活状态
        carouselItems.forEach((item, index) => {
            item.classList.remove('active');
            if (index === currentIndex) {
                item.classList.add('active');
            }
        });

        // 更新指示器激活状态
        indicators.forEach((indicator, index) => {
            indicator.classList.remove('active');
            if (index === currentIndex) {
                indicator.classList.add('active');
            }
        });
    }


});