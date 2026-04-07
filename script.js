// 响应式导航菜单
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// 平滑滚动
const smoothScrollLinks = document.querySelectorAll('a[href^="#"]');

smoothScrollLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        
        const targetId = link.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
            
            // 关闭移动菜单
            navLinks.classList.remove('active');
        }
    });
});

// 技能条动画
const skillProgress = document.querySelectorAll('.skill-progress');

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const progress = entry.target.style.width;
            entry.target.style.width = '0';
            setTimeout(() => {
                entry.target.style.width = progress;
            }, 300);
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

skillProgress.forEach(progress => {
    observer.observe(progress);
});

// 表单提交处理
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // 获取表单数据
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;
        
        // 模拟表单提交
        console.log('表单提交数据:', { name, email, message });
        
        // 显示成功消息
        alert('消息已发送！我会尽快回复您。');
        
        // 重置表单
        contactForm.reset();
    });
}

// 滚动时导航栏样式变化
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 100) {
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
        navbar.style.background = 'rgba(255, 255, 255, 0.95)';
    } else {
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
        navbar.style.background = '#fff';
    }
});

// 项目卡片悬停效果
const projectCards = document.querySelectorAll('.project-card');

projectCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.transform = 'translateY(-10px)';
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.transform = 'translateY(0)';
    });
});

// 加载界面逻辑
window.addEventListener('load', () => {
    const loadingScreen = document.querySelector('.loading-screen');
    if (loadingScreen) {
        setTimeout(() => {
            loadingScreen.style.opacity = '0';
            loadingScreen.style.transform = 'scale(0.8)';
            setTimeout(() => {
                loadingScreen.style.display = 'none';
                // 触发页面元素入场动画
                triggerFadeInAnimations();
                // 初始化懒加载
                initLazyLoading();
            }, 1000);
        }, 2000);
    }
});

// 触发页面元素入场动画
function triggerFadeInAnimations() {
    const fadeElements = document.querySelectorAll('.fade-in');
    fadeElements.forEach((element, index) => {
        setTimeout(() => {
            element.classList.add('visible');
        }, index * 200);
    });
}

// 滚动触发动画
function setupScrollReveal() {
    const scrollElements = document.querySelectorAll('.scroll-reveal');
    
    const elementInView = (el, percentageScroll = 80) => {
        const elementTop = el.getBoundingClientRect().top;
        return (
            elementTop <= (
                window.innerHeight || document.documentElement.clientHeight
            ) * (percentageScroll / 100)
        );
    };
    
    const displayScrollElement = (element) => {
        if (!element.classList.contains('visible')) {
            element.classList.add('visible');
        }
    };
    
    const handleScrollAnimation = () => {
        scrollElements.forEach((el) => {
            if (elementInView(el)) {
                displayScrollElement(el);
            }
        });
    };
    
    // 使用节流函数优化滚动性能
    const throttle = (func, wait) => {
        let timeout;
        return function() {
            const context = this;
            const args = arguments;
            clearTimeout(timeout);
            timeout = setTimeout(() => func.apply(context, args), wait);
        };
    };
    
    window.addEventListener('scroll', throttle(handleScrollAnimation, 16));
    
    // 初始检查
    handleScrollAnimation();
}

// 图片懒加载
function initLazyLoading() {
    const lazyImages = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.onload = function() {
                    img.classList.add('loaded');
                    img.classList.remove('lazy');
                };
                imageObserver.unobserve(img);
            }
        });
    });
    
    lazyImages.forEach(img => {
        imageObserver.observe(img);
    });
}

// 页面加载完成后设置滚动触发动画
window.addEventListener('DOMContentLoaded', () => {
    setupScrollReveal();
    // 初始化懒加载
    initLazyLoading();
});