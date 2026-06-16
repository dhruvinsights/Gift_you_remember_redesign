import React, { useState } from 'react';
import { ActivePage } from '../types';
import { Mail, Phone, Clock, MapPin, Shield, Twitter, Facebook, Instagram, Youtube } from 'lucide-react';

interface FooterProps {
  setActivePage: (page: ActivePage) => void;
  setRecipientFilter: (rep: string) => void;
}

export default function Footer({ setActivePage, setRecipientFilter }: FooterProps) {
  const [emailInput, setEmailInput] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (emailInput.trim()) {
      setIsSubscribed(true);
      setTimeout(() => {
        setEmailInput('');
      }, 3000);
    }
  };

  const handleCategoryNav = (recipient: string) => {
    setRecipientFilter(recipient);
    setActivePage('ALL_PRODUCTS');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleQuickLinkNav = (page: ActivePage) => {
    setActivePage(page);
    setRecipientFilter('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-white border-t border-gray-100 mt-20 text-[#2D2D2D]" id="store-footer">
      <div className="max-w-7xl mx-auto px-4 py-12 md:py-16 md:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12" id="footer-grid">
          
          {/* Categories Section */}
          <div className="flex flex-col space-y-4" id="footer-categories">
            <h3 className="font-display text-xs font-bold tracking-widest text-brand-dark uppercase">Categories</h3>
            <div className="flex flex-col space-y-2 text-xs text-gray-500 font-medium tracking-wide">
              {[
                { label: 'Gifts for Mom', filter: 'Mom' },
                { label: 'Gifts for Soulmate', filter: 'Soulmate' },
                { label: 'Gifts for Daughter', filter: 'Daughter' },
                { label: 'Gifts for Wife', filter: 'Wife' },
                { label: 'Gifts for Dad', filter: 'Dad' },
                { label: 'Gifts for Husband', filter: 'Husband' }
              ].map((cat) => (
                <button
                  key={cat.label}
                  onClick={() => handleCategoryNav(cat.filter)}
                  className="hover:text-brand-gold text-left transition cursor-pointer"
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {/* Quick links Section */}
          <div className="flex flex-col space-y-4" id="footer-quick-links">
            <h3 className="font-display text-xs font-bold tracking-widest text-brand-dark uppercase">Quick links</h3>
            <div className="flex flex-col space-y-2 text-xs text-gray-500 font-medium tracking-wide">
              <button onClick={() => handleQuickLinkNav('ABOUT_US')} className="hover:text-brand-gold text-left transition cursor-pointer">About Us</button>
              <button onClick={() => handleQuickLinkNav('ABOUT_US')} className="hover:text-brand-gold text-left transition cursor-pointer">Privacy Policy</button>
              <button onClick={() => handleQuickLinkNav('ABOUT_US')} className="hover:text-brand-gold text-left transition cursor-pointer">Refund Policy</button>
              <button onClick={() => handleQuickLinkNav('ABOUT_US')} className="hover:text-brand-gold text-left transition cursor-pointer">Shipping Policy</button>
              <button onClick={() => handleQuickLinkNav('ABOUT_US')} className="hover:text-brand-gold text-left transition cursor-pointer flex items-center">Terms Of Service</button>
              <button onClick={() => handleQuickLinkNav('ABOUT_US')} className="hover:text-brand-gold text-left transition cursor-pointer">Contact Us</button>
            </div>
          </div>

          {/* Unhappy With Any Product Section */}
          <div className="flex flex-col space-y-4" id="footer-guarantee">
            <h3 className="font-display text-xs font-bold tracking-widest text-brand-dark uppercase">Unhappy With Any Product?</h3>
            <div className="space-y-3">
              <p className="text-xs text-gray-500 leading-relaxed font-medium">
                30-day money-back guarantee with a 30% restocking fee & 100% secure payments.
              </p>
              <div className="flex items-center gap-2 text-brand-gold text-xs font-semibold bg-brand-soft-pink/30 p-3 rounded-lg border border-brand-soft-pink" id="satisfaction-badge">
                <Shield className="w-5 h-5 flex-shrink-0" />
                <span>Customer satisfaction is our #1 priority</span>
              </div>
            </div>
          </div>

          {/* Subscribe to our emails */}
          <div className="flex flex-col space-y-4" id="footer-subscribe">
            <h3 className="font-display text-xs font-bold tracking-widest text-brand-dark uppercase">Subscribe to our emails</h3>
            <p className="text-xs text-gray-500">
              Receive special sentimental notes, gift reminders, and early subscriber sales.
            </p>
            <form onSubmit={handleSubscribe} className="flex flex-col space-y-2">
              <div className="relative">
                <input
                  type="email"
                  placeholder="Email"
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  className="w-full text-xs py-2 px-3 bg-brand-cream border border-gray-200 focus:outline-brand-pink text-[#2D2D2D] placeholder-gray-400 font-medium rounded-lg"
                  required
                />
                <button
                  type="submit"
                  className="absolute right-1 top-1 bg-brand-pink hover:bg-brand-pink-hover text-white p-1 px-3 text-[10px] uppercase font-bold tracking-wider rounded-md transition cursor-pointer"
                >
                  Join
                </button>
              </div>
              {isSubscribed && (
                <p className="text-[10px] text-green-600 font-semibold animate-bounce mt-1">
                  ✓ Successfully subscribed! Thank you!
                </p>
              )}
            </form>
          </div>

        </div>

        {/* Contact and Help segment */}
        <div className="border-t border-gray-150 pt-10 mt-10 grid grid-cols-1 lg:grid-cols-3 gap-8 md:gap-12" id="footer-contact">
          <div className="space-y-2">
            <p className="text-xs uppercase tracking-widest font-bold text-brand-gold">Got a Question? Contact Us</p>
            <div className="space-y-2 text-xs text-gray-500 font-medium">
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-brand-pink flex-shrink-0" />
                <span>Support Contact: <strong className="text-brand-dark font-semibold">+1. 929.581.3320</strong></span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-brand-pink flex-shrink-0" />
                <span>Support Email: <strong className="text-brand-dark font-semibold">giftsyouremember@usa.com</strong></span>
              </p>
            </div>
          </div>

          <div className="space-y-2 flex flex-col justify-start">
            <p className="text-xs uppercase tracking-widest font-bold text-brand-gold">Hours</p>
            <p className="text-xs text-gray-500 font-medium flex items-center gap-2">
              <Clock className="w-4 h-4 text-brand-pink flex-shrink-0" />
              <span>Mon - Fri 9am - 5pm ET</span>
            </p>
          </div>

          <div className="space-y-2">
            <p className="text-xs uppercase tracking-widest font-bold text-brand-gold">Return Address</p>
            <p className="text-xs text-gray-500 font-medium flex items-start gap-2 leading-tight">
              <MapPin className="w-4 h-4 text-brand-pink mt-0.5 flex-shrink-0" />
              <span>1161 Bedford Ave, Brooklyn, New York, 11216</span>
            </p>
          </div>
        </div>

        {/* Socials & Copyright */}
        <div className="border-t border-gray-150 pt-8 mt-10 flex flex-col sm:flex-row items-center justify-between gap-4" id="footer-copyright">
          <p className="text-[11px] text-gray-400 font-medium text-center sm:text-left">
            &copy; {new Date().getFullYear()} Gifts You Remember. Handcrafted with love in Brooklyn, USA. All Rights Reserved.
          </p>

          <div className="flex items-center space-x-4" id="footer-social-icons">
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="p-2 bg-gray-50 hover:bg-brand-soft-pink text-gray-450 hover:text-brand-pink rounded-full transition" aria-label="Twitter">
              <Twitter className="w-4 h-4 text-gray-500 hover:text-brand-pink" />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="p-2 bg-gray-50 hover:bg-brand-soft-pink text-gray-450 hover:text-brand-pink rounded-full transition" aria-label="Facebook">
              <Facebook className="w-4 h-4 text-gray-500 hover:text-brand-pink" />
            </a>
            <a href="https://pinterest.com" target="_blank" rel="noopener noreferrer" className="p-2 bg-gray-50 hover:bg-brand-soft-pink text-gray-450 hover:text-brand-pink rounded-full transition" aria-label="Pinterest">
              <svg className="w-4 h-4 text-gray-500 hover:text-brand-pink fill-current" viewBox="0 0 24 24">
                <path d="M12 0C5.37 0 0 5.372 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.992 3.993-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738a.36.36 0 01.083.345l-.333 1.36c-.053.22-.174.267-.402.161-1.499-.698-2.436-2.889-2.436-4.649 0-3.785 2.75-7.262 7.929-7.262 4.163 0 7.398 2.967 7.398 6.931 0 4.136-2.607 7.464-6.227 7.464-1.216 0-2.359-.631-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24 12 24c6.63 0 12-5.373 12-12 0-6.628-5.37-12-12-12z"/>
              </svg>
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="p-2 bg-gray-50 hover:bg-brand-soft-pink text-gray-450 hover:text-brand-pink rounded-full transition" aria-label="Instagram">
              <Instagram className="w-4 h-4 text-gray-500 hover:text-brand-pink" />
            </a>
            <a href="https://youtube.com" target="_blank" rel="noopener noreferrer" className="p-2 bg-gray-50 hover:bg-brand-soft-pink text-gray-450 hover:text-brand-pink rounded-full transition" aria-label="Youtube">
              <Youtube className="w-4 h-4 text-gray-500 hover:text-brand-pink" />
            </a>
          </div>
        </div>

        {/* Payment Methods */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-6 pt-6 border-t border-gray-100" id="footer-payments">
          <span className="text-[10px] text-gray-400 font-semibold tracking-wider uppercase">100% Secure Checkout via:</span>
          <div className="flex items-center space-x-2 text-[10px] text-gray-500 bg-gray-50 py-1.5 px-4 rounded-full border border-gray-100">
            <span>Visa</span> • <span>Mastercard</span> • <span>Amex</span> • <span>Discover</span> • <span>Apple Pay</span> • <span>Google Pay</span> • <span>PayPal</span>
          </div>
        </div>

      </div>
    </footer>
  );
}
