import React from 'react';
import { Truck, Tag, ShieldCheck, ArrowRight, Zap, Coins, Sparkles } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import zenvoraLogo from '../assets/images/zenvora_logo_dp_1786385322902.jpg';

export const BannerSlider: React.FC = () => {
  const { setActiveTab } = useStore();

  return (
    <div className="px-4 py-1">
      <div className="bg-gradient-to-r from-slate-900 via-[#0d1527] to-slate-900 text-white rounded-2xl p-4 sm:p-5 shadow-xl border border-cyan-500/30 relative overflow-hidden rizwan-aurora-glow">
        {/* Ambient Aurora Light Gradients */}
        <div className="absolute -right-8 -bottom-8 w-40 h-40 rounded-full bg-cyan-500/20 blur-2xl pointer-events-none" />
        <div className="absolute left-1/3 top-0 w-32 h-32 rounded-full bg-violet-600/20 blur-2xl pointer-events-none" />

        <div className="relative z-10 flex items-center justify-between gap-3">
          <div className="space-y-1.5 max-w-[70%]">
            <span className="inline-flex items-center gap-1 bg-gradient-to-r from-cyan-400 via-teal-300 to-violet-500 text-slate-950 text-[10px] font-black px-2.5 py-0.5 rounded-full shadow-xs shadow-cyan-500/30">
              <Sparkles className="w-3 h-3 text-slate-950 fill-slate-950" />
              ZENVORA MARKETPLACE
            </span>
            <h2 className="text-lg sm:text-xl font-black text-white leading-tight">
              Futuristic Mobile Shopping
            </h2>
            <p className="text-xs text-slate-300 leading-relaxed font-medium">
              Nationwide COD + Live Amazon & Shopify global catalog integration.
            </p>

            <div className="pt-1.5 flex items-center gap-2.5">
              <button
                onClick={() => setActiveTab('catalog')}
                className="inline-flex items-center gap-1.5 aurora-btn-glow text-slate-950 text-xs font-black px-4 py-2 rounded-xl shadow-lg transition-transform active:scale-95 hover:brightness-110"
              >
                <span>Explore Zenvora Store</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              
              <span className="text-[11px] text-cyan-300 font-bold flex items-center gap-1">
                <Coins className="w-3.5 h-3.5 text-cyan-400 fill-cyan-400/30" />
                Earn Coins
              </span>
            </div>
          </div>

          <div className="flex flex-col items-center justify-center p-2 rounded-2xl bg-slate-900/80 backdrop-blur-md border border-cyan-500/40 text-center shrink-0 shadow-xl">
            <img
              src={zenvoraLogo}
              alt="Zenvora Official Logo"
              className="w-14 h-14 object-cover rounded-xl border border-cyan-400/50 shadow-md shadow-cyan-500/20 mb-1"
              referrerPolicy="no-referrer"
            />
            <span className="text-[10px] font-black text-slate-100 uppercase tracking-wide">Zenvora DP</span>
            <span className="text-[9px] text-cyan-300 font-medium">Official Store</span>
          </div>
        </div>
      </div>
    </div>
  );
};
