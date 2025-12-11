// ============== بيانات الهواتف ==============
const phonesData = [
    {
        id: 1,
        name: "Samsung Galaxy S25 Ultra",
        brand: "samsung",
        price: "60,000",
        image: "https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-s25-ultra-sm-s938.jpg",
        featured: true,
        specs: {
            display: "6.9 بوصة Dynamic AMOLED 2X",
            processor: "Snapdragon 8 Elite (3 Nano)",
            ram: "12 جيجابايت",
            storage: "256 جيجابايت / 512 جيجابايت / 1 تيرابايت",
            camera: "200 ميجابكسل رئيسي + 50 ميجابكسل واسعة + 10 ميجابكسل تيليفوتو",
            battery: "5000 مللي أمبير",
            os: "Android 15 مع One UI 7",
            frontCamera: "12 ميجابكسل مع Dual Pixel AF",
            charging: "45 واط شحن سريع",
            video: "تصوير فيديو 8K @ 30 إطار/ثانية"
        }
    },
    {
        id: 22,
        name: "Honor 400",
        brand: "honor",
        price: "20,000",
        image: "https://fdn2.gsmarena.com/vv/bigpic/honor-400.jpg",
        featured: true,
        specs: {
            display: "6.55 بوصة Amoled",
            processor: "Snapdragon 7 Gen 3 (4 Nano)",
            ram: "12 جيجابايت",
            storage: "256 جيجابايت / 512 جيجابايت",
            camera: "200 ميجابكسل رئيسي + 12 ميجابكسل واسعة",
            battery: "6000 مللي أمبير",
            os: "Android 15 مع MagicOS 9",
            frontCamera: "50 ميجابكسل",
            charging: "80 واط شحن سريع",
            video: "تصوير فيديو 4K @ 30 إطار/ثانية"
        }
    },
    {
        id: 2,
        name: "iPhone 14 Pro Max",
        brand: "apple",
        price: "57,000",
        image: "https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-14-pro-max-.jpg",
        featured: true,
        specs: {
            display: "6.7 بوصة Super Retina XDR",
            processor: "A16 Bionic",
            ram: "6 جيجابايت",
            storage: "128 جيجابايت / 256 جيجابايت / 512 جيجابايت / 1 تيرابايت",
            camera: "48 ميجابكسل رئيسي + 12 ميجابكسل واسعة + 12 ميجابكسل تلسكوبي",
            battery: "4323 مللي أمبير",
            os: "iOS 16",
            frontCamera: "12 ميجابكسل مع TrueDepth و Face ID",
            charging: "20 واط شحن سريع",
            video: "تصوير فيديو 4K @ 60 إطار/ثانية"
        }
    },
    {
        id: 3,
        name: "Xiaomi 13 Pro",
        brand: "xiaomi",
        price: "25,000",
        image: "https://fdn2.gsmarena.com/vv/bigpic/xiaomi-13-pro.jpg",
        featured: true,
        specs: {
            display: "6.73 بوصة AMOLED",
            processor: "Snapdragon 8 Gen 2",
            ram: "12 جيجابايت",
            storage: "256 جيجابايت / 512 جيجابايت",
            camera: "50 ميجابكسل رئيسي + 50 ميجابكسل واسعة + 50 ميجابكسل تلسكوبي",
            battery: "4820 مللي أمبير",
            os: "Android 13 مع MIUI 14",
            frontCamera: "32 ميجابكسل مع HDR",
            charging: "120 واط شحن سريع",
            video: "تصوير فيديو 8K @ 24 إطار/ثانية"
            
        }
    },
    {
        id: 4,
        name: "Huawei P60 Pro",
        brand: "huawei",
        price: "22,000",
        image: "https://fdn2.gsmarena.com/vv/bigpic/huawei-p60-pro.jpg",
        featured: false,
        specs: {
            display: "6.67 بوصة OLED",
            processor: "Snapdragon 8+ Gen 1",
            ram: "8 جيجابايت",
            storage: "256 جيجابايت / 512 جيجابايت",
            camera: "48 ميجابكسل رئيسي + 13 ميجابكسل واسعة + 48 ميجابكسل تلسكوبي",
            battery: "4815 مللي أمبير",
            os: "HarmonyOS 3.1",
            frontCamera: "13 ميجابكسل مع AI Portrait",
            charging: "88 واط شحن سريع"
        }
    },
    {
        id: 5,
        name: "Samsung Galaxy A54",
        brand: "samsung",
        price: "10,500",
        image: "https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a54-5g.jpg",
        featured: false,
        specs: {
            display: "6.4 بوصة Super AMOLED",
            processor: "Exynos 1380",
            ram: "6 جيجابايت / 8 جيجابايت",
            storage: "128 جيجابايت / 256 جيجابايت",
            camera: "50 ميجابكسل رئيسي + 12 ميجابكسل واسعة + 5 ميجابكسل ماكرو",
            battery: "5000 مللي أمبير",
            os: "Android 13 مع One UI 5.1",
            frontCamera: "32 ميجابكسل",
            charging: "25 واط شحن سريع"
        }
    },
    {
        id: 6,
        name: "iPhone SE 2022",
        brand: "apple",
        price: "8,900",
        image: "https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-se-2022.jpg",
        featured: false,
        specs: {
            display: "4.7 بوصة Retina HD",
            processor: "A15 Bionic",
            ram: "4 جيجابايت",
            storage: "64 جيجابايت / 128 جيجابايت / 256 جيجابايت",
            camera: "12 ميجابكسل",
            battery: "2018 مللي أمبير",
            os: "iOS 15",
            frontCamera: "7 ميجابكسل",
            charging: "18 واط شحن سريع"
        }
    },
    {
        id: 7,
        name: "Xiaomi Redmi Note 12",
        brand: "xiaomi",
        price: "6,200",
        image: "https://fdn2.gsmarena.com/vv/bigpic/xiaomi-redmi-note-12.jpg",
        featured: false,
        specs: {
            display: "6.67 بوصة AMOLED",
            processor: "Snapdragon 685",
            ram: "4 جيجابايت / 6 جيجابايت",
            storage: "64 جيجابايت / 128 جيجابايت",
            camera: "50 ميجابكسل رئيسي + 8 ميجابكسل واسعة + 2 ميجابكسل ماكرو",
            battery: "5000 مللي أمبير",
            os: "Android 13 مع MIUI 14",
            frontCamera: "13 ميجابكسل",
            charging: "33 واط شحن سريع"
        }
    },
    {
        id: 8,
        name: "Nokia G60",
        brand: "nokia",
        price: "5,800",
        image: "https://fdn2.gsmarena.com/vv/bigpic/nokia-g60-5g.jpg",
        featured: false,
        specs: {
            display: "6.58 بوصة LCD",
            processor: "Snapdragon 695",
            ram: "4 جيجابايت / 6 جيجابايت",
            storage: "64 جيجابايت / 128 جيجابايت",
            camera: "50 ميجابكسل رئيسي + 5 ميجابكسل واسعة + 2 ميجابكسل عمق",
            battery: "4500 مللي أمبير",
            os: "Android 12",
            frontCamera: "8 ميجابكسل",
            charging: "20 واط شحن سريع"
        }
    },
    {
        id: 9,
        name: "Oppo Find X5 Pro",
        brand: "oppo",
        price: "21,000",
        image: "https://fdn2.gsmarena.com/vv/bigpic/oppo-find-x5-pro.jpg",
        featured: false,
        specs: {
            display: "6.7 بوصة LTPO AMOLED",
            processor: "Snapdragon 8 Gen 1",
            ram: "12 جيجابايت",
            storage: "256 جيجابايت / 512 جيجابايت",
            camera: "50 ميجابكسل رئيسي + 50 ميجابكسل واسعة + 13 ميجابكسل تلسكوبي",
            battery: "5000 مللي أمبير",
            os: "Android 12 مع ColorOS 12.1",
            frontCamera: "32 ميجابكسل مع AI",
            charging: "80 واط شحن سريع"
        }
    },
    {
        id: 10,
        name: "Samsung Galaxy Z Fold5",
        brand: "samsung",
        price: "65,000",
        image: "https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-z-fold5.jpg",
        featured: true,
        specs: {
            display: "7.6 بوصة داخلية + 6.2 بوصة خارجية",
            processor: "Snapdragon 8 Gen 2",
            ram: "12 جيجابايت",
            storage: "256 جيجابايت / 512 جيجابايت / 1 تيرابايت",
            camera: "50 ميجابكسل رئيسي + 12 ميجابكسل واسعة + 10 ميجابكسل تلسكوبي",
            battery: "4400 مللي أمبير",
            os: "Android 13 مع One UI 5.1",
            frontCamera: "10 ميجابكسل (غطاء) + 4 ميجابكسل (تحت الشاشة)",
            charging: "25 واط شحن سريع"
        }
    },
    {
        id: 11,
        name: "Oppo Find X 9 Pro",
        brand: "oppo",
        price: "60,000",
        image: "https://fdn2.gsmarena.com/vv/bigpic/oppo-find-x9-pro.jpg",
        featured: true,
        specs: {
            display: "6.78 بوصة LTPO AMOLED",
            processor: "MediaTek Dimensity 9500 (3 Nano)",
            ram: "16 جيجابايت",
            storage: "512 جيجابايت / 1 تيرابايت",
            camera: "50 ميجابكسل رئيسي + 50 ميجابكسل واسعة + 50 ميجابكسل تلسكوبي",
            battery: "7500 مللي أمبير",
            os: "Android 15 مع ColorOS 15",
            frontCamera: "32 ميجابكسل مع AI Portrait و HDR",
            charging: "80 واط شحن سريع",
            video: "تصوير فيديو 4K @ 120 إطار/ثانية"
        }
    },
    {
        id: 13,
        name: "Huawei Pura 80 Ultra",
        brand: "huawei",
        price: "50,000",
        image: "https://fdn2.gsmarena.com/vv/bigpic/huawei-pura80-ultra-.jpg",
        featured: false,
        specs: {
            display: "6.8 بوصة OLED",
            processor: "Kirin 9020 (7 Nano)",
            ram: "12 جيجابايت",
            storage: "256 جيجابايت / 512 جيجابايت",
            camera: "50 ميجابكسل رئيسي + 40 ميجابكسل واسعة + 48 ميجابكسل تلسكوبي",
            battery: "5700 مللي أمبير",
            os: "HarmonyOS 5.1",
            frontCamera: "60 ميجابكسل واسعة مع AI Beauty",
            charging: "100 واط شحن سريع",
            video: "تصوير فيديو 4K @ 60 إطار/ثانية"
        }
    },
    {
        id: 14,
        name: "OnePlus 12",
        brand: "oneplus",
        price: "38,000",
        image: "https://fdn2.gsmarena.com/vv/bigpic/oneplus-12.jpg",
        featured: true,
        specs: {
            display: "6.82 بوصة LTPO AMOLED",
            processor: "Snapdragon 8 Gen 3",
            ram: "12 جيجابايت / 16 جيجابايت",
            storage: "256 جيجابايت / 512 جيجابايت",
            camera: "50 ميجابكسل رئيسي + 48 ميجابكسل واسعة + 64 ميجابكسل تلسكوبي",
            battery: "5400 مللي أمبير",
            os: "Android 14 مع OxygenOS 14",
            frontCamera: "32 ميجابكسل",
            charging: "100 واط شحن سريع",
            video: "تصوير فيديو 8K @ 24 إطار/ثانية"
        }
    },
    {
        id: 15,
        name: "Vivo X100 Pro",
        brand: "vivo",
        price: "45,000",
        image: "https://fdn2.gsmarena.com/vv/bigpic/vivo-x100-pro.jpg",
        featured: true,
        specs: {
            display: "6.78 بوصة AMOLED",
            processor: "MediaTek Dimensity 9300",
            ram: "12 جيجابايت / 16 جيجابايت",
            storage: "256 جيجابايت / 512 جيجابايت / 1 تيرابايت",
            camera: "50 ميجابكسل رئيسي + 50 ميجابكسل واسعة + 50 ميجابكسل تلسكوبي",
            battery: "5400 مللي أمبير",
            os: "Android 14 مع Funtouch OS 14",
            frontCamera: "32 ميجابكسل",
            charging: "100 واط شحن سريع",
            video: "تصوير فيديو 8K @ 30 إطار/ثانية"
        }
    },
    {
        id: 16,
        name: "Realme GT 5 Pro",
        brand: "realme",
        price: "28,000",
        image: "https://fdn2.gsmarena.com/vv/bigpic/realme-gt5-pro.jpg",
        featured: false,
        specs: {
            display: "6.78 بوصة AMOLED",
            processor: "Snapdragon 8 Gen 3",
            ram: "12 جيجابايت / 16 جيجابايت",
            storage: "256 جيجابايت / 512 جيجابايت / 1 تيرابايت",
            camera: "50 ميجابكسل رئيسي + 8 ميجابكسل واسعة + 50 ميجابكسل تلسكوبي",
            battery: "5400 مللي أمبير",
            os: "Android 14 مع Realme UI 5.0",
            frontCamera: "32 ميجابكسل",
            charging: "240 واط شحن سريع",
            video: "تصوير فيديو 4K @ 60 إطار/ثانية"
        }
    },
    {
        id: 17,
        name: "Honor Magic 6 Pro",
        brand: "honor",
        price: "32,000",
        image: "https://fdn2.gsmarena.com/vv/bigpic/honor-magic6-pro.jpg",
        featured: false,
        specs: {
            display: "6.8 بوصة OLED",
            processor: "Snapdragon 8 Gen 3",
            ram: "12 جيجابايت / 16 جيجابايت",
            storage: "256 جيجابايت / 512 جيجابايت / 1 تيرابايت",
            camera: "50 ميجابكسل رئيسي + 50 ميجابكسل واسعة + 180 ميجابكسل تلسكوبي",
            battery: "5600 مللي أمبير",
            os: "Android 14 مع MagicOS 8.0",
            frontCamera: "50 ميجابكسل",
            charging: "66 واط شحن سريع",
            video: "تصوير فيديو 4K @ 60 إطار/ثانية"
        }
    },
    {
        id: 18,
        name: "Red Magic 9 Pro",
        brand: "redmagic",
        price: "35,000",
        image: "https://fdn2.gsmarena.com/vv/bigpic/red-magic-9-pro.jpg",
        featured: true,
        specs: {
            display: "6.8 بوصة AMOLED",
            processor: "Snapdragon 8 Gen 3",
            ram: "12 جيجابايت / 16 جيجابايت",
            storage: "256 جيجابايت / 512 جيجابايت",
            camera: "50 ميجابكسل رئيسي + 50 ميجابكسل واسعة + 2 ميجابكسل ماكرو",
            battery: "6500 مللي أمبير",
            os: "Android 14 مع Redmagic OS 9.0",
            frontCamera: "16 ميجابكسل تحت الشاشة",
            charging: "65 واط شحن سريع",
            video: "تصوير فيديو 8K @ 30 إطار/ثانية"
        }
    },
    {
        id: 19,
        name: "Infinix Note 30 Pro",
        brand: "infinix",
        price: "9,500",
        image: "https://fdn2.gsmarena.com/vv/bigpic/infinix-note-30-pro.jpg",
        featured: false,
        specs: {
            display: "6.78 بوصة AMOLED",
            processor: "MediaTek Helio G99",
            ram: "8 جيجابايت / 12 جيجابايت",
            storage: "128 جيجابايت / 256 جيجابايت",
            camera: "108 ميجابكسل رئيسي + 2 ميجابكسل عمق + 2 ميجابكسل ماكرو",
            battery: "5000 مللي أمبير",
            os: "Android 13 مع XOS 13",
            frontCamera: "32 ميجابكسل",
            charging: "68 واط شحن سريع",
            video: "تصوير فيديو 1440p @ 30 إطار/ثانية"
        }
    },
    {
        id: 20,
        name: "Motorola Edge 40 Pro",
        brand: "motorola",
        price: "26,000",
        image: "https://fdn2.gsmarena.com/vv/bigpic/motorola-edge-40-pro.jpg",
        featured: false,
        specs: {
            display: "6.67 بوصة pOLED",
            processor: "Snapdragon 8 Gen 2",
            ram: "12 جيجابايت",
            storage: "256 جيجابايت / 512 جيجابايت",
            camera: "50 ميجابكسل رئيسي + 50 ميجابكسل واسعة + 12 ميجابكسل تلسكوبي",
            battery: "4600 مللي أمبير",
            os: "Android 13",
            frontCamera: "60 ميجابكسل",
            charging: "125 واط شحن سريع",
            video: "تصوير فيديو 8K @ 30 إطار/ثانية"
        }
    },
    {
        id: 21,
        name: "iPhone 15 Pro Max",
        brand: "apple",
        price: "65,000",
        image: "https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-15-pro-max.jpg",
        featured: true,
        specs: {
            display: "6.7 بوصة Super Retina XDR",
            processor: "A17 Pro",
            ram: "8 جيجابايت",
            storage: "256 جيجابايت / 512 جيجابايت / 1 تيرابايت",
            camera: "48 ميجابكسل رئيسي + 12 ميجابكسل واسعة + 12 ميجابكسل تلسكوبي",
            battery: "4422 مللي أمبير",
            os: "iOS 17",
            frontCamera: "12 ميجابكسل مع TrueDepth",
            charging: "27 واط شحن سريع",
            video: "تصوير فيديو 4K @ 60 إطار/ثانية"
        }
    },
    {
        id: 23,
        name: "iPhone 17 Pro Max",
        brand: "apple",
        price: "95,000",
        image: "https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-17-pro-max.jpg",
        featured: true,
        specs: {
            display: "6.9 بوصة Super Retina XDR",
            processor: "A19 Pro",
            ram: "12 جيجابايت",
            storage: "256 جيجابايت / 512 جيجابايت / 1 تيرابايت / 2 تيرابايت",
            camera: "48 ميجابكسل رئيسي + 48 ميجابكسل واسعة + 48 ميجابكسل تلسكوبي",
            battery: "5088 مللي أمبير",
            os: "iOS 26",
            frontCamera: "18 ميجابكسل مع TrueDepth",
            charging: "40 واط شحن سريع",
            video: "تصوير فيديو 4K @ 120 إطار/ثانية"
        }
    },
    {
        id: 24,
        name: "Vivo V60 Lite 5G",
        brand: "vivo",
        price: "15,000",
        image: "https://fdn2.gsmarena.com/vv/bigpic/vivo-v60-lite.jpg",
        featured: true,
        specs: {
            display: "6.77 بوصة Amoled",
            processor: "Mediatek Dimensity 7360 Turbo (4 nm)",
            ram: "12 جيجابايت",
            storage: "256 جيجابايت ",
            camera: "50 ميجابكسل رئيسي + 8 ميجابكسل واسعة",
            battery: "6500 مللي أمبير",
            os: "Funtouch 15 مع Android15",
            frontCamera: "32 ميجابكسل",
            charging: "90 واط شحن سريع",
            video: "تصوير فيديو 4K @ 30 إطار/ثانية"
        }
    },
    {
        id: 25,
        name: "Samsung Galaxy A56",
        brand: "samsung",
        price: "22,000",
        image: "https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a56-.jpg",
        featured: true,
        specs: {
            display: "6.7 بوصة  Super Amoled",
            processor: "Exynos 1580 (4 nm)",
            ram: "12 جيجابايت",
            storage: "256 جيجابايت ",
            camera: "50 ميجابكسل رئيسي + 12 ميجابكسل واسعة + 5 ميجابكسل ماكرو",
            battery: "5000 مللي أمبير",
            os: "OneUI 7 مع Android15",
            frontCamera: "12 ميجابكسل",
            charging: "45 واط شحن سريع",
            video: "تصوير فيديو 4K @ 30 إطار/ثانية"
        }
    },
    
];

