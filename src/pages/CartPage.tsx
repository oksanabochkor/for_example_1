import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { useCart } from '../contexts/CartContext';
import { Button } from '../components/ui/button';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { Trash2, ShoppingBag } from 'lucide-react';

export function CartPage() {
  const { language, t } = useLanguage();
  const { cart, removeFromCart, updateQuantity, getTotalPrice } = useCart();

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <ShoppingBag className="w-24 h-24 text-gray-300 mx-auto mb-4" />
          <h1 className="text-2xl text-gray-900 mb-4">{t('cart.empty')}</h1>
          <Link to="/catalog">
            <Button className="bg-red-600 hover:bg-red-700">
              {t('cart.continueShopping')}
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl md:text-5xl text-gray-900 mb-8">
          {t('cart.title')}
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cart.map((item) => {
              const isWholesale = item.weight >= 1000;
              const pricePerGram = isWholesale
                ? item.product.priceWholesale / 1000
                : item.product.priceRetail / 100;
              const itemTotal = pricePerGram * item.weight * item.quantity;

              return (
                <div
                  key={`${item.product.id}-${item.weight}`}
                  className="bg-white p-4 md:p-6 rounded-lg border border-gray-200"
                >
                  <div className="flex gap-4">
                    {/* Product Image */}
                    <div className="w-24 h-24 md:w-32 md:h-32 rounded-lg overflow-hidden bg-gray-100 shrink-0">
                      <ImageWithFallback
                        src={item.product.image}
                        alt={item.product.name[language]}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Product Details */}
                    <div className="flex-1 min-w-0">
                      <h3 className="text-gray-900 mb-2">
                        {item.product.name[language]}
                      </h3>
                      <p className="text-gray-600 text-sm mb-2">
                        {t('cart.weight')}: {item.weight}g
                        {isWholesale && (
                          <span className="ml-2 text-green-600 text-xs">
                            (Wholesale)
                          </span>
                        )}
                      </p>

                      {/* Quantity Controls */}
                      <div className="flex items-center gap-4 mb-2">
                        <div className="flex items-center border border-gray-300 rounded-lg">
                          <button
                            onClick={() =>
                              updateQuantity(
                                item.product.id,
                                item.weight,
                                item.quantity - 1
                              )
                            }
                            className="px-3 py-1 hover:bg-gray-50"
                          >
                            -
                          </button>
                          <span className="px-4 py-1 border-x border-gray-300">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() =>
                              updateQuantity(
                                item.product.id,
                                item.weight,
                                item.quantity + 1
                              )
                            }
                            className="px-3 py-1 hover:bg-gray-50"
                          >
                            +
                          </button>
                        </div>

                        {/* Remove Button */}
                        <button
                          onClick={() =>
                            removeFromCart(item.product.id, item.weight)
                          }
                          className="text-red-600 hover:text-red-700 flex items-center gap-1 text-sm"
                        >
                          <Trash2 className="w-4 h-4" />
                          {t('cart.remove')}
                        </button>
                      </div>

                      {/* Price */}
                      <div className="text-red-600">${itemTotal.toFixed(2)}</div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded-lg border border-gray-200 sticky top-24">
              <h2 className="text-gray-900 mb-6">Order Summary</h2>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>${getTotalPrice().toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Shipping</span>
                  <span>Calculated at checkout</span>
                </div>
                <div className="border-t pt-4 flex justify-between">
                  <span className="text-gray-900">{t('cart.total')}</span>
                  <span className="text-red-600 text-xl">
                    ${getTotalPrice().toFixed(2)}
                  </span>
                </div>
              </div>

              <Link to="/checkout">
                <Button className="w-full bg-red-600 hover:bg-red-700 mb-4">
                  {t('cart.checkout')}
                </Button>
              </Link>

              <Link to="/catalog">
                <Button variant="outline" className="w-full">
                  {t('cart.continueShopping')}
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
