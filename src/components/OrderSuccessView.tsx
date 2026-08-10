import React from 'react';
import { useStore } from '../context/StoreContext';
import { CheckCircle2, Banknote, Package, Phone, MapPin, ArrowRight, ClipboardList, MessageCircle, Sparkles } from 'lucide-react';
import { formatPKR } from '../utils/format';

export const OrderSuccessView: React.FC = () => {
  const { lastPlacedOrder, setActiveTab } = useStore();

  if (!lastPlacedOrder) {
    return (
      <div className="p-8 text-center">
        <p className="text-slate-400 text-sm">No order confirmation found.</p>
        <button
          onClick={() => setActiveTab('home')}
          className="mt-4 px-4 py-2 bg-gradient-to-r from-cyan-500 to-violet-600 text-slate-950 font-black text-xs rounded-xl"
        >
          Return to Store Home
        </button>
      </div>
    );
  }

  const openWhatsAppOrderConfirmation = () => {
    const text = encodeURIComponent(`Hello Zenvora Store! I have placed order #${lastPlacedOrder.id} for ${formatPKR(lastPlacedOrder.totalAmount)} via ${lastPlacedOrder.paymentMethod}. Please dispatch it soon.`);
    window.open(`https://wa.me/923001234567?text=${text}`, '_blank');
  };

  return (
    <div className="px-4 py-6 max-w-xl mx-auto space-y-5 pb-28 animate-in fade-in duration-300">
      {/* Success Hero Card */}
      <div className="bg-slate-900/90 p-6 rounded-3xl border border-cyan-500/30 text-center space-y-3 shadow-xl rizwan-aurora-glow">
        <div className="w-16 h-16 bg-gradient-to-r from-cyan-500 to-violet-600 text-slate-950 rounded-full flex items-center justify-center mx-auto shadow-lg shadow-cyan-500/20 animate-in zoom-in duration-300">
          <CheckCircle2 className="w-10 h-10" />
        </div>

        <div className="space-y-1">
          <span className="bg-cyan-950/80 text-cyan-300 border border-cyan-500/40 text-[11px] font-black px-3 py-1 rounded-full inline-block">
            ORDER CONFIRMED
          </span>
          <h2 className="text-2xl font-black text-slate-100 tracking-tight">Thank You For Ordering!</h2>
          <p className="text-xs text-slate-300 max-w-sm mx-auto">
            Your order <strong className="text-cyan-300 font-mono">#{lastPlacedOrder.id}</strong> has been received and is being prepared for dispatch via courier.
          </p>
        </div>

        {/* Notice Banner */}
        <div className="bg-slate-950 border border-slate-800 p-3 rounded-2xl text-slate-200 text-xs font-medium flex items-center gap-2.5 text-left">
          <Banknote className="w-5 h-5 text-cyan-400 shrink-0" />
          <div>
            <p className="font-bold text-cyan-300">Payment Method: {lastPlacedOrder.paymentMethod}</p>
            <p className="text-[11px] text-slate-400">
              Please have <strong className="font-black text-cyan-300">{formatPKR(lastPlacedOrder.totalAmount)}</strong> ready for delivery.
            </p>
          </div>
        </div>
      </div>

      {/* Order Details Card */}
      <div className="bg-slate-900/90 p-4 rounded-2xl border border-slate-800 shadow-md space-y-3">
        <div className="flex items-center justify-between border-b border-slate-800 pb-2">
          <h3 className="font-black text-slate-100 text-sm flex items-center gap-1.5">
            <Package className="w-4 h-4 text-cyan-400" />
            Order Details
          </h3>
          <span className="text-xs font-mono font-bold text-cyan-400">#{lastPlacedOrder.id}</span>
        </div>

        {/* Customer & Address */}
        <div className="bg-slate-950 p-3 rounded-xl space-y-1.5 text-xs text-slate-200 border border-slate-800">
          <div className="font-bold text-cyan-300 flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-cyan-400" />
            <span>Delivery Address:</span>
          </div>
          <p className="pl-5 font-bold text-slate-100">{lastPlacedOrder.customerDetails.fullName}</p>
          <p className="pl-5 text-slate-400">{lastPlacedOrder.customerDetails.address}, {lastPlacedOrder.customerDetails.city}</p>
          <p className="pl-5 text-slate-400 flex items-center gap-1">
            <Phone className="w-3 h-3 text-cyan-400" />
            {lastPlacedOrder.customerDetails.phone}
          </p>
        </div>

        {/* Item List */}
        <div className="space-y-2 pt-1">
          <h4 className="text-xs font-bold text-slate-200">Items Ordered</h4>
          {lastPlacedOrder.items.map((item, idx) => (
            <div key={idx} className="flex items-center gap-3 text-xs py-1 border-b border-slate-800 last:border-0">
              <img
                src={item.productImage}
                alt={item.productName}
                className="w-10 h-10 rounded-lg object-cover bg-slate-950 border border-slate-800"
              />
              <div className="flex-1 min-w-0">
                <p className="font-bold text-slate-100 truncate">{item.productName}</p>
                <p className="text-[11px] text-slate-400">Qty: {item.quantity} × {formatPKR(item.price)}</p>
              </div>
              <span className="font-black text-cyan-300">{formatPKR(item.quantity * item.price)}</span>
            </div>
          ))}
        </div>

        {/* Amount breakdown */}
        <div className="bg-slate-950 p-3 rounded-xl space-y-1 text-xs border border-slate-800">
          <div className="flex justify-between text-slate-400">
            <span>Payment Method</span>
            <span className="font-bold text-cyan-300">{lastPlacedOrder.paymentMethod}</span>
          </div>
          <div className="flex justify-between text-slate-400">
            <span>Delivery Charges</span>
            <span className="font-bold text-slate-200">
              {lastPlacedOrder.deliveryFee === 0 ? 'FREE' : formatPKR(lastPlacedOrder.deliveryFee)}
            </span>
          </div>
          <div className="flex justify-between text-sm font-black text-slate-100 border-t border-slate-800 pt-1">
            <span>Total Amount</span>
            <span className="text-cyan-300 text-base">{formatPKR(lastPlacedOrder.totalAmount)}</span>
          </div>
        </div>
      </div>

      {/* WhatsApp Confirmation & Tracking Buttons */}
      <div className="space-y-2">
        <button
          onClick={openWhatsAppOrderConfirmation}
          className="w-full py-3 px-4 bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs rounded-xl shadow-md flex items-center justify-center gap-2 transition-transform active:scale-98"
        >
          <MessageCircle className="w-4 h-4" />
          Send Order Confirmation on WhatsApp
        </button>

        <div className="flex gap-2">
          <button
            onClick={() => setActiveTab('orders')}
            className="flex-1 py-3 px-4 bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800 font-bold text-xs rounded-xl shadow-xs flex items-center justify-center gap-1.5"
          >
            <ClipboardList className="w-4 h-4 text-cyan-400" />
            Track Order
          </button>

          <button
            onClick={() => setActiveTab('catalog')}
            className="flex-1 py-3 px-4 bg-gradient-to-r from-cyan-500 to-violet-600 hover:brightness-110 text-slate-950 font-black text-xs rounded-xl shadow-md flex items-center justify-center gap-1.5"
          >
            Continue Shopping
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
