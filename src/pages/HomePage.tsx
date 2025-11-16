import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { products } from '../data/products';
import { Button } from '../components/ui/button';
import { ProductCard } from '../components/ProductCard';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { Leaf, Shield, Truck, Star } from 'lucide-react';

export function HomePage() {
  const { t } = useLanguage();
  const featuredProducts = products.slice(0, 3);

  const reviews = [
    {
      name: 'John Smith',
      rating: 5,
      text: 'Excellent quality! Fast shipping and great customer service.',
    },
    {
      name: 'Олена Коваль',
      rating: 5,
      text: 'Висока якість продукції. Рекомендую!',
    },
    {
      name: 'Maria Garcia',
      rating: 5,
      text: 'Perfect product, exactly as described. Will order again.',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1710596220294-3f88dfe02fd8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb3Jlc3QlMjBuYXR1cmUlMjBncmVlbnxlbnwxfHx8fDE3NjMwOTQ2MTN8MA&ixlib=rb-4.1.0&q=80&w=1080"
          alt="Forest background"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/40"></div>
        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl lg:text-7xl mb-6">
            {t('hero.title')}
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-gray-100">
            {t('hero.subtitle')}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/catalog">
              <Button size="lg" className="bg-red-600 hover:bg-red-700 w-full sm:w-auto">
                {t('hero.shopNow')}
              </Button>
            </Link>
            <Link to="/catalog">
              <Button
                size="lg"
                variant="outline"
                className="bg-white/10 backdrop-blur-sm border-white text-white hover:bg-white/20 w-full sm:w-auto"
              >
                {t('hero.catalog')}
              </Button>
            </Link>
            <Link to="/about">
              <Button
                size="lg"
                variant="ghost"
                className="text-white hover:bg-white/10 w-full sm:w-auto"
              >
                {t('hero.learnMore')}
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Eco Message Section */}
      <section className="py-16 bg-green-50">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex items-center justify-center gap-3 mb-6">
              <Leaf className="w-12 h-12 text-green-600" />
              <h2 className="text-3xl md:text-4xl text-center text-gray-900">
                {t('home.ecoTitle')}
              </h2>
            </div>
            <p className="text-xl text-center text-gray-700">
              {t('home.ecoText')}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
              <div className="text-center">
                <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-gray-900 mb-2">Quality Certified</h3>
                <p className="text-gray-600 text-sm">
                  All products are certified and tested
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Leaf className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-gray-900 mb-2">100% Natural</h3>
                <p className="text-gray-600 text-sm">
                  No chemicals or artificial additives
                </p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Truck className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-gray-900 mb-2">Fast Delivery</h3>
                <p className="text-gray-600 text-sm">
                  Quick and secure shipping worldwide
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl text-gray-900 mb-4">
              {t('home.featured')}
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="text-center mt-8">
            <Link to="/catalog">
              <Button size="lg" className="bg-red-600 hover:bg-red-700">
                {t('common.viewAll')}
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Wholesale Banner */}
      <section className="py-16 bg-red-600 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl mb-4">{t('home.wholesale')}</h2>
            <p className="text-xl mb-8 text-red-50">
              {t('home.wholesaleText')}
            </p>
            <Link to="/contacts">
              <Button
                size="lg"
                variant="outline"
                className="bg-white/10 backdrop-blur-sm border-white text-white hover:bg-white hover:text-red-600"
              >
                {t('home.wholesaleBtn')}
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl text-gray-900 mb-4">
              {t('home.reviews')}
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {reviews.map((review, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-lg border border-gray-200"
              >
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 fill-yellow-400 text-yellow-400"
                    />
                  ))}
                </div>
                <p className="text-gray-700 mb-4">{review.text}</p>
                <p className="text-gray-900">- {review.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
