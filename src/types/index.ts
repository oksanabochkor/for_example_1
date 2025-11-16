export interface Product {
  id: string;
  name: {
    en: string;
    ua: string;
  };
  description: {
    en: string;
    ua: string;
  };
  image: string;
  priceRetail: number; // Price per 100g
  priceWholesale: number; // Price per kg (wholesale)
  category: string;
  inStock: boolean;
}

export interface CartItem {
  product: Product;
  weight: number; // in grams
  quantity: number;
}

export interface Certificate {
  id: string;
  name: {
    en: string;
    ua: string;
  };
  issuer: string;
  date: string;
  image: string;
}

export type Language = 'en' | 'ua';
