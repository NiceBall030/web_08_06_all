// 文件名: new-query.js

document.addEventListener('DOMContentLoaded', () => {

    // 找到页面上所有带横向滚动的区域
    const scrollWrappers = document.querySelectorAll('.horizontal-scroll-wrapper');

    // 为每一个区域都初始化控制逻辑
    scrollWrappers.forEach(wrapper => {
        const scrollContainer = wrapper.querySelector('.scroll-container');
        const prevButton = wrapper.querySelector('.scroll-button.prev');
        const nextButton = wrapper.querySelector('.scroll-button.next');

        // 函数：检查是否需要显示或隐藏箭头
        const updateButtonState = () => {
            // scrollLeft: 已经向左滚动的距离
            // scrollWidth: 容器内所有内容的总宽度
            // clientWidth: 容器本身可见的宽度
            const scrollLeft = scrollContainer.scrollLeft;
            const maxScrollLeft = scrollContainer.scrollWidth - scrollContainer.clientWidth;

            // 如果滚动到最左边，禁用“上一页”按钮
            prevButton.disabled = scrollLeft <= 0;
            // 如果滚动到最右边，禁用“下一页”按钮
            nextButton.disabled = scrollLeft >= maxScrollLeft - 1; // -1 像素容差
        };

        // 事件监听：点击“下一页”按钮
        nextButton.addEventListener('click', () => {
            // 每次滚动一个卡片的宽度 + 间距
            const scrollAmount = scrollContainer.clientWidth * 0.9;
            scrollContainer.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        });

        // 事件监听：点击“上一页”按钮
        prevButton.addEventListener('click', () => {
            const scrollAmount = scrollContainer.clientWidth * 0.9;
            scrollContainer.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
        });

        // 事件监听：当用户手动滚动时，也要更新按钮状态
        scrollContainer.addEventListener('scroll', updateButtonState);

        // 初始化按钮状态
        // 使用 setTimeout 确保在所有图片加载和渲染后执行，以获得正确的宽度
        setTimeout(updateButtonState, 500);
    });

});