// ============== المتغيرات الرئيسية ==============
let displayedPhones = 6;
let currentComparison = { phone1: null, phone2: null };
let currentFilteredPhones = [];

// ============== تهيئة التطبيق عند تحميل الصفحة ==============
document.addEventListener('DOMContentLoaded', function() {
    console.log('✅ تم تحميل الصفحة بنجاح');
    
    // تهيئة جميع الوظائف
    initNavigation();
    displayFeaturedPhones();
    displayAllPhones();
    setupSearch();
    setupFilters();
    setupComparison();
    setupBrandFiltering();
    setupModal();
    setupScrollEffects();
    
    // إضافة حدث لزر تحميل المزيد
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', loadMorePhones);
        console.log('✅ تم ربط زر تحميل المزيد');
    }
});

// ============== تهيئة التنقل السلس ==============
function initNavigation() {
    // التمرير السلس للروابط
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 100,
                    behavior: 'smooth'
                });
                
                // تحديث النافبار النشط
                document.querySelectorAll('.nav-links a').forEach(link => {
                    link.classList.remove('active');
                });
                this.classList.add('active');
            }
        });
    });
    
    // تأثير النافبار عند التمرير
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// ============== وظائف العرض ==============
function displayFeaturedPhones() {
    const featuredGrid = document.getElementById('featuredGrid');
    if (!featuredGrid) return;
    
    const featuredPhones = phonesData.filter(phone => phone.featured);
    console.log(`🎯 عرض ${featuredPhones.length} هاتف مميز`);
    
    featuredGrid.innerHTML = '';
    featuredPhones.forEach(phone => {
        featuredGrid.innerHTML += createPhoneCard(phone);
    });
    
    attachCardEvents();
}

