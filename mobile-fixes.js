// mobile-fixes.js - إصلاحات خاصة للموبايل
document.addEventListener('DOMContentLoaded', function() {
    // 1. كشف الموبايل وإضافة class للbody
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    if (isMobile) {
        document.body.classList.add('mobile-device');
        
        // إخفاء بعض العناصر الغير ضرورية على الموبايل
        const floatingDots = document.querySelector('.floating-dots');
        if (floatingDots) {
            floatingDots.style.display = 'none';
        }
    }
    
    // 2. إصلاح ارتفاع النافبار على iOS
    function fixNavbarSpacing() {
        const navbar = document.querySelector('.navbar');
        const hero = document.querySelector('.hero');
        
        if (navbar && hero) {
            const navbarHeight = navbar.offsetHeight;
            hero.style.paddingTop = (navbarHeight + 20) + 'px';
            hero.style.marginTop = '0';
        }
    }
    
    // 3. منع التكبير على input في iOS
    const inputs = document.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
        input.addEventListener('focus', function() {
            this.style.fontSize = '16px';
        });
    });
    
    // 4. تحسين اللمس للأزرار
    const buttons = document.querySelectorAll('.btn, button');
    buttons.forEach(button => {
        button.style.minHeight = '44px';
        button.style.touchAction = 'manipulation';
    });
    
    // 5. إصلاح الـscroll للموبايل
    document.body.style.overflowX = 'hidden';
    document.documentElement.style.overflowX = 'hidden';
    
    // 6. إصلاح الصور على الموبايل
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.style.maxWidth = '100%';
        img.style.height = 'auto';
    });
    
    // 7. منع التمرير الأفقي
    window.addEventListener('scroll', function() {
        if (window.scrollX !== 0) {
            window.scrollTo(0, window.scrollY);
        }
    });
    
    // 8. تحسين أداء الـtouch
    document.addEventListener('touchstart', function() {}, {passive: true});
    
    // 9. كشف حجم الشاشة
    function checkScreenSize() {
        const width = window.innerWidth;
        console.log('عرض الشاشة:', width, 'px');
        
        // إضافة class حسب الحجم
        if (width < 576) {
            document.body.classList.add('xs-screen');
        } else if (width < 768) {
            document.body.classList.add('sm-screen');
        } else if (width < 992) {
            document.body.classList.add('md-screen');
        } else {
            document.body.classList.add('lg-screen');
        }
    }
    
    // 10. إصلاح مشكلة الـviewport على iOS
    function fixIOSViewport() {
        const viewportMeta = document.querySelector('meta[name="viewport"]');
        if (viewportMeta) {
            let content = viewportMeta.getAttribute('content');
            if (content.indexOf('user-scalable=no') === -1) {
                content += ', user-scalable=no';
                viewportMeta.setAttribute('content', content);
            }
        }
    }
    
    // تشغيل جميع الدوال
    fixNavbarSpacing();
    fixIOSViewport();
    checkScreenSize();
    
    // تحديث عند تغيير حجم الشاشة
    window.addEventListener('resize', function() {
        fixNavbarSpacing();
        checkScreenSize();
    });
    
    // تحديث عند تحميل الصفحة بالكامل
    window.addEventListener('load', function() {
        fixNavbarSpacing();
    });
    
    console.log('✅ Mobile fixes applied successfully!');
});

// حل إضافي لمنع مشاكل الـzoom على iOS
document.addEventListener('touchstart', function(event) {
    if (event.touches.length > 1) {
        event.preventDefault();
    }
}, { passive: false });

let lastTouchEnd = 0;
document.addEventListener('touchend', function(event) {
    const now = (new Date()).getTime();
    if (now - lastTouchEnd <= 300) {
        event.preventDefault();
    }
    lastTouchEnd = now;
}, false);