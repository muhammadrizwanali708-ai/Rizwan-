import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { Product } from '../types';
import { ProductCard } from './ProductCard';
import {
  Globe,
  Store,
  Search,
  ExternalLink,
  Plus,
  RefreshCw,
  SlidersHorizontal,
  CheckCircle2,
  Sparkles,
  ShoppingBag,
  Star,
  ShieldCheck,
  Zap,
  ArrowRight
} from 'lucide-react';

export interface MarketplaceProduct {
  id: string;
  platform: 'Amazon' | 'Shopify' | 'Daraz' | 'eBay';
  sellerName: string;
  name: string;
  pricePKR: number;
  originalCurrencyPrice: string;
  rating: number;
  reviewsCount: number;
  image: string;
  description: string;
  shippingDays: string;
  inStock: boolean;
  category: string;
  isFulfilledByPlatform?: boolean;
  importedToNative?: boolean;
}

const MARKETPLACE_PRODUCTS: MarketplaceProduct[] = [
  {
    id: 'mkt-1',
    platform: 'Amazon',
    sellerName: 'Anker Official Store',
    name: 'Anker Soundcore Motion+ Bluetooth Speaker (Hi-Res Audio)',
    pricePKR: 28500,
    originalCurrencyPrice: '$99.99',
    rating: 4.8,
    reviewsCount: 3420,
    image: 'https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&q=80&w=800',
    description: '30W Ultra-wide frequency range Hi-Res audio speaker with Qualcomm aptX and IPX7 waterproofing.',
    shippingDays: '3-5 Business Days',
    inStock: true,
    category: 'electronics',
    isFulfilledByPlatform: true,
  },
  {
    id: 'mkt-2',
    platform: 'Shopify',
    sellerName: 'Bellroy Premium Leather',
    name: 'Bellroy Slim Sleeve Leather Wallet - Caramel',
    pricePKR: 22400,
    originalCurrencyPrice: '$79.00',
    rating: 4.9,
    reviewsCount: 890,
    image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&q=80&w=800',
    description: 'Environmentally certified top-grain leather slim wallet holding 4 to 12 cards + folded bills.',
    shippingDays: '2-4 Business Days',
    inStock: true,
    category: 'accessories',
  },
  {
    id: 'mkt-3',
    platform: 'Daraz',
    sellerName: 'Baseus Global Flagship',
    name: 'Baseus 65W GaN Fast Charger USB-C Power Bank 20000mAh',
    pricePKR: 11990,
    originalCurrencyPrice: 'Rs. 14,500',
    rating: 4.7,
    reviewsCount: 1250,
    image: 'https://images.unsplash.com/photo-1609592424109-dd9892f1b177?auto=format&fit=crop&q=80&w=800',
    description: 'GaN5 Pro 65W ultra-fast portable charger laptop powerbank for MacBook, iPhone & Samsung.',
    shippingDays: '1-2 Days (Express)',
    inStock: true,
    category: 'electronics',
    isFulfilledByPlatform: true,
  },
  {
    id: 'mkt-4',
    platform: 'Amazon',
    sellerName: 'Kindle Store',
    name: 'Kindle Paperwhite (16 GB) - 6.8" Display & Adjustable Warm Light',
    pricePKR: 44500,
    originalCurrencyPrice: '$149.99',
    rating: 4.9,
    reviewsCount: 18450,
    image: 'https://images.unsplash.com/photo-1592496001020-d31bd830651f?auto=format&fit=crop&q=80&w=800',
    description: 'Purpose-built for reading with a flush-front design and 300 ppi glare-free display that reads like real paper.',
    shippingDays: '4-7 Days',
    inStock: true,
    category: 'electronics',
    isFulfilledByPlatform: true,
  },
  {
    id: 'mkt-5',
    platform: 'Shopify',
    sellerName: 'Gymshark Official',
    name: 'Gymshark Apex Seamless Training T-Shirt - Charcoal',
    pricePKR: 9800,
    originalCurrencyPrice: '$38.00',
    rating: 4.6,
    reviewsCount: 610,
    image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&q=80&w=800',
    description: 'Lightweight sweat-wicking gym tee engineered with targeted mesh ventilation zones.',
    shippingDays: '3-6 Days',
    inStock: true,
    category: 'sports',
  },
  {
    id: 'mkt-6',
    platform: 'eBay',
    sellerName: 'JDM Vintage Timepieces',
    name: 'Seiko 5 Automatic Mechanical Stainless Steel Watch',
    pricePKR: 38900,
    originalCurrencyPrice: '$135.00',
    rating: 4.8,
    reviewsCount: 420,
    image: 'https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&q=80&w=800',
    description: 'Classic self-winding automatic movement with exhibition case back and luminous hands.',
    shippingDays: '5-8 Days',
    inStock: true,
    category: 'accessories',
  },
  {
    id: 'mkt-7',
    platform: 'Daraz',
    sellerName: 'Nespresso Pakistan',
    name: 'Nespresso Essenza Mini Espresso Machine - Piano Black',
    pricePKR: 32000,
    originalCurrencyPrice: 'Rs. 36,000',
    rating: 4.9,
    reviewsCount: 530,
    image: 'https://images.unsplash.com/photo-1517668808822-9e428824603b?auto=format&fit=crop&q=80&w=800',
    description: 'Ultra-compact single-serve espresso coffee machine with 19-bar high pressure pump.',
    shippingDays: '2 Days',
    inStock: true,
    category: 'home',
    isFulfilledByPlatform: true,
  }
];

