import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { ShoppingBag, Trash2, Plus, Minus, ArrowRight, Tag, Truck, ShieldCheck, Check, Coins } from 'lucide-react';
import { formatPKR } from '../utils/format';

interface CartViewProps {
  onProceedToCheckout: () => void;
}

export const CartView: React.FC<CartViewProps> = ({ onProceedToCheckout }) => {
  const { cart, updateCartQuantity, removeFromCart, clearCart, setActiveTab, showToast, coins } = useStore();
  const [promoCode, setPromoCode] = useState('');
  const [discountAmount, setDiscountAmount] = useState(0);

  const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const deliveryFee = subtotal >= 3000 || subtotal === 0 ? 0 : 200; // Free delivery over Rs. 3,000
  const grandTotal = Math.max(0, subtotal + deliveryFee - discountAmount);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const code = promoCode.trim().toUpperCase();
    if (!code) return;

    if (code === 'PK100' || code === 'WELCOME100') {
      setDiscountAmount(100);
      showToast('Promo code applied! Rs. 100 Discount applied.', 'success');
    } else if (code === 'PKSHOP500' || code === 'EASYPAISA200') {
      setDiscountAmount(200);
      showToast('Promo code applied! Rs. 200 Discount applied.', 'success');
    } else if (code === 'FREESHIP') {
      setDiscountAmount(deliveryFee);
      showToast('Promo code applied! Free Delivery applied.', 'success');
    } else {
      showToast('Invalid promo code. Try "PK100" or "FREESHIP"', 'error');
    }
  };

  if (cart.length === 0) {
    return (
      <div className="px-4 py-12 max-w-lg mx-auto text-center space-y-4">
        <div className="w-16 h-16 bg-slate-900 border border-slate-800 text-cyan-400 rounded-2xl flex items-center justify-center mx-auto shadow-inner">
          <ShoppingBag className="w-8 h-8 text-cyan-400" />
        </div>
        <div className="space-y-1">
          <h2 className="text-xl font-black text-slate-100">Your Zenvora Cart is Empty</h2>
          <p className="text-xs text-slate-400">
            Explore top deals across our store and marketplace platforms!
          </p>
        </div>
        <button
          onClick={() => setActiveTab('catalog')}
          className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-violet-600 text-slate-950 font-black text-sm rounded-xl shadow-lg transition-transform active:scale-95 inline-flex items-center gap-2 hover:brightness-110"
        >
          Explore Catalog
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    );
  }

  return (
    <div className="px-4 space-y-4 pb-28 max-w-2xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between py-2 border-b border-slate-800">
        <div>
          <h2 className="text-lg font-black text-slate-100">Shopping Cart</h2>
          <p className="text-xs text-slate-400 font-medium">{cart.length} item(s) selected</p>
        </div>
        <button
          onClick={clearCart}
          className="text-xs text-rose-400 hover:text-rose-300 font-bold hover:underline"
        >
          Clear Cart
        </button>
      </div>

      {/* Item List */}
      <div className="space-y-3">
        {cart.map(item => (
          <div
            key={item.product.id}
            className="bg-slate-900/90 p-3 rounded-2xl border border-slate-800 shadow-md flex gap-3 items-center"
          >
            {/* Thumbnail */}
            <img
              src={item.product.image}
              alt={item.product.name}
              className="w-16 h-16 rounded-xl object-cover bg-slate-950 shrink-0 border border-slate-800"
            />

            {/* Info */}
            <div className="flex-1 min-w-0 space-y-1">
              <h3 className="font-bold text-slate-100 text-xs truncate">
                {item.product.name}
              </h3>
              <p className="text-xs text-cyan-300 font-semibold">
                {formatPKR(item.product.price)} each
              </p>

              {/* Quantity Controls */}
              <div className="flex items-center gap-2 pt-1">
                <div className="flex items-center border border-slate-800 rounded-lg bg-slate-950 overflow-hidden">
                  <button
                    onClick={() => updateCartQuantity(item.product.id, item.quantity - 1)}
                    className="p-1 text-slate-300 hover:bg-slate-800 active:bg-slate-700"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="px-3 text-xs font-bold text-cyan-300">{item.quantity}</span>
                  <button
                    onClick={() => updateCartQuantity(item.product.id, item.quantity + 1)}
                    className="p-1 text-slate-300 hover:bg-slate-800 active:bg-slate-700"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                <span className="text-xs font-black text-slate-100 ml-auto">
                  {formatPKR(item.product.price * item.quantity)}
                </span>
              </div>
            </div>

            {/* Remove */}
            <button
              onClick={() => removeFromCart(item.product.id)}
              className="text-slate-500 hover:text-rose-400 p-2 transition-colors shrink-0"
              title="Remove item"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>

      {/* Promo Code Box */}
      <form onSubmit={handleApplyPromo} className="bg-slate-900/90 p-3 rounded-2xl border border-slate-800 flex gap-2">
        <div className="relative flex-1 flex items-center">
          <Tag className="w-4 h-4 text-cyan-400 absolute left-3 pointer-events-none" />
          <input
            type="text"
            placeholder="Promo Code (e.g. PK100)"
            value={promoCode}
            onChange={e => setPromoCode(e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-xs font-medium uppercase rounded-xl bg-slate-950 border border-slate-800 text-slate-100 focus:outline-hidden focus:border-cyan-400"
          />
        </div>
        <button
          type="submit"
          className="px-4 py-2 bg-gradient-to-r from-cyan-500 to-violet-600 text-slate-950 font-black text-xs rounded-xl shrink-0 hover:brightness-110"
        >
          Apply
        </button>
      </form>

      {/* Payment Note / COD Highlight */}
      <div className="bg-slate-900/90 border border-cyan-500/30 rounded-2xl p-3 flex items-start gap-2.5 text-slate-200 text-xs">
        <Truck className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
        <div>
          <p className="font-bold text-cyan-300">Cash on Delivery Guaranteed</p>
          <p className="text-[11px] text-slate-400">
            Pay <strong className="text-cyan-300">{formatPKR(grandTotal)}</strong> in cash when your parcel is delivered to your address.
          </p>
        </div>
      </div>

      {/* Price Summary Breakdown */}
      <div className="bg-slate-900/90 p-4 rounded-2xl border border-slate-800 shadow-md space-y-2 text-xs">
        <h4 className="font-black text-slate-100 text-sm border-b border-slate-800 pb-2">Order Summary</h4>
        <div className="flex justify-between text-slate-400">
          <span>Subtotal</span>
          <span className="font-semibold text-slate-200">{formatPKR(subtotal)}</span>
        </div>

        <div className="flex justify-between text-slate-400">
          <span className="flex items-center gap-1">
            Delivery Charges
            {subtotal >= 3000 && (
              <span className="text-[10px] text-teal-300 font-bold bg-teal-950 border border-teal-800 px-1.5 py-0.2 rounded">
                FREE OVER Rs. 3,000
              </span>
            )}
          </span>
          <span className="font-semibold text-slate-200">
            {deliveryFee === 0 ? <span className="text-teal-400 font-bold">FREE</span> : formatPKR(deliveryFee)}
          </span>
        </div>

        {discountAmount > 0 && (
          <div className="flex justify-between text-cyan-300 font-medium">
            <span>Voucher Discount</span>
            <span className="font-bold">-{formatPKR(discountAmount)}</span>
          </div>
        )}

        <div className="border-t border-slate-800 pt-2 flex justify-between items-baseline text-sm font-black text-slate-100">
          <span>Total Amount</span>
          <span className="text-lg text-cyan-300">{formatPKR(grandTotal)}</span>
        </div>
      </div>

      {/* Fixed Bottom Checkout Action Button */}
      <div className="fixed bottom-16 left-0 right-0 z-30 bg-[#0a0e16]/95 backdrop-blur-md border-t border-slate-800 p-3 shadow-xl">
        <div className="max-w-2xl mx-auto flex items-center justify-between gap-3">
          <div>
            <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider block">Total COD</span>
            <span className="text-lg font-black text-cyan-300">{formatPKR(grandTotal)}</span>
          </div>

          <button
            onClick={onProceedToCheckout}
            className="flex-1 py-3 px-5 bg-gradient-to-r from-cyan-500 via-teal-400 to-violet-600 hover:brightness-110 active:scale-98 text-slate-950 font-black text-sm rounded-xl shadow-lg shadow-cyan-500/20 transition-all flex items-center justify-center gap-2"
          >
            Proceed to Checkout
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
