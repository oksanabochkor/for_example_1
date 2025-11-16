// AmanitaHub - Main JavaScript File

// ==================== CONFIGURATION ====================
// TODO: Add your API keys and configuration here

// LiqPay Configuration
// const LIQPAY_PUBLIC_KEY = 'YOUR_LIQPAY_PUBLIC_KEY';
// const LIQPAY_PRIVATE_KEY = 'YOUR_LIQPAY_PRIVATE_KEY';

// PayPal Configuration
// const PAYPAL_MERCHANT_ID = 'YOUR_PAYPAL_MERCHANT_ID';

// Apple Pay Configuration
// Make sure to add your domain verification file to:
// /.well-known/apple-developer-merchantid-domain-association

// Contact Email Configuration
// const CONTACT_EMAIL = 'info@amanitahub.com';

// ==================== TRANSLATIONS ====================
const translations = {
    en: {
        home: 'Home',
        catalog: 'Catalog',
        about: 'About Us',
        certificates: 'Certificates',
        contacts: 'Contacts',
        cart: 'Cart',
        search: 'Search products...',
        heroTitle: 'Premium Amanita Mushrooms',
        heroSubtitle: 'Natural, Eco-Friendly, Certified Quality',
        shopNow: 'Shop Now',
        learnMore: 'Learn More',
        ecoMessage: 'We harvest sustainably and deliver nature\'s finest mushrooms to your door',
        aboutTitle: 'About AmanitaHub',
        aboutText: 'We are dedicated to providing the highest quality Amanita mushrooms, harvested sustainably from pristine forests. Our eco-friendly approach ensures that nature remains untouched for future generations.',
        featuredProducts: 'Featured Products',
        customerReviews: 'Customer Reviews',
        wholesaleTitle: 'Wholesale Available',
        wholesaleText: 'Special prices for bulk orders over 1kg',
        wholesaleButton: 'Contact Us',
        filters: 'Filters',
        sortBy: 'Sort By',
        priceAsc: 'Price: Low to High',
        priceDesc: 'Price: High to Low',
        nameAsc: 'Name: A-Z',
        allProducts: 'All Products',
        retail: 'Retail',
        wholesale: 'Wholesale',
        from: 'from',
        description: 'Description',
        selectWeight: 'Select Weight',
        price: 'Price',
        addToCart: 'Add to Cart',
        reviews: 'Reviews',
        yourCart: 'Your Cart',
        emptyCart: 'Your cart is empty',
        continueShopping: 'Continue Shopping',
        quantity: 'Quantity',
        total: 'Total',
        proceedToCheckout: 'Proceed to Checkout',
        checkout: 'Checkout',
        customerInfo: 'Customer Information',
        fullName: 'Full Name',
        phone: 'Phone',
        email: 'Email',
        address: 'Delivery Address',
        comment: 'Comment (optional)',
        paymentMethod: 'Payment Method',
        placeOrder: 'Place Order',
        aboutPageTitle: 'About AmanitaHub',
        ourMission: 'Our Mission',
        missionText: 'To provide the finest quality Amanita mushrooms while maintaining sustainable harvesting practices and preserving natural ecosystems.',
        ourValues: 'Our Values',
        quality: 'Quality',
        qualityText: 'We ensure every mushroom meets our strict quality standards',
        sustainability: 'Sustainability',
        sustainabilityText: 'Eco-friendly harvesting methods that protect nature',
        trust: 'Trust',
        trustText: 'Certified products with full transparency',
        certificatesTitle: 'Our Certificates',
        certificatesText: 'All our products are certified and meet the highest quality standards',
        quickLinks: 'Quick Links',
        contactUs: 'Contact Us',
        followUs: 'Follow Us',
        sendMessage: 'Send Message',
        yourName: 'Your Name',
        yourEmail: 'Your Email',
        message: 'Message',
        send: 'Send',
        rights: '© 2025 AmanitaHub. All rights reserved.',
    },
    ua: {
        home: 'Головна',
        catalog: 'Каталог',
        about: 'Про нас',
        certificates: 'Сертифікати',
        contacts: 'Контакти',
        cart: 'Кошик',
        search: 'Пошук товарів...',
        heroTitle: 'Преміум Гриби Мухомор',
        heroSubtitle: 'Натуральні, Екологічні, Сертифіковані',
        shopNow: 'Купити',
        learnMore: 'Дізнатися більше',
        ecoMessage: 'Ми збираємо екологічно та доставляємо найкращі гриби природи до ваших дверей',
        aboutTitle: 'Про AmanitaHub',
        aboutText: 'Ми прагнемо надавати найвищу якість грибів мухоморів, зібраних екологічно з чистих лісів. Наш екологічний підхід забезпечує збереження природи для майбутніх поколінь.',
        featuredProducts: 'Рекомендовані товари',
        customerReviews: 'Відгуки клієнтів',
        wholesaleTitle: 'Оптові продажі',
        wholesaleText: 'Спеціальні ціни на замовлення від 1кг',
        wholesaleButton: 'Зв\'язатися',
        filters: 'Фільтри',
        sortBy: 'Сортувати',
        priceAsc: 'Ціна: за зростанням',
        priceDesc: 'Ціна: за спаданням',
        nameAsc: 'Назва: А-Я',
        allProducts: 'Всі товари',
        retail: 'Роздріб',
        wholesale: 'Опт',
        from: 'від',
        description: 'Опис',
        selectWeight: 'Оберіть вагу',
        price: 'Ціна',
        addToCart: 'Додати в кошик',
        reviews: 'Відгуки',
        yourCart: 'Ваш кошик',
        emptyCart: 'Ваш кошик порожній',
        continueShopping: 'Продовжити покупки',
        quantity: 'Кількість',
        total: 'Разом',
        proceedToCheckout: 'Оформити замовлення',
        checkout: 'Оформлення',
        customerInfo: 'Інформація про клієнта',
        fullName: 'Повне ім\'я',
        phone: 'Телефон',
        email: 'Email',
        address: 'Адреса доставки',
        comment: 'Коментар (опціонально)',
        paymentMethod: 'Спосіб оплати',
        placeOrder: 'Оформити замовлення',
        aboutPageTitle: 'Про AmanitaHub',
        ourMission: 'Наша Місія',
        missionText: 'Надавати найвищу якість грибів мухоморів, зберігаючи екологічні методи збору та природні екосистеми.',
        ourValues: 'Наші Цінності',
        quality: 'Якість',
        qualityText: 'Кожен гриб відповідає нашим суворим стандартам якості',
        sustainability: 'Екологічність',
        sustainabilityText: 'Екологічні методи збору, що захищають природу',
        trust: 'Довіра',
        trustText: 'Сертифіковані продукти з повною прозорістю',
        certificatesTitle: 'Наші Сертифікати',
        certificatesText: 'Всі наші продукти сертифіковані та відповідають найвищим стандартам якості',
        quickLinks: 'Швидкі посилання',
        contactUs: 'Зв\'язатися з нами',
        followUs: 'Слідкуйте за нами',
        sendMessage: 'Надіслати повідомлення',
        yourName: 'Ваше ім\'я',
        yourEmail: 'Ваш email',
        message: 'Повідомлення',
        send: 'Надіслати',
        rights: '© 2025 AmanitaHub. Всі права захищені.',
    }
};