function displayAllPhones() {
    const phonesGrid = document.getElementById('phonesGrid');
    if (!phonesGrid) return;
    
    // استخدام currentFilteredPhones إذا كان هناك فلتر نشط
    const phonesToDisplay = currentFilteredPhones.length > 0 
        ? currentFilteredPhones.slice(0, displayedPhones)
        : phonesData.slice(0, displayedPhones);
    
    console.log(`📱 عرض ${phonesToDisplay.length} هاتف`);
    
    phonesGrid.innerHTML = '';
    phonesToDisplay.forEach(phone => {
        phonesGrid.innerHTML += createPhoneCard(phone);
    });
    
    attachCardEvents();
    
    // التحكم في عرض زر تحميل المزيد
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    if (loadMoreBtn) {
        const totalPhones = currentFilteredPhones.length > 0 
            ? currentFilteredPhones.length 
            : phonesData.length;
        
        if (displayedPhones >= totalPhones) {
            loadMoreBtn.style.display = 'none';
            console.log('✅ تم إخفاء زر تحميل المزيد - تم عرض جميع الهواتف');
        } else {
            loadMoreBtn.style.display = 'block';
            console.log(`🔘 زر تحميل المزيد ظاهر (${displayedPhones}/${totalPhones})`);
        }
    }
}

// ============== إنشاء بطاقة هاتف ==============
function createPhoneCard(phone) {
    const priceNum = parseInt(phone.price.replace(/,/g, ''));
    
    let badgeClass = '';
    let badgeText = '';
    
    if (priceNum >= 50000) {
        badgeClass = 'flagship-badge';
        badgeText = 'الأعلى';
    } else if (priceNum >= 30000) {
        badgeClass = 'high-badge';
        badgeText = 'مميز';
    } else if (priceNum >= 15000) {
        badgeClass = 'mid-badge';
        badgeText = 'متوسط';
    } else {
        badgeClass = 'budget-badge';
        badgeText = 'اقتصادي';
    }
    
    return `
        <div class="phone-card" data-id="${phone.id}">
            <div class="phone-badge ${badgeClass}">${badgeText}</div>
            <div class="phone-image">
                <img src="${phone.image}" alt="${phone.name}" onerror="this.src='https://via.placeholder.com/300x300/cccccc/ffffff?text=Phone+Image'">
            </div>
            <div class="phone-info">
                <div class="phone-brand">${getBrandName(phone.brand)}</div>
                <div class="phone-name">${phone.name}</div>
                <div class="phone-price">${phone.price} جنيه</div>
                <ul class="phone-specs">
                    <li><span class="spec-label">الشاشة:</span><span>${phone.specs.display.split(' ')[0]}</span></li>
                    <li><span class="spec-label">المعالج:</span><span>${phone.specs.processor.split(' ')[0]}</span></li>
                    <li><span class="spec-label">الذاكرة:</span><span>${phone.specs.ram}</span></li>
                </ul>
                <div class="phone-actions">
                    <button class="btn btn-primary view-details" data-id="${phone.id}">
                        <i class="fas fa-info-circle"></i> عرض التفاصيل
                    </button>
                    <button class="btn btn-outline compare-btn" data-id="${phone.id}">
                        <i class="fas fa-balance-scale"></i> مقارنة
                    </button>
                </div>
            </div>
        </div>
    `;
}

