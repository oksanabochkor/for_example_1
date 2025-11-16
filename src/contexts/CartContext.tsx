import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Product } from '../data/products';

export interface CartItem {
  product: Product;
  weight: number; // in grams
  price: number; // total price for this item
}

interface CartContextType {
  cart: CartItem[];
  addToCart: (product: Product, weight: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, weight: number) => void;
  clearCart: () => void;
  getCartTotal: () => number;
  getCartCount: () => number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>([]);

  const calculatePrice = (product: Product, weight: number): number => {
    const isWholesale = weight >= 1000;
    const pricePerGram = isWholesale ? product.wholesalePrice / 100 : product.retailPrice / 100;
    return pricePerGram * weight;
  };

  const addToCart = (product: Product, weight: number) => {
    const existingItemIndex = cart.findIndex(item => item.product.id === product.id);
    
    if (existingItemIndex > -1) {
      const newCart = [...cart];
      newCart[existingItemIndex] = {
        ...newCart[existingItemIndex],
        weight: newCart[existingItemIndex].weight + weight,
        price: calculatePrice(product, newCart[existingItemIndex].weight + weight)
      };
      setCart(newCart);
    } else {
      setCart([...cart, {
        product,
        weight,
        price: calculatePrice(product, weight)
      }]);
    }
  };

  const removeFromCart = (productId: string) => {
    setCart(cart.filter(item => item.product.id !== productId));
  };

  const updateQuantity = (productId: string, weight: number) => {
    if (weight <= 0) {
      removeFromCart(productId);
      return;
    }
    
    const newCart = cart.map(item => {
      if (item.product.id === productId) {
        return {
          ...item,
          weight,
          price: calculatePrice(item.product, weight)
        };
      }
      return item;
    });
    setCart(newCart);
  };

  const clearCart = () => {
    setCart([]);
  };

  const getCartTotal = (): number => {
    return cart.reduce((total, item) => total + item.price, 0);
  };

  const getCartCount = (): number => {
    return cart.length;
  };

  return (
    <CartContext.Provider value={{
      cart,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      getCartTotal,
      getCartCount
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
