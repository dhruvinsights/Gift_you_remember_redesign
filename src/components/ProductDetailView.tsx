import { useState, useEffect } from 'react';
import { Product, CartItem } from '../types';
import { Star, Truck, ShieldCheck, Heart, ShoppingBag, ArrowLeft, Check, Sparkles, AlertCircle } from 'lucide-react';

interface ProductDetailViewProps {
  product: Product;
  onBackToCatalog: () => void;
  onAddToCart: (product: Product, quantity: number, metal: string, box: string) => void;
}

export default function ProductDetailView({
  product,
  onBackToCatalog,
  onAddToCart
}: ProductDetailViewProps) {
  const [selectedMetal, setSelectedMetal] = useState<string>('');
  const [selectedBox, setSelectedBox] = useState<string>('');
  const [quantity, setQuantity] = useState<number>(1);
  const [activeImageIdx, setActiveImageIdx] = useState<number>(0);
  const [addedMessage, setAddedMessage] = useState<boolean>(false);

  // Set default configurations on load
  useEffect(() => {
    if (product.metalOptions && product.metalOptions.length > 0) {
      setSelectedMetal(product.metalOptions[0]);
    } else {
      setSelectedMetal('Standard Plating');
    }
    if (product.boxOptions && product.boxOptions.length > 0) {
      setSelectedBox(product.boxOptions[0]);
    } else {
      setSelectedBox('Standard Box');
    }
    setActiveImageIdx(0);
    setQuantity(1);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [product]);

  // Swapping main image automatically based on box and metal selections to give rich feedback
  useEffect(() => {
    if (!product.images || product.images.length === 0) return;
    
    if (selectedBox === 'Luxury Box' || selectedBox.includes('Luxury')) {
      if (selectedMetal.includes('Yellow Gold') || selectedMetal.includes('Gold')) {
        // Find if input_file_1.png (Yellow Gold in Luxury Mahogany Box) exists
        const idx = product.images.findIndex(img => img.includes('input_file_1'));
        if (idx !== -1) setActiveImageIdx(idx);
      } else {
        // Find if input_file_2.png (White Gold in Luxury Mahogany Box) exists
        const idx = product.images.findIndex(img => img.includes('input_file_2'));
        if (idx !== -1) setActiveImageIdx(idx);
      }
    } else {
      // Standard Flat Card box (input_file_0.png) or white flower card (input_file_4.png)
      const idx = product.images.findIndex(img => img.includes('input_file_0') || img.includes('input_file_4'));
      if (idx !== -1) {
        setActiveImageIdx(idx);
      } else {
        setActiveImageIdx(0);
      }
    }
  }, [selectedMetal, selectedBox, product]);

  const handleAddAction = () => {
    onAddToCart(product, quantity, selectedMetal, selectedBox);
    setAddedMessage(true);
    setTimeout(() => {
      setAddedMessage(false);
    }, 4000);
  };

  const hasSavings = product.originalPrice > product.price;
  const savingsAmount = product.originalPrice - product.price;
  const savingsPct = Math.round((savingsAmount / product.originalPrice) * 100);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 md:px-8" id="product-detail-area">
      
      {/* Back to Catalog button */}
      <button
        onClick={onBackToCatalog}
        className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-pink hover:text-brand-dark mb-8 uppercase tracking-wider cursor-pointer"
        id="back-to-catalog-btn"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to catalog products</span>
      </button>

      {/* Detail Split Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12" id="detail-split-grid">
        
        {/* Left Column: Image Gallery and Swapper */}
        <div className="lg:col-span-6 space-y-4" id="gallery-column">
          <div className="relative aspect-square rounded-2xl bg-[#FFFDFB] overflow-hidden border border-gray-150 flex items-center justify-center shadow-xs">
            {product.badge && (
              <span className="absolute top-4 left-4 z-10 bg-brand-pink text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-sm">
                {product.badge}
              </span>
            )}
            <img
              src={product.images[activeImageIdx]}
              alt={product.title}
              referrerPolicy="no-referrer"
              onError={(e) => {
                (e.target as HTMLImageElement).src = 'https://picsum.photos/seed/' + product.slug + '/800/800';
              }}
              className="w-full h-full object-cover animate-in fade-in duration-300"
              id="detail-main-photo"
            />
          </div>

          {/* Thumbnails array */}
          {product.images && product.images.length > 1 && (
            <div className="grid grid-cols-4 gap-3" id="gallery-thumbnails">
              {product.images.map((imgUrl, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIdx(idx)}
                  className={`aspect-square rounded-xl bg-gray-50 border overflow-hidden cursor-pointer transition ${
                    activeImageIdx === idx 
                      ? 'border-brand-pink ring-2 ring-brand-pink/15' 
                      : 'border-gray-200 hover:border-brand-pink/60'
                  }`}
                >
                  <img
                    src={imgUrl}
                    alt={`${product.title} view ${idx + 1}`}
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'https://picsum.photos/seed/' + product.slug + idx + '/200/200';
                    }}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}

          {/* Realistic physical sentimental card preview */}
          {product.cardText && (
            <div className="mt-8 bg-brand-cream/40 border border-brand-pink/20 rounded-2xl p-6 space-y-4 shadow-sm" id="card-message-visualizer">
              <span className="text-[10px] uppercase font-bold text-brand-gold tracking-widest block text-center font-display">
                ✨ Live Inside-The-Box Greeting Card Letter
              </span>
              <div 
                className="bg-[#FFFDFB] border border-brand-soft-pink/30 shadow-md rounded-lg p-6 font-serif text-center relative max-w-sm mx-auto overflow-hidden text-gray-800"
                id="message-card-rendering"
              >
                {/* floral graphics layout inside mock card */}
                <div className="absolute top-2 left-2 text-rose-300 text-xs opacity-70">🌸</div>
                <div className="absolute top-2 right-2 text-rose-300 text-xs opacity-70">🌸</div>
                <div className="absolute bottom-2 left-2 text-rose-300 text-xs opacity-70">🌸</div>
                <div className="absolute bottom-2 right-2 text-rose-300 text-xs opacity-70">🌸</div>
                
                <p className="whitespace-pre-line text-[11px] sm:text-xs leading-relaxed font-semibold italic">
                  {product.cardText}
                </p>
              </div>
              <p className="text-[10px] text-gray-400 font-semibold text-center italic font-sans">
                Printed on heavy, premium linen cards and enclosed adjacent to the necklace.
              </p>
            </div>
          )}

        </div>

        {/* Right Column: E-commerce purchase panel */}
        <div className="lg:col-span-6 space-y-6" id="ecommerce-purchase-panel">
          
          {/* Header and Core taglines */}
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2 text-[10px] uppercase font-bold text-brand-gold tracking-wider">
              <span>{product.category}</span>
              <span>•</span>
              <span className="text-brand-pink bg-brand-soft-pink/30 px-2 py-0.5 rounded-sm">Unique, one-of-a-kind gift</span>
              <span>•</span>
              <span className="text-brand-pink bg-brand-soft-pink/30 px-2 py-0.5 rounded-sm font-semibold">NOT SOLD in stores</span>
            </div>
            
            <h1 className="font-display text-2xl md:text-3xl font-extrabold text-brand-dark leading-tight" id="detail-product-title">
              {product.title}
            </h1>

            {/* Stars rating */}
            <div className="flex items-center gap-2">
              <div className="flex items-center text-brand-gold">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className={`w-4 h-4 fill-current ${i < Math.floor(product.rating) ? 'text-brand-gold' : 'text-gray-200'}`} />
                ))}
              </div>
              <span className="text-xs font-bold text-gray-500">
                {product.rating.toFixed(1)} Stars Rating ({product.reviewsCount} verified buyers)
              </span>
            </div>
          </div>

          <hr className="border-gray-150" />

          {/* Pricing Details */}
          <div className="space-y-1.5 p-4 bg-brand-soft-pink/20 rounded-xl border border-brand-pink/20" id="detail-pricing-panel">
            <div className="flex items-baseline gap-3">
              <span className="text-red-500 line-through text-sm font-semibold">${product.originalPrice.toFixed(2)} USD</span>
              <span className="text-2xl font-display font-black text-brand-pink">${product.price.toFixed(2)} USD</span>
            </div>
            {hasSavings && (
              <p className="text-xs text-emerald-700 font-bold">
                🎉 You Save: ${savingsAmount.toFixed(2)} USD ({savingsPct}% Off today!)
              </p>
            )}
            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider flex items-center gap-1 mt-1">
              <span className="w-2 h-2 rounded-full bg-green-500 inline-block animate-pulse"></span>
              <span>USA: 2-8 Business Days Tracking Included</span>
            </p>
          </div>

          {/* Specifications description */}
          <div className="text-xs text-gray-500 leading-relaxed font-semibold space-y-2">
            <p>{product.description}</p>
            <p className="text-[10px] uppercase font-bold text-gray-400">Spec details:</p>
            <ul className="list-disc pl-4 space-y-1 text-[11px] text-gray-400">
              <li>Pendant dimensions: 0.6" x 0.6" (15.7mm x 15.7mm) with 6mm center zircon crystal</li>
              <li>Plating: Real 14k White Gold Finish / 18k Yellow Gold Plating over copper alloys</li>
              <li>Cable Chain: 18" - 22" (45cm - 55cm) adjustable length with soft lobster clasp clasp</li>
              <li>Aroma & allergen free. Surgical grade nickel and lead safety checked</li>
            </ul>
          </div>

          {/* Selector 1: Select Metal Option */}
          {product.metalOptions && product.metalOptions.length > 0 && (
            <div className="space-y-3" id="select-metal-box">
              <label className="text-[10px] uppercase tracking-wider font-bold text-brand-gold">Select your metal finish</label>
              <div className="grid grid-cols-2 gap-3">
                {product.metalOptions.map((metal) => {
                  const isSelected = selectedMetal === metal;
                  return (
                    <button
                      key={metal}
                      onClick={() => setSelectedMetal(metal)}
                      className={`text-xs p-3.5 rounded-xl border flex flex-col items-center justify-center font-bold tracking-wide transition cursor-pointer select-none ${
                        isSelected 
                          ? 'border-brand-pink bg-brand-soft-pink/20 text-brand-dark ring-1 ring-brand-pink' 
                          : 'border-gray-200 hover:border-gray-300 text-gray-550 bg-white'
                      }`}
                    >
                      <span>{metal}</span>
                      <span className="text-[9px] text-gray-450 leading-none mt-1 font-semibold">
                        {metal.includes('White Gold') ? 'Premium Polish Silver' : 'Rich champagne plating'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Selector 2: Select Box Presentation */}
          {product.boxOptions && product.boxOptions.length > 0 && (
            <div className="space-y-3" id="select-box-box">
              <div className="flex justify-between items-baseline text-[10px] font-bold text-brand-gold uppercase tracking-wider">
                <label>Box Choice</label>
                {selectedBox && (selectedBox.includes('Luxury') || selectedBox === 'Luxury Box') && (
                  <span className="text-brand-pink font-semibold animate-pulse">✓ Spotlight LED included</span>
                )}
              </div>
              <div className="grid grid-cols-2 gap-3">
                {product.boxOptions.map((box) => {
                  const isSelected = selectedBox === box;
                  return (
                    <button
                      key={box}
                      onClick={() => setSelectedBox(box)}
                      className={`text-xs p-3.5 rounded-xl border flex flex-col items-center justify-center font-bold tracking-wide transition cursor-pointer select-none ${
                        isSelected 
                          ? 'border-brand-gold bg-brand-cream/80 text-brand-dark ring-1 ring-brand-gold' 
                          : 'border-gray-200 hover:border-gray-300 text-gray-550 bg-white'
                      }`}
                    >
                      <span>{box}</span>
                      <span className="text-[9px] text-gray-450 leading-none mt-1 font-semibold">
                        {box.includes('Luxury') ? 'Solid Mahogany Wood & Light' : 'Printed floral paper card box'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Selector 3: Quantity modifier & Actions */}
          <div className="space-y-4 pt-4 border-t border-gray-150">
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <div className="flex items-center border border-gray-250 rounded-lg overflow-hidden h-12 flex-shrink-0" id="quantity-stepper">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-4 py-2 hover:bg-gray-50 font-bold text-brand-dark"
                >
                  -
                </button>
                <span className="px-5 font-bold text-xs font-mono text-brand-dark">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-4 py-2 hover:bg-gray-50 font-bold text-brand-dark"
                >
                  +
                </button>
              </div>

              <button
                onClick={handleAddAction}
                className="w-full bg-brand-pink hover:bg-brand-pink-hover text-white py-3.5 px-8 font-bold text-xs tracking-widest uppercase rounded-lg h-12 flex items-center justify-center gap-3 transition cursor-pointer"
                id="add-to-bag-btn"
              >
                <ShoppingBag className="w-4 h-4 text-[#FFFDFB]" />
                <span>Add to shopping bag</span>
              </button>
            </div>

            {/* Notification message */}
            {addedMessage && (
              <div className="bg-emerald-50 text-emerald-800 border border-emerald-250 p-3 rounded-lg text-xs font-bold leading-normal animate-in fade-in duration-200">
                🎉 Successfully added ({quantity}) {product.title} [{selectedMetal}, {selectedBox}] to your shopping bag!
              </div>
            )}
          </div>

          {/* Urgent Selling Out warning text as in prompt */}
          <div className="p-4 bg-brand-soft-pink/30 border border-dashed border-brand-pink/30 rounded-xl space-y-2 text-xs" id="selling-out-hurry">
            <p className="font-bold text-brand-pink flex items-center gap-1 font-display">
              <AlertCircle className="w-4 h-4 text-brand-pink animate-pulse flex-shrink-0" />
              <span>Hurry! We Sell Out Frequently</span>
            </p>
            <p className="text-gray-500 font-semibold leading-relaxed text-[11px]">
              Each item is handcrafted and assembled with love just for you and your loved one. Due to this, shipping takes 2 - 5 business days to process.
            </p>
          </div>

          <hr className="border-gray-150" />

          {/* Worldwide Delivery Time Breakdown details as in prompt */}
          <div className="space-y-3" id="shipping-routes-detail">
            <h3 className="text-[10px] uppercase font-bold text-brand-gold tracking-widest flex items-center gap-1 font-display">
              <Truck className="w-4 h-4 text-brand-gold" />
              <span>Delivery Expectancy Once Shipped</span>
            </h3>
            <div className="grid grid-cols-2 gap-3 text-[10px] text-gray-500 font-medium">
              <div className="p-2.5 bg-brand-cream rounded-lg border border-brand-pink/10">
                <span className="font-bold text-brand-dark block text-[11px] leading-tight">USA Shipping Route:</span>
                <span>2 - 5 Business Days w/ Standard (1 - 3 Business Days w/ Expedited)</span>
              </div>
              <div className="p-2.5 bg-brand-cream rounded-lg border border-brand-pink/10">
                <span className="font-bold text-brand-dark block text-[11px] leading-tight font-sans">Canada Shipping Route:</span>
                <span>5 - 10 Business Days w/ Standard & Expedited tracking</span>
              </div>
              <div className="p-2.5 bg-brand-cream rounded-lg border border-brand-pink/10">
                <span className="font-bold text-brand-dark block text-[11px] leading-tight">UK & EU Shipping Route:</span>
                <span>3 - 7 Business Days w/ standard tracking</span>
              </div>
              <div className="p-2.5 bg-brand-cream rounded-lg border border-brand-pink/10">
                <span className="font-bold text-brand-dark block text-[11px] leading-tight">Australia & NZ Route:</span>
                <span>8 - 20 Business Days w/ Standard tracking</span>
              </div>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