// ============== البحث مع الاقتراح التلقائي المحسّن ==============
function setupSearch() {
    const searchInput = document.getElementById('searchInput');
    const searchBtn = document.getElementById('searchBtn');
    
    if (!searchInput || !searchBtn) return;
    
    // إنشاء عنصر الاقتراحات
    const suggestionsContainer = document.createElement('div');
    suggestionsContainer.id = 'searchSuggestions';
    suggestionsContainer.className = 'search-suggestions';
    searchInput.parentNode.insertBefore(suggestionsContainer, searchInput.nextSibling);
    
    // تحسين البحث بحيث يبحث في جميع الحقول
    const searchPhones = (term) => {
        if (!term.trim()) return [];
        
        const searchTerm = term.toLowerCase();
        const results = [];
        const seenIds = new Set();
        
        phonesData.forEach(phone => {
            // حساب درجة المطابقة لكل هاتف
            let score = 0;
            
            // البحث في الاسم (أعلى درجة)
            if (phone.name.toLowerCase().includes(searchTerm)) {
                score += 100;
                // إذا بدأ الاسم بمصطلح البحث، زيادة الدرجة
                if (phone.name.toLowerCase().startsWith(searchTerm)) score += 50;
            }
            
            // البحث في الماركة
            const brandName = getBrandName(phone.brand).toLowerCase();
            if (brandName.includes(searchTerm)) {
                score += 80;
                if (brandName.startsWith(searchTerm)) score += 30;
            }
            
            // البحث في المعالج
            if (phone.specs.processor.toLowerCase().includes(searchTerm)) {
                score += 60;
            }
            
            // البحث في السعر
            const priceWithoutCommas = phone.price.replace(/,/g, '');
            if (priceWithoutCommas.includes(searchTerm)) {
                score += 40;
            }
            
            // إذا كان هناك أي مطابقة
            if (score > 0 && !seenIds.has(phone.id)) {
                results.push({ phone, score });
                seenIds.add(phone.id);
            }
        });
        
        // ترتيب النتائج حسب الدرجة
        return results
            .sort((a, b) => b.score - a.score)
            .slice(0, 8) // عرض أول 8 نتائج فقط
            .map(item => item.phone);
    };
    
    // إنشاء عنصر اقتراح
    const createSuggestionItem = (phone, isRecent = false) => {
        const item = document.createElement('div');
        item.className = 'suggestion-item';
        item.innerHTML = `
            <div class="suggestion-icon">
                ${isRecent ? '<i class="fas fa-history"></i>' : 
                  `<img src="${phone.image}" alt="${phone.name}" 
                        onerror="this.src='https://via.placeholder.com/40x40/cccccc/ffffff?text=Phone'">`}
            </div>
            <div class="suggestion-info">
                <div class="suggestion-name">${phone.name}</div>
                <div class="suggestion-details">
                    <span class="suggestion-brand">${getBrandName(phone.brand)}</span>
                    <span class="suggestion-price">${phone.price} جنيه</span>
                </div>
            </div>
            ${isRecent ? '<i class="fas fa-times remove-recent" title="إزالة من السجل"></i>' : ''}
        `;
        
        item.addEventListener('click', function(e) {
            if (!e.target.classList.contains('remove-recent')) {
                searchInput.value = phone.name;
                suggestionsContainer.style.display = 'none';
                performSearch();
                saveToRecentSearches(phone.name);
            }
        });
        
        return item;
    };
    
    // إظهار الاقتراحات
    const showSuggestions = (suggestions, searchTerm = '') => {
        suggestionsContainer.innerHTML = '';
        
        // الحصول على عمليات البحث الأخيرة
        const recentSearches = getRecentSearches().filter(term => 
            term.toLowerCase().includes(searchTerm.toLowerCase())
        );
        
        if (suggestions.length === 0 && recentSearches.length === 0 && searchTerm.length >= 2) {
            suggestionsContainer.innerHTML = `
                <div class="no-suggestions">
                    <i class="fas fa-search"></i>
                    <span>لا توجد نتائج لـ "${searchTerm}"</span>
                </div>
            `;
            suggestionsContainer.style.display = 'block';
            return;
        }
        
        // إظهار نتائج البحث
        if (suggestions.length > 0) {
            suggestions.forEach(phone => {
                suggestionsContainer.appendChild(createSuggestionItem(phone));
            });
        }
        
        // إظهار عمليات البحث الأخيرة
        if (recentSearches.length > 0 && searchTerm === '') {
            const recentHeader = document.createElement('div');
            recentHeader.className = 'suggestions-header';
            recentHeader.innerHTML = `<i class="fas fa-history"></i> عمليات البحث الأخيرة`;
            suggestionsContainer.appendChild(recentHeader);
            
            recentSearches.forEach(term => {
                const recentPhone = phonesData.find(p => 
                    p.name.toLowerCase() === term.toLowerCase()
                );
                
                if (recentPhone) {
                    const item = createSuggestionItem(recentPhone, true);
                    item.querySelector('.remove-recent').addEventListener('click', function(e) {
                        e.stopPropagation();
                        removeFromRecentSearches(term);
                        showSuggestions([], searchInput.value.trim());
                    });
                    suggestionsContainer.appendChild(item);
                } else {
                    const recentItem = document.createElement('div');
                    recentItem.className = 'suggestion-item recent-search';
                    recentItem.innerHTML = `
                        <div class="suggestion-icon">
                            <i class="fas fa-history"></i>
                        </div>
                        <div class="suggestion-info">
                            <div class="suggestion-name">${term}</div>
                            <div class="suggestion-details">
                                <span class="search-term">بحث سابق</span>
                            </div>
                        </div>
                        <i class="fas fa-times remove-recent" title="إزالة من السجل"></i>
                    `;
                    
                    recentItem.addEventListener('click', function(e) {
                        if (!e.target.classList.contains('remove-recent')) {
                            searchInput.value = term;
                            suggestionsContainer.style.display = 'none';
                            performSearch();
                        }
                    });
                    
                    recentItem.querySelector('.remove-recent').addEventListener('click', function(e) {
                        e.stopPropagation();
                        removeFromRecentSearches(term);
                        showSuggestions([], searchInput.value.trim());
                    });
                    
                    suggestionsContainer.appendChild(recentItem);
                }
            });
        }
        
        suggestionsContainer.style.display = 'block';
    };
    
    // إخفاء الاقتراحات عند النقر خارجها
    document.addEventListener('click', function(event) {
        if (!event.target.closest('#searchInput') && 
            !event.target.closest('#searchSuggestions') &&
            !event.target.closest('#searchBtn')) {
            suggestionsContainer.style.display = 'none';
        }
    });
    
    // إخفاء الاقتراحات عند الضغط على Escape
    searchInput.addEventListener('keydown', function(event) {
        if (event.key === 'Escape') {
            suggestionsContainer.style.display = 'none';
            this.blur();
        }
        if (event.key === 'ArrowDown' && suggestionsContainer.style.display === 'block') {
            event.preventDefault();
            const firstItem = suggestionsContainer.querySelector('.suggestion-item');
            if (firstItem) firstItem.focus();
        }
    });
    
    // التنقل بين الاقتراحات بالسهمين
    suggestionsContainer.addEventListener('keydown', function(event) {
        const items = this.querySelectorAll('.suggestion-item');
        const current = document.activeElement;
        let index = Array.from(items).indexOf(current);
        
        if (event.key === 'ArrowDown') {
            event.preventDefault();
            if (index < items.length - 1) items[index + 1].focus();
        }
        
        if (event.key === 'ArrowUp') {
            event.preventDefault();
            if (index > 0) items[index - 1].focus();
            else searchInput.focus();
        }
        
        if (event.key === 'Enter' && current.classList.contains('suggestion-item')) {
            current.click();
        }
    });
    
    // البحث أثناء الكتابة
    let searchTimeout;
    searchInput.addEventListener('input', function() {
        clearTimeout(searchTimeout);
        const term = this.value.trim();
        
        searchTimeout = setTimeout(() => {
            if (term.length >= 2) {
                const suggestions = searchPhones(term);
                showSuggestions(suggestions, term);
            } else if (term.length === 0) {
                showSuggestions([]);
            } else {
                suggestionsContainer.style.display = 'none';
            }
        }, 300); // تأخير 300 مللي ثانية
    });
    
    // التركيز على حقل البحث يعرض عمليات البحث الأخيرة
    searchInput.addEventListener('focus', function() {
        if (this.value.trim() === '') {
            showSuggestions([]);
        }
    });
    
    const performSearch = () => {
        const searchTerm = searchInput.value.trim().toLowerCase();
        console.log(`🔍 بحث عن: "${searchTerm}"`);
        
        if (searchTerm === '') {
            // إعادة ضبط العرض
            displayedPhones = 6;
            currentFilteredPhones = [];
            displayAllPhones();
            suggestionsContainer.style.display = 'none';
            return;
        }
        
        // فلترة الهواتف بناءً على البحث
        currentFilteredPhones = phonesData.filter(phone => {
            const phoneName = phone.name.toLowerCase();
            const brandName = getBrandName(phone.brand).toLowerCase();
            const processor = phone.specs.processor.toLowerCase();
            const price = phone.price.replace(/,/g, '');
            
            return phoneName.includes(searchTerm) || 
                   brandName.includes(searchTerm) ||
                   processor.includes(searchTerm) ||
                   price.includes(searchTerm);
        });
        
        const phonesGrid = document.getElementById('phonesGrid');
        if (!phonesGrid) return;
        
        phonesGrid.innerHTML = '';
        
        if (currentFilteredPhones.length === 0) {
            phonesGrid.innerHTML = `
                <div class="no-results">
                    <i class="fas fa-search" style="font-size: 64px; color: var(--gray); margin-bottom: 20px;"></i>
                    <h3>لم نعثر على نتائج لـ "${searchTerm}"</h3>
                    <p>جرب استخدام كلمات بحث أخرى أو تحقق من كتابة اسم الهاتف أو الماركة</p>
                    <button id="resetSearch" class="btn btn-primary">
                        <i class="fas fa-redo"></i> إعادة تعيين البحث
                    </button>
                </div>
            `;
            
            document.getElementById('loadMoreBtn').style.display = 'none';
            suggestionsContainer.style.display = 'none';
            
            // إضافة حدث لإعادة التعيين
            document.getElementById('resetSearch')?.addEventListener('click', () => {
                searchInput.value = '';
                displayedPhones = 6;
                currentFilteredPhones = [];
                displayAllPhones();
                suggestionsContainer.style.display = 'none';
            });
            
            return;
        }
        
        displayedPhones = 6;
        const displayedData = currentFilteredPhones.slice(0, displayedPhones);
        
        displayedData.forEach(phone => {
            phonesGrid.innerHTML += createPhoneCard(phone);
        });
        
        attachCardEvents();
        updateLoadMoreButton();
        suggestionsContainer.style.display = 'none';
        
        // التمرير إلى قسم النتائج
        const phonesSection = document.getElementById('all-phones');
        if (phonesSection) {
            setTimeout(() => {
                phonesSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }, 100);
        }
    };
    
    searchBtn.addEventListener('click', performSearch);
    searchInput.addEventListener('keyup', function(event) {
        if (event.key === 'Enter') performSearch();
    });
    
    console.log('✅ تم تهيئة نظام البحث المتقدم مع الاقتراحات');
}

