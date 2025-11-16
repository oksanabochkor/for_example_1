import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { useCart } from '../contexts/CartContext';
import { products, certificates } from '../data/products';
import { Button } from '../components/ui/button';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { Star, ShieldCheck, ArrowLeft } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';

export function ProductPage() {
  const { id } = useParams<{ id: string }>();
  const { language, t } = useLanguage();
  const { addToCart } = useCart();
  const [selectedWeight, setSelectedWeight] = useState(100);

  const product = products.find((p) => p.id === id);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl mb-4">Product not found</h1>
          <Link to="/catalog">
            <Button className="bg-red-600 hover:bg-red-700">
              Back to Catalog
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  const isWholesale = selectedWeight >= 1000;
  const pricePerGram = isWholesale
    ? product.priceWholesale / 1000
    : product.priceRetail / 100;
  const totalPrice = (pricePerGram * selectedWeight).toFixed(2);

  const weightOptions = [
    { value: 100, label: '100g' },
    { value: 250, label: '250g' },
    { value: 500, label: '500g' },
    { value: 1000, label: '1kg' },
    { value: 2000, label: '2kg' },
    { value: 5000, label: '5kg' },
  ];

  const handleAddToCart = () => {
    addToCart(product, selectedWeight);
    alert('Added to cart!'); // Simple feedback
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <Link to="/catalog">
          <Button variant="ghost" className="mb-6 hover:text-red-600">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Catalog
          </Button>
        </Link>

        {/* Product Details */}
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 p-6 lg:p-8">
            {/* Product Image */}
            <div className="aspect-square rounded-lg overflow-hidden bg-gray-100">
              <ImageWithFallback
                src={product.image}
                alt={product.name[language]}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Product Info */}
            <div className="flex flex-col">
              <h1 className="text-3xl md:text-4xl text-gray-900 mb-4">
                {product.name[language]}
              </h1>
              <p className="text-gray-600 mb-6">
                {product.description[language]}
              </p>

              {/* Stock Status */}
              {product.inStock ? (
                <div className="text-green-600 mb-6 flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                  {t('product.inStock')}
                </div>
              ) : (
                <div className="text-red-600 mb-6 flex items-center gap-2">
                  <div className="w-2 h-2 bg-red-600 rounded-full"></div>
                  {t('product.outOfStock')}
                </div>
              )}

              {/* Weight Selection */}
              <div className="mb-6">
                <label className="text-gray-900 mb-3 block">
                  {t('product.weight')}
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {weightOptions.map((option) => (
                    <button
                      key={option.value}
                      onClick={() => setSelectedWeight(option.value)}
                      className={`p-3 border-2 rounded-lg transition-all ${
                        selectedWeight === option.value
                          ? 'border-red-600 bg-red-50 text-red-600'
                          : 'border-gray-200 hover:border-red-300'
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Pricing */}
              <div className="bg-gray-50 p-6 rounded-lg mb-6">
                <div className="flex justify-between items-center mb-4">
                  <div>
                    <div className="text-gray-600 text-sm mb-1">
                      {isWholesale
                        ? t('product.wholesale')
                        : t('product.retail')}
                    </div>
                    <div className="text-gray-900">
                      ${isWholesale ? product.priceWholesale : product.priceRetail}
                      <span className="text-sm text-gray-500">
                        {' '}
                        {isWholesale ? t('product.perKg') : t('product.perGram')}
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-gray-600 text-sm mb-1">Total</div>
                    <div className="text-2xl text-red-600">${totalPrice}</div>
                  </div>
                </div>
                {isWholesale && (
                  <div className="text-green-600 text-sm flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4" />
                    Wholesale pricing applied
                  </div>
                )}
              </div>

              {/* Add to Cart */}
              <Button
                size="lg"
                className="bg-red-600 hover:bg-red-700 w-full"
                onClick={handleAddToCart}
                disabled={!product.inStock}
              >
                {t('product.addToCart')}
              </Button>
            </div>
          </div>

          {/* Additional Information Tabs */}
          <div className="border-t p-6 lg:p-8">
            <Tabs defaultValue="description" className="w-full">
              <TabsList className="w-full justify-start mb-6">
                <TabsTrigger value="description">
                  {t('product.description')}
                </TabsTrigger>
                <TabsTrigger value="certificates">
                  {t('product.certificates')}
                </TabsTrigger>
                <TabsTrigger value="reviews">{t('product.reviews')}</TabsTrigger>
              </TabsList>
              <TabsContent value="description" className="space-y-4">
                <h3 className="text-gray-900">Product Details</h3>
                <p className="text-gray-600">{product.description[language]}</p>
                <ul className="list-disc list-inside text-gray-600 space-y-2">
                  <li>100% natural and organic</li>
                  <li>Sustainably harvested from pristine forests</li>
                  <li>Carefully dried and packaged</li>
                  <li>Quality tested and certified</li>
                </ul>
              </TabsContent>
              <TabsContent value="certificates" className="space-y-4">
                <h3 className="text-gray-900 mb-4">Quality Certifications</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {certificates.map((cert) => (
                    <div
                      key={cert.id}
                      className="border border-gray-200 rounded-lg p-4"
                    >
                      <h4 className="text-gray-900 mb-2">
                        {cert.name[language]}
                      </h4>
                      <p className="text-gray-600 text-sm">{cert.issuer}</p>
                      <p className="text-gray-500 text-sm">{cert.date}</p>
                    </div>
                  ))}
                </div>
              </TabsContent>
              <TabsContent value="reviews" className="space-y-4">
                <div className="space-y-4">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="border-b pb-4">
                      <div className="flex gap-1 mb-2">
                        {Array.from({ length: 5 }).map((_, j) => (
                          <Star
                            key={j}
                            className="w-4 h-4 fill-yellow-400 text-yellow-400"
                          />
                        ))}
                      </div>
                      <p className="text-gray-700 mb-2">
                        Excellent quality product! Highly recommend.
                      </p>
                      <p className="text-gray-500 text-sm">- Customer {i}</p>
                    </div>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  );
}
