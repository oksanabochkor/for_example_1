import { createContext, useContext, useState, ReactNode } from 'react';

// Language files configuration
// TODO: Replace with your language JSON files or translation service
// Example: import translations from './i18n/translations.json'

const translations = {
  en: {
    // Header
    home: 'Home',
    catalog: 'Catalog',
    about: 'About Us',
    certificates: 'Certificates',
    contacts: 'Contacts',
    cart: 'Cart',
    search: 'Search products...',
    
    // Homepage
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
    
    // Catalog
    filters: 'Filters',
    sortBy: 'Sort By',
    priceAsc: 'Price: Low to High',
    priceDesc: 'Price: High to Low',
    nameAsc: 'Name: A-Z',
    allProducts: 'All Products',
    retail: 'Retail',
    wholesale: 'Wholesale',
    from: 'from',
    
    // Product
    description: 'Description',
    selectWeight: 'Select Weight',
    price: 'Price',
    addToCart: 'Add to Cart',
    reviews: 'Reviews',
    
    // Cart
    yourCart: 'Your Cart',
    emptyCart: 'Your cart is empty',
    continueShopping: 'Continue Shopping',
    quantity: 'Quantity',
    total: 'Total',
    proceedToCheckout: 'Proceed to Checkout',
    checkout: 'Checkout',
    
    // Checkout
    customerInfo: 'Customer Information',
    fullName: 'Full Name',
    phone: 'Phone',
    email: 'Email',
    address: 'Delivery Address',
    comment: 'Comment (optional)',
    paymentMethod: 'Payment Method',
    placeOrder: 'Place Order',
    
    // About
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
    
    // Certificates
    certificatesTitle: 'Our Certificates',
    certificatesText: 'All our products are certified and meet the highest quality standards',
    
    // Footer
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
    // Header
    home: 'Головна',
    catalog: 'Каталог',
    about: 'Про нас',
    certificates: 'Сертифікати',
    contacts: 'Контакти',
    cart: 'Кошик',
    search: 'Пошук товарів...',
    
    // Homepage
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
    
    // Catalog
    filters: 'Фільтри',
    sortBy: 'Сортувати',
    priceAsc: 'Ціна: за зростанням',
    priceDesc: 'Ціна: за спаданням',
    nameAsc: 'Назва: А-Я',
    allProducts: 'Всі товари',
    retail: 'Роздріб',
    wholesale: 'Опт',
    from: 'від',
    
    // Product
    description: 'Опис',
    selectWeight: 'Оберіть вагу',
    price: 'Ціна',
    addToCart: 'Додати в кошик',
    reviews: 'Відгуки',
    
    // Cart
    yourCart: 'Ваш кошик',
    emptyCart: 'Ваш кошик порожній',
    continueShopping: 'Продовжити покупки',
    quantity: 'Кількість',
    total: 'Разом',
    proceedToCheckout: 'Оформити замовлення',
    checkout: 'Оформлення',
    
    // Checkout
    customerInfo: 'Інформація про клієнта',
    fullName: 'Повне ім\'я',
    phone: 'Телефон',
    email: 'Email',
    address: 'Адреса доставки',
    comment: 'Коментар (опціонально)',
    paymentMethod: 'Спосіб оплати',
    placeOrder: 'Оформити замовлення',
    
    // About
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
    
    // Certificates
    certificatesTitle: 'Наші Сертифікати',
    certificatesText: 'Всі наші продукти сертифіковані та відповідають найвищим стандартам якості',
    
    // Footer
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

interface LanguageContextType {
  language: 'en' | 'ua';
  setLanguage: (lang: 'en' | 'ua') => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<'en' | 'ua'>('en');

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations.en] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
}
