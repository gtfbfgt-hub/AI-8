// 平滑滚动效果
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// 导航栏滚动效果
let lastScroll = 0;
const nav = document.querySelector('.nav');

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        nav.style.background = 'rgba(255, 248, 240, 0.98)';
        nav.style.boxShadow = '0 4px 16px rgba(93, 78, 55, 0.12)';
    } else {
        nav.style.background = 'rgba(255, 248, 240, 0.95)';
        nav.style.boxShadow = '0 2px 8px rgba(93, 78, 55, 0.08)';
    }
    
    lastScroll = currentScroll;
});

// 滚动时元素淡入效果
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// 为所有卡片添加观察者
document.querySelectorAll('.feature-card, .course-card, .tip-card, .project-card, .pain-item').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

// 数字动画效果
const animateNumbers = () => {
    const metrics = document.querySelectorAll('.metric-number');
    
    metrics.forEach(metric => {
        const targetValue = parseInt(metric.textContent);
        const duration = 2000;
        const step = targetValue / (duration / 16);
        let current = 0;
        
        const animate = () => {
            current += step;
            if (current < targetValue) {
                metric.textContent = Math.floor(current) + '%';
                requestAnimationFrame(animate);
            } else {
                metric.textContent = targetValue + '%';
            }
        };
        
        // 只在进入视口时触发动画
        const metricObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animate();
                    metricObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        metricObserver.observe(metric);
    });
};

// 页面加载完成后启动数字动画
window.addEventListener('load', animateNumbers);

// 移动端导航菜单切换（如果需要）
const createMobileMenu = () => {
    if (window.innerWidth <= 768) {
        const navLinks = document.querySelector('.nav-links');
        const navLogo = document.querySelector('.nav-logo');
        
        // 创建汉堡菜单按钮
        if (!document.querySelector('.mobile-menu-btn')) {
            const menuBtn = document.createElement('button');
            menuBtn.className = 'mobile-menu-btn';
            menuBtn.innerHTML = '☰';
            menuBtn.style.cssText = `
                font-size: 1.5rem;
                background: none;
                border: none;
                cursor: pointer;
                color: var(--text-primary);
                display: block;
            `;
            
            navLogo.after(menuBtn);
            
            menuBtn.addEventListener('click', () => {
                navLinks.classList.toggle('show');
            });
        }
    }
};

// 初始化移动端菜单
window.addEventListener('resize', createMobileMenu);
createMobileMenu();

// 添加CSS样式支持移动端菜单
const style = document.createElement('style');
style.textContent = `
    @media (max-width: 768px) {
        .nav-links {
            position: fixed;
            top: 70px;
            left: 0;
            right: 0;
            background: var(--primary-cream);
            flex-direction: column;
            padding: var(--spacing-md);
            gap: var(--spacing-sm);
            transform: translateY(-100%);
            opacity: 0;
            visibility: hidden;
            transition: all 0.3s ease;
            box-shadow: var(--shadow-lg);
        }
        
        .nav-links.show {
            transform: translateY(0);
            opacity: 1;
            visibility: visible;
        }
        
        .nav-links a {
            width: 100%;
            text-align: center;
            padding: var(--spacing-sm);
        }
    }
`;
document.head.appendChild(style);

console.log('🎉 网页加载完成！欢迎来到我的AI产品展示页');

// 添加页面加载完成提示
window.addEventListener('load', () => {
    console.log('✅ 所有资源已加载完毕');
    console.log('📊 页面性能：使用CSS Grid和Flexbox实现响应式布局');
    console.log('🎨 设计风格：温暖治愈风配色方案');
    console.log('🚀 技术栈：纯HTML + CSS + JavaScript');
});