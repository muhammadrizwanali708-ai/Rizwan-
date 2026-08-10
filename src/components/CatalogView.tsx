import React, { useState, useMemo } from 'react';
import { useStore } from '../context/StoreContext';
import { CategoryList } from './CategoryList';
import { ProductCard } from './ProductCard';
import { Search, SlidersHorizontal, ArrowUpDown, XCircle, PackageX, Sparkles } from 'lucide-react';

type SortOption = 'popular' | 'price-low' | 'price-high' | 'rating' | 'newest';

export const CatalogView: React.FC = () => {
  const { products, searchQuery, setSearchQuery, selectedCategory, setSelectedCategory } = useStore();
  const [sortBy, setSortBy] = useState<SortOption>('popular');
  const [inStockOnly, setInStockOnly] = useState(false);

  const filteredProducts = useMemo(() => {
    let list = [...products];

    // Search filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      list = list.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
      );
    }

    // Category filter
    if (selectedCategory !== 'all') {
      list = list.filter(p => p.category === selectedCategory);
    }

    // Stock filter
    if (inStockOnly) {
      list = list.filter(p => p.stock > 0);
    }

    // Sort
    list.sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'newest') return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      return (b.rating * b.reviewsCount) - (a.rating * a.reviewsCount); // popular
    });

    return list;
  }, [products, searchQuery, selectedCategory, inStockOnly, sortBy]);

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setInStockOnly(false);
    setSortBy('popular');
  };

  return (
    <div className="px-4 space-y-4 pb-28">
      {/* Search Header Banner */}
      <div className="bg-slate-900/90 p-3.5 rounded-2xl border border-slate-800 shadow-md space-y-3 rizwan-aurora-glow">
        <div className="flex items-center justify-between">
          <h2 className="font-black text-slate-100 text-base flex items-center gap-1.5">
            <Search className="w-4 h-4 text-cyan-400" />
            Product Catalog
          </h2>
          <span className="text-xs font-bold text-cyan-300 bg-cyan-950/80 border border-cyan-500/40 px-2.5 py-1 rounded-full">
            {filteredProducts.length} items
          </span>
        </div>

        {/* Categories Bar */}
        <CategoryList />

        {/* Filter Controls Row */}
        <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-800 text-xs">
          {/* In Stock Only Checkbox */}
          <label className="flex items-center gap-1.5 cursor-pointer text-slate-300 font-semibold select-none">
            <input
              type="checkbox"
              checked={inStockOnly}
              onChange={(e) => setInStockOnly(e.target.checked)}
              className="w-4 h-4 rounded text-cyan-400 focus:ring-cyan-400 border-slate-700 bg-slate-950"
            />
            <span>In Stock Only</span>
          </label>

          {/* Sort Dropdown */}
          <div className="flex items-center gap-1">
            <ArrowUpDown className="w-3.5 h-3.5 text-cyan-400" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="bg-slate-950 text-slate-200 font-semibold text-xs py-1.5 px-2 rounded-xl border border-slate-800 focus:outline-hidden focus:border-cyan-400 cursor-pointer"
            >
              <option value="popular">Most Popular</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
              <option value="newest">Newest Arrivals</option>
            </select>
          </div>
        </div>

        {/* Active Filters pills */}
        {(searchQuery || selectedCategory !== 'all' || inStockOnly) && (
          <div className="flex items-center gap-1.5 flex-wrap pt-1 text-[11px]">
            <span className="text-slate-500 font-medium">Active Filters:</span>
            {searchQuery && (
              <span className="bg-cyan-950 text-cyan-300 border border-cyan-500/40 px-2 py-0.5 rounded-full font-bold flex items-center gap-1">
                "{searchQuery}"
              </span>
            )}
            {selectedCategory !== 'all' && (
              <span className="bg-cyan-950 text-cyan-300 border border-cyan-500/40 px-2 py-0.5 rounded-full font-bold capitalize">
                {selectedCategory}
              </span>
            )}
            {inStockOnly && (
              <span className="bg-cyan-950 text-cyan-300 border border-cyan-500/40 px-2 py-0.5 rounded-full font-bold">
                In Stock
              </span>
            )}
            <button
              onClick={clearFilters}
              className="text-rose-400 hover:text-rose-300 font-bold ml-auto flex items-center gap-1"
            >
              <XCircle className="w-3.5 h-3.5" /> Clear All
            </button>
          </div>
        )}
      </div>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="bg-slate-900/80 p-8 rounded-2xl border border-slate-800 text-center space-y-3">
          <div className="w-12 h-12 bg-slate-950 text-slate-500 rounded-full flex items-center justify-center mx-auto border border-slate-800">
            <PackageX className="w-6 h-6 text-cyan-400" />
          </div>
          <h3 className="font-bold text-slate-200 text-base">No products match your search</h3>
          <p className="text-xs text-slate-400 max-w-xs mx-auto">
            Try tweaking your search keywords or clearing your filters to see available store items.
          </p>
          <button
            onClick={clearFilters}
            className="px-4 py-2 bg-gradient-to-r from-cyan-500 to-violet-600 text-slate-950 font-black rounded-xl text-xs hover:brightness-110 transition-all inline-block"
          >
            Reset All Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};
