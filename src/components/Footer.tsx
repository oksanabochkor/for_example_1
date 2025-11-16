import { useState } from 'react';
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from 'lucide-react';
import { useLanguage } from './LanguageContext';
import { MushroomIcon } from './MushroomIcon';
import { Button } from './ui/button';

interface FooterProps {
  onNavigate: (page: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const { t } = useLanguage();
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Replace with your contact email or form handling service
    console.log('Contact form submitted:', contactForm);
    alert('Message sent! We will contact you soon.');
    setContactForm({ name: '', email: '', message: '' });
  };

  return (
    <footer className="bg-green-900 text-white">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand Column */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <MushroomIcon />
              <span className="text-red-400" style={{ fontSize: '24px' }}>AmanitaHub</span>
            </div>
            <p className="text-green-200 mb-4">
              Premium Amanita mushrooms, sustainably harvested and certified organic.
            </p>
            <div className="flex gap-3">
              <a href="#" className="w-10 h-10 bg-green-800 hover:bg-green-700 rounded-full flex items-center justify-center transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-green-800 hover:bg-green-700 rounded-full flex items-center justify-center transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-green-800 hover:bg-green-700 rounded-full flex items-center justify-center transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-4 text-white">{t('quickLinks')}</h3>
            <ul className="space-y-2">
              <li>
                <button onClick={() => onNavigate('home')} className="text-green-200 hover:text-white transition-colors">
                  {t('home')}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('catalog')} className="text-green-200 hover:text-white transition-colors">
                  {t('catalog')}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('about')} className="text-green-200 hover:text-white transition-colors">
                  {t('about')}
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('certificates')} className="text-green-200 hover:text-white transition-colors">
                  {t('certificates')}
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="mb-4 text-white">{t('contactUs')}</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm text-green-200">Email</p>
                  {/* TODO: Replace with your contact email */}
                  <a href="mailto:info@amanitahub.com" className="text-white hover:text-green-300 transition-colors">
                    info@amanitahub.com
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm text-green-200">Phone</p>
                  {/* TODO: Replace with your phone number */}
                  <a href="tel:+380123456789" className="text-white hover:text-green-300 transition-colors">
                    +380 12 345 6789
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-sm text-green-200">Location</p>
                  {/* TODO: Replace with your address */}
                  <p className="text-white">Kyiv, Ukraine</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Contact Form */}
          <div>
            <h3 className="mb-4 text-white">{t('sendMessage')}</h3>
            <form onSubmit={handleContactSubmit} className="space-y-3">
              <input
                type="text"
                placeholder={t('yourName')}
                value={contactForm.name}
                onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                required
                className="w-full bg-green-800 border border-green-700 rounded-lg px-4 py-2 text-white placeholder:text-green-400 focus:outline-none focus:border-green-500"
              />
              <input
                type="email"
                placeholder={t('yourEmail')}
                value={contactForm.email}
                onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                required
                className="w-full bg-green-800 border border-green-700 rounded-lg px-4 py-2 text-white placeholder:text-green-400 focus:outline-none focus:border-green-500"
              />
              <textarea
                placeholder={t('message')}
                value={contactForm.message}
                onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                required
                rows={3}
                className="w-full bg-green-800 border border-green-700 rounded-lg px-4 py-2 text-white placeholder:text-green-400 focus:outline-none focus:border-green-500 resize-none"
              />
              <Button
                type="submit"
                className="w-full bg-red-600 hover:bg-red-700 text-white"
              >
                {t('send')}
              </Button>
            </form>
          </div>
        </div>

        {/* Certificates Section in Footer */}
        <div className="border-t border-green-800 pt-8 mb-8">
          <h3 className="text-center mb-6 text-white">{t('certificates')}</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-green-800 rounded-lg p-4 text-center">
              <p className="text-sm text-green-200">EU Organic</p>
              <p className="text-xs text-green-400 mt-1">Certified</p>
            </div>
            <div className="bg-green-800 rounded-lg p-4 text-center">
              <p className="text-sm text-green-200">Quality Assured</p>
              <p className="text-xs text-green-400 mt-1">ISO 22000</p>
            </div>
            <div className="bg-green-800 rounded-lg p-4 text-center">
              <p className="text-sm text-green-200">Eco Harvested</p>
              <p className="text-xs text-green-400 mt-1">FSC Certified</p>
            </div>
            <div className="bg-green-800 rounded-lg p-4 text-center">
              <p className="text-sm text-green-200">Lab Tested</p>
              <p className="text-xs text-green-400 mt-1">Third Party</p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-green-800 pt-8 text-center text-green-300 text-sm">
          <p>{t('rights')}</p>
          <p className="mt-2 text-xs text-green-400">
            Built with sustainability in mind | Eco-friendly packaging
          </p>
        </div>
      </div>
    </footer>
  );
}
