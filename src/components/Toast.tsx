import React from 'react';
import { useStore } from '../context/StoreContext';
import { CheckCircle2, AlertCircle, Info, Sparkles } from 'lucide-react';

export const Toast: React.FC = () => {
  const { toast } = useStore();

  if (!toast) return null;

  return (
    <div className="fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-sm pointer-events-none animate-in fade-in slide-in-from-top-4 duration-200">
      <div
        className={`flex items-center gap-3 px-4 py-3 rounded-2xl shadow-2xl backdrop-blur-md border text-xs font-bold ${
          toast.type === 'error'
            ? 'bg-slate-950/95 border-rose-500/50 text-rose-300 shadow-rose-950/50'
            : toast.type === 'info'
            ? 'bg-slate-950/95 border-violet-500/50 text-violet-300 shadow-violet-950/50'
            : 'bg-slate-950/95 border-cyan-400/60 text-cyan-200 shadow-cyan-950/60 rizwan-aurora-glow'
        }`}
      >
        {toast.type === 'error' && <AlertCircle className="w-5 h-5 text-rose-400 shrink-0" />}
        {toast.type === 'info' && <Info className="w-5 h-5 text-violet-400 shrink-0" />}
        {(!toast.type || toast.type === 'success') && <Sparkles className="w-5 h-5 text-cyan-400 shrink-0" />}
        <span className="flex-1 truncate">{toast.text}</span>
      </div>
    </div>
  );
};