// ============== إدارة عمليات البحث الأخيرة ==============
function getRecentSearches() {
    const recent = localStorage.getItem('recentSearches');
    return recent ? JSON.parse(recent).slice(0, 5) : [];
}

function saveToRecentSearches(searchTerm) {
    let recent = getRecentSearches();
    recent = recent.filter(term => term.toLowerCase() !== searchTerm.toLowerCase());
    recent.unshift(searchTerm);
    localStorage.setItem('recentSearches', JSON.stringify(recent.slice(0, 10)));
}

function removeFromRecentSearches(searchTerm) {
    let recent = getRecentSearches();
    recent = recent.filter(term => term.toLowerCase() !== searchTerm.toLowerCase());
    localStorage.setItem('recentSearches', JSON.stringify(recent));
}

// ============== الفلاتر - تم التصحيح هنا ==============
function setupFilters() {
    const brandFilter = document.getElementById('brandFilter');
    const priceFilter = document.getElementById('priceFilter');
    
    if (!brandFilter || !priceFilter) return;
    
    const applyFilters = () => {
        const selectedBrand = brandFilter.value;
        const selectedPrice = priceFilter.value;
        
        console.log(`🎛️ تطبيق فلاتر - الماركة: ${selectedBrand}, السعر: ${selectedPrice}`);
        
        // فلترة الهواتف من phonesData الأصلية دائمًا
        currentFilteredPhones = phonesData.filter(phone => {
            let matchBrand = true;
            let matchPrice = true;
            
            // فلترة الماركة
            if (selectedBrand !== 'all') {
                matchBrand = phone.brand === selectedBrand;
            }
            
            // فلترة السعر
            if (selectedPrice !== 'all') {
                const phonePrice = parseInt(phone.price.replace(/,/g, ''));
                
                switch(selectedPrice) {
                    case 'flagship':
                        matchPrice = phonePrice >= 50000;
                        break;
                    case 'high':
                        matchPrice = phonePrice >= 30000 && phonePrice < 50000;
                        break;
                    case 'mid':
                        matchPrice = phonePrice >= 15000 && phonePrice < 30000;
                        break;
                    case 'budget':
                        matchPrice = phonePrice < 15000;
                        break;
                }
            }
            
            return matchBrand && matchPrice;
        });
        
        displayedPhones = 6;
        displayAllPhones();
    };
    
    brandFilter.addEventListener('change', applyFilters);
    priceFilter.addEventListener('change', applyFilters);
    
    console.log('✅ تم تهيئة الفلاتر');
}

