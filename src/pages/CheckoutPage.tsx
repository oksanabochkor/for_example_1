import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { useCart } from '../contexts/CartContext';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { CreditCard } from 'lucide-react';

// DEVELOPER NOTES:
// This is a mock checkout page. In production, you would:
// 1. Integrate with real payment gateways
// 2. Add server-side validation
// 3. Implement secure payment processing
// 4. Connect to your backend API

export function CheckoutPage() {
  const { t } = useLanguage();
  const { cart, getTotalPrice, clearCart } = useCart();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    comment: '',
    paymentMethod: 'liqpay',
  });

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // DEVELOPER NOTE: Implement actual payment processing here
    // Example integrations:

    if (formData.paymentMethod === 'liqpay') {
      // LiqPay Integration
      // DEVELOPER: Insert your LiqPay public key and private key
      console.log('Processing LiqPay payment...');
      console.log('LiqPay public key: YOUR_LIQPAY_PUBLIC_KEY');
      console.log('LiqPay private key: YOUR_LIQPAY_PRIVATE_KEY');
      // Documentation: https://www.liqpay.ua/documentation/en/
      
      /*
      Example LiqPay integration:
      const liqpay = new LiqPay(PUBLIC_KEY, PRIVATE_KEY);
      const params = {
        action: 'pay',
        amount: getTotalPrice(),
        currency: 'USD',
        description: 'Order from AmanitaHub',
        order_id: Date.now().toString(),
        version: '3'
      };
      */
    } else if (formData.paymentMethod === 'paypal') {
      // PayPal Integration
      // DEVELOPER: Insert your PayPal merchant ID
      console.log('Processing PayPal payment...');
      console.log('PayPal merchant ID: YOUR_PAYPAL_MERCHANT_ID');
      // Documentation: https://developer.paypal.com/
      
      /*
      Example PayPal integration:
      paypal.Buttons({
        createOrder: function(data, actions) {
          return actions.order.create({
            purchase_units: [{
              amount: { value: getTotalPrice() }
            }]
          });
        }
      }).render('#paypal-button-container');
      */
    } else if (formData.paymentMethod === 'applepay') {
      // Apple Pay Integration
      // DEVELOPER: Configure Apple Pay domain verification
      console.log('Processing Apple Pay payment...');
      console.log('Apple Pay merchant ID: YOUR_APPLE_PAY_MERCHANT_ID');
      console.log('Upload apple-developer-merchantid-domain-association file to: /.well-known/');
      // Documentation: https://developer.apple.com/apple-pay/
      
      /*
      Example Apple Pay integration:
      const paymentRequest = {
        countryCode: 'US',
        currencyCode: 'USD',
        total: {
          label: 'AmanitaHub',
          amount: getTotalPrice()
        }
      };
      */
    }

    // Mock order placement
    alert(`Order placed successfully!\n\nTotal: $${getTotalPrice().toFixed(2)}\nPayment method: ${formData.paymentMethod}\n\nThis is a demo. In production, integrate with real payment gateways.`);
    
    clearCart();
    navigate('/');
  };

  if (cart.length === 0) {
    navigate('/cart');
    return null;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl md:text-5xl text-gray-900 mb-8">
          {t('checkout.title')}
        </h1>

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Checkout Form */}
            <div className="lg:col-span-2 space-y-6">
              {/* Contact Information */}
              <div className="bg-white p-6 rounded-lg border border-gray-200">
                <h2 className="text-gray-900 mb-6">
                  {t('checkout.contactInfo')}
                </h2>
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="name">{t('checkout.name')}</Label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                      className="mt-1"
                    />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="email">{t('checkout.email')}</Label>
                      <Input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="mt-1"
                      />
                    </div>
                    <div>
                      <Label htmlFor="phone">{t('checkout.phone')}</Label>
                      <Input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleInputChange}
                        required
                        className="mt-1"
                      />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="address">{t('checkout.address')}</Label>
                    <Textarea
                      id="address"
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      required
                      className="mt-1"
                      rows={3}
                    />
                  </div>
                  <div>
                    <Label htmlFor="comment">{t('checkout.comment')}</Label>
                    <Textarea
                      id="comment"
                      name="comment"
                      value={formData.comment}
                      onChange={handleInputChange}
                      className="mt-1"
                      rows={2}
                    />
                  </div>
                </div>
              </div>

              {/* Payment Method */}
              <div className="bg-white p-6 rounded-lg border border-gray-200">
                <h2 className="text-gray-900 mb-6">{t('checkout.payment')}</h2>
                <div className="space-y-3">
                  {/* LiqPay */}
                  <label className="flex items-center gap-3 p-4 border-2 rounded-lg cursor-pointer hover:border-red-600 transition-colors">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="liqpay"
                      checked={formData.paymentMethod === 'liqpay'}
                      onChange={handleInputChange}
                      className="w-4 h-4 text-red-600"
                    />
                    <CreditCard className="w-5 h-5 text-gray-600" />
                    <div className="flex-1">
                      <div className="text-gray-900">LiqPay</div>
                      <div className="text-gray-500 text-sm">
                        Pay with card (Visa, Mastercard)
                      </div>
                    </div>
                  </label>

                  {/* PayPal */}
                  <label className="flex items-center gap-3 p-4 border-2 rounded-lg cursor-pointer hover:border-red-600 transition-colors">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="paypal"
                      checked={formData.paymentMethod === 'paypal'}
                      onChange={handleInputChange}
                      className="w-4 h-4 text-red-600"
                    />
                    <div className="w-5 h-5 bg-blue-600 rounded flex items-center justify-center text-white text-xs">
                      PP
                    </div>
                    <div className="flex-1">
                      <div className="text-gray-900">PayPal</div>
                      <div className="text-gray-500 text-sm">
                        Pay with PayPal account
                      </div>
                    </div>
                  </label>

                  {/* Apple Pay */}
                  <label className="flex items-center gap-3 p-4 border-2 rounded-lg cursor-pointer hover:border-red-600 transition-colors">
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="applepay"
                      checked={formData.paymentMethod === 'applepay'}
                      onChange={handleInputChange}
                      className="w-4 h-4 text-red-600"
                    />
                    <div className="w-5 h-5 bg-black rounded flex items-center justify-center text-white text-xs">
                      
                    </div>
                    <div className="flex-1">
                      <div className="text-gray-900">Apple Pay</div>
                      <div className="text-gray-500 text-sm">
                        Pay with Apple Pay
                      </div>
                    </div>
                  </label>
                </div>

                {/* Developer Notes */}
                <div className="mt-4 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <p className="text-yellow-800 text-sm">
                    <strong>Developer Note:</strong> Payment integration is required.
                    Add your API keys and credentials in the code above.
                  </p>
                </div>
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white p-6 rounded-lg border border-gray-200 sticky top-24">
                <h2 className="text-gray-900 mb-6">
                  {t('checkout.orderSummary')}
                </h2>

                <div className="space-y-4 mb-6">
                  {cart.map((item) => {
                    const isWholesale = item.weight >= 1000;
                    const pricePerGram = isWholesale
                      ? item.product.priceWholesale / 1000
                      : item.product.priceRetail / 100;
                    const itemTotal = pricePerGram * item.weight * item.quantity;

                    return (
                      <div
                        key={`${item.product.id}-${item.weight}`}
                        className="flex justify-between text-sm"
                      >
                        <div className="text-gray-600">
                          {item.product.name.en} ({item.weight}g) x{' '}
                          {item.quantity}
                        </div>
                        <div className="text-gray-900">
                          ${itemTotal.toFixed(2)}
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="border-t pt-4 space-y-2 mb-6">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal</span>
                    <span>${getTotalPrice().toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Shipping</span>
                    <span>Free</span>
                  </div>
                  <div className="flex justify-between pt-2 border-t">
                    <span className="text-gray-900">{t('cart.total')}</span>
                    <span className="text-red-600 text-xl">
                      ${getTotalPrice().toFixed(2)}
                    </span>
                  </div>
                </div>

                <Button
                  type="submit"
                  className="w-full bg-red-600 hover:bg-red-700"
                >
                  {t('checkout.placeOrder')}
                </Button>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
