import { useState } from 'react';
import { Star, Shield, Leaf, Package } from 'lucide-react';
import { useLanguage } from './LanguageContext';
import { Button } from './ui/button';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface ProductPageProps {
  productId: number | null;
  onNavigate: (page: string) => void;
  onAddToCart: (item: any) => void;
}

export function ProductPage({ productId, onNavigate, onAddToCart }: ProductPageProps) {
  const { t } = useLanguage();
  const [selectedWeight, setSelectedWeight] = useState('100');
  
  // Mock product data - in real app, fetch by productId
  const product = {
    id: productId || 1,
    name: 'Amanita Muscaria Caps - Premium',
    description: 'Hand-picked premium quality caps from pristine forests. Our Amanita Muscaria mushrooms are carefully harvested from certified organic forests, ensuring the highest quality and purity. Each mushroom is inspected and dried using traditional methods to preserve its natural properties.',
    longDescription: 'These premium Amanita Muscaria caps are sourced from the cleanest forests in Eastern Europe. We use sustainable harvesting practices that ensure the mushroom colonies remain healthy for future generations. Our drying process maintains optimal temperatures to preserve the natural compounds while removing moisture for long-term storage.',
    image: 'https://images.unsplash.com/photo-1624627413718-b7c268f2290a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbWFuaXRhJTIwbXVzY2FyaWElMjBtdXNocm9vbXxlbnwxfHx8fDE3NjMxMDYzNTh8MA&ixlib=rb-4.1.0&q=80&w=1080',
    retailPrice: 25,
    wholesalePrice: 20,
  };

  // JavaScript logic for weight/price calculation
  const weights = [
    { value: '100', label: '100g', multiplier: 1 },
    { value: '250', label: '250g', multiplier: 2.5 },
    { value: '500', label: '500g', multiplier: 5 },
    { value: '1000', label: '1kg', multiplier: 10 },
    { value: '2000', label: '2kg (Wholesale)', multiplier: 20 },
    { value: '5000', label: '5kg (Wholesale)', multiplier: 50 },
  ];

  const selectedWeightData = weights.find(w => w.value === selectedWeight);
  const isWholesale = parseInt(selectedWeight) >= 1000;
  const pricePerUnit = isWholesale ? product.wholesalePrice : product.retailPrice;
  const totalPrice = pricePerUnit * (selectedWeightData?.multiplier || 1);

  const handleAddToCart = () => {
    onAddToCart({
      ...product,
      weight: selectedWeight,
      weightLabel: selectedWeightData?.label,
      price: totalPrice,
      quantity: 1,
    });
    alert('Added to cart!');
  };

  const reviews = [
    { name: 'Sarah M.', rating: 5, date: '2024-11-10', text: 'Outstanding quality! Fast shipping and great customer service.' },
    { name: 'Michael R.', rating: 5, date: '2024-11-05', text: 'These are the best Amanita mushrooms I have purchased. Will order again!' },
    { name: 'Elena K.', rating: 5, date: '2024-10-28', text: 'Perfectly dried and packaged. Very satisfied with my purchase.' },
  ];

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        {/* Breadcrumb */}
        <div className="mb-6 flex gap-2 text-sm text-gray-600">
          <button onClick={() => onNavigate('home')} className="hover:text-red-600">{t('home')}</button>
          <span>/</span>
          <button onClick={() => onNavigate('catalog')} className="hover:text-red-600">{t('catalog')}</button>
          <span>/</span>
          <span className="text-gray-900">{product.name}</span>
        </div>

        {/* Product Main Section */}
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 mb-16">
          {/* Product Image */}
          <div className="aspect-square rounded-2xl overflow-hidden shadow-lg">
            <ImageWithFallback
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Product Details */}
          <div>
            <h1 className="mb-4 text-green-800">{product.name}</h1>
            <p className="text-gray-600 mb-6 leading-relaxed">{product.description}</p>

            {/* Features */}
            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="flex items-start gap-3">
                <Leaf className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-sm">Organic</p>
                  <p className="text-xs text-gray-500">Sustainably harvested</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Shield className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-sm">Certified</p>
                  <p className="text-xs text-gray-500">Quality guaranteed</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Package className="w-5 h-5 text-green-600 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-sm">Fast Shipping</p>
                  <p className="text-xs text-gray-500">2-5 business days</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Star className="w-5 h-5 text-yellow-500 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-sm">Premium Quality</p>
                  <p className="text-xs text-gray-500">Hand-selected</p>
                </div>
              </div>
            </div>

            {/* Weight Selector */}
            <div className="mb-6">
              <label className="block mb-3 text-gray-700">{t('selectWeight')}</label>
              {/* JavaScript weight selection logic */}
              <div className="grid grid-cols-2 gap-3">
                {weights.map((weight) => (
                  <button
                    key={weight.value}
                    onClick={() => setSelectedWeight(weight.value)}
                    className={`px-4 py-3 rounded-lg border-2 transition-all ${
                      selectedWeight === weight.value
                        ? 'border-green-600 bg-green-50 text-green-700'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    {weight.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Price Display */}
            <div className="bg-gray-50 rounded-lg p-6 mb-6">
              <div className="flex justify-between items-center mb-2">
                <span className="text-gray-600">Price per 100g:</span>
                <span className={isWholesale ? 'text-green-600' : 'text-red-600'}>
                  ${pricePerUnit}
                </span>
              </div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-gray-600">Selected weight:</span>
                <span>{selectedWeightData?.label}</span>
              </div>
              <div className="border-t pt-2 mt-2">
                <div className="flex justify-between items-center">
                  <span className="text-lg">Total {t('price')}:</span>
                  <span className="text-2xl text-green-600">${totalPrice.toFixed(2)}</span>
                </div>
              </div>
              {isWholesale && (
                <p className="text-sm text-green-600 mt-2">✓ Wholesale pricing applied</p>
              )}
            </div>

            {/* Add to Cart Button */}
            <Button
              onClick={handleAddToCart}
              className="w-full bg-red-600 hover:bg-red-700 text-white py-6 text-lg mb-4"
            >
              {t('addToCart')}
            </Button>

            <Button
              onClick={() => onNavigate('catalog')}
              className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 py-6 text-lg"
            >
              {t('continueShopping')}
            </Button>
          </div>
        </div>

        {/* Description Section */}
        <div className="mb-16">
          <h2 className="mb-6 text-green-800">{t('description')}</h2>
          <p className="text-gray-600 leading-relaxed mb-4">{product.longDescription}</p>
        </div>

        {/* Certificates Section */}
        <div className="mb-16 bg-green-50 rounded-2xl p-8">
          <h2 className="mb-6 text-green-800">{t('certificates')}</h2>
          <div className="grid sm:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-lg shadow-sm text-center">
              <Shield className="w-12 h-12 text-green-600 mx-auto mb-3" />
              <h3 className="mb-2">Organic Certified</h3>
              <p className="text-sm text-gray-600">EU Organic Standards</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm text-center">
              <Leaf className="w-12 h-12 text-green-600 mx-auto mb-3" />
              <h3 className="mb-2">Eco Harvested</h3>
              <p className="text-sm text-gray-600">Sustainable Practices</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-sm text-center">
              <Star className="w-12 h-12 text-green-600 mx-auto mb-3" />
              <h3 className="mb-2">Quality Tested</h3>
              <p className="text-sm text-gray-600">Lab Verified</p>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <div>
          <h2 className="mb-6 text-green-800">{t('reviews')}</h2>
          <div className="space-y-6">
            {reviews.map((review, index) => (
              <div key={index} className="bg-gray-50 p-6 rounded-lg">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <p className="text-sm text-gray-500">{review.name}</p>
                    <p className="text-xs text-gray-400">{review.date}</p>
                  </div>
                  <div className="flex gap-1">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                </div>
                <p className="text-gray-700">{review.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
