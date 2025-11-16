// Language translations for English and Ukrainian
export const translations = {
  en: {
    // Header
    home: "Home",
    catalog: "Catalog",
    aboutUs: "About Us",
    certificates: "Certificates",
    contacts: "Contacts",
    search: "Search products...",
    cart: "Cart",
    
    // Hero
    heroTitle: "Premium Amanita Muscaria",
    heroSubtitle: "Naturally harvested, carefully dried, eco-friendly",
    shopNow: "Shop Now",
    learnMore: "Learn More",
    
    // Home sections
    aboutTitle: "About AmanitaHub",
    aboutText: "We specialize in providing premium quality Amanita Muscaria mushrooms, harvested from pristine forests and processed with care. Our commitment to sustainability and quality ensures you receive the finest products nature has to offer.",
    featuredProducts: "Featured Products",
    customerReviews: "Customer Reviews",
    wholesaleTitle: "Wholesale Available",
    wholesaleText: "Special pricing for bulk orders (1kg+). Contact us for wholesale inquiries.",
    wholesaleButton: "Get Wholesale Prices",
    
    // Products
    weight: "Weight",
    retailPrice: "Retail Price",
    wholesalePrice: "Wholesale Price",
    addToCart: "Add to Cart",
    perGram: "per gram",
    description: "Description",
    reviews: "Reviews",
    
    // Cart
    cartTitle: "Shopping Cart",
    emptyCart: "Your cart is empty",
    continueShopping: "Continue Shopping",
    item: "Item",
    quantity: "Quantity",
    price: "Price",
    total: "Total",
    remove: "Remove",
    proceedToCheckout: "Proceed to Checkout",
    
    // Checkout
    checkoutTitle: "Checkout",
    customerInfo: "Customer Information",
    fullName: "Full Name",
    phone: "Phone",
    email: "Email",
    address: "Shipping Address",
    comment: "Additional Comments",
    paymentMethod: "Payment Method",
    placeOrder: "Place Order",
    
    // About
    ourStory: "Our Story",
    ourMission: "Our Mission",
    qualityStandards: "Quality Standards",
    
    // Certificates
    certificatesTitle: "Our Certificates",
    certificatesText: "All our products meet the highest quality and safety standards.",
    
    // Footer
    quickLinks: "Quick Links",
    contactUs: "Contact Us",
    followUs: "Follow Us",
    contactForm: "Send us a message",
    name: "Name",
    message: "Message",
    send: "Send",
    
    // Filters
    filterBy: "Filter By",
    sortBy: "Sort By",
    priceAsc: "Price: Low to High",
    priceDesc: "Price: High to Low",
    nameAsc: "Name: A-Z",
    nameDesc: "Name: Z-A",
    
    // Common
    kg: "kg",
    g: "g",
  },
  ua: {
    // Header
    home: "Головна",
    catalog: "Каталог",
    aboutUs: "Про Нас",
    certificates: "Сертифікати",
    contacts: "Контакти",
    search: "Пошук товарів...",
    cart: "Кошик",
    
    // Hero
    heroTitle: "Преміум Мухомор Червоний",
    heroSubtitle: "Природний збір, ретельне сушіння, екологічно чисто",
    shopNow: "Купити Зараз",
    learnMore: "Дізнатись Більше",
    
    // Home sections
    aboutTitle: "Про AmanitaHub",
    aboutText: "Ми спеціалізуємося на постачанні високоякісних мухоморів червоних, зібраних у чистих лісах та оброблених з особливою турботою. Наше прагнення до сталого розвитку та якості гарантує, що ви отримаєте найкращі продукти, які може запропонувати природа.",
    featuredProducts: "Рекомендовані Товари",
    customerReviews: "Відгуки Клієнтів",
    wholesaleTitle: "Оптові Продажі",
    wholesaleText: "Спеціальні ціни для великих замовлень (від 1кг). Зв'яжіться з нами для оптових запитів.",
    wholesaleButton: "Оптові Ціни",
    
    // Products
    weight: "Вага",
    retailPrice: "Роздрібна Ціна",
    wholesalePrice: "Оптова Ціна",
    addToCart: "Додати в Кошик",
    perGram: "за грам",
    description: "Опис",
    reviews: "Відгуки",
    
    // Cart
    cartTitle: "Кошик Покупок",
    emptyCart: "Ваш кошик порожній",
    continueShopping: "Продовжити Покупки",
    item: "Товар",
    quantity: "Кількість",
    price: "Ціна",
    total: "Разом",
    remove: "Видалити",
    proceedToCheckout: "Оформити Замовлення",
    
    // Checkout
    checkoutTitle: "Оформлення Замовлення",
    customerInfo: "Інформація про Покупця",
    fullName: "Повне Ім'я",
    phone: "Телефон",
    email: "Електронна Пошта",
    address: "Адреса Доставки",
    comment: "Додаткові Коментарі",
    paymentMethod: "Спосіб Оплати",
    placeOrder: "Оформити Замовлення",
    
    // About
    ourStory: "Наша Історія",
    ourMission: "Наша Місія",
    qualityStandards: "Стандарти Якості",
    
    // Certificates
    certificatesTitle: "Наші Сертифікати",
    certificatesText: "Вся наша продукція відповідає найвищим стандартам якості та безпеки.",
    
    // Footer
    quickLinks: "Швидкі Посилання",
    contactUs: "Зв'язатись з Нами",
    followUs: "Слідкуйте за Нами",
    contactForm: "Напишіть нам",
    name: "Ім'я",
    message: "Повідомлення",
    send: "Відправити",
    
    // Filters
    filterBy: "Фільтрувати",
    sortBy: "Сортувати",
    priceAsc: "Ціна: від низької до високої",
    priceDesc: "Ціна: від високої до низької",
    nameAsc: "Назва: А-Я",
    nameDesc: "Назва: Я-А",
    
    // Common
    kg: "кг",
    g: "г",
  }
};

export type Language = 'en' | 'ua';
export type TranslationKey = keyof typeof translations.en;
