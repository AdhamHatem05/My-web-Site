// darkMode.js - سكريبت الوضع الداكن المستقل

// ============== الدوال المساعدة ==============
function updateThemeButton(theme, icon, textElement) {
    if (theme === 'dark') {
        icon.className = 'fas fa-sun';
        textElement.textContent = 'فاتح';
    } else {
        icon.className = 'fas fa-moon';
        textElement.textContent = 'داكن';
    }
}

function showDarkModeToast(message) {
    // إنشاء توست مؤقت للوضع الداكن
    const toast = document.createElement('div');
    toast.className = 'toast-message';
    toast.innerHTML = `
        <div class="toast-content">
            <i class="fas fa-palette"></i>
            <span>${message}</span>
        </div>
    `;
    
    document.body.appendChild(toast);
    
    setTimeout(() => toast.classList.add('show'), 100);
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// ============== الدالة الرئيسية ==============
function setupDarkMode() {
    console.log('🌙 بدء تهيئة وضع داكن...');
    
    const themeToggle = document.getElementById('themeToggle');
    
    if (!themeToggle) {
        console.error('❌ لم يتم العثور على زر الوضع الداكن!');
        return false;
    }
    
    const themeIcon = themeToggle.querySelector('i');
    const themeText = themeToggle.querySelector('.theme-text');
    
    if (!themeIcon || !themeText) {
        console.error('❌ عناصر الزر غير مكتملة!');
        return false;
    }
    
    // التحقق من الوضع المحفوظ في localStorage
    const savedTheme = localStorage.getItem('mobiletech-theme');
    let currentTheme = savedTheme || 'light';
    
    // تطبيق الوضع الحالي
    document.documentElement.setAttribute('data-theme', currentTheme);
    updateThemeButton(currentTheme, themeIcon, themeText);
    
    console.log(`🎯 الوضع الحالي: ${currentTheme}`);
    
    // إضافة حدث النقر على الزر
    themeToggle.addEventListener('click', function() {
        currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        
        // تطبيق الوضع الجديد
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('mobiletech-theme', newTheme);
        updateThemeButton(newTheme, themeIcon, themeText);
        
        // إظهار رسالة
        showDarkModeToast(`تم تفعيل الوضع ${newTheme === 'dark' ? 'الداكن 🌙' : 'الفاتح ☀️'}`);
        
        console.log(`🔄 تم التبديل إلى: ${newTheme}`);
    });
    
    // إضافة اختصار لوحة المفاتيح (Ctrl+Shift+D)
    document.addEventListener('keydown', function(e) {
        if (e.ctrlKey && e.shiftKey && e.key === 'D') {
            e.preventDefault();
            themeToggle.click();
        }
    });
    
    console.log('✅ تم تهيئة وضع داكن بنجاح');
    return true;
}

// ============== التهيئة التلقائية ==============
// الانتظار حتى يكون DOM جاهزاً
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', setupDarkMode);
} else {
    setupDarkMode();
}

// جعل الدوال متاحة عالمياً إذا احتجت لها من ملفات أخرى
window.MobileTechDarkMode = {
    setup: setupDarkMode,
    toggle: function() {
        const btn = document.getElementById('themeToggle');
        if (btn) btn.click();
    },
    getTheme: function() {
        return document.documentElement.getAttribute('data-theme') || 'light';
    }
};