// ==================== LANGUAGE MANAGEMENT ====================
let currentLanguage = localStorage.getItem('language') || 'en';

function setLanguage(lang) {
    currentLanguage = lang;
    localStorage.setItem('language', lang);
    updatePageLanguage();
    updateLanguageButtons();
}

function updateLanguageButtons() {
    document.querySelectorAll('.lang-btn').forEach(btn => {
        if (btn.dataset.lang === currentLanguage) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });
}

function updatePageLanguage() {
    // Update text content
    document.querySelectorAll('[data-i18n]').forEach(element => {
        const key = element.dataset.i18n;
        if (translations[currentLanguage][key]) {
            element.textContent = translations[currentLanguage][key];
        }
    });

    // Update placeholders
    document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
        const key = element.dataset.i18nPlaceholder;
        if (translations[currentLanguage][key]) {
            element.placeholder = translations[currentLanguage][key];
        }
    });
}

// ==================== CART MANAGEMENT ====================
let cart = JSON.parse(localStorage.getItem('cart')) || [];

function updateCartCount() {
    const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartCountElements = document.querySelectorAll('.cart-count');
    cartCountElements.forEach(element => {
        element.textContent = cartCount;
        if (cartCount > 0) {
            element.style.display = 'flex';
        } else {
            element.style.display = 'none';
        }
    });
}