export const MarketplaceView: React.FC = () => {
  const { products, addToCart, addProduct } = useStore();
  const [viewMode, setViewMode] = useState<'marketplace' | 'native'>('marketplace');
  const [selectedPlatform, setSelectedPlatform] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [importedItems, setImportedItems] = useState<Record<string, boolean>>({});
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncNotice, setSyncNotice] = useState<string | null>(null);

  const platforms = ['All', 'Amazon', 'Shopify', 'Daraz', 'eBay'];

  const filteredMarketplaceProducts = MARKETPLACE_PRODUCTS.filter(item => {
    const matchesPlatform = selectedPlatform === 'All' || item.platform === selectedPlatform;
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.sellerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesPlatform && matchesSearch;
  });

  const handleSyncAll = () => {
    setIsSyncing(true);
    setSyncNotice(null);
    setTimeout(() => {
      setIsSyncing(false);
      setSyncNotice('Successfully synced 4 marketplace integrations with live inventory and pricing.');
      setTimeout(() => setSyncNotice(null), 4000);
    }, 1200);
  };

  const handleImportProduct = (item: MarketplaceProduct) => {
    const newProd: Omit<Product, 'id' | 'createdAt'> = {
      name: `[${item.platform}] ${item.name}`,
      category: (item.category as any) || 'electronics',
      price: item.pricePKR,
      originalPrice: Math.round(item.pricePKR * 1.15),
      description: `${item.description} (Imported from ${item.platform} - Seller: ${item.sellerName})`,
      image: item.image,
      stock: 15,
      rating: item.rating,
      reviewsCount: item.reviewsCount,
      isNewArrival: true,
    };
    addProduct(newProd);
    setImportedItems(prev => ({ ...prev, [item.id]: true }));
  };

  const handleBuyFromMarketplace = (item: MarketplaceProduct) => {
    const prod: Product = {
      id: `mkt-cart-${item.id}`,
      name: item.name,
      category: (item.category as any) || 'electronics',
      price: item.pricePKR,
      originalPrice: Math.round(item.pricePKR * 1.12),
      description: item.description,
      image: item.image,
      stock: 10,
      rating: item.rating,
      reviewsCount: item.reviewsCount,
      createdAt: new Date().toISOString(),
    };
    addToCart(prod, 1);
  };

  const getPlatformBadgeColor = (platform: MarketplaceProduct['platform']) => {
    switch (platform) {
      case 'Amazon':
        return 'bg-amber-500/20 text-amber-300 border-amber-500/40';
      case 'Shopify':
        return 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40';
      case 'Daraz':
        return 'bg-violet-500/20 text-violet-300 border-violet-500/40';
      case 'eBay':
        return 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40';
      default:
        return 'bg-slate-800 text-slate-300 border-slate-700';
    }
  };

  return (
    <div className="space-y-4 pb-20 px-3 md:px-4">
      {/* Top Banner & View Switcher */}
      <div className="bg-slate-900/90 text-white rounded-2xl p-4 shadow-xl border border-cyan-500/30 relative overflow-hidden rizwan-aurora-glow">
        <div className="absolute top-0 right-0 -mr-6 -mt-6 w-32 h-32 bg-cyan-500/10 rounded-full blur-2xl pointer-events-none" />
        
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 relative z-10">
          <div>
            <div className="flex items-center gap-2 text-cyan-400 text-xs font-black uppercase tracking-wider mb-1">
              <Globe className="w-4 h-4 text-cyan-400" />
              <span>Multi-Platform Commerce Hub</span>
            </div>
            <h1 className="text-xl font-black text-white">Global Marketplace Integrations</h1>
            <p className="text-xs text-slate-300 mt-0.5">
              Browse products across Amazon, Shopify, Daraz & eBay alongside our native store inventory.
            </p>
          </div>

          <button
            onClick={handleSyncAll}
            disabled={isSyncing}
            className="self-start sm:self-center flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-cyan-500 to-violet-600 text-slate-950 text-xs font-black transition-all shadow-md active:scale-95 disabled:opacity-50 hover:brightness-110 shrink-0"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isSyncing ? 'animate-spin' : ''}`} />
            <span>{isSyncing ? 'Syncing APIs...' : 'Sync Catalog'}</span>
          </button>
        </div>

        {syncNotice && (
          <div className="mt-3 p-2.5 bg-cyan-950/80 border border-cyan-500/40 rounded-xl text-xs text-cyan-200 flex items-center gap-2 animate-fadeIn">
            <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
            <span>{syncNotice}</span>
          </div>
        )}

        {/* View Switcher Tabs */}
        <div className="mt-4 pt-3 border-t border-slate-800 flex items-center gap-2">
          <button
            onClick={() => setViewMode('marketplace')}
            className={`flex-1 py-2 px-3 rounded-xl text-xs font-black flex items-center justify-center gap-2 transition-all ${
              viewMode === 'marketplace'
                ? 'bg-gradient-to-r from-cyan-500 via-teal-400 to-violet-600 text-slate-950 shadow-md scale-[1.02]'
                : 'bg-slate-900/80 text-slate-400 hover:bg-slate-800 hover:text-slate-200 border border-slate-800'
            }`}
          >
            <Globe className="w-4 h-4" />
            <span>External Platforms ({MARKETPLACE_PRODUCTS.length})</span>
          </button>

          <button
            onClick={() => setViewMode('native')}
            className={`flex-1 py-2 px-3 rounded-xl text-xs font-black flex items-center justify-center gap-2 transition-all ${
              viewMode === 'native'
                ? 'bg-gradient-to-r from-cyan-500 via-teal-400 to-violet-600 text-slate-950 shadow-md scale-[1.02]'
                : 'bg-slate-900/80 text-slate-400 hover:bg-slate-800 hover:text-slate-200 border border-slate-800'
            }`}
          >
            <Store className="w-4 h-4" />
            <span>Native Shop ({products.length})</span>
          </button>
        </div>
      </div>

      {/* Content for External Marketplace Platforms */}
      {viewMode === 'marketplace' ? (
        <div className="space-y-4">
          {/* Search & Platform Filters */}
          <div className="bg-slate-900/90 rounded-2xl p-3 shadow-md border border-slate-800 space-y-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-cyan-400/80" />
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search Amazon, Shopify, Daraz or eBay items..."
                className="w-full pl-9 pr-4 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs font-medium text-slate-100 focus:outline-hidden focus:border-cyan-400/80 transition-all placeholder:text-slate-500"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-slate-200 font-bold"
                >
                  Clear
                </button>
              )}
            </div>

            {/* Platform Filter Buttons */}
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
              <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider shrink-0 mr-1 flex items-center gap-1">
                <SlidersHorizontal className="w-3 h-3 text-cyan-400" />
                Platform:
              </span>
              {platforms.map(plat => {
                const isSelected = selectedPlatform === plat;
                return (
                  <button
                    key={plat}
                    onClick={() => setSelectedPlatform(plat)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold shrink-0 transition-all border ${
                      isSelected
                        ? 'bg-gradient-to-r from-cyan-500/20 via-teal-500/15 to-violet-500/20 text-cyan-200 border-cyan-400 shadow-xs'
                        : 'bg-slate-950 text-slate-400 border-slate-800 hover:bg-slate-800 hover:text-slate-200'
                    }`}
                  >
                    {plat === 'All' ? '🌐 All Platforms' : plat}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Connected API Status Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-xs">
            <div className="p-2 bg-slate-900/80 border border-amber-500/30 rounded-xl flex items-center justify-center gap-1.5 text-amber-300 font-bold">
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
              <span>Amazon Sync: Live</span>
            </div>
            <div className="p-2 bg-slate-900/80 border border-emerald-500/30 rounded-xl flex items-center justify-center gap-1.5 text-emerald-300 font-bold">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Shopify Sync: Live</span>
            </div>
            <div className="p-2 bg-slate-900/80 border border-violet-500/30 rounded-xl flex items-center justify-center gap-1.5 text-violet-300 font-bold">
              <span className="w-2 h-2 rounded-full bg-violet-400 animate-pulse" />
              <span>Daraz Sync: Live</span>
            </div>
            <div className="p-2 bg-slate-900/80 border border-cyan-500/30 rounded-xl flex items-center justify-center gap-1.5 text-cyan-300 font-bold">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              <span>eBay Sync: Live</span>
            </div>
          </div>

          {/* Product Cards List */}
          {filteredMarketplaceProducts.length === 0 ? (
            <div className="text-center py-12 bg-slate-900/80 rounded-2xl border border-slate-800 p-6">
              <Globe className="w-10 h-10 text-slate-600 mx-auto mb-2" />
              <h3 className="text-sm font-bold text-slate-300">No Marketplace Products Found</h3>
              <p className="text-xs text-slate-500 mt-1">Try clearing your search query or selecting another platform filter.</p>
              <button
                onClick={() => { setSelectedPlatform('All'); setSearchQuery(''); }}
                className="mt-3 px-4 py-2 bg-gradient-to-r from-cyan-500 to-violet-600 text-slate-950 font-black rounded-xl text-xs hover:brightness-110 transition-all"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {filteredMarketplaceProducts.map(item => {
                const isImported = importedItems[item.id];

                return (
                  <div
                    key={item.id}
                    className="bg-slate-900/90 rounded-2xl border border-slate-800/90 shadow-md hover:border-cyan-500/40 transition-all overflow-hidden flex flex-col justify-between group relative"
                  >
                    <div>
                      {/* Image Header & Platform Tag */}
                      <div className="relative aspect-4/3 overflow-hidden bg-slate-950">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 opacity-90 group-hover:opacity-100"
                        />
                        
                        {/* Platform Badge */}
                        <div className="absolute top-2.5 left-2.5 flex items-center gap-1">
                          <span className={`px-2.5 py-1 rounded-lg text-[11px] font-black tracking-wide border shadow-sm backdrop-blur-md ${getPlatformBadgeColor(item.platform)}`}>
                            {item.platform}
                          </span>
                          {item.isFulfilledByPlatform && (
                            <span className="px-2 py-1 bg-slate-950/90 text-cyan-300 border border-cyan-500/40 rounded-lg text-[10px] font-bold flex items-center gap-1 backdrop-blur-md">
                              <Zap className="w-3 h-3 text-cyan-400" />
                              Express
                            </span>
                          )}
                        </div>

                        {/* Price Tag Overlay */}
                        <div className="absolute bottom-2.5 right-2.5 bg-slate-950/90 border border-slate-800 text-cyan-300 px-2.5 py-1 rounded-lg text-xs font-black backdrop-blur-md shadow-md">
                          Rs. {item.pricePKR.toLocaleString()}
                          <span className="text-[10px] text-slate-400 ml-1 font-normal">
                            ({item.originalCurrencyPrice})
                          </span>
                        </div>
                      </div>

                      {/* Info Body */}
                      <div className="p-3.5 space-y-2">
                        <div className="flex items-center justify-between text-[11px] text-slate-400 font-medium">
                          <span className="truncate max-w-[160px] font-semibold text-slate-300">
                            Seller: {item.sellerName}
                          </span>
                          <div className="flex items-center gap-1 text-amber-400 font-bold shrink-0">
                            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                            <span>{item.rating}</span>
                            <span className="text-slate-500 font-normal">({item.reviewsCount})</span>
                          </div>
                        </div>

                        <h3 className="text-xs font-extrabold text-slate-100 line-clamp-2 leading-snug">
                          {item.name}
                        </h3>

                        <p className="text-[11px] text-slate-400 line-clamp-2 leading-relaxed">
                          {item.description}
                        </p>

                        <div className="flex items-center justify-between text-[10px] text-slate-500 pt-1 border-t border-slate-800">
                          <span className="flex items-center gap-1 text-cyan-400 font-bold">
                            <ShieldCheck className="w-3 h-3" />
                            {item.shippingDays}
                          </span>
                          <span className="text-slate-500">API Verified</span>
                        </div>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="p-3 bg-slate-950 border-t border-slate-800 flex items-center gap-2">
                      <button
                        onClick={() => handleBuyFromMarketplace(item)}
                        className="flex-1 py-2 px-3 bg-gradient-to-r from-cyan-500 to-violet-600 text-slate-950 font-black rounded-xl text-xs flex items-center justify-center gap-1.5 transition-transform hover:brightness-110 shadow-md active:scale-98"
                      >
                        <ShoppingBag className="w-3.5 h-3.5" />
                        <span>Order Now</span>
                      </button>

                      <button
                        onClick={() => handleImportProduct(item)}
                        disabled={isImported}
                        title="Import product into local Native store catalog"
                        className={`py-2 px-3 rounded-xl text-xs font-bold border flex items-center gap-1 transition-all ${
                          isImported
                            ? 'bg-teal-950 text-teal-300 border-teal-800'
                            : 'bg-slate-900 text-slate-300 border-slate-800 hover:bg-slate-800 hover:border-slate-700'
                        }`}
                      >
                        {isImported ? (
                          <>
                            <CheckCircle2 className="w-3.5 h-3.5 text-teal-400" />
                            <span>Imported</span>
                          </>
                        ) : (
                          <>
                            <Plus className="w-3.5 h-3.5 text-slate-400" />
                            <span>Import</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      ) : (
        /* Native Products View Mode */
        <div className="space-y-3">
          <div className="flex items-center justify-between px-1">
            <h2 className="text-sm font-black text-slate-100 flex items-center gap-1.5">
              <Store className="w-4 h-4 text-cyan-400" />
              Native Store Catalog
            </h2>
            <span className="text-xs text-slate-400 font-bold">
              {products.length} Products Available
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3.5">
            {products.map(prod => (
              <ProductCard key={prod.id} product={prod} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
