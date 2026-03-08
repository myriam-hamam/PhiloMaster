/* js/script.js */

const translations = {
    "en": {
        "home": "Home",
        "about": "About Us",
        "products": "Products",
        "contact": "Contact",
        "hero_title": "Welcome to Philo Master",
        "hero_desc": "Your trusted partner for trading Masterbatch Colors & Recycled Materials.",
        "view_products_btn": "Explore Our Products",
        "why_choose_us": "Why Choose Us?",
        "feat_1_title": "Premium Quality",
        "feat_1_desc": "We ensure top-tier materials that meet the highest industry standards.",
        "feat_2_title": "Trusted Partner",
        "feat_2_desc": "Years of experience building strong relationships with our clients.",
        "feat_3_title": "Sustainable Solutions",
        "feat_3_desc": "Providing excellent recycled materials for eco-friendly manufacturing.",
        "about_main_title": "Who We Are",
        "about_main_p1": "Philo Master Company is a leading enterprise specializing in trading Masterbatch Colors and Recycled Materials.",
        "about_main_p2": "Under the expert management of Eng. Maher Hamam Ibrahim, we are dedicated to supplying the plastics and manufacturing industries with the highest quality inputs available in the market.",
        "our_mission": "Our Mission",
        "mission_text": "To deliver consistent, vibrant, and reliable materials that empower our clients' manufacturing processes.",
        "our_vision": "Our Vision",
        "vision_text": "To be the number one trusted supplier for masterbatch and recycled materials across the region.",
        "products_title": "Our Materials & Additives",
        "products_desc": "We provide an extensive range of masterbatch and raw materials for your production lines.",
        "mat_1": "Masterbatch suitable for all materials",
        "mat_2": "Pigment colors for pelletizing",
        "mat_3": "Polyamide pelletized materials",
        "mat_4": "ABS",
        "mat_5": "Polypropylene",
        "mat_6": "Antishock",
        "mat_7": "Polyacetal",
        "mat_8": "Crushed colors for injection and pelletizing",
        "mat_9": "Carbon Black",
        "mat_10": "Titanium",
        "mat_11": "PET Colors",
        "mat_12": "All material additives",
        "contact_title": "Get In Touch",
        "contact_person": "Eng. Maher Hamam Ibrahim",
        "location_value": "Shubra El Kheima",
        "company_name": "Philo Master",
        "footer_brand_desc": "Trading Masterbatch Colors & Recycled Materials | Quality Guaranteed",
        "footer_address_title": "Address",
        "footer_contact_title": "Contact Us",
        "all_rights": "All Rights Reserved"
    },
    "ar": {
        "home": "الرئيسية",
        "about": "من نحن",
        "products": "منتجاتنا",
        "contact": "اتصل بنا",
        "hero_title": "مرحباً بكم في فيلو ماستر",
        "hero_desc": "شريكك الموثوق لتجارة ألوان الماسترباتش وخامات الريسايكل.",
        "view_products_btn": "تصفح منتجاتنا",
        "why_choose_us": "لماذا تختارنا؟",
        "feat_1_title": "جودة عالية",
        "feat_1_desc": "نضمن توفير خامات عالية الجودة تلبي أعلى معايير الصناعة.",
        "feat_2_title": "شريك موثوق",
        "feat_2_desc": "سنوات من الخبرة في بناء علاقات قوية مع عملائنا.",
        "feat_3_title": "حلول مستدامة",
        "feat_3_desc": "توفير خامات ريسايكل ممتازة لتصنيع صديق للبيئة.",
        "about_main_title": "من نحن",
        "about_main_p1": "شركة فيلو ماستر هي مؤسسة رائدة متخصصة في تجارة ألوان الماسترباتش وخامات الريسايكل.",
        "about_main_p2": "تحت إدارة م. ماهر حمام إبراهيم، نكرس جهودنا لتزويد صناعات البلاستيك والتصنيع بأعلى جودة من المدخلات المتاحة في السوق.",
        "our_mission": "مهمتنا",
        "mission_text": "تقديم خامات متناسقة وموثوقة لتمكين عمليات التصنيع لعملائنا.",
        "our_vision": "رؤيتنا",
        "vision_text": "أن نكون المورد الأول والموثوق للماسترباتش وخامات الريسايكل في المنطقة.",
        "products_title": "خاماتنا وإضافاتنا",
        "products_desc": "نحن نوفر مجموعة واسعة من الماسترباتش والخامات لخطوط الإنتاج الخاصة بك.",
        "mat_1": "ماستر باتش مناسب لجميع الخامات",
        "mat_2": "الوان بيجمانت للتخريز",
        "mat_3": "خامات مخرز بولي اميد",
        "mat_4": "Abs",
        "mat_5": "بروبلين",
        "mat_6": "انتشوك",
        "mat_7": "بولي اسيتال",
        "mat_8": "الوان كسر للحقن والتخريز",
        "mat_9": "كاربون بلاك",
        "mat_10": "تيتانيوم",
        "mat_11": "الوان pet",
        "mat_12": "جميع اضافات الخامات",
        "contact_title": "تواصل معنا",
        "contact_person": "م. ماهر حمام إبراهيم",
        "location_value": "شبرا الخيمة",
        "company_name": "فيلو ماستر",
        "footer_brand_desc": "لتجارة ألوان الماسترباتش وخامات الريسايكل | جودة مضمونة",
        "footer_address_title": "العنوان",
        "footer_contact_title": "تواصل معنا",
        "all_rights": "جميع الحقوق محفوظة لشركة"
    }
};

// --- LANGUAGE TOGGLE LOGIC ---
const langBtn = document.getElementById('lang-btn');
let currentLang = localStorage.getItem('lang') || 'en';

function setLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('lang', lang);
    
    // Change page direction
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    
    // Change Button Text
    if(langBtn) langBtn.textContent = lang === 'ar' ? 'English' : 'عربي';
    
    // Update all text on the page
    const elements = document.querySelectorAll('[data-key]');
    elements.forEach(el => {
        const key = el.getAttribute('data-key');
        if (translations[lang] && translations[lang][key]) {
            el.textContent = translations[lang][key];
        }
    });
}

if(langBtn) {
    langBtn.addEventListener('click', () => {
        setLanguage(currentLang === 'en' ? 'ar' : 'en');
    });
}
// Run on page load
setLanguage(currentLang);

// --- DARK MODE LOGIC ---
const themeBtn = document.getElementById('theme-btn');
let isDarkMode = localStorage.getItem('darkMode') === 'true';

function setTheme(isDark) {
    isDarkMode = isDark;
    localStorage.setItem('darkMode', isDark);
    
    if (isDark) {
        document.body.classList.add('dark-mode');
        if(themeBtn) themeBtn.textContent = '☀️ Light';
    } else {
        document.body.classList.remove('dark-mode');
        if(themeBtn) themeBtn.textContent = '🌙 Dark';
    }
}

if(themeBtn) {
    themeBtn.addEventListener('click', () => {
        setTheme(!isDarkMode);
    });
}
// Run on page load
setTheme(isDarkMode);