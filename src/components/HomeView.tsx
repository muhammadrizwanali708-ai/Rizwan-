import React, { useState, useEffect } from 'react';
import { useStore } from '../context/StoreContext';
import { BannerSlider } from './BannerSlider';
import { CategoryList } from './CategoryList';
import { ProductCard } from './ProductCard';
import { ArrowRight, Sparkles, Truck, ShieldCheck, Banknote, Clock, Zap, Coins, MessageCircle, Gift } from 'lucide-react';
import { formatPKR } from '../utils/format';

export const HomeView: React.FC = () => {
  const { products, selectedCategory, setActiveTab, earnCoins, showToast, coins } = useStore();
  const [timeLeft, setTimeLeft] = useState({ hours: 4, minutes: 28, seconds: 45 });
  const [claimedDailyCoins, setClaimedDailyCoins] = useState(false);

  // Flash sale countdown effect
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return { hours: 12, minutes: 0, seconds: 0 };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleClaimDailyCoins = () => {
    if (claimedDailyCoins) {
      showToast('Daily reward already claimed today! Check back tomorrow.', 'info');
      return;
    }
    earnCoins(100);
    setClaimedDailyCoins(true);
  };

  const openWhatsAppSupport = () => {
    const text = encodeURIComponent('Hello Zenvora Store! I have a question about my order or products.');
    window.open(`https://wa.me/923001234567?text=${text}`, '_blank');
  };

  const filteredProducts = selectedCategory === 'all'
    ? products
    : products.filter(p => p.category === selectedCategory);

  const flashSaleProducts = filteredProducts.filter(p => (p.originalPrice && p.originalPrice > p.price) || p.isFeatured).slice(0, 4);
  const featuredProducts = filteredProducts.filter(p => p.isFeatured || p.rating >= 4.7);

  return (
    <div className="space-y-4 pb-20">
      {/* Main Promotional Banner */}
      <BannerSlider />

      {/* Daily Coins Bonus Banner */}
      <div className="px-4">
        <div className="bg-gradient-to-r from-slate-900 via-[#111827] to-slate-900 text-slate-100 p-3.5 rounded-2xl shadow-lg flex items-center justify-between gap-2 border border-cyan-500/30 rizwan-aurora-glow">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-cyan-500/20 border border-cyan-400/40 flex items-center justify-center shrink-0">
              <Gift className="w-5 h-5 text-cyan-300" />
            </div>
            <div>
              <p className="text-xs font-black flex items-center gap-1 text-slate-100">
                <Coins className="w-3.5 h-3.5 text-cyan-400 fill-cyan-400/30" /> Daily Check-in Bonus
              </p>
              <p className="text-[10px] text-slate-400 font-medium">Claim +100 Zenvora Coins to discount your next order</p>
            </div>
          </div>

          <button
            onClick={handleClaimDailyCoins}
            disabled={claimedDailyCoins}
            className={`px-3 py-1.5 rounded-xl text-xs font-black transition-transform active:scale-95 shadow-md shrink-0 ${
              claimedDailyCoins
                ? 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700'
                : 'bg-gradient-to-r from-cyan-500 to-violet-600 text-slate-950 hover:brightness-110 shadow-cyan-500/20'
            }`}
          >
            {claimedDailyCoins ? 'Claimed ✓' : 'Claim 100 Coins'}
          </button>
        </div>
      </div>

      {/* Categories Bar */}
      <div className="px-4">
        <div className="flex items-center justify-between mb-1.5">
          <h2 className="font-black text-slate-100 text-base flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-cyan-400" /> Shop Categories
          </h2>
          <button
            onClick={() => setActiveTab('catalog')}
            className="text-xs font-bold text-cyan-400 hover:text-cyan-300 flex items-center gap-1"
          >
            View All <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
        <CategoryList />
      </div>

      {/* Trust & Payment Features Bar */}
      <div className="px-4">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 bg-slate-900/80 p-3 rounded-2xl border border-slate-800/90 shadow-sm">
          <div className="flex items-center gap-2 p-1">
            <div className="w-8 h-8 rounded-xl bg-cyan-500/20 border border-cyan-500/30 text-cyan-300 flex items-center justify-center shrink-0">
              <Banknote className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-200">Cash on Delivery</p>
              <p className="text-[10px] text-slate-400">Pay at doorstep</p>
            </div>
          </div>

          <div className="flex items-center gap-2 p-1">
            <div className="w-8 h-8 rounded-xl bg-violet-500/20 border border-violet-500/30 text-violet-300 flex items-center justify-center shrink-0">
              <Truck className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-200">Express Delivery</p>
              <p className="text-[10px] text-slate-400">Fast courier service</p>
            </div>
          </div>

          <div className="flex items-center gap-2 p-1">
            <div className="w-8 h-8 rounded-xl bg-teal-500/20 border border-teal-500/30 text-teal-300 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-200">100% Genuine</p>
              <p className="text-[10px] text-slate-400">Original guarantee</p>
            </div>
          </div>

          <div className="flex items-center gap-2 p-1">
            <div className="w-8 h-8 rounded-xl bg-purple-500/20 border border-purple-500/30 text-purple-300 flex items-center justify-center shrink-0">
              <Clock className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs font-bold text-slate-200">Easy Returns</p>
              <p className="text-[10px] text-slate-400">7-day replacement</p>
            </div>
          </div>
        </div>
      </div>

      {/* Flash Sale Countdown Section */}
      <section className="px-4">
        <div className="bg-slate-900/90 text-white p-3.5 rounded-2xl border border-cyan-500/30 space-y-3 shadow-xl rizwan-aurora-glow">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Zap className="w-5 h-5 text-cyan-400 fill-cyan-400/20 animate-pulse" />
              <div>
                <h3 className="font-black text-sm text-cyan-300 uppercase tracking-wide">Zenvora Flash Deals</h3>
                <p className="text-[10px] text-slate-400">Up to 40% OFF on top products</p>
              </div>
            </div>

            {/* Timer badges */}
            <div className="flex items-center gap-1 font-mono text-xs">
              <span className="bg-gradient-to-r from-cyan-500 to-violet-600 text-slate-950 font-black px-1.5 py-0.5 rounded shadow-xs">
                {String(timeLeft.hours).padStart(2, '0')}
              </span>
              <span className="text-cyan-400 font-bold">:</span>
              <span className="bg-gradient-to-r from-cyan-500 to-violet-600 text-slate-950 font-black px-1.5 py-0.5 rounded shadow-xs">
                {String(timeLeft.minutes).padStart(2, '0')}
              </span>
              <span className="text-cyan-400 font-bold">:</span>
              <span className="bg-gradient-to-r from-cyan-500 to-violet-600 text-slate-950 font-black px-1.5 py-0.5 rounded shadow-xs">
                {String(timeLeft.seconds).padStart(2, '0')}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {flashSaleProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="px-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-violet-400" />
            <h2 className="font-black text-slate-100 text-base">Popular Items</h2>
          </div>
          <button
            onClick={() => setActiveTab('catalog')}
            className="text-xs font-bold text-cyan-400 hover:text-cyan-300"
          >
            See All ({filteredProducts.length})
          </button>
        </div>

        {featuredProducts.length === 0 ? (
          <div className="text-center py-8 bg-slate-900/80 rounded-2xl border border-dashed border-slate-800">
            <p className="text-xs text-slate-500">No products found in this category.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {featuredProducts.slice(0, 6).map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>

      {/* WhatsApp Help / Inquiry Button Banner */}
      <div className="px-4">
        <div className="bg-slate-900/90 border border-slate-800 p-3.5 rounded-2xl flex items-center justify-between gap-3 shadow-md">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 flex items-center justify-center shrink-0">
              <MessageCircle className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <h4 className="font-black text-slate-200 text-xs">Need ordering assistance?</h4>
              <p className="text-[11px] text-slate-400">Chat directly with customer support on WhatsApp</p>
            </div>
          </div>

          <button
            onClick={openWhatsAppSupport}
            className="px-3.5 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow-md shrink-0 flex items-center gap-1.5 transition-transform active:scale-95"
          >
            <MessageCircle className="w-4 h-4" />
            WhatsApp
          </button>
        </div>
      </div>

      {/* All Products Grid */}
      <section className="px-4">
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-black text-slate-100 text-base">All Store Products</h2>
          <span className="text-xs text-slate-400 font-medium">{filteredProducts.length} items available</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
};
