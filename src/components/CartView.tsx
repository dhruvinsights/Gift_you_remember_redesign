import React, { useState, useMemo } from 'react';
import { CartItem, ActivePage, Product } from '../types';
import { Trash2, Heart, Shield, Lock, CreditCard, Ship, Check, ShoppingBag, ArrowRight, Sparkles, Phone, Mail } from 'lucide-react';
import { supportContact } from '../data';

interface CartViewProps {
  cart: CartItem[];
  onRemoveFromCart: (cartItemId: string) => void;
  onUpdateCartQuantity: (cartItemId: string, qty: number) => void;
  onClearCart: () => void;
  setActivePage: (page: ActivePage) => void;
  setRecipientFilter: (rep: string) => void;
}

export default function CartView({
  cart,
  onRemoveFromCart,
  onUpdateCartQuantity,
  onClearCart,
  setActivePage,
  setRecipientFilter
}: CartViewProps) {
  const [shippingMode, setShippingMode] = useState<'FREE' | 'EXPEDITED'>('FREE');
  const [promoCode, setPromoCode] = useState<string>('');
  const [discountPercent, setDiscountPercent] = useState<number>(0);
  const [isCheckoutModelOpen, setIsCheckoutModelOpen] = useState<boolean>(false);
  const [isSuccessScreen, setIsSuccessScreen] = useState<boolean>(false);

  // Checkout address states
  const [checkoutForm, setCheckoutForm] = useState({
    fullName: '',
    email: '',
    shippingAddress: '',
    city: '',
    zip: '',
    country: 'United States',
    cardNum: '',
    cardExp: '',
    cardCvc: ''
  });

  const cartSubtotal = useMemo(() => {
    return cart.reduce((sum, item) => sum + (item.priceAtAddition * item.quantity), 0);
  }, [cart]);

  const discountAmount = useMemo(() => {
    return cartSubtotal * (discountPercent / 100);
  }, [cartSubtotal, discountPercent]);

  const shippingCost = shippingMode === 'EXPEDITED' ? 9.95 : 0;

  const orderTotal = useMemo(() => {
    return cartSubtotal - discountAmount + shippingCost;
  }, [cartSubtotal, discountAmount, shippingCost]);

  const applyPromo = () => {
    const code = promoCode.toUpperCase().trim();
    if (code === 'WELCOME10') {
      setDiscountPercent(10);
      alert('Promo Code SUCCESS! 10% discount applied to your order.');
    } else if (code === 'GIFT50' || code === 'MOM50') {
      setDiscountPercent(50);
      alert('Promo Code SUCCESS! 50% discount applied to your order.');
    } else {
      alert('Invalid promo code. Please try MOM50 or WELCOME10!');
    }
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (checkoutForm.fullName && checkoutForm.email && checkoutForm.shippingAddress && checkoutForm.cardNum) {
      setIsCheckoutModelOpen(false);
      setIsSuccessScreen(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleCreateNewJourney = () => {
    onClearCart();
    setRecipientFilter('');
    setActivePage('HOME');
  };

  if (isSuccessScreen) {
    const randomizedOrderNumber = `GYR-${Math.floor(100000 + Math.random() * 900000)}`;
    return (
      <div className="max-w-xl mx-auto py-16 px-4 text-center space-y-6 md:space-y-8" id="order-success-screen">
        <div className="w-20 h-20 bg-brand-soft-pink/35 border border-brand-pink/30 rounded-full flex items-center justify-center text-brand-pink mx-auto relative animate-pulse" id="success-visual">
          <Sparkles className="w-10 h-10 animate-spin-slow text-brand-gold" />
          <Check className="w-6 h-6 absolute text-emerald-600 bg-white border border-emerald-200 rounded-full p-0.5 bottom-0 right-0" />
        </div>

        <div className="space-y-3">
          <span className="text-[10px] uppercase font-bold tracking-widest text-brand-gold font-display">Order Placed Successfully!</span>
          <h1 className="font-display text-3xl md:text-4xl font-black text-brand-dark">Thank You for Your Order!</h1>
          <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider">
            Order Reference: <strong className="text-brand-dark font-mono">{randomizedOrderNumber}</strong>
          </p>
        </div>

        <div className="bg-brand-cream/80 rounded-2xl p-6 text-left border border-brand-pink/15 space-y-4" id="success-receipt-details">
          <h3 className="text-xs font-bold uppercase tracking-wider text-brand-gold pb-2 border-b border-gray-150 font-display">Sentimental Package Summary</h3>
          
          <div className="space-y-3 text-xs" id="receipt-items-list">
            {cart.map((item, idx) => (
              <div key={idx} className="flex justify-between font-semibold text-gray-750">
                <span>{item.quantity}x {item.product.title.split('|')[0]} ({item.selectedMetal})</span>
                <span>${(item.priceAtAddition * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>

          <div className="border-t border-gray-150 pt-3 space-y-1.5 text-xs text-gray-500">
            <div className="flex justify-between font-medium">
              <span>Packaging selection:</span>
              <span>Specified per product</span>
            </div>
            <div className="flex justify-between font-medium">
              <span>Fulfillment Base:</span>
              <span>Bedford Ave, Brooklyn, NY</span>
            </div>
            <div className="flex justify-between text-brand-pink font-extrabold pt-1.5 font-display">
              <span>Total Paid Amount:</span>
              <span className="text-brand-pink font-bold">${orderTotal.toFixed(2)} USD</span>
            </div>
          </div>
        </div>

        <div className="space-y-3 p-4 bg-brand-cream text-gray-550 border border-brand-pink/10 rounded-xl text-xs font-semibold leading-relaxed" id="shipping-disclaimer">
          <p className="font-bold text-brand-dark flex items-center justify-center gap-1.5">
            <Ship className="w-4 h-4 text-brand-gold" />
            <span>Package Tracking Dispatch Scheduled</span>
          </p>
          <p className="text-[11px] text-gray-400">
            We are already setting up your handcrafted cards and jewelry finishes in our Brooklyn assembly center. Your tracking code and billing invoice will be sent to <strong className="text-gray-700">{checkoutForm.email}</strong> as soon as dispatch processes in 2-3 business days.
          </p>
        </div>

        <div className="pt-4 flex flex-col md:flex-row gap-3 justify-center text-xs">
          <button
            onClick={handleCreateNewJourney}
            className="bg-[#2D2D2D] hover:bg-brand-pink text-white font-semibold tracking-widest uppercase py-3.5 px-8 rounded-lg cursor-pointer"
          >
            Continue Sentiment shopping
          </button>
          
          <button
            onClick={() => { setActivePage('ABOUT_US'); }}
            className="bg-white text-brand-dark border border-gray-200 hover:bg-gray-50 font-semibold tracking-widest uppercase py-3.5 px-8 rounded-lg cursor-pointer"
          >
            Read Returns or policies
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 md:px-8" id="shopping-bag-page">
      
      <div className="pb-4 mb-8 border-b border-gray-100" id="cart-header-title">
        <h1 className="font-display text-2xl md:text-3xl font-extrabold text-brand-dark">Shopping Bag</h1>
        <p className="text-xs text-gray-500 font-semibold mt-1">
          {cart.length === 0 ? 'Your bag is empty' : `You have ${cart.length} unique item types in your checkout queue.`}
        </p>
      </div>

      {cart.length === 0 ? (
        /* Empty state view */
        <div className="bg-white border rounded-2xl p-12 md:p-16 text-center space-y-4 max-w-lg mx-auto shadow-2xs border-gray-100" id="cart-empty-bag-card">
          <div className="w-16 h-16 bg-brand-cream rounded-full flex items-center justify-center text-brand-gold mx-auto animate-bounce">
            <ShoppingBag className="w-7 h-7" />
          </div>
          <h3 className="font-display text-lg font-bold text-brand-dark">Your shopping bag is completely empty</h3>
          <p className="text-xs text-gray-500 max-w-xs mx-auto leading-relaxed">
            Choose white-gold keepsake necklaces, watches, or engraving leather accessories for mothers, wives, and partners to add them here!
          </p>
          <button
            onClick={() => { setRecipientFilter(''); setActivePage('ALL_PRODUCTS'); }}
            className="bg-brand-pink hover:bg-brand-pink-hover text-white py-3.5 px-8 font-semibold tracking-widest uppercase text-xs rounded-xl shadow-xs cursor-pointer inline-block"
          >
            Start browsing gifts
          </button>
        </div>
      ) : (
        /* Cart active items split layout */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10" id="active-cart-split">
          
          {/* Left: Cart Items List */}
          <div className="lg:col-span-8 space-y-5" id="cart-listing-pane">
            {cart.map((item) => (
              <div
                key={item.id}
                className="bg-white border border-gray-150/45 p-4 rounded-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 transition hover:border-brand-pink/30 shadow-3xs"
                id={`cart-row-${item.id}`}
              >
                {/* Product thumbnail image */}
                <div className="flex items-center gap-4">
                  <div className="w-20 h-20 bg-gray-50 rounded-xl overflow-hidden flex-shrink-0 border border-gray-100 flex items-center justify-center">
                    <img
                      src={item.product.images[0]}
                      alt={item.product.title}
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = 'https://picsum.photos/seed/' + item.product.slug + '/200/200';
                      }}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  
                  {/* Title and custom options */}
                  <div className="space-y-1.5 max-w-md">
                    <h4 className="font-display text-sm font-bold text-brand-dark hover:text-brand-pink leading-tight cursor-pointer" onClick={() => { setActivePage('ALL_PRODUCTS'); }}>
                      {item.product.title}
                    </h4>
                    <p className="text-[10px] text-brand-gold uppercase tracking-wider font-bold">
                      {item.selectedMetal} • {item.selectedBox}
                    </p>
                  </div>
                </div>

                {/* Pricing & Modification controls */}
                <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto" id="cart-controls-block">
                  
                  {/* quantity modifiers */}
                  <div className="flex items-center border border-gray-250 rounded-lg overflow-hidden h-9 bg-white" id="quantity-stepper">
                    <button
                      onClick={() => onUpdateCartQuantity(item.id, Math.max(1, item.quantity - 1))}
                      className="px-2.5 py-1 text-gray-500 hover:bg-gray-50 font-bold"
                    >
                      -
                    </button>
                    <span className="px-3 text-xs font-mono font-bold text-gray-700">{item.quantity}</span>
                    <button
                      onClick={() => onUpdateCartQuantity(item.id, item.quantity + 1)}
                      className="px-2.5 py-1 text-gray-500 hover:bg-gray-50 font-bold"
                    >
                      +
                    </button>
                  </div>

                  {/* Pricing displays */}
                  <div className="text-right flex-shrink-0 w-24">
                    <span className="text-xs text-gray-400 font-medium block line-through">
                      ${(item.product.originalPrice * item.quantity).toFixed(2)} USD
                    </span>
                    <span className="text-sm font-display font-bold text-brand-pink block">
                      ${(item.priceAtAddition * item.quantity).toFixed(2)} USD
                    </span>
                  </div>

                  {/* Delete button option */}
                  <button
                    onClick={() => onRemoveFromCart(item.id)}
                    className="p-2 text-gray-400 hover:text-red-500 rounded-full transition"
                    title="Remove item"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>

                </div>

              </div>
            ))}

            {/* Sub-trust guarantee note */}
            <div className="flex items-center gap-3 p-4 bg-brand-cream border border-brand-pink/10 rounded-xl text-xs text-gray-500" id="cart-checklist">
              <Shield className="w-5 h-5 text-brand-gold" />
              <p className="font-semibold">
                🔒 Verified checkout security. All transactions are encrypt-shielded and protected with a full 30-day refund policy.
              </p>
            </div>
          </div>

          {/* Right: Summary panel */}
          <aside className="lg:col-span-4" id="cart-summary-sidebar">
            <div className="bg-[#fafaf9] border border-gray-150 p-6 rounded-2xl space-y-6 shadow-3xs" id="cart-summary-pane">
              
              <h3 className="font-serif text-sm font-bold uppercase tracking-wider text-[#2c3e50] pb-3 border-b border-gray-150">Order Summary</h3>
              
              {/* Promo code entry */}
              <div className="space-y-2">
                <label className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">Do you have a discount code?</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Try MOM50 or WELCOME10"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    className="w-full text-xs uppercase py-2 px-3 bg-white border border-gray-200 focus:outline-[#c5a880] text-gray-700 font-semibold rounded-lg"
                  />
                  <button
                    onClick={applyPromo}
                    className="bg-[#2c3e50] text-[#faf7f2] hover:bg-[#c5a880] text-[10px] uppercase font-bold py-2 px-4 rounded-lg cursor-pointer transition shadow-xs"
                  >
                    Apply
                  </button>
                </div>
                <p className="text-[9px] text-[#c5a880] font-semibold leading-none">
                  💡 Hint: Enter <strong>MOM50</strong> during checking to save 50% on all keepsakes today!
                </p>
              </div>

              <hr className="border-gray-150" />

              {/* Shipping Route select */}
              <div className="space-y-3">
                <label className="text-[10px] uppercase font-bold text-gray-400 tracking-widest block">Select Shipping Route</label>
                <div className="space-y-2">
                  <label className="flex items-center gap-2 text-xs font-semibold text-gray-650 cursor-pointer">
                    <input
                      type="radio"
                      name="shippingRouteOption"
                      checked={shippingMode === 'FREE'}
                      onChange={() => setShippingMode('FREE')}
                      className="accent-[#c5a880]"
                    />
                    <span>Standard Shipping (FREE) • 2-5 Days</span>
                  </label>
                  <label className="flex items-center gap-2 text-xs font-semibold text-gray-650 cursor-pointer">
                    <input
                      type="radio"
                      name="shippingRouteOption"
                      checked={shippingMode === 'EXPEDITED'}
                      onChange={() => setShippingMode('EXPEDITED')}
                      className="accent-[#c5a880]"
                    />
                    <span>Expedited Courier ($9.95 USD) • 1-3 Days</span>
                  </label>
                </div>
              </div>

              <hr className="border-gray-150" />

              {/* pricing details */}
              <div className="space-y-2 text-xs text-gray-500 font-semibold" id="checkout-pricing-table">
                <div className="flex justify-between">
                  <span>Cart Items Subtotal:</span>
                  <span className="text-[#2c3e50]">${cartSubtotal.toFixed(2)} USD</span>
                </div>
                {discountPercent > 0 && (
                  <div className="flex justify-between text-green-755 font-bold">
                    <span>Discount Applied ({discountPercent}%):</span>
                    <span>-${discountAmount.toFixed(2)} USD</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Tracked Shipping:</span>
                  <span className="text-[#2c3e50]">{shippingCost === 0 ? 'FREE' : `$${shippingCost.toFixed(2)} USD`}</span>
                </div>
                <div className="flex justify-between text-base font-serif text-[#2c3e50] font-bold pt-3 border-t border-gray-150">
                  <span>Checkout Sum Total:</span>
                  <span className="text-rose-600">${orderTotal.toFixed(2)} USD</span>
                </div>
              </div>

              {/* button trigger checkout */}
              <button
                onClick={() => setIsCheckoutModelOpen(true)}
                className="w-full bg-[#2c3e50] hover:bg-[#c5a880] text-white py-3.5 px-4 rounded-xl font-bold text-xs tracking-widest uppercase flex items-center justify-center gap-3 shadow-md transition cursor-pointer"
                id="sum-checkout-btn"
              >
                <Lock className="w-4 h-4 text-rose-300" />
                <span>Secure Checkout Now</span>
              </button>

            </div>
          </aside>

        </div>
      )}

      {/* SECURE CHECKOUT REGISTRATION billing modal POPUP dialog */}
      {isCheckoutModelOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-300" id="checkout-dialog-overlay">
          <div className="bg-[#FFFDFB] border border-gray-150 w-full max-w-xl rounded-2xl p-6 md:p-8 space-y-6 overflow-y-auto max-h-[90vh] shadow-2xl animate-in zoom-in-95 duration-250" id="checkout-popup">
            
            <div className="flex justify-between items-center pb-4 border-b border-gray-150">
              <span className="text-xs uppercase font-extrabold text-brand-gold tracking-widest flex items-center gap-1.5">
                <Lock className="w-4 h-4 text-brand-gold" />
                <span>100% Encrypted Checkout Server</span>
              </span>
              <button
                onClick={() => setIsCheckoutModelOpen(false)}
                className="p-1 px-3 bg-gray-100 hover:bg-gray-200 rounded-lg text-gray-500 font-bold text-xs text-center cursor-pointer"
              >
                Cancel
              </button>
            </div>

            <form onSubmit={handleCheckoutSubmit} className="space-y-4" id="address-payment-form">
              <h4 className="font-display text-sm font-bold text-brand-dark uppercase tracking-wide">Fulfillment & Tracking Address</h4>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold text-gray-400">Recipient Full Name</label>
                  <input
                    type="text"
                    required
                    value={checkoutForm.fullName}
                    onChange={(e) => setCheckoutForm({ ...checkoutForm, fullName: e.target.value })}
                    className="w-full text-xs py-2.5 px-3 bg-white border border-gray-200 focus:outline-brand-pink text-gray-700 font-semibold rounded-lg"
                    placeholder="Recipient name"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold text-gray-400">Billing Email Address</label>
                  <input
                    type="email"
                    required
                    value={checkoutForm.email}
                    onChange={(e) => setCheckoutForm({ ...checkoutForm, email: e.target.value })}
                    className="w-full text-xs py-2.5 px-3 bg-white border border-gray-200 focus:outline-brand-pink text-gray-700 font-semibold rounded-lg"
                    placeholder="email@example.com"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] uppercase font-bold text-gray-400">Shipping Street Address</label>
                <input
                  type="text"
                  required
                  value={checkoutForm.shippingAddress}
                  onChange={(e) => setCheckoutForm({ ...checkoutForm, shippingAddress: e.target.value })}
                  className="w-full text-xs py-2.5 px-3 bg-white border border-gray-200 focus:outline-brand-pink text-brand-dark font-semibold rounded-lg"
                  placeholder="Street and house number"
                />
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold text-gray-400">City</label>
                  <input
                    type="text"
                    required
                    value={checkoutForm.city}
                    onChange={(e) => setCheckoutForm({ ...checkoutForm, city: e.target.value })}
                    className="w-full text-xs py-2.5 px-3 bg-white border border-gray-200 focus:outline-brand-pink text-gray-700 font-semibold rounded-lg"
                    placeholder="Brooklyn"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold text-gray-400">ZIP Code</label>
                  <input
                    type="text"
                    required
                    value={checkoutForm.zip}
                    onChange={(e) => setCheckoutForm({ ...checkoutForm, zip: e.target.value })}
                    className="w-full text-xs py-2.5 px-3 bg-white border border-gray-200 focus:outline-brand-pink text-gray-700 font-semibold rounded-lg"
                    placeholder="11216"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold text-gray-400">Country</label>
                  <select
                    value={checkoutForm.country}
                    onChange={(e) => setCheckoutForm({ ...checkoutForm, country: e.target.value })}
                    className="w-full text-xs py-2.5 px-3 bg-white border border-gray-200 focus:outline-brand-pink text-gray-750 font-semibold rounded-lg"
                  >
                    <option value="United States">United States</option>
                    <option value="Canada">Canada</option>
                    <option value="United Kingdom">United Kingdom</option>
                    <option value="Australia">Australia</option>
                  </select>
                </div>
              </div>

              <hr className="border-gray-150" />

              <h4 className="font-display text-sm font-bold text-brand-dark uppercase tracking-wide flex items-center gap-1">
                <CreditCard className="w-4 h-4 text-brand-gold" />
                <span>Card Information details (Demo)</span>
              </h4>

              <div className="space-y-1">
                <label className="text-[10px] uppercase font-bold text-gray-400">Credit / Debit Card Number</label>
                <input
                  type="text"
                  required
                  value={checkoutForm.cardNum}
                  onChange={(e) => setCheckoutForm({ ...checkoutForm, cardNum: e.target.value })}
                  className="w-full text-xs py-2.5 px-3 bg-white border border-gray-200 focus:outline-brand-pink text-gray-700 font-semibold rounded-lg"
                  placeholder="4111 2222 3333 4444"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold text-gray-400">Expiration Date</label>
                  <input
                    type="text"
                    required
                    value={checkoutForm.cardExp}
                    onChange={(e) => setCheckoutForm({ ...checkoutForm, cardExp: e.target.value })}
                    className="w-full text-xs py-2.5 px-3 bg-white border border-gray-200 focus:outline-brand-pink text-gray-700 font-semibold rounded-lg"
                    placeholder="MM/YY"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] uppercase font-bold text-gray-400">CVV/CVC</label>
                  <input
                    type="text"
                    required
                    value={checkoutForm.cardCvc}
                    onChange={(e) => setCheckoutForm({ ...checkoutForm, cardCvc: e.target.value })}
                    className="w-full text-xs py-2.5 px-3 bg-white border border-gray-200 focus:outline-brand-pink text-gray-700 font-semibold rounded-lg"
                    placeholder="123"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-brand-pink hover:bg-brand-pink-hover text-white font-semibold text-xs tracking-widest uppercase py-4 rounded-xl shadow-md transition cursor-pointer text-center"
                id="submit-payment-btn"
              >
                Place Secure order of ${orderTotal.toFixed(2)} USD
              </button>
            </form>

            <p className="text-[10px] text-gray-400 text-center leading-normal italic font-semibold">
              🔒 Your connection is encrypt-secured. Payments processed with stripe authentication protocols.
            </p>
          </div>
        </div>
      )}

    </div>
  );
}
