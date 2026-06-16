import React, { useState } from 'react';
import { ShoppingBag, User, Menu, X, Search, MapPin } from 'lucide-react';
import { ActivePage, CartItem } from '../types';

interface HeaderProps {
  activePage: ActivePage;
  setActivePage: (page: ActivePage) => void;
  cart: CartItem[];
  setIsCartOpen: (open: boolean) => void;
  isLoggedIn: boolean;
  userEmail: string | null;
  onLogout: () => void;
  setSearchQuery: (query: string) => void;
  setRecipientFilter: (rep: string) => void;
}

export default function Header({
  activePage,
  setActivePage,
  cart,
  setIsCartOpen,
  isLoggedIn,
  userEmail,
  onLogout,
  setSearchQuery,
  setRecipientFilter
}: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [localSearch, setLocalSearch] = useState('');

  const cartItemsCount = cart.reduce((count, item) => count + item.quantity, 0);

  const navigation: { name: string; page: ActivePage }[] = [
    { name: 'HOME', page: 'HOME' },
    { name: 'ALL PRODUCTS', page: 'ALL_PRODUCTS' },
    { name: 'SHOP BY RECIPIENT', page: 'SHOP_BY_RECIPIENT' },
    { name: 'ACCESSORIES', page: 'ACCESSORIES' },
    { name: 'ABOUT US', page: 'ABOUT_US' },
  ];

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchQuery(localSearch);
    setActivePage('ALL_PRODUCTS');
    setIsSearchOpen(false);
  };

  const navigateToRecipient = (rep: string) => {
    setRecipientFilter(rep);
    setActivePage('ALL_PRODUCTS');
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white border-b border-gray-100 shadow-sm" id="store-header">
      {/* Announcement Bar */}
      <div className="bg-brand-pink text-white py-1.5 px-4 text-[10px] tracking-widest font-bold flex flex-col md:flex-row justify-between uppercase w-full" id="announcement-bar">
        <span>Free Shipping on all orders | USA & CAN</span>
        <span className="hidden md:inline">Welcome to our store</span>
        <span>Purchase Your Favorite Gifts Now!</span>
      </div>

      <div className="py-3 px-4 md:px-8 max-w-7xl mx-auto flex items-center justify-between" id="navbar-main">
        {/* Mobile Menu Icon */}
        <button
          className="md:hidden text-gray-700 hover:text-brand-gold transition duration-200"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          id="mobile-menu-toggle"
          aria-label="Toggle Menu"
        >
          {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>

        {/* LOGO on Left - Using /assets/.aistudio/logo.webp as requested */}
        <div 
          onClick={() => { setActivePage('HOME'); setRecipientFilter(''); setSearchQuery(''); }}
          className="flex items-center cursor-pointer select-none"
          id="logo-container"
        >
          <img
            src="/assets/.aistudio/logo.webp"
            alt="Logo"
            referrerPolicy="no-referrer"
            className="h-10 md:h-12 w-auto object-contain"
            id="brand-logo"
          />
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-6 lg:space-x-8 text-[11px] font-semibold tracking-wider uppercase text-gray-550" id="desktop-nav">
          {navigation.map((item) => {
            const isPageActive = activePage === item.page || 
              (item.page === 'ALL_PRODUCTS' && activePage === 'PRODUCT_DETAIL') ||
              (item.page === 'ACCESSORIES' && activePage === 'ACCESSORIES');
            return (
              <button
                key={item.name}
                onClick={() => {
                  if (item.page === 'ACCESSORIES') {
                    setRecipientFilter('');
                    setSearchQuery('');
                  } else if (item.page === 'ALL_PRODUCTS') {
                    setRecipientFilter('');
                    setSearchQuery('');
                  }
                  setActivePage(item.page);
                }}
                className={`transition duration-200 cursor-pointer relative py-1 ${
                  isPageActive 
                    ? 'text-brand-gold border-b-2 border-brand-gold font-bold' 
                    : 'hover:text-brand-gold text-gray-500'
                }`}
                id={`nav-${item.name.toLowerCase().replace(' ', '-')}`}
              >
                {item.name}
              </button>
            );
          })}
        </nav>

        {/* Interface Icons */}
        <div className="flex items-center space-x-4 md:space-x-5 text-gray-600" id="nav-actions">
          {/* Simple Search Toggle */}
          <div className="relative">
            {isSearchOpen ? (
              <form onSubmit={handleSearchSubmit} className="absolute right-0 top-1/2 -translate-y-1/2 flex items-center bg-white border border-gray-100 rounded-full py-1 px-3 w-60 md:w-72 shadow-md animate-in fade-in slide-in-from-right-3 duration-200">
                <input
                  type="text"
                  placeholder="Search perfect gifts..."
                  value={localSearch}
                  onChange={(e) => setLocalSearch(e.target.value)}
                  className="w-full text-xs focus:outline-hidden text-[#2D2D2D]"
                  autoFocus
                />
                <button type="submit" className="text-gray-500 hover:text-brand-gold">
                  <Search className="w-4 h-4 ml-1" />
                </button>
                <button type="button" onClick={() => setIsSearchOpen(false)} className="text-gray-450 hover:text-red-500 ml-2">
                  <X className="w-4 h-4" />
                </button>
              </form>
            ) : (
              <button
                onClick={() => setIsSearchOpen(true)}
                className="text-gray-600 hover:text-brand-pink p-1 transition duration-200 cursor-pointer"
                id="search-btn-toggle"
                aria-label="Search items"
              >
                <Search className="w-4.5 h-4.5" />
              </button>
            )}
          </div>

          {/* User Account Menu */}
          {isLoggedIn ? (
            <div className="flex items-center space-x-2">
              <span className="hidden lg:inline text-[11px] font-medium text-gray-550">
                Hi, {userEmail?.split('@')[0]}
              </span>
              <button
                onClick={onLogout}
                className="text-xs text-red-500 hover:text-red-700 hover:underline font-semibold cursor-pointer"
                id="header-logout-btn"
              >
                Log out
              </button>
            </div>
          ) : (
            <button
              onClick={() => setActivePage('LOGIN')}
              className="text-gray-600 hover:text-brand-pink p-1 flex items-center gap-1.5 transition duration-200 cursor-pointer uppercase text-[11px] font-bold"
              id="header-login-btn"
              aria-label="User account"
            >
              <User className="w-4.5 h-4.5" />
              <span className="hidden lg:inline tracking-wider">Login</span>
            </button>
          )}

          {/* Cart Icon trigger */}
          <button
            onClick={() => setActivePage('CART')}
            className="relative text-gray-650 hover:text-brand-pink p-1 flex items-center gap-1 transition duration-200 cursor-pointer"
            id="header-cart-btn"
            aria-label="Shopping bag"
          >
            <ShoppingBag className="w-4.5 h-4.5" />
            <span className="hidden lg:inline text-[11px] font-bold tracking-wider uppercase">CART</span>
            {cartItemsCount > 0 && (
              <span className="absolute -top-1.5 -right-2 bg-brand-pink text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center shadow-xs" id="cart-badge">
                {cartItemsCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-0 top-24 z-30 bg-black/40 backdrop-blur-xs animate-in fade-in duration-300" id="mobile-drawer-overlay">
          <div className="bg-[#fbfaf7] w-4/5 max-w-sm h-full shadow-2xl p-6 flex flex-col justify-between overflow-y-auto animate-in slide-in-from-left duration-300" id="mobile-drawer">
            <div>
              <div className="flex items-center justify-between pb-6 border-b border-gray-100">
                <img
                  src="/assets/.aistudio/logo.webp"
                  alt="Logo"
                  referrerPolicy="no-referrer"
                  className="h-8 w-auto object-contain"
                />
                <button onClick={() => setIsMobileMenuOpen(false)} className="text-gray-500 hover:text-brand-gold">
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="flex flex-col space-y-4 py-8">
                {navigation.map((item) => (
                  <button
                    key={item.name}
                    onClick={() => {
                      if (item.page === 'ACCESSORIES') {
                        setRecipientFilter('');
                        setSearchQuery('');
                      } else if (item.page === 'ALL_PRODUCTS') {
                        setRecipientFilter('');
                        setSearchQuery('');
                      }
                      setActivePage(item.page);
                      setIsMobileMenuOpen(false);
                    }}
                    className={`text-left text-sm font-semibold tracking-widest pl-2 py-2 border-l-2 ${
                      activePage === item.page 
                        ? 'border-[#c5a880] text-[#2c3e50]' 
                        : 'border-transparent text-gray-550'
                    }`}
                  >
                    {item.name}
                  </button>
                ))}
              </div>

              {/* Quick links search in drawer */}
              <div className="pt-6 border-t border-gray-100">
                <p className="text-[10px] uppercase font-bold tracking-widest text-[#c5a880] mb-3">Shop Quick Recipient</p>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  {['Mom', 'Soulmate', 'Daughter', 'Wife', 'Dad', 'Husband'].map((rep) => (
                    <button
                      key={rep}
                      onClick={() => navigateToRecipient(rep)}
                      className="text-left py-2 px-3 bg-white rounded-lg border border-gray-100 hover:bg-rose-50 text-gray-600 font-medium"
                    >
                      For {rep}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="pb-24 text-xs text-gray-500 space-y-2">
              <p className="font-semibold text-gray-700">Need immediate help?</p>
              <p>📍 1161 Bedford Ave, Brooklyn, NY</p>
              <p>📞 Phone: +1 (929) 581-3320</p>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