function addToCart(product) {
    const existingItem = cart.find(item => 
        item.id === product.id && item.weight === product.weight
    );

    if (existingItem) {
        existingItem.quantity += product.quantity;
    } else {
        cart.push(product);
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    showNotification('Added to cart!');
}

function removeFromCart(index) {
    cart.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    if (window.location.pathname.includes('cart.html')) {
        renderCart();
    }
}

function updateCartItemQuantity(index, quantity) {
    if (quantity <= 0) {
        removeFromCart(index);
    } else {
        cart[index].quantity = quantity;
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartCount();
        if (window.location.pathname.includes('cart.html')) {
            renderCart();
        }
    }
}

function getCartTotal() {
    return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
}

// ==================== PRODUCT DATA ====================
const products = [
    {
        id: 1,
        name: 'Amanita Muscaria Caps - Premium',
        nameUa: 'Мухомор Преміум - Шапочки',
        description: 'Hand-picked premium quality caps from pristine forests',
        descriptionUa: 'Зібрані вручну преміум шапочки з чистих лісів',
        longDescription: 'Hand-picked premium quality caps from pristine forests. Our Amanita Muscaria mushrooms are carefully harvested from certified organic forests, ensuring the highest quality and purity. Each mushroom is inspected and dried using traditional methods to preserve its natural properties.',
        longDescriptionUa: 'Зібрані вручну преміум шапочки з чистих лісів. Наші гриби Мухомор ретельно збираються з сертифікованих органічних лісів, забезпечуючи найвищу якість та чистоту.',
        image: 'https://images.unsplash.com/photo-1624627413718-b7c268f2290a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbWFuaXRhJTIwbXVzY2FyaWElMjBtdXNocm9vbXxlbnwxfHx8fDE3NjMxMDYzNTh8MA&ixlib=rb-4.1.0&q=80&w=1080',
        retailPrice: 25,
        wholesalePrice: 20,
        category: 'caps',
    },
    {
        id: 2,
        name: 'Dried Amanita Muscaria',
        nameUa: 'Сушені Мухомори',
        description: 'Carefully dried to preserve natural properties',
        descriptionUa: 'Ретельно висушені для збереження природних властивостей',
        longDescription: 'Carefully dried to preserve natural properties. Our drying process maintains optimal temperatures to preserve the natural compounds while removing moisture for long-term storage.',
        longDescriptionUa: 'Ретельно висушені для збереження природних властивостей. Наш процес сушіння підтримує оптимальні температури для збереження природних сполук.',
        image: 'https://images.unsplash.com/photo-1638061536113-35f500e06454?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkcmllZCUyMG11c2hyb29tc3xlbnwxfHx8fDE3NjMxMDM0MDZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
        retailPrice: 35,
        wholesalePrice: 28,
        category: 'dried',
    },
    {
        id: 3,
        name: 'Wild Forest Collection',
        nameUa: 'Дика Лісова Колекція',
        description: 'Mixed selection of forest-harvested mushrooms',
        descriptionUa: 'Змішана колекція лісових грибів',
        longDescription: 'Mixed selection of forest-harvested mushrooms. This premium collection includes a variety of Amanita mushrooms harvested from different forest locations.',
        longDescriptionUa: 'Змішана колекція лісових грибів. Ця преміум колекція включає різноманіття грибів мухоморів, зібраних з різних лісових локацій.',
        image: 'https://images.unsplash.com/photo-1650068821767-acd469a52c32?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb3Jlc3QlMjBtdXNocm9vbXMlMjBuYXR1cmV8ZW58MXx8fHwxNzYzMTA2MzU4fDA&ixlib=rb-4.1.0&q=80&w=1080',
        retailPrice: 45,
        wholesalePrice: 38,
        category: 'collection',
    },
    {
        id: 4,
        name: 'Organic Amanita Powder',
        nameUa: 'Органічний Порошок Мухомору',
        description: 'Finely ground powder for easy consumption',
        descriptionUa: 'Тонко мелений порошок для легкого споживання',
        longDescription: 'Finely ground powder for easy consumption. Perfect for adding to beverages or capsules.',
        longDescriptionUa: 'Тонко мелений порошок для легкого споживання. Ідеально підходить для додавання в напої або капсули.',
        image: 'https://images.unsplash.com/photo-1582008104926-f3048e757d27?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXR1cmFsJTIwb3JnYW5pYyUyMHByb2R1Y3RzfGVufDF8fHx8MTc2MzAxODY1NXww&ixlib=rb-4.1.0&q=80&w=1080',
        retailPrice: 30,
        wholesalePrice: 24,
        category: 'powder',
    },
    {
        id: 5,
        name: 'Amanita Stems Bundle',
        nameUa: 'Пучок Ніжок Мухомору',
        description: 'Fresh stems harvested with care',
        descriptionUa: 'Свіжі ніжки, зібрані з дбайливістю',
        longDescription: 'Fresh stems harvested with care. These stems are carefully selected and prepared for optimal quality.',
        longDescriptionUa: 'Свіжі ніжки, зібрані з дбайливістю. Ці ніжки ретельно відібрані та підготовлені для оптимальної якості.',
        image: 'https://images.unsplash.com/photo-1624627413718-b7c268f2290a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbWFuaXRhJTIwbXVzY2FyaWElMjBtdXNocm9vbXxlbnwxfHx8fDE3NjMxMDYzNTh8MA&ixlib=rb-4.1.0&q=80&w=1080',
        retailPrice: 20,
        wholesalePrice: 16,
        category: 'stems',
    },
    {
        id: 6,
        name: 'Premium Whole Mushrooms',
        nameUa: 'Преміум Цілі Гриби',
        description: 'Complete mushrooms in their natural state',
        descriptionUa: 'Повні гриби в їх природному стані',
        longDescription: 'Complete mushrooms in their natural state. Whole mushrooms carefully harvested and preserved.',
        longDescriptionUa: 'Повні гриби в їх природному стані. Цілі гриби ретельно зібрані та законсервовані.',
        image: 'https://images.unsplash.com/photo-1650068821767-acd469a52c32?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb3Jlc3QlMjBtdXNocm9vbXMlMjBuYXR1cmV8ZW58MXx8fHwxNzYzMTA2MzU4fDA&ixlib=rb-4.1.0&q=80&w=1080',
        retailPrice: 40,
        wholesalePrice: 33,
        category: 'whole',
    },
];

// ==================== WEIGHT OPTIONS ====================
const weightOptions = [
    { value: '100', label: '100g', labelUa: '100г', multiplier: 1 },
    { value: '250', label: '250g', labelUa: '250г', multiplier: 2.5 },
    { value: '500', label: '500g', labelUa: '500г', multiplier: 5 },
    { value: '1000', label: '1kg', labelUa: '1кг', multiplier: 10 },
    { value: '2000', label: '2kg (Wholesale)', labelUa: '2кг (Опт)', multiplier: 20 },
    { value: '5000', label: '5kg (Wholesale)', labelUa: '5кг (Опт)', multiplier: 50 },
];

// ==================== UTILITY FUNCTIONS ====================
function showNotification(message) {
    // Simple notification (you can enhance this with better UI)
    alert(message);
}

function formatPrice(price) {
    return `$${price.toFixed(2)}`;
}

// ==================== MOBILE MENU ====================
function initMobileMenu() {
    const menuBtn = document.querySelector('.mobile-menu-btn');
    const mobileNav = document.querySelector('.mobile-nav');

    if (menuBtn && mobileNav) {
        menuBtn.addEventListener('click', () => {
            mobileNav.classList.toggle('active');
        });
    }
}

// ==================== CONTACT FORM ====================
function initContactForm() {
    const form = document.getElementById('contactForm');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            // TODO: Send email to your contact address
            // You can use a service like FormSubmit, EmailJS, or your own backend
            console.log('Contact form submitted');
            showNotification(currentLanguage === 'en' ? 
                'Message sent! We will contact you soon.' : 
                'Повідомлення надіслано! Ми зв\'яжемося з вами найближчим часом.');
            form.reset();
        });
    }
}

// ==================== INITIALIZATION ====================
document.addEventListener('DOMContentLoaded', () => {
    // Initialize language
    updatePageLanguage();
    updateLanguageButtons();

    // Language switcher
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            setLanguage(btn.dataset.lang);
        });
    });

    // Initialize mobile menu
    initMobileMenu();

    // Initialize contact form
    initContactForm();

    // Update cart count
    updateCartCount();

    // Page-specific initialization
    if (window.location.pathname.includes('catalog.html')) {
        initCatalogPage();
    } else if (window.location.pathname.includes('product.html')) {
        initProductPage();
    } else if (window.location.pathname.includes('cart.html')) {
        initCartPage();
    }
});

// Export functions for use in HTML pages
window.AmanitaHub = {
    setLanguage,
    addToCart,
    removeFromCart,
    updateCartItemQuantity,
    products,
    weightOptions,
    currentLanguage: () => currentLanguage,
    translations,
    formatPrice,
    getCartTotal,
    cart: () => cart,
};
