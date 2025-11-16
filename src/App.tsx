import { useState } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './components/HomePage';
import { CatalogPage } from './components/CatalogPage';
import { ProductPage } from './components/ProductPage';
import { CartPage } from './components/CartPage';
import { AboutPage } from './components/AboutPage';
import { CertificatesPage } from './components/CertificatesPage';
import { LanguageProvider } from './components/LanguageContext';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedProduct, setSelectedProduct] = useState<number | null>(null);
  const [cart, setCart] = useState<any[]>([]);

  const addToCart = (item: any) => {
    setCart([...cart, item]);
  };

  const updateCartItem = (index: number, quantity: number) => {
    const newCart = [...cart];
    if (quantity === 0) {
      newCart.splice(index, 1);
    } else {
      newCart[index].quantity = quantity;
    }
    setCart(newCart);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onNavigate={setCurrentPage} />;
      case 'catalog':
        return <CatalogPage onNavigate={setCurrentPage} onSelectProduct={setSelectedProduct} />;
      case 'product':
        return <ProductPage productId={selectedProduct} onNavigate={setCurrentPage} onAddToCart={addToCart} />;
      case 'cart':
        return <CartPage cart={cart} onUpdateCart={updateCartItem} onNavigate={setCurrentPage} />;
      case 'about':
        return <AboutPage />;
      case 'certificates':
        return <CertificatesPage />;
      default:
        return <HomePage onNavigate={setCurrentPage} />;
    }
  };

  return (
    <LanguageProvider>
      <div className="min-h-screen flex flex-col bg-white">
        <Header onNavigate={setCurrentPage} currentPage={currentPage} cartCount={cart.length} />
        <main className="flex-1">
          {renderPage()}
        </main>
        <Footer onNavigate={setCurrentPage} />
      </div>
    </LanguageProvider>
  );
}
