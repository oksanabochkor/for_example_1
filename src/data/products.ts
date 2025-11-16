// Product data for the catalog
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
  retailPrice: number; // Price per 100g for retail (100g - 999g)
  wholesalePrice: number; // Price per 100g for wholesale (1000g+)
  category: string;
  inStock: boolean;
  featured: boolean;
}

export const products: Product[] = [
  {
    id: "1",
    name: {
      en: "Premium Dried Amanita Caps",
      ua: "Преміум Сушені Шапки Мухомора"
    },
    description: {
      en: "Carefully selected and dried Amanita Muscaria caps from pristine forests. Perfect for traditional use.",
      ua: "Ретельно відібрані та висушені шапки мухомора червоного з чистих лісів. Ідеально для традиційного використання."
    },
    image: "mushroom caps",
    retailPrice: 25, // $25 per 100g
    wholesalePrice: 18, // $18 per 100g for 1kg+
    category: "caps",
    inStock: true,
    featured: true
  },
  {
    id: "2",
    name: {
      en: "Whole Dried Amanita",
      ua: "Цілий Сушений Мухомор"
    },
    description: {
      en: "Complete dried Amanita Muscaria mushrooms including caps and stems. Naturally processed.",
      ua: "Повністю висушені мухомори червоні, включаючи шапки та ніжки. Природна обробка."
    },
    image: "whole mushroom",
    retailPrice: 20,
    wholesalePrice: 15,
    category: "whole",
    inStock: true,
    featured: true
  },
  {
    id: "3",
    name: {
      en: "Amanita Powder",
      ua: "Порошок Мухомора"
    },
    description: {
      en: "Finely ground Amanita Muscaria powder for easy use. Made from premium quality caps.",
      ua: "Дрібно подрібнений порошок мухомора червоного для зручного використання. Виготовлено з преміум шапок."
    },
    image: "mushroom powder",
    retailPrice: 30,
    wholesalePrice: 22,
    category: "powder",
    inStock: true,
    featured: true
  },
  {
    id: "4",
    name: {
      en: "Organic Amanita Caps",
      ua: "Органічні Шапки Мухомора"
    },
    description: {
      en: "Certified organic Amanita Muscaria caps, harvested from protected forest areas.",
      ua: "Сертифіковані органічні шапки мухомора червоного, зібрані у заповідних лісових зонах."
    },
    image: "organic mushroom",
    retailPrice: 28,
    wholesalePrice: 20,
    category: "caps",
    inStock: true,
    featured: false
  },
  {
    id: "5",
    name: {
      en: "Amanita Stems",
      ua: "Ніжки Мухомора"
    },
    description: {
      en: "Dried Amanita Muscaria stems, carefully selected and processed.",
      ua: "Висушені ніжки мухомора червоного, ретельно відібрані та оброблені."
    },
    image: "mushroom stems",
    retailPrice: 15,
    wholesalePrice: 11,
    category: "stems",
    inStock: true,
    featured: false
  },
  {
    id: "6",
    name: {
      en: "Premium Gift Set",
      ua: "Преміум Подарунковий Набір"
    },
    description: {
      en: "Luxury gift set containing caps, powder, and informational booklet. Perfect for enthusiasts.",
      ua: "Розкішний подарунковий набір, що містить шапки, порошок та інформаційну брошуру. Ідеально для ентузіастів."
    },
    image: "gift set",
    retailPrice: 45,
    wholesalePrice: 35,
    category: "sets",
    inStock: true,
    featured: true
  },
  {
    id: "7",
    name: {
      en: "Wild Forest Blend",
      ua: "Дикий Лісовий Бленд"
    },
    description: {
      en: "A blend of Amanita caps and stems from various pristine locations.",
      ua: "Суміш шапок і ніжок мухомора з різних чистих локацій."
    },
    image: "mushroom blend",
    retailPrice: 22,
    wholesalePrice: 16,
    category: "whole",
    inStock: true,
    featured: false
  },
  {
    id: "8",
    name: {
      en: "Extra Large Caps",
      ua: "Екстра Великі Шапки"
    },
    description: {
      en: "Premium extra-large Amanita Muscaria caps, carefully selected for size and quality.",
      ua: "Преміум екстра великі шапки мухомора червоного, ретельно відібрані за розміром та якістю."
    },
    image: "large mushroom",
    retailPrice: 32,
    wholesalePrice: 24,
    category: "caps",
    inStock: true,
    featured: false
  }
];

export const getProductById = (id: string): Product | undefined => {
  return products.find(p => p.id === id);
};
