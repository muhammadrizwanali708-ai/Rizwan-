import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { CustomerDetails, PaymentMethod } from '../types';
import { ArrowLeft, Banknote, ShieldCheck, Phone, MapPin, User, FileText, CheckCircle2, Wallet, CreditCard, Coins } from 'lucide-react';
import { formatPKR, PAKISTAN_CITIES } from '../utils/format';

interface CheckoutViewProps {
  onBackToCart: () => void;
  onOrderPlaced: () => void;
}

export const CheckoutView: React.FC<CheckoutViewProps> = ({ onBackToCart, onOrderPlaced }) => {
  const { cart, placeOrder, showToast, selectedCity, coins } = useStore();

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('Cash on Delivery');
  const [formData, setFormData] = useState<CustomerDetails>({
    fullName: '',
    phone: '',
    address: '',
    city: selectedCity || 'Lahore',
    postalCode: '',
    deliveryNotes: '',
    accountNumber: ''
  });

  const [useCoinsDiscount, setUseCoinsDiscount] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const deliveryFee = subtotal >= 3000 ? 0 : 200; // Free delivery over Rs. 3,000

  // 5% bonus discount for EasyPaisa or JazzCash
  const onlinePaymentDiscount = (paymentMethod === 'EasyPaisa' || paymentMethod === 'JazzCash')
    ? Math.round(subtotal * 0.05)
    : 0;

  const coinsDiscountAmount = useCoinsDiscount ? Math.min(coins, Math.round(subtotal * 0.2)) : 0;
  const totalDiscount = onlinePaymentDiscount + coinsDiscountAmount;
  const totalAmount = Math.max(0, subtotal + deliveryFee - totalDiscount);

  const validateForm = () => {
    const errs: Record<string, string> = {};
    if (!formData.fullName.trim()) errs.fullName = 'Full Name is required';
    
    if (!formData.phone.trim()) {
      errs.phone = 'Mobile number is required for courier delivery';
    } else if (formData.phone.trim().length < 10) {
      errs.phone = 'Please enter a valid Pakistani phone number (e.g., 0300-1234567)';
    }

    if (!formData.address.trim()) errs.address = 'Street / House delivery address is required';
    if (!formData.city.trim()) errs.city = 'City is required';

    if ((paymentMethod === 'EasyPaisa' || paymentMethod === 'JazzCash') && !formData.accountNumber?.trim()) {
      errs.accountNumber = `Please enter your ${paymentMethod} mobile number`;
    }

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) {
      showToast('Please fill in all required delivery & payment fields', 'error');
      return;
    }

    placeOrder(formData, deliveryFee, totalDiscount, paymentMethod);
    onOrderPlaced();
  };

  return (
    <div className="px-4 space-y-4 pb-28 max-w-2xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-3 py-2 border-b border-slate-800">
        <button
          onClick={onBackToCart}
          className="p-2 text-slate-300 hover:text-white bg-slate-900 border border-slate-800 rounded-xl transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h2 className="text-lg font-black text-slate-100">Order Checkout</h2>
          <p className="text-xs text-slate-400 font-medium">Delivery & Payment Information</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Customer Information Card */}
        <div className="bg-slate-900/90 p-4 rounded-2xl border border-slate-800 shadow-md space-y-3 rizwan-aurora-glow">
          <h3 className="font-black text-slate-100 text-sm flex items-center gap-2 border-b border-slate-800 pb-2">
            <User className="w-4 h-4 text-cyan-400" />
            1. Customer Contact & Delivery Address
          </h3>

          {/* Full Name */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Full Name <span className="text-rose-400">*</span>
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-slate-500 absolute left-3 top-3 pointer-events-none" />
              <input
                type="text"
                placeholder="e.g. Muhammad Rizwan Ali"
                value={formData.fullName}
                onChange={e => setFormData({ ...formData, fullName: e.target.value })}
                className={`w-full pl-9 pr-3 py-2 text-xs font-medium rounded-xl bg-slate-950 border ${
                  errors.fullName ? 'border-rose-500 focus:ring-rose-500' : 'border-slate-800 focus:border-cyan-400'
                } text-slate-100 focus:outline-hidden`}
              />
            </div>
            {errors.fullName && <p className="text-[11px] text-rose-400 mt-1">{errors.fullName}</p>}
          </div>

          {/* Phone Number */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Mobile Number <span className="text-rose-400">*</span> (Rider will call this number)
            </label>
            <div className="relative">
              <Phone className="w-4 h-4 text-slate-500 absolute left-3 top-3 pointer-events-none" />
              <input
                type="tel"
                placeholder="e.g. 0300-1234567"
                value={formData.phone}
                onChange={e => setFormData({ ...formData, phone: e.target.value })}
                className={`w-full pl-9 pr-3 py-2 text-xs font-medium rounded-xl bg-slate-950 border ${
                  errors.phone ? 'border-rose-500 focus:ring-rose-500' : 'border-slate-800 focus:border-cyan-400'
                } text-slate-100 focus:outline-hidden`}
              />
            </div>
            {errors.phone && <p className="text-[11px] text-rose-400 mt-1">{errors.phone}</p>}
          </div>

          {/* City Selection */}
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                City / Region <span className="text-rose-400">*</span>
              </label>
              <select
                value={formData.city}
                onChange={e => setFormData({ ...formData, city: e.target.value })}
                className="w-full px-3 py-2 text-xs font-medium rounded-xl bg-slate-950 border border-slate-800 text-slate-100 focus:outline-hidden focus:border-cyan-400"
              >
                {PAKISTAN_CITIES.map(c => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Postal Code (Optional)
              </label>
              <input
                type="text"
                placeholder="e.g. 54000"
                value={formData.postalCode}
                onChange={e => setFormData({ ...formData, postalCode: e.target.value })}
                className="w-full px-3 py-2 text-xs font-medium rounded-xl bg-slate-950 border border-slate-800 text-slate-100 focus:outline-hidden focus:border-cyan-400"
              />
            </div>
          </div>

          {/* Delivery Address */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              House / Street / Landmark Address <span className="text-rose-400">*</span>
            </label>
            <div className="relative">
              <MapPin className="w-4 h-4 text-slate-500 absolute left-3 top-3 pointer-events-none" />
              <input
                type="text"
                placeholder="House #, Street #, Sector, Landmark"
                value={formData.address}
                onChange={e => setFormData({ ...formData, address: e.target.value })}
                className={`w-full pl-9 pr-3 py-2 text-xs font-medium rounded-xl bg-slate-950 border ${
                  errors.address ? 'border-rose-500' : 'border-slate-800 focus:border-cyan-400'
                } text-slate-100 focus:outline-hidden`}
              />
            </div>
            {errors.address && <p className="text-[11px] text-rose-400 mt-1">{errors.address}</p>}
          </div>

          {/* Delivery Instructions */}
          <div>
            <label className="block text-xs font-semibold text-slate-300 mb-1">
              Special Delivery Instructions (Optional)
            </label>
            <div className="relative">
              <FileText className="w-4 h-4 text-slate-500 absolute left-3 top-3 pointer-events-none" />
              <textarea
                rows={2}
                placeholder="e.g. Call before coming or leave at security gate"
                value={formData.deliveryNotes}
                onChange={e => setFormData({ ...formData, deliveryNotes: e.target.value })}
                className="w-full pl-9 pr-3 py-2 text-xs font-medium rounded-xl bg-slate-950 border border-slate-800 text-slate-100 focus:outline-hidden focus:border-cyan-400 resize-none"
              />
            </div>
          </div>
        </div>

        {/* Coins Discount Option */}
        {coins > 0 && (
          <div className="bg-slate-900/90 p-3 rounded-2xl border border-cyan-500/30 flex items-center justify-between gap-2 shadow-md">
            <div className="flex items-center gap-2">
              <Coins className="w-5 h-5 text-cyan-400 fill-cyan-400/30" />
              <div>
                <p className="text-xs font-black text-slate-100">Redeem Coins ({coins} Coins available)</p>
                <p className="text-[10px] text-slate-400">Get Rs. {Math.min(coins, Math.round(subtotal * 0.2))} discount on this order</p>
              </div>
            </div>

            <input
              type="checkbox"
              checked={useCoinsDiscount}
              onChange={e => setUseCoinsDiscount(e.target.checked)}
              className="w-5 h-5 rounded text-cyan-400 focus:ring-cyan-400 bg-slate-950 border-slate-700 cursor-pointer"
            />
          </div>
        )}

        {/* Payment Method Selection Card */}
        <div className="bg-slate-900/90 p-4 rounded-2xl border border-slate-800 shadow-md space-y-3">
          <h3 className="font-black text-slate-100 text-sm flex items-center gap-2 border-b border-slate-800 pb-2">
            <Banknote className="w-4 h-4 text-cyan-400" />
            2. Choose Payment Method
          </h3>

          <div className="space-y-2">
            {/* Option 1: Cash on Delivery (COD) */}
            <label
              onClick={() => setPaymentMethod('Cash on Delivery')}
              className={`p-3 rounded-2xl border-2 flex items-start justify-between cursor-pointer transition-all ${
                paymentMethod === 'Cash on Delivery'
                  ? 'bg-cyan-950/60 border-cyan-400'
                  : 'bg-slate-950 border-slate-800 hover:border-slate-700'
              }`}
            >
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-cyan-500/20 border border-cyan-500/30 text-cyan-300 flex items-center justify-center shrink-0 shadow-sm mt-0.5">
                  <Banknote className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <h4 className="font-black text-slate-100 text-xs">Cash on Delivery (COD)</h4>
                    <span className="bg-gradient-to-r from-cyan-500 to-violet-600 text-slate-950 text-[9px] font-black px-1.5 py-0.2 rounded">
                      MOST POPULAR
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-0.5">
                    Pay cash directly to the courier rider when your package arrives.
                  </p>
                </div>
              </div>

              <input
                type="radio"
                name="paymentMethod"
                checked={paymentMethod === 'Cash on Delivery'}
                onChange={() => setPaymentMethod('Cash on Delivery')}
                className="w-4 h-4 text-cyan-400 focus:ring-cyan-400 mt-1"
              />
            </label>

            {/* Option 2: EasyPaisa Wallet */}
            <label
              onClick={() => setPaymentMethod('EasyPaisa')}
              className={`p-3 rounded-2xl border-2 flex items-start justify-between cursor-pointer transition-all ${
                paymentMethod === 'EasyPaisa'
                  ? 'bg-emerald-950/60 border-emerald-400'
                  : 'bg-slate-950 border-slate-800 hover:border-slate-700'
              }`}
            >
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 flex items-center justify-center shrink-0 shadow-sm mt-0.5 font-black text-xs">
                  EP
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <h4 className="font-black text-slate-100 text-xs">EasyPaisa Mobile Wallet</h4>
                    <span className="bg-emerald-500 text-slate-950 text-[9px] font-black px-1.5 py-0.2 rounded">
                      5% OFF
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-0.5">
                    Instant 5% discount on EasyPaisa wallet payments.
                  </p>
                </div>
              </div>

              <input
                type="radio"
                name="paymentMethod"
                checked={paymentMethod === 'EasyPaisa'}
                onChange={() => setPaymentMethod('EasyPaisa')}
                className="w-4 h-4 text-emerald-400 focus:ring-emerald-400 mt-1"
              />
            </label>

            {/* Option 3: JazzCash Wallet */}
            <label
              onClick={() => setPaymentMethod('JazzCash')}
              className={`p-3 rounded-2xl border-2 flex items-start justify-between cursor-pointer transition-all ${
                paymentMethod === 'JazzCash'
                  ? 'bg-rose-950/60 border-rose-400'
                  : 'bg-slate-950 border-slate-800 hover:border-slate-700'
              }`}
            >
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-rose-500/20 border border-rose-500/30 text-rose-300 flex items-center justify-center shrink-0 shadow-sm mt-0.5 font-black text-xs">
                  JC
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <h4 className="font-black text-slate-100 text-xs">JazzCash Mobile Wallet</h4>
                    <span className="bg-rose-500 text-slate-950 text-[9px] font-black px-1.5 py-0.2 rounded">
                      5% OFF
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-0.5">
                    Instant 5% discount on JazzCash wallet payments.
                  </p>
                </div>
              </div>

              <input
                type="radio"
                name="paymentMethod"
                checked={paymentMethod === 'JazzCash'}
                onChange={() => setPaymentMethod('JazzCash')}
                className="w-4 h-4 text-rose-400 focus:ring-rose-400 mt-1"
              />
            </label>

            {/* Option 4: Credit / Debit Card */}
            <label
              onClick={() => setPaymentMethod('Credit / Debit Card')}
              className={`p-3 rounded-2xl border-2 flex items-start justify-between cursor-pointer transition-all ${
                paymentMethod === 'Credit / Debit Card'
                  ? 'bg-violet-950/60 border-violet-400'
                  : 'bg-slate-950 border-slate-800 hover:border-slate-700'
              }`}
            >
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-violet-500/20 border border-violet-500/30 text-violet-300 flex items-center justify-center shrink-0 shadow-sm mt-0.5">
                  <CreditCard className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-black text-slate-100 text-xs">Visa / MasterCard / UnionPay</h4>
                  <p className="text-[11px] text-slate-400 mt-0.5">
                    Pay securely using any debit or credit card.
                  </p>
                </div>
              </div>

              <input
                type="radio"
                name="paymentMethod"
                checked={paymentMethod === 'Credit / Debit Card'}
                onChange={() => setPaymentMethod('Credit / Debit Card')}
                className="w-4 h-4 text-violet-400 focus:ring-violet-400 mt-1"
              />
            </label>
          </div>

          {/* Conditional account input for EasyPaisa / JazzCash */}
          {(paymentMethod === 'EasyPaisa' || paymentMethod === 'JazzCash') && (
            <div className="pt-2 border-t border-slate-800 animate-in fade-in">
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Enter {paymentMethod} Mobile Number <span className="text-rose-400">*</span>
              </label>
              <div className="relative">
                <Wallet className="w-4 h-4 text-slate-500 absolute left-3 top-3 pointer-events-none" />
                <input
                  type="tel"
                  placeholder="e.g. 0300-1234567"
                  value={formData.accountNumber}
                  onChange={e => setFormData({ ...formData, accountNumber: e.target.value })}
                  className={`w-full pl-9 pr-3 py-2 text-xs font-medium rounded-xl bg-slate-950 border ${
                    errors.accountNumber ? 'border-rose-500' : 'border-slate-800'
                  } text-slate-100 focus:outline-hidden focus:border-cyan-400`}
                />
              </div>
              {errors.accountNumber && <p className="text-[11px] text-rose-400 mt-1">{errors.accountNumber}</p>}
            </div>
          )}
        </div>

        {/* Order Summary & Total */}
        <div className="bg-slate-900/90 p-4 rounded-2xl border border-slate-800 space-y-2 text-xs shadow-md">
          <h4 className="font-black text-slate-100 text-sm border-b border-slate-800 pb-2">
            Cart Items ({cart.length})
          </h4>

          <div className="space-y-1.5 max-h-36 overflow-y-auto pr-1">
            {cart.map(item => (
              <div key={item.product.id} className="flex justify-between text-slate-300">
                <span className="truncate pr-2">{item.quantity}x {item.product.name}</span>
                <span className="font-semibold text-slate-100 shrink-0">
                  {formatPKR(item.product.price * item.quantity)}
                </span>
              </div>
            ))}
          </div>

          <div className="border-t border-slate-800 pt-2 space-y-1">
            <div className="flex justify-between text-slate-400">
              <span>Subtotal</span>
              <span className="font-semibold text-slate-200">{formatPKR(subtotal)}</span>
            </div>
            <div className="flex justify-between text-slate-400">
              <span>Delivery Charges</span>
              <span className="font-semibold text-slate-200">
                {deliveryFee === 0 ? <span className="text-teal-400 font-extrabold">FREE NATIONWIDE</span> : formatPKR(deliveryFee)}
              </span>
            </div>

            {totalDiscount > 0 && (
              <div className="flex justify-between text-cyan-300 font-bold">
                <span>Discounts Applied</span>
                <span>-{formatPKR(totalDiscount)}</span>
              </div>
            )}

            <div className="flex justify-between text-sm font-black text-slate-100 pt-1.5 border-t border-slate-800">
              <span>Total Payable ({paymentMethod})</span>
              <span className="text-cyan-300 text-base">{formatPKR(totalAmount)}</span>
            </div>
          </div>
        </div>

        {/* Submit Order Button */}
        <button
          type="submit"
          className="w-full py-3.5 px-6 bg-gradient-to-r from-cyan-500 via-teal-400 to-violet-600 hover:brightness-110 active:scale-98 text-slate-950 font-black text-base rounded-2xl shadow-xl shadow-cyan-500/20 transition-all flex items-center justify-center gap-2"
        >
          <Banknote className="w-5 h-5 text-slate-950" />
          Confirm Order ({formatPKR(totalAmount)})
        </button>
      </form>
    </div>
  );
};
