import { useState } from 'react';
import { Trash2, CreditCard } from 'lucide-react';
import { useLanguage } from './LanguageContext';
import { Button } from './ui/button';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface CartPageProps {
  cart: any[];
  onUpdateCart: (index: number, quantity: number) => void;
  onNavigate: (page: string) => void;
}

export function CartPage({ cart, onUpdateCart, onNavigate }: CartPageProps) {
  const { t } = useLanguage();
  const [showCheckout, setShowCheckout] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    address: '',
    comment: '',
    paymentMethod: 'liqpay',
  });

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Payment integration points - developer needs to add their credentials
    if (formData.paymentMethod === 'liqpay') {
      // TODO: Insert your LiqPay credentials here
      // const LIQPAY_PUBLIC_KEY = 'YOUR_LIQPAY_PUBLIC_KEY';
      // const LIQPAY_PRIVATE_KEY = 'YOUR_LIQPAY_PRIVATE_KEY';
      console.log('Processing LiqPay payment...');
      alert('LiqPay integration: Add your API keys in the code');
    } else if (formData.paymentMethod === 'paypal') {
      // TODO: Insert your PayPal merchant ID here
      // const PAYPAL_MERCHANT_ID = 'YOUR_PAYPAL_MERCHANT_ID';
      console.log('Processing PayPal payment...');
      alert('PayPal integration: Add your merchant ID in the code');
    } else if (formData.paymentMethod === 'applepay') {
      // TODO: Add your Apple Pay domain verification file to /.well-known/apple-developer-merchantid-domain-association
      console.log('Processing Apple Pay payment...');
      alert('Apple Pay integration: Add domain verification file');
    }
  };

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">🍄</div>
          <h2 className="mb-4 text-gray-700">{t('emptyCart')}</h2>
          <Button
            onClick={() => onNavigate('catalog')}
            className="bg-green-600 hover:bg-green-700 text-white"
          >
            {t('continueShopping')}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <h1 className="mb-8 text-green-800">{showCheckout ? t('checkout') : t('yourCart')}</h1>

        {!showCheckout ? (
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {cart.map((item, index) => (
                <div key={index} className="bg-white rounded-lg p-6 shadow-sm">
                  <div className="flex gap-4">
                    <div className="w-24 h-24 rounded-lg overflow-hidden flex-shrink-0">
                      <ImageWithFallback
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <h3 className="mb-1">{item.name}</h3>
                      <p className="text-sm text-gray-600 mb-2">{item.weightLabel}</p>
                      <p className="text-red-600">${item.price.toFixed(2)}</p>
                    </div>
                    <div className="flex flex-col items-end justify-between">
                      <button
                        onClick={() => onUpdateCart(index, 0)}
                        className="p-2 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <Trash2 className="w-5 h-5 text-red-600" />
                      </button>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => onUpdateCart(index, Math.max(1, item.quantity - 1))}
                          className="w-8 h-8 rounded-lg border border-gray-300 hover:bg-gray-50"
                        >
                          −
                        </button>
                        <span className="w-8 text-center">{item.quantity}</span>
                        <button
                          onClick={() => onUpdateCart(index, item.quantity + 1)}
                          className="w-8 h-8 rounded-lg border border-gray-300 hover:bg-gray-50"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg p-6 shadow-sm sticky top-24">
                <h3 className="mb-4">Order Summary</h3>
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal:</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Shipping:</span>
                    <span>Calculated at checkout</span>
                  </div>
                  <div className="border-t pt-3">
                    <div className="flex justify-between">
                      <span>{t('total')}:</span>
                      <span className="text-xl text-green-600">${total.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
                <Button
                  onClick={() => setShowCheckout(true)}
                  className="w-full bg-red-600 hover:bg-red-700 text-white py-6 text-lg mb-3"
                >
                  {t('proceedToCheckout')}
                </Button>
                <Button
                  onClick={() => onNavigate('catalog')}
                  className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700"
                >
                  {t('continueShopping')}
                </Button>
              </div>
            </div>
          </div>
        ) : (
          <div className="max-w-2xl mx-auto">
            <form onSubmit={handleCheckout} className="bg-white rounded-lg p-8 shadow-sm">
              <h3 className="mb-6">{t('customerInfo')}</h3>
              
              <div className="space-y-4 mb-6">
                <div>
                  <label className="block text-sm mb-2">{t('fullName')} *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full border border-gray-300 rounded-lg px-4 py-3"
                  />
                </div>
                
                <div>
                  <label className="block text-sm mb-2">{t('phone')} *</label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full border border-gray-300 rounded-lg px-4 py-3"
                  />
                </div>
                
                <div>
                  <label className="block text-sm mb-2">{t('email')} *</label>
                  {/* TODO: Replace with your contact email for order notifications */}
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full border border-gray-300 rounded-lg px-4 py-3"
                  />
                </div>
                
                <div>
                  <label className="block text-sm mb-2">{t('address')} *</label>
                  <textarea
                    required
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 min-h-24"
                  />
                </div>
                
                <div>
                  <label className="block text-sm mb-2">{t('comment')}</label>
                  <textarea
                    value={formData.comment}
                    onChange={(e) => setFormData({ ...formData, comment: e.target.value })}
                    className="w-full border border-gray-300 rounded-lg px-4 py-3"
                  />
                </div>
              </div>

              <h3 className="mb-4">{t('paymentMethod')}</h3>
              <div className="space-y-3 mb-6">
                {/* LiqPay */}
                <label className="flex items-center gap-3 p-4 border-2 rounded-lg cursor-pointer hover:border-green-600 transition-colors">
                  <input
                    type="radio"
                    name="payment"
                    value="liqpay"
                    checked={formData.paymentMethod === 'liqpay'}
                    onChange={(e) => setFormData({ ...formData, paymentMethod: e.target.value })}
                    className="w-5 h-5"
                  />
                  <CreditCard className="w-6 h-6 text-gray-600" />
                  <div>
                    <p>LiqPay</p>
                    <p className="text-xs text-gray-500">Card payment (Ukraine)</p>
                  </div>
                </label>

                {/* PayPal */}
                <label className="flex items-center gap-3 p-4 border-2 rounded-lg cursor-pointer hover:border-green-600 transition-colors">
                  <input
                    type="radio"
                    name="payment"
                    value="paypal"
                    checked={formData.paymentMethod === 'paypal'}
                    onChange={(e) => setFormData({ ...formData, paymentMethod: e.target.value })}
                    className="w-5 h-5"
                  />
                  <CreditCard className="w-6 h-6 text-gray-600" />
                  <div>
                    <p>PayPal</p>
                    <p className="text-xs text-gray-500">International payment</p>
                  </div>
                </label>

                {/* Apple Pay */}
                <label className="flex items-center gap-3 p-4 border-2 rounded-lg cursor-pointer hover:border-green-600 transition-colors">
                  <input
                    type="radio"
                    name="payment"
                    value="applepay"
                    checked={formData.paymentMethod === 'applepay'}
                    onChange={(e) => setFormData({ ...formData, paymentMethod: e.target.value })}
                    className="w-5 h-5"
                  />
                  <CreditCard className="w-6 h-6 text-gray-600" />
                  <div>
                    <p>Apple Pay</p>
                    <p className="text-xs text-gray-500">Quick checkout</p>
                  </div>
                </label>
              </div>

              <div className="bg-gray-50 rounded-lg p-4 mb-6">
                <div className="flex justify-between mb-2">
                  <span>{t('total')}:</span>
                  <span className="text-xl text-green-600">${total.toFixed(2)}</span>
                </div>
              </div>

              <div className="flex gap-3">
                <Button
                  type="button"
                  onClick={() => setShowCheckout(false)}
                  className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700"
                >
                  Back
                </Button>
                <Button
                  type="submit"
                  className="flex-1 bg-red-600 hover:bg-red-700 text-white"
                >
                  {t('placeOrder')}
                </Button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
