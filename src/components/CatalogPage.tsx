import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { useLanguage } from './LanguageContext';
import { Button } from './ui/button';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface CatalogPageProps {
  onNavigate: (page: string) => void;
  onSelectProduct: (id: number) => void;
}

export function CatalogPage({ onNavigate, onSelectProduct }: CatalogPageProps) {
  const { t } = useLanguage();
  const [sortBy, setSortBy] = useState('nameAsc');

  const products = [
    {
      id: 1,
      name: 'Amanita Muscaria Caps - Premium',
      description: 'Hand-picked premium quality caps from pristine forests',
      image: 'https://images.unsplash.com/photo-1624627413718-b7c268f2290a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbWFuaXRhJTIwbXVzY2FyaWElMjBtdXNocm9vbXxlbnwxfHx8fDE3NjMxMDYzNTh8MA&ixlib=rb-4.1.0&q=80&w=1080',
      retailPrice: 25,
      wholesalePrice: 20,
      category: 'caps',
    },
    {
      id: 2,
      name: 'Dried Amanita Muscaria',
      description: 'Carefully dried to preserve natural properties',
      image: 'https://images.unsplash.com/photo-1638061536113-35f500e06454?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkcmllZCUyMG11c2hyb29tc3xlbnwxfHx8fDE3NjMxMDM0MDZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
      retailPrice: 35,
      wholesalePrice: 28,
      category: 'dried',
    },
    {
      id: 3,
      name: 'Wild Forest Collection',
      description: 'Mixed selection of forest-harvested mushrooms',
      image: 'https://images.unsplash.com/photo-1650068821767-acd469a52c32?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb3Jlc3QlMjBtdXNocm9vbXMlMjBuYXR1cmV8ZW58MXx8fHwxNzYzMTA2MzU4fDA&ixlib=rb-4.1.0&q=80&w=1080',
      retailPrice: 45,
      wholesalePrice: 38,
      category: 'collection',
    },
    {
      id: 4,
      name: 'Organic Amanita Powder',
      description: 'Finely ground powder for easy consumption',
      image: 'https://images.unsplash.com/photo-1582008104926-f3048e757d27?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXR1cmFsJTIwb3JnYW5pYyUyMHByb2R1Y3RzfGVufDF8fHx8MTc2MzAxODY1NXww&ixlib=rb-4.1.0&q=80&w=1080',
      retailPrice: 30,
      wholesalePrice: 24,
      category: 'powder',
    },
    {
      id: 5,
      name: 'Amanita Stems Bundle',
      description: 'Fresh stems harvested with care',
      image: 'https://images.unsplash.com/photo-1624627413718-b7c268f2290a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbWFuaXRhJTIwbXVzY2FyaWElMjBtdXNocm9vbXxlbnwxfHx8fDE3NjMxMDYzNTh8MA&ixlib=rb-4.1.0&q=80&w=1080',
      retailPrice: 20,
      wholesalePrice: 16,
      category: 'stems',
    },
    {
      id: 6,
      name: 'Premium Whole Mushrooms',
      description: 'Complete mushrooms in their natural state',
      image: 'https://images.unsplash.com/photo-1650068821767-acd469a52c32?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb3Jlc3QlMjBtdXNocm9vbXMlMjBuYXR1cmV8ZW58MXx8fHwxNzYzMTA2MzU4fDA&ixlib=rb-4.1.0&q=80&w=1080',
      retailPrice: 40,
      wholesalePrice: 33,
      category: 'whole',
    },
  ];

  const sortedProducts = [...products].sort((a, b) => {
    switch (sortBy) {
      case 'priceAsc':
        return a.retailPrice - b.retailPrice;
      case 'priceDesc':
        return b.retailPrice - a.retailPrice;
      case 'nameAsc':
      default:
        return a.name.localeCompare(b.name);
    }
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-8">
          <h1 className="mb-4 text-green-800">{t('allProducts')}</h1>
          <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
            <p className="text-gray-600">{products.length} products available</p>
            
            {/* Sort dropdown */}
            <div className="relative">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="appearance-none bg-white border border-gray-300 rounded-lg px-4 py-2 pr-10 text-sm hover:border-gray-400 transition-colors cursor-pointer"
              >
                <option value="nameAsc">{t('nameAsc')}</option>
                <option value="priceAsc">{t('priceAsc')}</option>
                <option value="priceDesc">{t('priceDesc')}</option>
              </select>
              <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {sortedProducts.map((product) => (
            <div key={product.id} className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow">
              <div className="aspect-square overflow-hidden cursor-pointer" onClick={() => {
                onSelectProduct(product.id);
                onNavigate('product');
              }}>
                <ImageWithFallback
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              
              <div className="p-6">
                <h3 className="mb-2 line-clamp-1">{product.name}</h3>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">{product.description}</p>
                
                {/* Weight selector placeholder */}
                <div className="mb-4">
                  <label className="block text-sm text-gray-600 mb-2">{t('selectWeight')}</label>
                  <select className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm">
                    {/* JavaScript will populate weight options based on retail/wholesale */}
                    <option value="100">100g</option>
                    <option value="250">250g</option>
                    <option value="500">500g</option>
                    <option value="1000">1kg</option>
                  </select>
                </div>
                
                {/* Pricing */}
                <div className="mb-4 space-y-1">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">{t('retail')} (100g-1kg):</span>
                    <span className="text-red-600">${product.retailPrice}/100g</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">{t('wholesale')} (1kg+):</span>
                    <span className="text-green-600">${product.wholesalePrice}/100g</span>
                  </div>
                </div>
                
                <Button 
                  onClick={() => {
                    onSelectProduct(product.id);
                    onNavigate('product');
                  }}
                  className="w-full bg-green-600 hover:bg-green-700 text-white"
                >
                  View Details
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
