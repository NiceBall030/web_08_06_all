document.addEventListener('DOMContentLoaded', function () {
  // 导航栏滚动效果
  var navbar = document.getElementById('navbar');
  var backToTop = document.getElementById('back-to-top');
  // 新增：获取需要变色的元素（如导航栏内所有 a 标签）
  var navLinks = navbar.querySelectorAll('.nav-link'); // 假设你给导航链接加了 nav-link 类

  window.addEventListener('scroll', function () {
    if (window.scrollY > 50) {
      navbar.classList.add('bg-white', 'shadow-md');
      navbar.classList.remove('bg-transparent');
      backToTop.classList.remove('opacity-0', 'invisible');
      backToTop.classList.add('opacity-100', 'visible');
      // 新增：切换文字颜色
      navLinks.forEach(function (link) {
        link.classList.remove('text-dark');
        link.classList.add('text-primary');
      });
    } else {
      navbar.classList.remove('bg-white', 'shadow-md');
      navbar.classList.add('bg-transparent');
      backToTop.classList.add('opacity-0', 'invisible');
      backToTop.classList.remove('opacity-100', 'visible');
      // 新增：还原文字颜色
      navLinks.forEach(function (link) {
        link.classList.remove('text-primary');
        link.classList.add('text-dark');
      });
    }
  });

  // 移动端菜单切换
  var mobileMenuButton = document.getElementById('mobile-menu-button');
  var mobileMenu = document.getElementById('mobile-menu');
  mobileMenuButton.addEventListener('click', function () {
    mobileMenu.classList.toggle('hidden');
  });

  // 返回顶部功能
  backToTop.addEventListener('click', function () {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  // 平滑滚动
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      var targetId = this.getAttribute('href');
      if (targetId === '#') return;
      var targetElement = document.querySelector(targetId);
      if (targetElement) {
        targetElement.scrollIntoView({
          behavior: 'smooth'
        });

        // 如果是移动端，点击后关闭菜单
        if (!mobileMenu.classList.contains('hidden')) {
          mobileMenu.classList.add('hidden');
        }
      }
    });
  });
  const carousel = document.getElementById('lingjian-carousel');
  const leftArrow = document.getElementById('left-arrow');
  const rightArrow = document.getElementById('right-arrow');

  // 滚动函数
  const scrollCarousel = (direction) => {
    const itemWidth = carousel.querySelector('.lingjian').offsetWidth;
    const gap = 16; // 假设 md:gap-8 是 1rem, 即 16px
    const scrollAmount = itemWidth + gap;

    if (direction === 'left') {
      carousel.scrollBy({
        left: -scrollAmount,
        behavior: 'smooth'
      });
    } else {
      carousel.scrollBy({
        left: scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  // 绑定事件监听器
  leftArrow.addEventListener('click', () => {
    scrollCarousel('left');
  });

  rightArrow.addEventListener('click', () => {
    scrollCarousel('right');
  });
});