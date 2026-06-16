import { useState, useMemo } from 'react';
import { Product } from '../types';
import { Search, SlidersHorizontal, Grid, List, Star, RotateCcw, X, Heart, Eye } from 'lucide-react';

interface AllProductsViewProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
  recipientFilter: string;
  setRecipientFilter: (rep: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  initialCategory?: string;
}

export default function AllProductsView({
  products,
  onSelectProduct,
  recipientFilter,
  setRecipientFilter,
  searchQuery,
  setSearchQuery,
  initialCategory = ''
}: AllProductsViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [priceRange, setPriceRange] = useState<number>(100);
  const [minRating, setMinRating] = useState<number>(0);
  const [sortBy, setSortBy] = useState<string>('bestselling');
  const [showMobileFilters, setShowMobileFilters] = useState<boolean>(false);

  const categories = useMemo(() => {
    const cats = products.map(p => p.category);
    return ['All', ...Array.from(new Set(cats))];
  }, [products]);

  const allRecipients = ['All', 'Mom', 'Soulmate', 'Daughter', 'Wife', 'Dad', 'Husband', 'Sister', 'Brother'];

  // Advanced Filtering Logic
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Search filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(p => 
        p.title.toLowerCase().includes(q) || 
        p.description.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q)
      );
    }

    // Recipient filter
    if (recipientFilter && recipientFilter !== 'All') {
      result = result.filter(p => 
        p.recipients.some(r => r.toLowerCase() === recipientFilter.toLowerCase())
      );
    }

    // Category filter
    if (selectedCategory && selectedCategory !== 'All' && selectedCategory !== '') {
      result = result.filter(p => p.category === selectedCategory);
    }

    // Price Filter (sale price)
    result = result.filter(p => p.price <= priceRange);

    // Rating Filter
    if (minRating > 0) {
      result = result.filter(p => p.rating >= minRating);
    }

    // Sorting Logic
    if (sortBy === 'low-to-high') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'high-to-low') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'top-rated') {
      result.sort((a, b) => b.rating - a.rating);
    } else {
      // bestselling (sort by reviews count or specific bestseller tags)
      result.sort((a, b) => b.reviewsCount - a.reviewsCount);
    }

    return result;
  }, [products, searchQuery, recipientFilter, selectedCategory, priceRange, minRating, sortBy]);

  const handleResetFilters = () => {
    setSearchQuery('');
    setRecipientFilter('All');
    setSelectedCategory('All');
    setPriceRange(100);
    setMinRating(0);
    setSortBy('bestselling');
  };

  const isFilterActive = useMemo(() => {
    return searchQuery.trim() !== '' || 
      (recipientFilter !== 'All' && recipientFilter !== '') || 
      (selectedCategory !== 'All' && selectedCategory !== '') || 
      priceRange < 100 || 
      minRating > 0;
  }, [searchQuery, recipientFilter, selectedCategory, priceRange, minRating]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 md:px-8" id="all-products-view">
      
      {/* Title Header */}
      <div className="pb-6 mb-8 border-b border-gray-100 flex flex-col md:flex-row md:items-center md:justify-between gap-4" id="catalog-title-area">
        <div>
          <h1 className="font-display text-2xl md:text-3xl font-bold text-brand-dark">
            {recipientFilter && recipientFilter !== 'All' ? `Gifts For ${recipientFilter}` : selectedCategory ? `${selectedCategory}` : 'All Personalized Keepsakes'}
          </h1>
          <p className="text-xs text-gray-500 font-medium mt-1">
            Displaying {filteredProducts.length} high-quality customizable gifts
          </p>
        </div>

        {/* Sorting and Mobile togglers */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowMobileFilters(true)}
            className="md:hidden flex items-center gap-1.5 px-4 py-2.5 bg-brand-cream rounded-lg text-xs font-semibold text-brand-dark border border-gray-155 active:bg-brand-soft-pink/20 cursor-pointer"
          >
            <SlidersHorizontal className="w-4 h-4 text-brand-gold" />
            <span>Filters</span>
          </button>

          <div className="flex items-center gap-2">
            <span className="hidden md:inline text-xs font-semibold text-gray-400 uppercase tracking-wider">Sort:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="text-xs py-2 px-3 bg-white border border-gray-200 focus:outline-brand-pink text-gray-700 font-semibold rounded-lg shadow-2xs"
            >
              <option value="bestselling">Bestselling Favorites</option>
              <option value="low-to-high">Price: Low to High</option>
              <option value="high-to-low">Price: High to Low</option>
              <option value="top-rated">Customer Top-Rated</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main Grid Content */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8" id="catalog-grid-layout">
        
        {/* Left Side Filters (Desktop Sticky Sidebar) */}
        <aside className="hidden md:block md:col-span-3 space-y-8 bg-white p-5 border border-gray-100 rounded-xl max-h-fit sticky top-28 shadow-3xs" id="desktop-filters-sidebar">
          
          <div className="flex items-center justify-between pb-4 border-b border-gray-100">
            <span className="text-xs font-bold uppercase tracking-widest text-brand-dark flex items-center gap-2 font-display">
              <SlidersHorizontal className="w-4 h-4 text-brand-gold" />
              <span>Filter Catalog</span>
            </span>
            {isFilterActive && (
              <button
                onClick={handleResetFilters}
                className="text-[10px] uppercase font-bold tracking-widest text-brand-pink hover:text-red-700 flex items-center gap-1 transition scroll-behavior-smooth cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Reset</span>
              </button>
            )}
          </div>

          {/* Search bar */}
          <div className="space-y-2">
            <label className="text-[10px] uppercase font-bold tracking-wider text-brand-gold">Search keyword</label>
            <div className="relative">
              <input
                type="text"
                placeholder="Ex. Love Knot, Mom, Wife..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full text-xs pl-8 pr-3 py-2 bg-brand-cream border border-gray-200 focus:outline-none focus:border-brand-pink text-brand-dark font-semibold rounded-lg"
              />
              <Search className="w-3.5 h-3.5 text-gray-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          {/* Recipients Filters */}
          <div className="space-y-3">
            <label className="text-[10px] uppercase font-bold tracking-wider text-brand-gold">Shop By Recipient</label>
            <div className="flex flex-wrap gap-1.5" id="recipients-pills-container">
              {allRecipients.map((rep) => {
                const isSelected = (recipientFilter === rep) || (recipientFilter === '' && rep === 'All');
                return (
                  <button
                    key={rep}
                    onClick={() => setRecipientFilter(rep)}
                    className={`text-[10px] font-bold uppercase tracking-wider py-1.5 px-3 rounded-full transition cursor-pointer ${
                      isSelected 
                        ? 'bg-brand-pink text-white shadow-xs' 
                        : 'bg-brand-cream text-gray-600 hover:bg-brand-soft-pink/20 border border-gray-100'
                    }`}
                  >
                    {rep}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Categories Filters */}
          <div className="space-y-3">
            <label className="text-[10px] uppercase font-bold tracking-wider text-brand-gold">Product Category</label>
            <div className="space-y-2">
              {['All', 'Gifts for Mom', 'Gifts for Wife', 'Gifts for Soulmate', 'Gifts for Daughter', 'Gifts for Dad', 'Gifts for Husband', 'Accessories'].map((cat) => {
                const isSelected = selectedCategory === cat || (selectedCategory === 'All' && cat === 'All') || (selectedCategory === '' && cat === 'All');
                return (
                  <label key={cat} className="flex items-center gap-2 text-xs font-semibold text-gray-600 cursor-pointer select-none">
                    <input
                      type="radio"
                      name="productCategoryGroup"
                      checked={isSelected}
                      onChange={() => setSelectedCategory(cat)}
                      className="accent-brand-gold"
                    />
                    <span className={isSelected ? 'text-brand-dark font-bold' : ''}>{cat}</span>
                  </label>
                );
              })}
            </div>
          </div>

          {/* Price Range Filter */}
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs font-bold">
              <label className="text-[10px] uppercase tracking-wider text-brand-gold">Max Budget</label>
              <span className="text-brand-dark font-sans">${priceRange} USD</span>
            </div>
            <input
              type="range"
              min="10"
              max="150"
              step="5"
              value={priceRange}
              onChange={(e) => setPriceRange(Number(e.target.value))}
              className="w-full accent-brand-gold h-1.5 bg-gray-100 rounded-lg cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-gray-400 font-semibold">
              <span>$10 USD</span>
              <span>$150 USD</span>
            </div>
          </div>

          {/* Rating Filter */}
          <div className="space-y-3">
            <label className="text-[10px] uppercase tracking-wider text-brand-gold">Minimum Rating</label>
            <div className="space-y-1.5">
              {[0, 4.5, 4.8, 5.0].map((starVal) => {
                const isSelected = minRating === starVal;
                return (
                  <button
                    key={starVal}
                    onClick={() => setMinRating(starVal)}
                    className={`w-full flex items-center justify-between text-xs py-1.5 px-3 rounded-lg font-semibold transition cursor-pointer ${
                      isSelected ? 'bg-brand-soft-pink/35 border border-brand-pink/30 text-brand-dark' : 'hover:bg-brand-cream text-gray-550'
                    }`}
                  >
                    <span>{starVal === 0 ? 'Any Rating' : `${starVal} Stars & Up`}</span>
                    {starVal > 0 && <Star className="w-3.5 h-3.5 fill-current text-brand-gold" />}
                  </button>
                );
              })}
            </div>
          </div>

        </aside>

        {/* Right Side Products Grid */}
        <main className="md:col-span-9" id="product-listing-pane">
          
          {/* Active Filter Pills List */}
          {isFilterActive && (
            <div className="bg-gray-50 border border-gray-100 rounded-lg p-3 mb-6 flex flex-wrap items-center gap-2 text-xs text-gray-600" id="active-pills-row">
              <span className="font-bold text-gray-500 mr-1 text-[10px] uppercase tracking-wider">Active filters:</span>
              
              {searchQuery && (
                <span className="inline-flex items-center gap-1 bg-white border border-gray-200 px-2.5 py-1 rounded-md font-semibold text-gray-700">
                  Search: "{searchQuery}"
                  <button onClick={() => setSearchQuery('')} className="hover:text-red-500 align-middle"><X className="w-3 h-3" /></button>
                </span>
              )}

              {recipientFilter && recipientFilter !== 'All' && (
                <span className="inline-flex items-center gap-1 bg-white border border-gray-200 px-2.5 py-1 rounded-md font-semibold text-gray-700">
                  For: {recipientFilter}
                  <button onClick={() => setRecipientFilter('All')} className="hover:text-red-500 align-middle"><X className="w-3 h-3" /></button>
                </span>
              )}

              {selectedCategory && selectedCategory !== 'All' && selectedCategory !== '' && (
                <span className="inline-flex items-center gap-1 bg-white border border-gray-200 px-2.5 py-1 rounded-md font-semibold text-gray-700">
                  Category: {selectedCategory}
                  <button onClick={() => setSelectedCategory('All')} className="hover:text-red-500 align-middle"><X className="w-3 h-3" /></button>
                </span>
              )}

              {priceRange < 100 && (
                <span className="inline-flex items-center gap-1 bg-white border border-gray-200 px-2.5 py-1 rounded-md font-semibold text-gray-700">
                  Max: ${priceRange} USD
                  <button onClick={() => setPriceRange(100)} className="hover:text-red-500 align-middle"><X className="w-3 h-3" /></button>
                </span>
              )}

              {minRating > 0 && (
                <span className="inline-flex items-center gap-1 bg-white border border-gray-200 px-2.5 py-1 rounded-md font-semibold text-gray-700">
                  Rating: &ge; {minRating} Stars
                  <button onClick={() => setMinRating(0)} className="hover:text-red-500 align-middle"><X className="w-3 h-3" /></button>
                </span>
              )}

              <button
                onClick={handleResetFilters}
                className="text-[10px] uppercase font-bold tracking-widest text-brand-gold hover:text-brand-pink ml-auto"
              >
                Clear all
              </button>
            </div>
          )}

          {/* Empty State */}
          {filteredProducts.length === 0 ? (
            <div className="bg-brand-cream border border-dashed border-brand-pink/30 rounded-2xl py-16 px-4 text-center space-y-4" id="empty-catalog-state">
              <span className="text-4xl">🎁</span>
              <h3 className="font-display text-lg font-bold text-brand-dark">No customizable gifts match your filter parameters</h3>
              <p className="text-xs text-gray-500 max-w-sm mx-auto font-medium">
                Try widening your search tags, clearing specific budget filters, or resetting to default settings to find that perfect keepsake card.
              </p>
              <button
                onClick={handleResetFilters}
                className="bg-brand-pink hover:bg-brand-pink-hover text-white font-semibold text-xs tracking-widest uppercase py-3 px-6 rounded-lg transition duration-240 cursor-pointer"
              >
                Reset catalog options
              </button>
            </div>
          ) : (
            /* Product Grid */
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" id="catalog-products-cards">
              {filteredProducts.map((product) => (
                <div
                  key={product.id}
                  onClick={() => onSelectProduct(product)}
                  className="group bg-white rounded-xl border border-gray-150 overflow-hidden hover:shadow-md cursor-pointer transition flex flex-col justify-between"
                  id={`catalog-product-${product.id}`}
                >
                  {/* Image banner block */}
                  <div className="relative aspect-square bg-[#fafaf9] overflow-hidden flex items-center justify-center">
                    {product.badge && (
                      <span className="absolute top-3 left-3 z-10 bg-brand-pink text-white text-[8px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-xs">
                        {product.badge}
                      </span>
                    )}
                    {product.originalPrice > product.price && (
                      <span className="absolute top-3 right-3 z-10 bg-brand-gold text-white text-[8px] font-bold uppercase tracking-widest px-2 py-0.5 rounded-xs">
                        50% OFF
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

                    {/* Quick overlay controls */}
                    <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition duration-300 flex items-center justify-center gap-2">
                      <button className="p-3 bg-white hover:bg-brand-pink hover:text-white text-brand-dark rounded-full shadow-lg transition transform translate-y-3 group-hover:translate-y-0 duration-300">
                        <Eye className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-4 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-1.5">
                      <p className="text-[9px] font-bold text-gray-400 tracking-widest uppercase">
                        {product.category}
                      </p>
                      <h3 className="font-display text-[13px] font-bold text-brand-dark group-hover:text-brand-pink transition leading-snug">
                        {product.title}
                      </h3>
                      
                      {/* stars and numbers */}
                      <div className="flex items-center gap-1">
                        <div className="flex items-center text-brand-gold">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className={`w-3 h-3 fill-current ${i < Math.floor(product.rating) ? 'text-brand-gold' : 'text-gray-200'}`} />
                          ))}
                        </div>
                        <span className="text-[9px] font-bold text-gray-400">
                          ({product.reviewsCount})
                        </span>
                      </div>
                    </div>

                    <div className="border-t border-gray-100 pt-3 flex items-center justify-between">
                      <div>
                        <span className="text-[10px] text-gray-400 line-through block leading-none font-medium">
                          ${product.originalPrice.toFixed(2)} USD
                        </span>
                        <span className="text-xs font-display font-black text-brand-pink">
                          From ${product.price.toFixed(2)} USD
                        </span>
                      </div>
                      <span className="text-[10px] font-bold text-brand-pink bg-brand-soft-pink/40 py-1 px-2.5 rounded-sm uppercase tracking-wider">
                        Customise
                      </span>
                    </div>

                  </div>
                </div>
              ))}
            </div>
          )}

        </main>

      </div>

      {/* Mobile Filters Modal Drawer */}
      {showMobileFilters && (
        <div className="md:hidden fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-end animate-in fade-in duration-200" id="mobile-filter-overlay">
          <div className="bg-white w-full rounded-t-3xl max-h-[85vh] overflow-y-auto p-6 space-y-6 animate-in slide-in-from-bottom duration-300" id="mobile-filter-panel">
            
            <div className="flex items-center justify-between pb-4 border-b border-gray-150">
              <span className="text-sm font-bold uppercase tracking-wider text-[#2c3e50] flex items-center gap-2">
                <SlidersHorizontal className="w-5 h-5 text-[#c5a880]" />
                <span>Filters & Options</span>
              </span>
              <button
                onClick={() => setShowMobileFilters(false)}
                className="p-1 px-3 bg-gray-100 font-bold text-xs hover:bg-gray-200 rounded-lg text-gray-500"
              >
                Done
              </button>
            </div>

            {/* Price slider mobile */}
            <div className="space-y-3">
              <div className="flex justify-between text-xs font-bold text-gray-700">
                <span>Maximum Budget Price</span>
                <span className="text-[#c5a880] font-mono">${priceRange} USD</span>
              </div>
              <input
                type="range"
                min="10"
                max="150"
                step="5"
                value={priceRange}
                onChange={(e) => setPriceRange(Number(e.target.value))}
                className="w-full accent-[#c5a880] h-1.5 bg-gray-100 rounded-lg"
              />
            </div>

            {/* Recipient mobile */}
            <div className="space-y-3">
              <p className="text-[10px] uppercase font-bold text-[#c5a880] tracking-wider">Recipient Tags</p>
              <div className="flex flex-wrap gap-1.5" id="mobile-recipient-pills">
                {allRecipients.map(rep => (
                  <button
                    key={rep}
                    onClick={() => setRecipientFilter(rep)}
                    className={`text-[10px] font-bold py-1.5 px-3 rounded-full border ${
                      recipientFilter === rep ? 'bg-[#2c3e50] text-white border-transparent' : 'bg-gray-50 text-gray-600 border-gray-100'
                    }`}
                  >
                    {rep}
                  </button>
                ))}
              </div>
            </div>

            {/* Categories mobile */}
            <div className="space-y-3">
              <p className="text-[10px] uppercase font-bold text-[#c5a880] tracking-wider">Product Categories</p>
              <div className="grid grid-cols-2 gap-2 text-xs">
                {['All', 'Gifts for Mom', 'Gifts for Wife', 'Gifts for Soulmate', 'Gifts for Daughter', 'Gifts for Dad', 'Gifts for Husband', 'Accessories'].map(cat => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`py-2 px-3 rounded-lg border text-left font-medium ${
                      selectedCategory === cat ? 'bg-rose-50 border-[#c5a880] text-rose-800' : 'bg-white border-gray-100 text-gray-500'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-gray-100 flex gap-3 text-xs font-bold">
              <button
                onClick={handleResetFilters}
                className="w-1/2 py-3 bg-gray-100 hover:bg-gray-200 text-gray-600 rounded-lg text-center"
              >
                Clear Filters
              </button>
              <button
                onClick={() => setShowMobileFilters(false)}
                className="w-1/2 py-3 bg-[#2c3e50] text-[#faf7f2] hover:bg-[#c5a880] rounded-lg text-center"
              >
                Close ({filteredProducts.length} items)
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