// ============== تحميل المزيد ==============
function loadMorePhones() {
    console.log('🔄 تحميل المزيد من الهواتف...');
    
    displayedPhones += 6;
    displayAllPhones();
    
    // إضافة تأثير سلس للتمرير
    const phonesGrid = document.getElementById('phonesGrid');
    if (phonesGrid) {
        phonesGrid.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
}

// ============== تحديث زر تحميل المزيد ==============
function updateLoadMoreButton() {
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    if (!loadMoreBtn) return;
    
    const totalPhones = currentFilteredPhones.length > 0 
        ? currentFilteredPhones.length 
        : phonesData.length;
    
    if (displayedPhones >= totalPhones) {
        loadMoreBtn.style.display = 'none';
    } else {
        loadMoreBtn.style.display = 'block';
        loadMoreBtn.innerHTML = `<i class="fas fa-plus"></i> تحميل المزيد (${displayedPhones}/${totalPhones})`;
    }
}

// ============== المقارنة ==============
function setupComparison() {
    console.log('⚖️ تهيئة نظام المقارنة...');
    
    // إضافة حدث لأزرار المقارنة في الكروت
    document.addEventListener('click', function(event) {
        if (event.target.classList.contains('compare-btn') || 
            event.target.closest('.compare-btn')) {
            
            const btn = event.target.classList.contains('compare-btn') 
                ? event.target 
                : event.target.closest('.compare-btn');
            
            const phoneId = parseInt(btn.getAttribute('data-id'));
            const phone = phonesData.find(p => p.id === phoneId);
            
            if (!phone) return;
            
            console.log(`➕ إضافة هاتف للمقارنة: ${phone.name}`);
            
            // التحقق مما إذا كان الهاتف مضافاً بالفعل
            const isPhone1 = currentComparison.phone1?.id === phoneId;
            const isPhone2 = currentComparison.phone2?.id === phoneId;
            
            if (isPhone1 || isPhone2) {
                showToast('هذا الهاتف موجود بالفعل في المقارنة');
                return;
            }
            
            // إضافة الهاتف الأول
            if (!currentComparison.phone1) {
                currentComparison.phone1 = phone;
                updateComparisonDisplay();
                showToast(`تم إضافة ${phone.name} كالهاتف الأول للمقارنة`);
            } 
            // إضافة الهاتف الثاني
            else if (!currentComparison.phone2) {
                currentComparison.phone2 = phone;
                updateComparisonDisplay();
                showToast(`تم إضافة ${phone.name} كالهاتف الثاني للمقارنة`);
                showComparisonResult();
            } 
            // إذا كان كلاهما موجودين
            else {
                showToast('للمقارنة بين هاتفين جديدين، اضغط على زر "مسح المقارنة" أولاً');
            }
        }
    });
    
    // إضافة حدث لأزرار تغيير الهاتف
    document.addEventListener('click', function(event) {
        if (event.target.classList.contains('change-phone') || 
            event.target.closest('.change-phone')) {
            
            const btn = event.target.classList.contains('change-phone') 
                ? event.target 
                : event.target.closest('.change-phone');
            
            const position = btn.getAttribute('data-position');
            showPhoneSelection(position);
        }
    });
    
    // إضافة حدث لمكان الهولد المباشر
    document.querySelectorAll('.comparison-placeholder').forEach(placeholder => {
        placeholder.addEventListener('click', function() {
            const position = this.parentElement.id.replace('phone', '');
            showPhoneSelection(position);
        });
    });
    
    // زر مسح المقارنة
    const clearBtn = document.getElementById('clearComparisonBtn');
    if (clearBtn) {
        clearBtn.addEventListener('click', function() {
            currentComparison = { phone1: null, phone2: null };
            updateComparisonDisplay();
            document.getElementById('comparisonResult').style.display = 'none';
            showToast('تم مسح المقارنة بنجاح');
        });
    }
    
    // إعادة ربط الأحداث بعد كل تحديث للعرض
    reattachComparisonEvents();
}

function updateComparisonDisplay() {
    const phone1Element = document.getElementById('phone1');
    const phone2Element = document.getElementById('phone2');
    
    if (!phone1Element || !phone2Element) return;
    
    if (currentComparison.phone1) {
        phone1Element.innerHTML = `
            <div class="comparison-phone-selected">
                <img src="${currentComparison.phone1.image}" alt="${currentComparison.phone1.name}">
                <h4>${currentComparison.phone1.name}</h4>
                <p class="comparison-price">${currentComparison.phone1.price} جنيه</p>
                <button class="btn btn-outline change-phone" data-position="1">
                    <i class="fas fa-exchange-alt"></i> تغيير
                </button>
            </div>
        `;
    } else {
        phone1Element.innerHTML = `
            <div class="comparison-placeholder">
                <i class="fas fa-plus"></i>
                <p>اختر الهاتف الأول</p>
            </div>
        `;
    }
    
    if (currentComparison.phone2) {
        phone2Element.innerHTML = `
            <div class="comparison-phone-selected">
                <img src="${currentComparison.phone2.image}" alt="${currentComparison.phone2.name}">
                <h4>${currentComparison.phone2.name}</h4>
                <p class="comparison-price">${currentComparison.phone2.price} جنيه</p>
                <button class="btn btn-outline change-phone" data-position="2">
                    <i class="fas fa-exchange-alt"></i> تغيير
                </button>
            </div>
        `;
    } else {
        phone2Element.innerHTML = `
            <div class="comparison-placeholder">
                <i class="fas fa-plus"></i>
                <p>اختر الهاتف الثاني</p>
            </div>
        `;
    }
    
    // إعادة ربط الأحداث
    setTimeout(() => {
        reattachComparisonEvents();
    }, 100);
}

function reattachComparisonEvents() {
    // إعادة ربط أحداث أزرار التغيير
    document.querySelectorAll('.change-phone').forEach(btn => {
        btn.removeEventListener('click', handleChangePhone);
        btn.addEventListener('click', handleChangePhone);
    });
    
    // إعادة ربط أحداث الهولدر
    document.querySelectorAll('.comparison-placeholder').forEach(placeholder => {
        placeholder.removeEventListener('click', handlePlaceholderClick);
        placeholder.addEventListener('click', handlePlaceholderClick);
    });
}

function handleChangePhone(event) {
    const btn = event.target.classList.contains('change-phone') 
        ? event.target 
        : event.target.closest('.change-phone');
    const position = btn.getAttribute('data-position');
    showPhoneSelection(position);
}

function handlePlaceholderClick(event) {
    const placeholder = event.target.closest('.comparison-placeholder');
    if (placeholder) {
        const parentId = placeholder.parentElement.id;
        const position = parentId.replace('phone', '');
        showPhoneSelection(position);
    }
}

function showComparisonResult() {
    if (!currentComparison.phone1 || !currentComparison.phone2) return;
    
    const resultElement = document.getElementById('comparisonResult');
    if (!resultElement) return;
    
    resultElement.style.display = 'block';
    
    const phone1 = currentComparison.phone1;
    const phone2 = currentComparison.phone2;
    
    let comparisonHTML = `
        <h3 style="margin-bottom: 20px; text-align: center; color: var(--primary);">
            <i class="fas fa-balance-scale"></i> مقارنة بين ${phone1.name} و ${phone2.name}
        </h3>
        <div class="comparison-table-container">
            <table class="comparison-table">
                <thead>
                    <tr>
                        <th>المواصفة</th>
                        <th style="background: rgba(99, 91, 255, 0.1);">${phone1.name}</th>
                        <th style="background: rgba(0, 212, 170, 0.1);">${phone2.name}</th>
                    </tr>
                </thead>
                <tbody>
    `;
    
    const specs1 = phone1.specs;
    const specs2 = phone2.specs;
    const allSpecs = new Set([...Object.keys(specs1), ...Object.keys(specs2)]);
    
    const specNames = {
        'display': 'الشاشة',
        'processor': 'المعالج',
        'ram': 'الذاكرة العشوائية',
        'storage': 'التخزين',
        'camera': 'الكاميرا الخلفية',
        'battery': 'البطارية',
        'os': 'نظام التشغيل',
        'charging': 'سرعة الشحن',
        'video': 'تصوير الفيديو',
        'frontCamera': 'الكاميرا الأمامية'
    };
    
    // تحديد ترتيب العرض
    const displayOrder = ['display', 'processor', 'ram', 'storage', 'camera', 'frontCamera', 'video', 'battery', 'charging', 'os'];
    
    // إضافة المواصفات بالترتيب المحدد
    displayOrder.forEach(spec => {
        if (allSpecs.has(spec)) {
            let specName = specNames[spec] || spec;
            let specValue1 = specs1[spec] || 'غير متوفر';
            let specValue2 = specs2[spec] || 'غير متوفر';
            
            // تنسيق خاص لحقل الفيديو إذا كان غير متوفر
            if (spec === 'video') {
                if (specValue1 === 'غير متوفر') {
                    specValue1 = getDefaultVideoCapability(phone1);
                }
                if (specValue2 === 'غير متوفر') {
                    specValue2 = getDefaultVideoCapability(phone2);
                }
            }
            
            comparisonHTML += `
                <tr>
                    <td><strong>${specName}</strong></td>
                    <td>${specValue1}</td>
                    <td>${specValue2}</td>
                </tr>
            `;
        }
    });
    
    // إضافة سعر
    comparisonHTML += `
            <tr style="background: linear-gradient(135deg, rgba(99, 91, 255, 0.05) 0%, rgba(0, 212, 170, 0.05) 100%);">
                <td><strong>السعر</strong></td>
                <td><strong style="color: var(--secondary);">${phone1.price} جنيه</strong></td>
                <td><strong style="color: var(--secondary);">${phone2.price} جنيه</strong></td>
            </tr>
        </tbody>
    </table>
    `;
    
    resultElement.innerHTML = comparisonHTML;
    
    // التمرير تلقائياً إلى نتيجة المقارنة
    setTimeout(() => {
        resultElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 300);
}

function getDefaultVideoCapability(phone) {
    const price = parseInt(phone.price.replace(/,/g, ''));
    if (price >= 50000) return 'تصوير فيديو 8K @ 24-30 إطار/ثانية';
    if (price >= 30000) return 'تصوير فيديو 4K @ 60 إطار/ثانية';
    if (price >= 15000) return 'تصوير فيديو 4K @ 30 إطار/ثانية';
    return 'تصوير فيديو 1080p @ 30 إطار/ثانية';
}

function showPhoneSelection(position) {
    console.log(`📱 عرض اختيار الهواتف للموضع ${position}`);
    
    let selectionHTML = `
        <div class="phone-selection-modal">
            <h3 style="margin-bottom: 20px; color: var(--primary);">
                <i class="fas fa-mobile-alt"></i> اختر هاتف للمقارنة
            </h3>
            <div class="phone-selection-grid">
    `;
    
    phonesData.forEach(phone => {
        // تحقق إذا كان الهاتف مختار بالفعل
        const isSelected = (position === '1' && currentComparison.phone1?.id === phone.id) ||
                          (position === '2' && currentComparison.phone2?.id === phone.id);
        
        selectionHTML += `
            <div class="phone-selection-item ${isSelected ? 'selected' : ''}" data-id="${phone.id}">
                <img src="${phone.image}" alt="${phone.name}" onerror="this.src='https://via.placeholder.com/100x100/cccccc/ffffff?text=Phone'">
                <div class="phone-selection-info">
                    <div class="phone-selection-name">${phone.name}</div>
                    <div class="phone-selection-brand">${getBrandName(phone.brand)}</div>
                    <div class="phone-selection-price">${phone.price} جنيه</div>
                    ${isSelected ? '<div class="selection-badge"><i class="fas fa-check"></i> مختار</div>' : ''}
                </div>
            </div>
        `;
    });
    
    selectionHTML += `
            </div>
            <div style="text-align: center; margin-top: 30px;">
                <button id="cancelSelection" class="btn btn-outline">
                    <i class="fas fa-times"></i> إلغاء
                </button>
            </div>
        </div>
    `;
    
    const modalContent = document.getElementById('modalContent');
    if (!modalContent) return;
    
    modalContent.innerHTML = selectionHTML;
    document.getElementById('phoneModal').style.display = 'block';
    
    // إضافة الأحداث لعناصر الاختيار
    setTimeout(() => {
        document.querySelectorAll('.phone-selection-item').forEach(item => {
            item.addEventListener('click', function() {
                const phoneId = parseInt(this.getAttribute('data-id'));
                const phone = phonesData.find(p => p.id === phoneId);
                
                if (phone) {
                    if (position === '1') {
                        currentComparison.phone1 = phone;
                    } else {
                        currentComparison.phone2 = phone;
                    }
                    
                    updateComparisonDisplay();
                    document.getElementById('phoneModal').style.display = 'none';
                    
                    if (currentComparison.phone1 && currentComparison.phone2) {
                        showComparisonResult();
                    }
                }
            });
        });
        
        // زر الإلغاء
        document.getElementById('cancelSelection')?.addEventListener('click', function() {
            document.getElementById('phoneModal').style.display = 'none';
        });
    }, 100);
}

// ============== فلترة حسب الماركات ==============
function setupBrandFiltering() {
    document.querySelectorAll('.brand-card').forEach(card => {
        card.addEventListener('click', function() {
            const brand = this.getAttribute('data-brand');
            const brandFilter = document.getElementById('brandFilter');
            
            if (brandFilter) {
                brandFilter.value = brand;
                const event = new Event('change');
                brandFilter.dispatchEvent(event);
                
                // التمرير إلى قسم الهواتف
                const phonesSection = document.getElementById('all-phones');
                if (phonesSection) {
                    phonesSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
                
                showToast(`عرض هواتف ${getBrandName(brand)}`);
            }
        });
    });
}

// ============== عرض تفاصيل الهاتف ==============
function attachCardEvents() {
    document.querySelectorAll('.view-details').forEach(button => {
        button.addEventListener('click', function() {
            const phoneId = parseInt(this.getAttribute('data-id'));
            const phone = phonesData.find(p => p.id === phoneId);
            if (phone) {
                showPhoneDetails(phone);
            }
        });
    });
    
    // إعادة ربط أحداث أزرار المقارنة في الكروت
    document.querySelectorAll('.compare-btn').forEach(button => {
        button.addEventListener('click', function() {
            const phoneId = parseInt(this.getAttribute('data-id'));
            const phone = phonesData.find(p => p.id === phoneId);
            
            if (phone) {
                // التحقق مما إذا كان الهاتف مضافاً بالفعل
                const isPhone1 = currentComparison.phone1?.id === phoneId;
                const isPhone2 = currentComparison.phone2?.id === phoneId;
                
                if (isPhone1 || isPhone2) {
                    showToast('هذا الهاتف موجود بالفعل في المقارنة');
                    return;
                }
                
                if (!currentComparison.phone1) {
                    currentComparison.phone1 = phone;
                    updateComparisonDisplay();
                    showToast(`تم إضافة ${phone.name} كالهاتف الأول للمقارنة`);
                } 
                // إضافة الهاتف الثاني
                else if (!currentComparison.phone2) {
                    currentComparison.phone2 = phone;
                    updateComparisonDisplay();
                    showToast(`تم إضافة ${phone.name} كالهاتف الثاني للمقارنة`);
                    showComparisonResult();
                } 
                // إذا كان كلاهما موجودين
                else {
                    showToast('للمقارنة بين هاتفين جديدين، اضغط على زر "مسح المقارنة" أولاً');
                }
            }
        });
    });
    
    console.log(`🔗 تم ربط أحداث ${document.querySelectorAll('.view-details').length} زر عرض التفاصيل`);
}

function showPhoneDetails(phone) {
    const modalContent = document.getElementById('modalContent');
    if (!modalContent) return;
    
    const price = parseInt(phone.price.replace(/,/g, ''));
    
    let detailsHTML = `
        <div class="phone-detail">
            <div class="phone-detail-header">
                <div class="phone-detail-image">
                    <img src="${phone.image}" alt="${phone.name}" onerror="this.src='https://via.placeholder.com/400x400/cccccc/ffffff?text=Phone+Image'">
                </div>
                <div class="phone-detail-info">
                    <h1 class="phone-detail-name">${phone.name}</h1>
                    <div class="phone-detail-brand">
                        <i class="fas fa-tag"></i> ${getBrandName(phone.brand)}
                    </div>
                    <div class="phone-detail-price">${phone.price} جنيه</div>
                    <div class="phone-detail-badge">
                        ${price >= 50000 ? '<span class="phone-badge flagship-badge"><i class="fas fa-crown"></i> الأعلى</span>' : ''}
                        ${price >= 30000 && price < 50000 ? '<span class="phone-badge high-badge"><i class="fas fa-gem"></i> مميز</span>' : ''}
                        ${price >= 15000 && price < 30000 ? '<span class="phone-badge mid-badge"><i class="fas fa-star"></i> متوسط</span>' : ''}
                        ${price < 15000 ? '<span class="phone-badge budget-badge"><i class="fas fa-wallet"></i> اقتصادي</span>' : ''}
                    </div>
                    <p class="phone-detail-description">${getPhoneDescription(phone.brand)}</p>
                    <div class="phone-detail-actions">
                        <button class="btn btn-primary add-to-comparison" data-id="${phone.id}">
                            <i class="fas fa-balance-scale"></i> إضافة للمقارنة
                        </button>
                    </div>
                </div>
            </div>
            
            <div class="specs-grid">
                <div class="specs-category">
                    <h4><i class="fas fa-tv"></i> مواصفات الشاشة</h4>
                    <ul>
                        <li><span class="spec-label">الحجم:</span> <span class="spec-value">${phone.specs.display}</span></li>
                        <li><span class="spec-label">النوع:</span> <span class="spec-value">${getDisplayType(phone.brand, price)}</span></li>
                        <li><span class="spec-label">الدقة:</span> <span class="spec-value">${getDisplayResolution(price)}</span></li>
                    </ul>
                </div>
                
                <div class="specs-category">
                    <h4><i class="fas fa-microchip"></i> الأداء</h4>
                    <ul>
                        <li><span class="spec-label">المعالج:</span> <span class="spec-value">${phone.specs.processor}</span></li>
                        <li><span class="spec-label">الذاكرة:</span> <span class="spec-value">${phone.specs.ram}</span></li>
                        <li><span class="spec-label">التخزين:</span> <span class="spec-value">${phone.specs.storage}</span></li>
                    </ul>
                </div>
                
                <div class="specs-category">
                    <h4><i class="fas fa-camera"></i> الكاميرا</h4>
                    <ul>
                        <li><span class="spec-label">الكاميرا الخلفية:</span> <span class="spec-value">${phone.specs.camera}</span></li>
                        <li><span class="spec-label">الكاميرا الأمامية:</span> <span class="spec-value">${phone.specs.frontCamera || getFrontCamera(phone)}</span></li>
                        <li><span class="spec-label">تصوير الفيديو:</span> <span class="spec-value">${phone.specs.video || getDefaultVideoCapability(phone)}</span></li>
                    </ul>
                </div>
                
                <div class="specs-category">
                    <h4><i class="fas fa-battery-full"></i> البطارية والتشغيل</h4>
                    <ul>
                        <li><span class="spec-label">سعة البطارية:</span> <span class="spec-value">${phone.specs.battery}</span></li>
                        <li><span class="spec-label">سرعة الشحن:</span> <span class="spec-value">${phone.specs.charging || getChargingSpeed(phone)}</span></li>
                        <li><span class="spec-label">نظام التشغيل:</span> <span class="spec-value">${phone.specs.os}</span></li>
                    </ul>
                </div>
            </div>
        </div>
    `;
    
    modalContent.innerHTML = detailsHTML;
    document.getElementById('phoneModal').style.display = 'block';
    
    // إضافة حدث لزر إضافة للمقارنة
    setTimeout(() => {
        document.querySelector('.add-to-comparison')?.addEventListener('click', function() {
            const phoneId = parseInt(this.getAttribute('data-id'));
            const phone = phonesData.find(p => p.id === phoneId);
            
            if (phone) {
                // التحقق مما إذا كان الهاتف مضافاً بالفعل
                const isPhone1 = currentComparison.phone1?.id === phoneId;
                const isPhone2 = currentComparison.phone2?.id === phoneId;
                
                if (isPhone1 || isPhone2) {
                    showToast('هذا الهاتف موجود بالفعل في المقارنة');
                    return;
                }
                
                if (!currentComparison.phone1) {
                    currentComparison.phone1 = phone;
                    showToast(`تم إضافة ${phone.name} كالهاتف الأول للمقارنة`);
                } else if (!currentComparison.phone2) {
                    currentComparison.phone2 = phone;
                    showToast(`تم إضافة ${phone.name} كالهاتف الثاني للمقارنة`);
                } else if (currentComparison.phone1 && currentComparison.phone2) {
                    showToast('للمقارنة بين هاتفين جديدين، اضغط على زر "مسح المقارنة" أولاً');
                    return;
                }
                
                updateComparisonDisplay();
                
                if (currentComparison.phone1 && currentComparison.phone2) {
                    showComparisonResult();
                }
            }
        });
    }, 100);
}

// ============== تهيئة المودال ==============
function setupModal() {
    const closeModal = document.querySelector('.close-modal');
    const modal = document.getElementById('phoneModal');
    
    if (closeModal) {
        closeModal.addEventListener('click', function() {
            modal.style.display = 'none';
        });
    }
    
    window.addEventListener('click', function(event) {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });
    
    console.log('✅ تم تهيئة المودال');
}

// ============== تأثيرات التمرير ==============
function setupScrollEffects() {
    // تأثيرات ظهور العناصر
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
            }
        });
    }, observerOptions);
    
    // مراقبة جميع الأقسام
    document.querySelectorAll('.section').forEach(section => {
        observer.observe(section);
    });
}

