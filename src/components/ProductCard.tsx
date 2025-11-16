import React from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../types';
import { useLanguage } from '../contexts/LanguageContext';
import { Button } from './ui/button';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { language, t } = useLanguage();

  return (
    <Link to={`/product/${product.id}`}>
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow group">
        <div className="aspect-square overflow-hidden bg-gray-100">
          <ImageWithFallback
            src={product.image}
            alt={product.name[language]}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </div>
        <div className="p-4">
          <h3 className="text-gray-900 mb-2 line-clamp-1">
            {product.name[language]}
          </h3>
          <p className="text-gray-600 text-sm mb-4 line-clamp-2">
            {product.description[language]}
          </p>
          <div className="flex items-center justify-between">
            <div>
              <div className="text-red-600">
                ${product.priceRetail}
                <span className="text-sm text-gray-500"> / 100g</span>
              </div>
              <div className="text-gray-500 text-sm">
                ${product.priceWholesale}
                <span className="text-xs"> / kg</span>
              </div>
            </div>
            <Button
              size="sm"
              className="bg-red-600 hover:bg-red-700"
              onClick={(e) => {
                e.preventDefault();
              }}
            >
              {t('product.addToCart')}
            </Button>
          </div>
          {product.inStock && (
            <div className="mt-2 text-green-600 text-sm flex items-center gap-1">
              <div className="w-2 h-2 bg-green-600 rounded-full"></div>
              {t('product.inStock')}
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}
