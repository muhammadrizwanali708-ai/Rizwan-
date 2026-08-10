import React from 'react';
import { Product } from '../types';
import { useStore } from '../context/StoreContext';
import { Star, ShoppingCart, Eye, Zap, Sparkles } from 'lucide-react';
import { formatPKR } from '../utils/format';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart, setSelectedProduct } = useStore();

  const discountPercent = product.originalPrice && product.originalPrice > product.price
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const isOutOfStock = product.stock <= 0;
  const isLowStock = product.stock > 0 && product.stock <= 5;

  return (
    <div className="bg-slate-900/90 rounded-2xl border border-slate-800/90 shadow-md hover:border-cyan-500/40 hover:shadow-cyan-500/15 transition-all duration-300 overflow-hidden flex flex-col group relative">
      {/* Badges Overlay */}
      <div className="absolute top-2.5 left-2.5 z-10 flex flex-col gap-1 items-start">
        {discountPercent > 0 && (
          <span className="bg-gradient-to-r from-violet-600 to-purple-600 text-white text-[10px] font-black px-2 py-0.5 rounded-md shadow-xs flex items-center gap-0.5">
            <Zap className="w-2.5 h-2.5 fill-white" />
            -{discountPercent}% OFF
          </span>
        )}
        {product.isNewArrival && (
          <span className="bg-cyan-500/90 text-slate-950 text-[10px] font-black px-2 py-0.5 rounded-md shadow-xs flex items-center gap-0.5">
            <Sparkles className="w-2.5 h-2.5 text-slate-950 fill-slate-950" />
            NEW
          </span>
        )}
      </div>

      {/* Product Image */}
      <div
        onClick={() => setSelectedProduct(product)}
        className="relative aspect-4/3 w-full bg-slate-950 overflow-hidden cursor-pointer group"
      >
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300 opacity-90 group-hover:opacity-100"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <span className="bg-slate-900/95 backdrop-blur-md text-cyan-300 border border-cyan-500/40 text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-1.5 shadow-lg shadow-cyan-500/10">
            <Eye className="w-3.5 h-3.5 text-cyan-400" />
            Quick View
          </span>
        </div>
      </div>

      {/* Product Content */}
      <div className="p-3 flex-1 flex flex-col justify-between">
        <div>
          {/* Category & Stock Tag */}
          <div className="flex items-center justify-between text-[11px] mb-1">
            <span className="text-cyan-400 font-bold capitalize tracking-wide text-[10px]">
              {product.category}
            </span>
            {isOutOfStock ? (
              <span className="text-rose-400 font-bold bg-rose-950/80 border border-rose-800/60 px-1.5 py-0.5 rounded text-[10px]">
                Out of Stock
              </span>
            ) : isLowStock ? (
              <span className="text-amber-300 font-bold bg-amber-950/80 border border-amber-800/60 px-1.5 py-0.5 rounded text-[10px]">
                Only {product.stock} left
              </span>
            ) : (
              <span className="text-teal-400 font-medium text-[10px]">
                In Stock ({product.stock})
              </span>
            )}
          </div>

          {/* Title */}
          <h3
            onClick={() => setSelectedProduct(product)}
            className="font-bold text-slate-100 text-xs line-clamp-2 leading-snug cursor-pointer hover:text-cyan-300 transition-colors mb-1"
          >
            {product.name}
          </h3>

          {/* Rating */}
          <div className="flex items-center gap-1 text-xs text-slate-400 mb-2">
            <div className="flex items-center text-amber-400">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            </div>
            <span className="font-bold text-slate-200 text-xs">{product.rating}</span>
            <span className="text-[10px] text-slate-500">({product.reviewsCount})</span>
          </div>
        </div>

        {/* Price & Action */}
        <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between gap-1.5 mt-auto">
          <div>
            <div className="flex flex-col">
              <span className="text-sm font-black text-cyan-300 leading-tight">
                {formatPKR(product.price)}
              </span>
              {product.originalPrice && product.originalPrice > product.price && (
                <span className="text-[11px] text-slate-500 line-through">
                  {formatPKR(product.originalPrice)}
                </span>
              )}
            </div>
          </div>

          <button
            onClick={(e) => {
              e.stopPropagation();
              addToCart(product, 1);
            }}
            disabled={isOutOfStock}
            className={`p-2.5 rounded-xl flex items-center justify-center transition-all shadow-md ${
              isOutOfStock
                ? 'bg-slate-800 text-slate-600 cursor-not-allowed border border-slate-700'
                : 'bg-gradient-to-r from-cyan-500 to-violet-600 text-slate-950 font-black hover:brightness-110 active:scale-95 shadow-cyan-500/20'
            }`}
            title={isOutOfStock ? 'Out of Stock' : 'Add to Cart'}
          >
            <ShoppingCart className="w-4 h-4 text-slate-950" />
          </button>
        </div>
      </div>
    </div>
  );
};