// ============== وظائف مساعدة ==============
function getBrandName(brand) {
    const brands = {
        samsung: 'سامسونج',
        apple: 'أبل',
        xiaomi: 'شاومي',
        huawei: 'هواوي',
        oppo: 'أوبو',
        nokia: 'نوكيا',
        oneplus: 'ون بلص',
        vivo: 'فيفو',
        realme: 'ريلمي',
        honor: 'هونر',
        redmagic: 'ريد ماجيك',
        infinix: 'إنفينكس',
        motorola: 'موتورولا'
    };
    return brands[brand] || brand;
}

function getPhoneDescription(brand) {
    const descriptions = {
        samsung: 'هاتف ذكي من سامسونج يتميز بتصميم أنيق، شاشة  متطورة، وأداء قوي مع معالجات Exynos أو Snapdragon.',
        apple: 'منتجات أبل الراقية بنظام iOS السلس، كاميرات متميزة، ومعالجات A-Series القوية التي توفر أداءً استثنائياً.',
        xiaomi: 'هواتف شاومي تقدم أفضل قيمة مقابل المال مع مواصفات راقية وأسعار تنافسية، تتميز بكاميرات ممتازة وبطاريات طويلة الأمد.',
        huawei: 'هواتف هواوي تتميز بتقنيات الكاميرا المتطورة مع شراكات Leica، وأداء قوي مع معالجات Kirin، وتصميم فاخر.',
        oppo: 'أوبو رائدة في تكنولوجيا الشحن السريع والكاميرات المتميزة، تقدم هواتف بتصميم أنيق وأداء متوازن.',
        nokia: 'نوكيا توفر هواتف ذات متانة عالية، تحديثات طويلة الأمد، وتجربة Android نظيفة وخالية من الإضافات.',
        oneplus: 'ون بلص تقدم هواتف راقية بأداء متميز مع شعار "الأسرع على الإطلاق"، شاشات سلسة، وشحن سريع فائق.',
        vivo: 'فيفو معروفة بهواتف الكاميرا المميزة، خاصةً هواتف السيلفي، وتقنيات العرض المتطورة مثل الشاشات المنحنية.',
        realme: 'ريلمي تقدم هواتف بأداء قوي وسعر منافس جداً، مع تركيز كبير على تجربة الألعاب والأداء العام.',
        honor: 'هونر توفر هواتف بتقنيات متقدمة وأسعار معقولة، مع التركيز على التصميم والأداء المتوازن.',
        redmagic: 'ريد ماجيك متخصصة في هواتف الألعاب بأداء قوي، أنظمة تبريد متطورة، وتصميم عدواني مع إضاءة RGB.',
        infinix: 'إنفينكس توفر هواتف بميزات متقدمة وبأسعار معقولة، مع تركيز على البطاريات الكبيرة والشحن السريع.',
        motorola: 'موتورولا: علامة تجارية تاريخية بهواتف متينة وأداء موثوق، مع تحديثات سريعة وتجربة Android نقية.'
    };
    return descriptions[brand] || 'هاتف ذكي متطور مع مواصفات مميزة، أداء قوي، وتجربة مستخدم سلسة.';
}

