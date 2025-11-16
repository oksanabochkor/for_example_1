import { Leaf, Shield, Heart, Award } from 'lucide-react';
import { useLanguage } from './LanguageContext';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function AboutPage() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative h-[400px] overflow-hidden">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1650068821767-acd469a52c32?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb3Jlc3QlMjBtdXNocm9vbXMlMjBuYXR1cmV8ZW58MXx8fHwxNzYzMTA2MzU4fDA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Forest"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-green-900/80 to-green-700/60"></div>
        </div>
        <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center">
          <div className="text-white">
            <h1 className="mb-4 text-white">{t('aboutPageTitle')}</h1>
            <p className="text-xl text-gray-100 max-w-2xl">
              Dedicated to sustainable harvesting and premium quality since 2020
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="mb-6 text-green-800">{t('ourMission')}</h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              {t('missionText')}
            </p>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 md:py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-center mb-12 text-green-800">{t('ourValues')}</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-sm text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="mb-3">{t('quality')}</h3>
              <p className="text-gray-600">{t('qualityText')}</p>
            </div>
            
            <div className="bg-white p-8 rounded-2xl shadow-sm text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Leaf className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="mb-3">{t('sustainability')}</h3>
              <p className="text-gray-600">{t('sustainabilityText')}</p>
            </div>
            
            <div className="bg-white p-8 rounded-2xl shadow-sm text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-green-600" />
              </div>
              <h3 className="mb-3">{t('trust')}</h3>
              <p className="text-gray-600">{t('trustText')}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1">
              <h2 className="mb-6 text-green-800">Our Story</h2>
              <p className="text-gray-600 mb-4 leading-relaxed">
                AmanitaHub was founded in 2020 by a group of mycology enthusiasts who recognized the need for a reliable source of high-quality Amanita mushrooms. What started as a small operation in the pristine forests of Eastern Europe has grown into a trusted supplier for customers worldwide.
              </p>
              <p className="text-gray-600 mb-4 leading-relaxed">
                We work directly with experienced foragers who understand the delicate balance between harvesting and conservation. Every mushroom is hand-selected, ensuring that only the finest specimens make it to our customers.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Our commitment to sustainability means we never over-harvest from any single location, allowing mushroom colonies to thrive for generations to come.
              </p>
            </div>
            <div className="order-1 md:order-2 relative h-[400px] rounded-2xl overflow-hidden shadow-xl">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1624627413718-b7c268f2290a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbWFuaXRhJTIwbXVzY2FyaWElMjBtdXNocm9vbXxlbnwxfHx8fDE3NjMxMDYzNTh8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Amanita mushrooms"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Commitment Section */}
      <section className="py-16 md:py-24 bg-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <Heart className="w-16 h-16 text-red-600 mx-auto mb-6" />
            <h2 className="mb-6 text-green-800">Our Commitment to You</h2>
            <p className="text-lg text-gray-600 leading-relaxed mb-6">
              Every product we sell is backed by our quality guarantee. We stand behind the purity and authenticity of our mushrooms, and we're committed to providing exceptional customer service at every step of your journey with us.
            </p>
            <p className="text-gray-600">
              Thank you for choosing AmanitaHub – where nature meets quality.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
