import { Product, ActivePage } from '../types';
import { Sparkles, ArrowRight, Heart, Gift, Truck, RefreshCw, Star, CheckCircle, Lightbulb } from 'lucide-react';

interface HomeViewProps {
  products: Product[];
  setActivePage: (page: ActivePage) => void;
  setRecipientFilter: (recipient: string) => void;
  onSelectProduct: (product: Product) => void;
}

export default function HomeView({
  products,
  setActivePage,
  setRecipientFilter,
  onSelectProduct
}: HomeViewProps) {
  // Use first 4 or 6 products as featured
  const featuredProducts = products.filter(p => !p.id.includes('cloth') && !p.id.includes('stand') && !p.id.includes('upgrade')).slice(0, 6);

  const trustBadges = [
    { icon: Truck, title: "Free Shipping", desc: "Order today, processed quickly" },
    { icon: RefreshCw, title: "30-Day Refund", desc: "30 day money back guarantee" },
    { icon: CheckCircle, title: "100% Safe Checkout", desc: "Hassle-free service & 15-day return policy" },
    { icon: Star, title: "5.0 Trusted Seller", desc: "Customer satisfaction is #1 priority" }
  ];

  const recipientCategories = [
    { title: "Gifts for Mom", name: "Mom", color: "bg-brand-soft-pink/40", text: "text-brand-dark", border: "border-brand-pink/30", emoji: "🌸" },
    { title: "Gifts For Daughter", name: "Daughter", color: "bg-brand-cream", text: "text-brand-gold", border: "border-brand-gold/30", emoji: "💝" },
    { title: "Gifts For Soulmate", name: "Soulmate", color: "bg-brand-soft-pink/40", text: "text-brand-dark", border: "border-brand-pink/30", emoji: "🥀" },
    { title: "Gifts For Wife", name: "Wife", color: "bg-brand-cream", text: "text-brand-gold", border: "border-brand-gold/30", emoji: "💍" },
    { title: "Gifts For Dad", name: "Dad", color: "bg-brand-soft-pink/40", text: "text-brand-dark", border: "border-brand-pink/30", emoji: "👔" },
    { title: "Gifts For Husband", name: "Husband", color: "bg-brand-cream", text: "text-brand-gold", border: "border-brand-gold/30", emoji: "⌚" },
  ];

  const handleRecipientClick = (recipient: string) => {
    setRecipientFilter(recipient);
    setActivePage('ALL_PRODUCTS');
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  return (
    <div className="w-full" id="home-view">
      
      {/* Premium Editorial Hero Section */}
      <section className="relative bg-brand-cream overflow-hidden py-16 md:py-24 px-4 md:px-8 border-b border-gray-100" id="hero-section">
        {/* Decorative soft blurred ambient circles */}
        <div className="absolute top-10 right-10 w-96 h-96 bg-brand-soft-pink rounded-full filter blur-[100px] opacity-70 pointer-events-none" />
        <div className="absolute bottom-10 left-10 w-96 h-96 bg-brand-soft-pink/40 rounded-full filter blur-[100px] opacity-70 pointer-events-none" />

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          <div className="lg:col-span-7 space-y-6 md:space-y-8 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 bg-brand-soft-pink/50 border border-brand-pink/30 text-brand-dark px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase" id="hero-badge">
              <Sparkles className="w-3.5 h-3.5 text-brand-gold" />
              <span>Personalized Handcrafted Sentiment Keepsakes</span>
            </div>

            <h1 className="font-display text-3xl md:text-5xl lg:text-6xl font-bold leading-tight md:leading-tight text-brand-dark" id="hero-title">
              Find The Perfect Gift For Your <span className="text-brand-gold italic font-serif">Loved One</span>, Now!
            </h1>

            <p className="text-sm md:text-base text-gray-500 leading-relaxed max-w-2xl mx-auto lg:mx-0 font-medium animate-fade-in" id="hero-description">
              Every card is handcrafted with words of reassurance, gratitude, and deep love. Choose white gold or gold necklaces, deluxe lit cases, and let them unpack a lifetime memory they will remember forever.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4" id="hero-actions">
              <button
                onClick={() => { setRecipientFilter(''); setActivePage('ALL_PRODUCTS'); }}
                className="w-full sm:w-auto bg-brand-pink hover:bg-brand-pink-hover text-white font-semibold text-xs tracking-widest uppercase py-4 px-10 rounded-lg shadow-md transition duration-300 flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Shop Catalog Now</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => setActivePage('SHOP_BY_RECIPIENT')}
                className="w-full sm:w-auto bg-white hover:bg-brand-cream text-brand-dark border border-gray-200 font-semibold text-xs tracking-widest uppercase py-4 px-10 rounded-lg transition duration-300 flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Shop By Recipient</span>
                <Heart className="w-4 h-4 text-brand-pink" />
              </button>
            </div>
          </div>

          {/* Majestic Hero Image Preview card mimicking the blue Love Knot necklace */}
          <div className="lg:col-span-5 flex justify-center" id="hero-visual">
            <div className="relative group max-w-sm md:max-w-md bg-white p-4 rounded-2xl shadow-xl border border-gray-100 cursor-pointer transition transform hover:scale-[1.01]" onClick={() => onSelectProduct(products[0])}>
              <div className="absolute top-6 left-6 z-10 bg-brand-pink text-white text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded-sm">
                50% OFF BESTSELLER
              </div>
              <img
                src="/assets/.aistudio/formom1.webp"
                alt="Featured Mother's Day Love Knot Necklace Card"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://picsum.photos/seed/loveknot/800/800';
                }}
                className="w-full h-auto object-cover rounded-xl shadow-xs"
              />
              <div className="mt-4 flex items-center justify-between">
                <div>
                  <h4 className="font-display text-sm font-bold text-brand-dark">To Mom | Love Knot Necklace</h4>
                  <p className="text-xs text-brand-gold font-semibold">Special Edition keepsake card</p>
                </div>
                <div className="text-right">
                  <span className="text-xs line-through text-gray-400 font-medium">$119.90 USD</span>
                  <p className="text-sm font-bold text-brand-pink">$59.95 USD</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Badges Bar */}
      <section className="bg-white py-10 border-b border-gray-100" id="trust-bar">
        <div className="max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {trustBadges.map((badge, idx) => (
            <div key={idx} className="flex items-center gap-3" id={`trust-badge-${idx}`}>
              <div className="p-3 bg-brand-soft-pink/40 rounded-full text-brand-gold">
                <badge.icon className="w-5 h-5 flex-shrink-0" />
              </div>
              <div>
                <h4 className="text-xs font-bold text-brand-dark uppercase tracking-wider">{badge.title}</h4>
                <p className="text-[10px] sm:text-xs text-gray-400 font-medium">{badge.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Gifts For Everyone Recipient Quick Categories */}
      <section className="bg-brand-cream py-16 px-4 md:px-8" id="quick-recipients-section">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="text-center space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-gold">Gifts for Everyone</span>
            <h2 className="font-display text-2xl md:text-3xl font-bold text-brand-dark">Shop By Relationship</h2>
            <div className="w-12 h-0.5 bg-brand-gold mx-auto mt-2" />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4" id="categories-grid">
            {recipientCategories.map((cat, idx) => (
              <button
                key={idx}
                onClick={() => handleRecipientClick(cat.name)}
                className={`flex flex-col items-center justify-center p-6 rounded-xl border ${cat.border} ${cat.color} hover:shadow-md cursor-pointer transition transform hover:-translate-y-1`}
                id={`recipient-circle-${idx}`}
              >
                <span className="text-3xl mb-3">{cat.emoji}</span>
                <span className={`text-xs font-bold tracking-wider ${cat.text} uppercase`}>{cat.title.replace('Gifts ', '')}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products Grid as seen in prompt */}
      <section className="bg-white py-16 px-4 md:px-8" id="featured-products-section">
        <div className="max-w-7xl mx-auto space-y-12">
          
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 pb-4 border-b border-gray-100">
            <div className="space-y-1 text-center md:text-left">
              <span className="text-xs font-bold uppercase tracking-widest text-brand-gold">Customer favorites</span>
              <h2 className="font-display text-xl md:text-2xl font-bold text-brand-dark">Featured Products</h2>
            </div>
            <button
              onClick={() => { setRecipientFilter(''); setActivePage('ALL_PRODUCTS'); }}
              className="text-xs font-bold tracking-widest text-brand-gold hover:text-brand-pink uppercase flex items-center gap-1.5 cursor-pointer hover:underline"
            >
              <span>View all products</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8" id="featured-grid">
            {featuredProducts.map((product) => (
              <div
                key={product.id}
                onClick={() => onSelectProduct(product)}
                className="group flex flex-col bg-white rounded-xl border border-gray-100 overflow-hidden hover:shadow-lg transition cursor-pointer"
                id={`featured-card-${product.id}`}
              >
                {/* Image Container */}
                <div className="relative overflow-hidden aspect-square bg-[#FCFAFA] flex items-center justify-center">
                  {product.badge && (
                    <span className="absolute top-4 left-4 z-10 bg-brand-pink text-white text-[9px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-sm">
                      {product.badge}
                    </span>
                  )}
                  {product.originalPrice > product.price && (
                    <span className="absolute top-4 right-4 z-10 bg-brand-gold text-white text-[9px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-sm">
                      Sale 50% Off
                    </span>
                  )}
                  <img
                    src={product.images[0]}
                    alt={product.title}
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'https://picsum.photos/seed/' + product.slug + '/800/800';
                    }}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition duration-300 flex items-end justify-center pb-6">
                    <span className="bg-white/95 text-brand-dark text-[9px] font-bold tracking-widest uppercase px-5 py-2.5 rounded-lg shadow-md hover:bg-brand-pink hover:text-white transition duration-200">
                      Configure Gift
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2">
                    <p className="text-[10px] font-semibold text-gray-400 tracking-widest uppercase">
                      {product.category}
                    </p>
                    <h3 className="font-display text-sm font-bold text-brand-dark group-hover:text-brand-pink transition leading-snug">
                      {product.title}
                    </h3>

                    {/* Star Rating */}
                    <div className="flex items-center gap-1 text-brand-gold">
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className={`w-3.5 h-3.5 fill-current ${i < Math.floor(product.rating) ? 'text-brand-gold' : 'text-gray-250'}`} />
                        ))}
                      </div>
                      <span className="text-[10px] font-bold text-gray-500">
                        ({product.reviewsCount})
                      </span>
                    </div>
                  </div>

                  {/* Price */}
                  <div className="border-t border-gray-50 pt-4 flex items-center justify-between">
                    <div>
                      <p className="text-[10px] text-gray-400 font-medium">Regular price</p>
                      <span className="text-xs line-through text-gray-400 font-semibold">
                        ${product.originalPrice.toFixed(2)} USD
                      </span>
                    </div>
                    <div className="text-right">
                      <p className="text-[10px] text-brand-pink font-bold uppercase tracking-wider">Sale price</p>
                      <span className="text-sm font-bold text-brand-pink">
                        From ${product.price.toFixed(2)} USD
                      </span>
                    </div>
                  </div>

                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Spotlighting the Gift Sentiment Process */}
      <section className="bg-brand-soft-pink/30 py-16 px-4 md:px-8 border-t border-b border-brand-soft-pink/40" id="gift-process-spotlight">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-gold">Handcrafted and assembled with love</span>
            <h2 className="font-display text-2xl md:text-3xl font-bold text-brand-dark leading-tight">
              A Sentimental Keepsake Unpacking Experience
            </h2>
            <p className="text-sm text-gray-500 leading-relaxed font-medium">
              We design premium messages for life's biggest milestones. Each box choice allows selecting standard or rich solid wood illuminated luxury drawers. The central cubic zirconia centerpiece and greeting card are hand-assembled and quality checked right in Brooklyn.
            </p>
            
            <div className="space-y-4" id="process-points">
              <div className="flex gap-3">
                <div className="w-6 h-6 rounded-full bg-brand-pink/25 flex items-center justify-center text-brand-pink font-bold text-xs flex-shrink-0 mt-0.5">1</div>
                <div>
                  <h4 className="text-xs font-bold text-brand-dark uppercase tracking-wider">Select Metal Choice</h4>
                  <p className="text-xs text-gray-400 font-medium">14K White Gold finish or 18K Yellow Gold premium plating finish over stainless core.</p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="w-6 h-6 rounded-full bg-brand-pink/25 flex items-center justify-center text-brand-pink font-bold text-xs flex-shrink-0 mt-0.5">2</div>
                <div>
                  <h4 className="text-xs font-bold text-brand-dark uppercase tracking-wider">Select Presentation Box</h4>
                  <p className="text-xs text-gray-400 font-medium">Standard cardboard sleeve, or our luxury solid wooden mahogany case with a built-in LED.</p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="w-6 h-6 rounded-full bg-brand-pink/25 flex items-center justify-center text-brand-pink font-bold text-xs flex-shrink-0 mt-0.5">3</div>
                <div>
                  <h4 className="text-xs font-bold text-brand-dark uppercase tracking-wider">Hassle-Free Post Delivery</h4>
                  <p className="text-xs text-gray-400 font-medium">Enjoy our secure 30-day money-back guarantee, simple 15-day exchange policies, and rapid USPS tracking.</p>
                </div>
              </div>
            </div>

            <button
              onClick={() => { setRecipientFilter(''); setActivePage('ALL_PRODUCTS'); }}
              className="bg-brand-dark hover:bg-brand-pink text-white font-semibold text-xs tracking-widest uppercase py-3.5 px-8 rounded-lg shadow-sm transition duration-300 flex items-center gap-2 cursor-pointer"
            >
              <span>Build A Customized Gift</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="relative" id="process-visuals">
            <div className="grid grid-cols-2 gap-4">
              <img
                src="/assets/.aistudio/formom1.webp"
                alt="Luxury Wood Box"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://picsum.photos/seed/woodbox/400/400';
                }}
                className="rounded-xl shadow-md border border-gray-150"
              />
              <img
                src="/assets/.aistudio/tomysoulmate.jpg"
                alt="Luxury White Gold"
                referrerPolicy="no-referrer"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://picsum.photos/seed/whitegold/405/400';
                }}
                className="rounded-xl shadow-md border border-gray-150 mt-6"
              />
            </div>
            {/* floating badge */}
            <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 bg-white px-5 py-4 rounded-xl shadow-lg border border-gray-100 flex items-center gap-3">
              <Star className="w-8 h-8 text-brand-gold fill-current" />
              <div>
                <p className="text-xs font-bold text-brand-dark">HANDCRAFTED IN USA</p>
                <p className="text-[10px] text-gray-400 font-semibold uppercase">Shipped with 2-8 day tracking</p>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
