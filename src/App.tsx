import { useState, useEffect } from 'react';
import { ActivePage, CartItem, Product } from './types';
import { products } from './data';
import Header from './components/Header';
import Footer from './components/Footer';
import HomeView from './components/HomeView';
import AllProductsView from './components/AllProductsView';
import ShopByRecipientView from './components/ShopByRecipientView';
import AboutUsView from './components/AboutUsView';
import ProductDetailView from './components/ProductDetailView';
import CartView from './components/CartView';
import AuthView from './components/AuthView';

export default function App() {
  // Navigation states
  const [activePage, setActivePage] = useState<ActivePage>('HOME');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Cart state persisted with localStorage
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('gifts_remember_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Authentication states
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(() => {
    try {
      return localStorage.getItem('gifts_remember_auth_state') === 'true';
    } catch {
      return false;
    }
  });
  
  const [userEmail, setUserEmail] = useState<string | null>(() => {
    try {
      return localStorage.getItem('gifts_remember_user_email');
    } catch {
      return null;
    }
  });

  // Filter query states passed as parameters
  const [recipientFilter, setRecipientFilter] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Auto scroll to top upon switching page
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [activePage]);

  // Persisting cart to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('gifts_remember_cart', JSON.stringify(cart));
    } catch (e) {
      console.error(e);
    }
  }, [cart]);

  // Handle Authentication callbacks
  const handleLoginSuccess = (email: string) => {
    setIsLoggedIn(true);
    setUserEmail(email);
    try {
      localStorage.setItem('gifts_remember_auth_state', 'true');
      localStorage.setItem('gifts_remember_user_email', email);
    } catch (e) {
      console.error(e);
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserEmail(null);
    try {
      localStorage.removeItem('gifts_remember_auth_state');
      localStorage.removeItem('gifts_remember_user_email');
    } catch (e) {
      console.error(e);
    }
  };

  // Add to cart with custom choices
  const handleAddToCart = (product: Product, quantity: number, metal: string, box: string) => {
    const combinedItemId = `${product.id}-${metal.replace(/\s+/g, '')}-${box.replace(/\s+/g, '')}`;

    setCart((prevCart) => {
      const existingIdx = prevCart.findIndex((item) => item.id === combinedItemId);
      if (existingIdx !== -1) {
        const nextCart = [...prevCart];
        nextCart[existingIdx] = {
          ...nextCart[existingIdx],
          quantity: nextCart[existingIdx].quantity + quantity
        };
        return nextCart;
      } else {
        return [
          ...prevCart,
          {
            id: combinedItemId,
            product,
            quantity,
            selectedMetal: metal,
            selectedBox: box,
            priceAtAddition: product.price
          }
        ];
      }
    });
  };

  // Remove from checkout-queue
  const handleRemoveFromCart = (cartItemId: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== cartItemId));
  };

  // Modify checkout levels
  const handleUpdateCartQuantity = (cartItemId: string, qty: number) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === cartItemId ? { ...item, quantity: qty } : item
      )
    );
  };

  const handleClearCart = () => {
    setCart([]);
  };

  // Single product detail page router callback
  const handleSelectProduct = (product: Product) => {
    setSelectedProduct(product);
    setActivePage('PRODUCT_DETAIL');
  };

  return (
    <div className="min-h-screen bg-brand-cream flex flex-col font-sans selection:bg-brand-pink/20 selection:text-brand-dark" id="react-application-root">
      
      {/* Universal Header */}
      <Header
        activePage={activePage}
        setActivePage={setActivePage}
        cart={cart}
        setIsCartOpen={() => setActivePage('CART')}
        isLoggedIn={isLoggedIn}
        userEmail={userEmail}
        onLogout={handleLogout}
        setSearchQuery={setSearchQuery}
        setRecipientFilter={setRecipientFilter}
      />

      {/* Primary Page Router Content Body */}
      <main className="flex-grow animate-in fade-in duration-250" id="main-content-fluid">
        
        {activePage === 'HOME' && (
          <HomeView
            products={products}
            setActivePage={setActivePage}
            setRecipientFilter={setRecipientFilter}
            onSelectProduct={handleSelectProduct}
          />
        )}

        {activePage === 'ALL_PRODUCTS' && (
          <AllProductsView
            products={products}
            onSelectProduct={handleSelectProduct}
            recipientFilter={recipientFilter}
            setRecipientFilter={setRecipientFilter}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            initialCategory=""
          />
        )}

        {activePage === 'SHOP_BY_RECIPIENT' && (
          <ShopByRecipientView
            setRecipientFilter={setRecipientFilter}
            setActivePage={setActivePage}
          />
        )}

        {activePage === 'ACCESSORIES' && (
          <AllProductsView
            products={products}
            onSelectProduct={handleSelectProduct}
            recipientFilter={recipientFilter}
            setRecipientFilter={setRecipientFilter}
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            initialCategory="Accessories"
          />
        )}

        {activePage === 'ABOUT_US' && (
          <AboutUsView />
        )}

        {activePage === 'PRODUCT_DETAIL' && selectedProduct && (
          <ProductDetailView
            product={selectedProduct}
            onBackToCatalog={() => {
              // Return back to either accessories page or products page depending on previous type
              if (selectedProduct.category === 'Accessories') {
                setActivePage('ACCESSORIES');
              } else {
                setActivePage('ALL_PRODUCTS');
              }
            }}
            onAddToCart={handleAddToCart}
          />
        )}

        {activePage === 'CART' && (
          <CartView
            cart={cart}
            onRemoveFromCart={handleRemoveFromCart}
            onUpdateCartQuantity={handleUpdateCartQuantity}
            onClearCart={handleClearCart}
            setActivePage={setActivePage}
            setRecipientFilter={setRecipientFilter}
          />
        )}

        {activePage === 'LOGIN' && (
          <AuthView
            initialMode="LOGIN"
            onLoginSuccess={handleLoginSuccess}
            setActivePage={setActivePage}
          />
        )}

        {activePage === 'SIGNUP' && (
          <AuthView
            initialMode="SIGNUP"
            onLoginSuccess={handleLoginSuccess}
            setActivePage={setActivePage}
          />
        )}

      </main>

      {/* Universal Footer as detailed in prompt */}
      <Footer
        setActivePage={setActivePage}
        setRecipientFilter={setRecipientFilter}
      />

    </div>
  );
}
