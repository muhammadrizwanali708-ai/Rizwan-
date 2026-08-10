import React from 'react';
import { useStore } from '../context/StoreContext';
import { Home, LayoutGrid, Globe, ShoppingBag, PackageCheck, ShieldCheck } from 'lucide-react';

export const BottomNav: React.FC = () => {
  const { activeTab, setActiveTab, cart, orders } = useStore();

  const totalCartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const pendingOrdersCount = orders.filter(o => o.status === 'Pending' || o.status === 'Processing').length;

  const tabs = [
    { id: 'home' as const, label: 'Home', icon: Home },
    { id: 'catalog' as const, label: 'Catalog', icon: LayoutGrid },
    { id: 'marketplace' as const, label: 'Marketplace', icon: Globe },
    { id: 'cart' as const, label: 'Cart', icon: ShoppingBag, badge: totalCartCount },
    { id: 'orders' as const, label: 'Orders', icon: PackageCheck, badge: pendingOrdersCount },
    { id: 'admin' as const, label: 'Admin', icon: ShieldCheck },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-[#0a0e16]/95 backdrop-blur-xl border-t border-slate-800/80 shadow-2xl shadow-cyan-950/50">
      <div className="max-w-2xl mx-auto flex items-center justify-around h-16 px-1">
        {tabs.map(tab => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;

          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`relative flex flex-col items-center justify-center flex-1 h-full py-1 transition-all ${
                isActive ? 'text-cyan-400 font-bold' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <div className="relative">
                <Icon className={`w-5 h-5 transition-all duration-300 ${isActive ? 'scale-110 text-cyan-400 drop-shadow-[0_0_8px_rgba(6,182,212,0.6)]' : ''}`} />
                {typeof tab.badge === 'number' && tab.badge > 0 && (
                  <span className="absolute -top-1.5 -right-2.5 bg-gradient-to-r from-cyan-400 to-violet-500 text-slate-950 text-[10px] font-black px-1.5 min-w-[18px] h-4 rounded-full flex items-center justify-center border border-[#0a0e16] shadow-xs">
                    {tab.badge > 99 ? '99+' : tab.badge}
                  </span>
                )}
              </div>
              <span className={`text-[10px] sm:text-[11px] mt-1 ${isActive ? 'font-black text-cyan-300' : 'font-medium'}`}>
                {tab.label}
              </span>
              {isActive && (
                <span className="absolute top-0 w-8 h-1 bg-gradient-to-r from-cyan-400 via-teal-300 to-violet-500 rounded-b-full shadow-xs shadow-cyan-400/80 animate-pulse" />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
};
