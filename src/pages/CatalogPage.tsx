import React, { useState } from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { products } from '../data/products';
import { ProductCard } from '../components/ProductCard';
import { Button } from '../components/ui/button';
import { Checkbox } from '../components/ui/checkbox';
import { Label } from '../components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/ui/select';

export function CatalogPage() {
  const { t } = useLanguage();
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sortBy, setSortBy] = useState('popular');

  let filteredProducts = [...products];

  // Filter by stock
  if (inStockOnly) {
    filteredProducts = filteredProducts.filter((p) => p.inStock);
  }

  // Sort products
  switch (sortBy) {
    case 'priceLow':
      filteredProducts.sort((a, b) => a.priceRetail - b.priceRetail);
      break;
    case 'priceHigh':
      filteredProducts.sort((a, b) => b.priceRetail - a.priceRetail);
      break;
    case 'name':
      filteredProducts.sort((a, b) => a.name.en.localeCompare(b.name.en));
      break;
    default:
      // Keep original order (popular)
      break;
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl md:text-5xl text-gray-900 mb-4">
            {t('catalog.title')}
          </h1>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <aside className="w-full lg:w-64 shrink-0">
            <div className="bg-white p-6 rounded-lg border border-gray-200 sticky top-24">
              <h2 className="text-gray-900 mb-4">{t('catalog.filters')}</h2>

              {/* In Stock Filter */}
              <div className="space-y-4">
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="inStock"
                    checked={inStockOnly}
                    onCheckedChange={(checked) =>
                      setInStockOnly(checked as boolean)
                    }
                  />
                  <Label htmlFor="inStock" className="cursor-pointer">
                    {t('catalog.inStock')}
                  </Label>
                </div>
              </div>

              {/* Sort By */}
              <div className="mt-6">
                <Label className="mb-2 block">{t('catalog.sortBy')}</Label>
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="popular">
                      {t('catalog.sort.popular')}
                    </SelectItem>
                    <SelectItem value="priceLow">
                      {t('catalog.sort.priceLow')}
                    </SelectItem>
                    <SelectItem value="priceHigh">
                      {t('catalog.sort.priceHigh')}
                    </SelectItem>
                    <SelectItem value="name">{t('catalog.sort.name')}</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Reset Filters */}
              <Button
                variant="outline"
                className="w-full mt-6"
                onClick={() => {
                  setInStockOnly(false);
                  setSortBy('popular');
                }}
              >
                Reset Filters
              </Button>
            </div>
          </aside>

          {/* Products Grid */}
          <div className="flex-1">
            <div className="mb-4 text-gray-600">
              {filteredProducts.length} products found
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
            {filteredProducts.length === 0 && (
              <div className="text-center py-12 text-gray-500">
                No products found matching your criteria.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