function getDisplayType(brand, price) {
    if (brand === 'samsung' && price >= 50000) return 'Dynamic AMOLED 2X';
    if (brand === 'apple') return 'Super Retina XDR';
    if (price >= 30000) return 'AMOLED أو OLED';
    if (price >= 15000) return 'AMOLED';
    return 'LCD أو IPS';
}

function getDisplayResolution(price) {
    if (price >= 50000) return 'QHD+ (1440x3088 بكسل)';
    if (price >= 30000) return 'FHD+ (1080x2400 بكسل)';
    if (price >= 15000) return 'FHD+ (1080x2400 بكسل)';
    return 'HD+ (720x1600 بكسل)';
}

function getFrontCamera(phone) {
    const price = parseInt(phone.price.replace(/,/g, ''));
    if (price >= 50000) return '12 ميجابكسل مع HDR و Auto Focus';
    if (price >= 30000) return '32 ميجابكسل مع AI Portrait';
    if (price >= 15000) return '16-20 ميجابكسل';
    return '8-13 ميجابكسل';
}

function getChargingSpeed(phone) {
    const price = parseInt(phone.price.replace(/,/g, ''));
    if (price >= 50000) return '45 واط أو أعلى';
    if (price >= 30000) return '30-80 واط';
    if (price >= 15000) return '15-33 واط';
    return '10-18 واط';
}

// ============== التوست ميسدج ==============
function showToast(message) {
    // إزالة التوست القديم إذا كان موجود
    const oldToast = document.querySelector('.toast-message');
    if (oldToast) oldToast.remove();
    
    // إنشاء التوست الجديد
    const toast = document.createElement('div');
    toast.className = 'toast-message';
    toast.innerHTML = `
        <div class="toast-content">
            <i class="fas fa-check-circle"></i>
            <span>${message}</span>
        </div>
    `;
    
    document.body.appendChild(toast);
    
    // إظهار التوست
    setTimeout(() => {
        toast.classList.add('show');
    }, 100);
    
    // إخفاء التوست بعد 3 ثواني
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => {
            toast.remove();
        }, 300);
    }, 3000);
}

// ============== إضافة ستايل للاقتراحات والتوست ==============
const advancedStyles = document.createElement('style');
advancedStyles.textContent = `
/* ستايلات نظام الاقتراحات المتقدم */
.search-suggestions {
    position: absolute;
    top: calc(100% + 8px);
    left: 0;
    right: 0;
    background: white;
    border-radius: var(--radius-lg);
    box-shadow: var(--shadow-xl);
    z-index: 9999;
    margin-top: 0;
    max-height: 400px;
    overflow-y: auto;
    display: none;
    border: 1px solid var(--gray-light);
    animation: fadeIn 0.2s ease;
}

@keyframes fadeIn {
    from { opacity: 0; transform: translateY(-10px); }
    to { opacity: 1; transform: translateY(0); }
}

.suggestion-item {
    display: flex;
    align-items: center;
    padding: 12px 15px;
    cursor: pointer;
    border-bottom: 1px solid var(--gray-light);
    transition: all 0.2s ease;
    outline: none;
}

.suggestion-item:last-child {
    border-bottom: none;
}

.suggestion-item:hover,
.suggestion-item:focus {
    background: rgba(99, 91, 255, 0.08);
    transform: translateX(5px);
}

.suggestion-item.recent-search:hover {
    background: rgba(0, 212, 170, 0.08);
}

.suggestion-icon {
    width: 40px;
    height: 40px;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-left: 12px;
    border-radius: 8px;
    background: var(--gray-lightest);
    flex-shrink: 0;
}

.suggestion-icon img {
    width: 32px;
    height: 32px;
    object-fit: contain;
    border-radius: 6px;
}

.suggestion-icon i {
    color: var(--gray);
    font-size: 16px;
}

.suggestion-info {
    flex: 1;
    min-width: 0;
}

.suggestion-name {
    font-weight: 600;
    color: var(--primary);
    font-size: 15px;
    margin-bottom: 4px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}

.suggestion-details {
    display: flex;
    gap: 12px;
    font-size: 13px;
}

.suggestion-brand {
    color: var(--gray);
    background: rgba(99, 91, 255, 0.1);
    padding: 2px 8px;
    border-radius: 4px;
}

.suggestion-price {
    color: var(--secondary);
    font-weight: 600;
}

.search-term {
    color: var(--gray);
    font-style: italic;
}

.remove-recent {
    color: var(--gray);
    padding: 4px;
    border-radius: 4px;
    transition: all 0.2s ease;
    cursor: pointer;
    opacity: 0.6;
}

.remove-recent:hover {
    color: var(--danger);
    background: rgba(255, 99, 99, 0.1);
    opacity: 1;
}

.suggestions-header {
    padding: 12px 15px;
    color: var(--gray);
    font-size: 13px;
    font-weight: 600;
    border-bottom: 1px solid var(--gray-light);
    background: var(--gray-lightest);
    display: flex;
    align-items: center;
    gap: 8px;
}

.suggestions-header i {
    font-size: 14px;
}

.no-suggestions {
    padding: 30px 20px;
    text-align: center;
    color: var(--gray);
}

.no-suggestions i {
    font-size: 40px;
    margin-bottom: 10px;
    color: var(--gray-light);
    display: block;
}

.no-suggestions span {
    display: block;
    margin-top: 5px;
}

/* ستايلات التوست */
.toast-message {
    position: fixed;
    bottom: 30px;
    right: 30px;
    background: var(--primary);
    color: white;
    padding: 15px 25px;
    border-radius: var(--radius-lg);
    box-shadow: var(--shadow-lg);
    z-index: 9999;
    transform: translateY(100px);
    opacity: 0;
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.toast-message.show {
    transform: translateY(0);
    opacity: 1;
}

.toast-content {
    display: flex;
    align-items: center;
    gap: 10px;
}

.toast-content i {
    font-size: 20px;
    color: var(--accent);
}

/* تصميم متجاوب */
@media (max-width: 768px) {
    .search-suggestions {
        position: fixed;
        top: 60px;
        left: 10px;
        right: 10px;
        max-height: 60vh;
        z-index: 10000;
    }
    
    .suggestion-item {
        padding: 10px 12px;
    }
    
    .suggestion-icon {
        width: 36px;
        height: 36px;
        margin-left: 10px;
    }
    
    .suggestion-icon img {
        width: 28px;
        height: 28px;
    }
    
    .toast-message {
        left: 20px;
        right: 20px;
        bottom: 20px;
        text-align: center;
    }
}
`;
document.head.appendChild(advancedStyles);

console.log('🚀 تم تحميل جميع الوظائف بنجاح!');