import React from 'react';
import { useStore } from '../context/StoreContext';
import { ShoppingBag, Search, ShieldCheck, X, MapPin, Coins, Sparkles, Globe } from 'lucide-react';
import { PAKISTAN_CITIES } from '../utils/format';
import zenvoraLogo from '../assets/images/zenvora_logo_dp_1786385322902.jpg';

export const Header: React.FC = () => {
  const {
    cart,
    activeTab,
    setActiveTab,
    searchQuery,
    setSearchQuery,
    selectedCity,
    setSelectedCity,
    coins,
  } = useStore();

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    if (activeTab !== 'catalog' && e.target.value.trim().length > 0) {
      setActiveTab('catalog');
    }
  };

  const clearSearch = () => {
    setSearchQuery('');
  };

  return (
    <header className="sticky top-0 z-30 bg-[#0c1017]/90 backdrop-blur-md text-slate-100 border-b border-slate-800/80 shadow-lg shadow-black/40">
      {/* Top Announcement & Delivery City Bar */}
      <div className="bg-[#080b12] text-slate-300 text-xs px-3 py-1.5 flex items-center justify-between gap-2 max-w-2xl mx-auto border-b border-slate-800/60">
        <div className="flex items-center gap-1.5 font-medium truncate text-[11px]">
          <span className="inline-block w-2 h-2 rounded-full bg-cyan-400 animate-pulse shrink-0 shadow-xs shadow-cyan-400" />
          <span className="truncate text-slate-300">
            Zenvora Express Delivery • Nationwide COD in Pakistan
          </span>
        </div>

        {/* City Selector */}
        <div className="flex items-center gap-1 shrink-0 bg-slate-900/90 px-2 py-0.5 rounded-lg border border-slate-700/80 text-[11px]">
          <MapPin className="w-3 h-3 text-cyan-400" />
          <select
            value={selectedCity}
            onChange={e => setSelectedCity(e.target.value)}
            className="bg-transparent text-cyan-300 font-bold focus:outline-hidden cursor-pointer text-[11px]"
          >
            {PAKISTAN_CITIES.map(city => (
              <option key={city} value={city} className="bg-slate-900 text-slate-200">
                {city}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Main Header Bar */}
      <div className="px-4 py-2.5 flex items-center justify-between gap-2 max-w-2xl mx-auto">
        {/* Brand Logo & Name */}
        <button
          onClick={() => {
            setActiveTab('home');
            setSearchQuery('');
          }}
          className="flex items-center gap-2 text-left shrink-0 focus:outline-hidden group"
        >
          {/* Logo Badge */}
          <div className="w-10 h-10 rounded-xl bg-slate-950 flex items-center justify-center font-black shadow-md shadow-cyan-500/30 border border-cyan-400/50 group-hover:scale-105 transition-transform relative overflow-hidden shrink-0">
            <img
              src={zenvoraLogo}
              alt="Zenvora DP Logo"
              className="w-full h-full object-cover rounded-xl"
              referrerPolicy="no-referrer"
            />
          </div>

          <div>
            <h1 className="font-black text-xl leading-none tracking-tight flex items-center gap-1.5 aurora-text-gradient">
              ZENVORA
              <span className="text-[10px] bg-gradient-to-r from-cyan-500 to-violet-600 text-slate-950 px-1.5 py-0.2 rounded font-black uppercase tracking-wider shadow-xs">
                STORE
              </span>
            </h1>
            <p className="text-[10px] text-slate-400 font-medium tracking-wide">Premium Mobile Marketplace</p>
          </div>
        </button>

        {/* Action Controls & PK Coins */}
        <div className="flex items-center gap-1.5">
          {/* PK Coins indicator pill */}
          <div
            className="bg-slate-900/90 hover:bg-slate-800 border border-cyan-500/30 text-cyan-300 px-2.5 py-1 rounded-xl text-xs font-bold flex items-center gap-1 shadow-inner cursor-pointer transition-colors"
            title="Zenvora Coins Balance"
          >
            <Coins className="w-3.5 h-3.5 text-cyan-400 fill-cyan-400/30 animate-bounce" />
            <span className="text-[11px] font-extrabold text-cyan-200">{coins}</span>
          </div>

          {/* Admin Toggle button */}
          <button
            onClick={() => setActiveTab('admin')}
            className={`px-2 py-1 rounded-xl text-xs font-semibold flex items-center gap-1 transition-all ${
              activeTab === 'admin'
                ? 'bg-gradient-to-r from-cyan-500 to-violet-600 text-slate-950 font-black shadow-md shadow-cyan-500/20'
                : 'bg-slate-900/80 hover:bg-slate-800 text-slate-300 border border-slate-700/80'
            }`}
            title="Open Admin Panel"
          >
            <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
            <span className="hidden sm:inline">Admin</span>
          </button>

          {/* Cart Icon Button */}
          <button
            onClick={() => setActiveTab('cart')}
            className="relative p-2 rounded-xl bg-slate-900/90 hover:bg-slate-800 text-slate-200 transition-colors focus:outline-hidden border border-slate-700/80 hover:border-cyan-500/50"
            aria-label="Shopping Cart"
          >
            <ShoppingBag className="w-5 h-5 text-cyan-400" />
            {totalCartCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-gradient-to-r from-cyan-400 to-violet-500 text-slate-950 text-[10px] font-black w-5 h-5 rounded-full flex items-center justify-center border-2 border-[#0c1017] shadow-xs">
                {totalCartCount > 99 ? '99+' : totalCartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Search Input Bar */}
      <div className="px-4 pb-2.5 max-w-2xl mx-auto">
        <div className="relative flex items-center">
          <Search className="w-4 h-4 text-cyan-400/70 absolute left-3.5 pointer-events-none" />
          <input
            type="text"
            placeholder="Search Zenvora Store & Catalog..."
            value={searchQuery}
            onChange={handleSearchChange}
            className="w-full pl-10 pr-9 py-2 rounded-xl text-xs bg-slate-900/90 text-slate-100 placeholder:text-slate-500 border border-slate-800 focus:outline-hidden focus:border-cyan-400/80 focus:ring-1 focus:ring-cyan-400/30 transition-all font-medium shadow-inner"
          />
          {searchQuery && (
            <button
              onClick={clearSearch}
              className="absolute right-3 text-slate-400 hover:text-slate-200 p-1"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
