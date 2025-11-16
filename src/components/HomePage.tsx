import { Star, Leaf, Shield, Package } from 'lucide-react';
import { useLanguage } from './LanguageContext';
import { Button } from './ui/button';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface HomePageProps {
  onNavigate: (page: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const { t } = useLanguage();

  const featuredProducts = [
    {
      id: 1,
      name: 'Amanita Muscaria Caps',
      price: 25,
      image: 'https://images.unsplash.com/photo-1624627413718-b7c268f2290a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbWFuaXRhJTIwbXVzY2FyaWElMjBtdXNocm9vbXxlbnwxfHx8fDE3NjMxMDYzNTh8MA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      id: 2,
      name: 'Premium Dried Amanita',
      price: 35,
      image: 'https://images.unsplash.com/photo-1638061536113-35f500e06454?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkcmllZCUyMG11c2hyb29tc3xlbnwxfHx8fDE3NjMxMDM0MDZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      id: 3,
      name: 'Wild Harvest Collection',
      price: 45,
      image: 'https://images.unsplash.com/photo-1650068821767-acd469a52c32?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb3Jlc3QlMjBtdXNocm9vbXMlMjBuYXR1cmV8ZW58MXx8fHwxNzYzMTA2MzU4fDA&ixlib=rb-4.1.0&q=80&w=1080',
    },
  ];

  const reviews = [
    { name: 'Maria K.', rating: 5, text: 'Excellent quality and fast delivery. Highly recommend!' },
    { name: 'John D.', rating: 5, text: 'Best source for authentic Amanita mushrooms.' },
    { name: 'Anna P.', rating: 5, text: 'Professional service and premium products.' },
  ];

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative h-[500px] md:h-[600px] lg:h-[700px] overflow-hidden">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1650068821767-acd469a52c32?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb3Jlc3QlMjBtdXNocm9vbXMlMjBuYXR1cmV8ZW58MXx8fHwxNzYzMTA2MzU4fDA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Forest mushrooms"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/30"></div>
        </div>
        
        <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center">
          <div className="max-w-2xl text-white">
            <h1 className="mb-4 text-white">{t('heroTitle')}</h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-100">{t('heroSubtitle')}</p>
            <div className="flex flex-wrap gap-4">
              <Button 
                onClick={() => onNavigate('catalog')}
                className="bg-red-600 hover:bg-red-700 text-white px-8 py-6 text-lg"
              >
                {t('shopNow')}
              </Button>
              <Button 
                onClick={() => onNavigate('about')}
                className="bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white border border-white/50 px-8 py-6 text-lg"
              >
                {t('learnMore')}
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Eco Message */}
      <section className="bg-green-50 py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Leaf className="w-12 h-12 text-green-600 mx-auto mb-4" />
          <p className="text-lg md:text-xl text-gray-700 max-w-3xl mx-auto">
            {t('ecoMessage')}
          </p>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="mb-6 text-green-800">{t('aboutTitle')}</h2>
              <p className="text-gray-600 mb-6 text-lg leading-relaxed">
                {t('aboutText')}
              </p>
              <Button 
                onClick={() => onNavigate('about')}
                className="bg-green-600 hover:bg-green-700 text-white"
              >
                {t('learnMore')}
              </Button>
            </div>
            <div className="relative h-[400px] rounded-2xl overflow-hidden shadow-xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1582008104926-f3048e757d27?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXR1cmFsJTIwb3JnYW5pYyUyMHByb2R1Y3RzfGVufDF8fHx8MTc2MzAxODY1NXww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Natural products"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-center mb-12 text-green-800">{t('featuredProducts')}</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts.map((product) => (
              <div key={product.id} className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-shadow">
                <div className="aspect-square overflow-hidden">
                  <ImageWithFallback
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <h3 className="mb-2">{product.name}</h3>
                  <p className="text-red-600 mb-4" style={{ fontSize: '20px' }}>
                    {t('from')} ${product.price}
                  </p>
                  <Button 
                    onClick={() => onNavigate('catalog')}
                    className="w-full bg-green-600 hover:bg-green-700 text-white"
                  >
                    {t('shopNow')}
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-center mb-12 text-green-800">{t('customerReviews')}</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {reviews.map((review, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-md border border-gray-100">
                <div className="flex gap-1 mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-600 mb-4">{review.text}</p>
                <p className="text-sm text-gray-500">— {review.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Wholesale Banner */}
      <section className="py-16 md:py-24 bg-gradient-to-r from-red-600 to-red-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Package className="w-16 h-16 mx-auto mb-6" />
          <h2 className="mb-4 text-white">{t('wholesaleTitle')}</h2>
          <p className="text-xl mb-8 text-red-100">{t('wholesaleText')}</p>
          <Button 
            onClick={() => onNavigate('catalog')}
            className="bg-white text-red-600 hover:bg-gray-100 px-8 py-6 text-lg"
          >
            {t('wholesaleButton')}
          </Button>
        </div>
      </section>
    </div>
  );
}
