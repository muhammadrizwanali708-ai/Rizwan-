import React from 'react';
import { useStore } from '../context/StoreContext';
import { CategoryId } from '../types';
import {
  Sparkles,
  Smartphone,
  Shirt,
  Home,
  Heart,
  Dumbbell,
  Watch
} from 'lucide-react';

interface CategoryItem {
  id: CategoryId;
  name: string;
  icon: React.ComponentType<{ className?: string }>;
}

const CATEGORIES: CategoryItem[] = [
  { id: 'all', name: 'All Items', icon: Sparkles },
  { id: 'electronics', name: 'Electronics', icon: Smartphone },
  { id: 'fashion', name: 'Fashion', icon: Shirt },
  { id: 'home', name: 'Home & Living', icon: Home },
  { id: 'beauty', name: 'Beauty', icon: Heart },
  { id: 'sports', name: 'Sports', icon: Dumbbell },
  { id: 'accessories', name: 'Accessories', icon: Watch }
];

export const CategoryList: React.FC = () => {
  const { selectedCategory, setSelectedCategory, products } = useStore();

  const getCount = (catId: CategoryId) => {
    if (catId === 'all') return products.length;
    return products.filter(p => p.category === catId).length;
  };

  return (
    <div className="py-1">
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
        {CATEGORIES.map(cat => {
          const Icon = cat.icon;
          const isSelected = selectedCategory === cat.id;
          const count = getCount(cat.id);

          return (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all shrink-0 border ${
                isSelected
                  ? 'bg-gradient-to-r from-cyan-500/20 via-teal-500/15 to-violet-500/20 text-cyan-200 border-cyan-400/80 shadow-md shadow-cyan-500/10 rizwan-aurora-glow'
                  : 'bg-slate-900/80 text-slate-400 border-slate-800 hover:bg-slate-800/90 hover:text-slate-200 hover:border-slate-700'
              }`}
            >
              <Icon className={`w-3.5 h-3.5 ${isSelected ? 'text-cyan-400 drop-shadow-[0_0_6px_rgba(6,182,212,0.8)]' : 'text-slate-400'}`} />
              <span>{cat.name}</span>
              <span
                className={`px-1.5 py-0.2 rounded-md text-[10px] font-extrabold ${
                  isSelected ? 'bg-cyan-950 text-cyan-300 border border-cyan-500/40' : 'bg-slate-800 text-slate-400'
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};
