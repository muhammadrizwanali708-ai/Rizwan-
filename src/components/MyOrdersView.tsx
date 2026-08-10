import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { Order, OrderStatus } from '../types';
import { PackageCheck, Clock, MapPin, Phone, Banknote, XCircle, ChevronRight, ShoppingBag, Truck, MessageCircle, CheckCircle2 } from 'lucide-react';
import { formatPKR } from '../utils/format';

export const MyOrdersView: React.FC = () => {
  const { orders, cancelOrder, setActiveTab } = useStore();
  const [selectedOrderDetails, setSelectedOrderDetails] = useState<Order | null>(null);
  const [statusFilter, setStatusFilter] = useState<string>('all');

  const filteredOrders = orders.filter(o => {
    if (statusFilter === 'all') return true;
    return o.status.toLowerCase() === statusFilter.toLowerCase();
  });

  const getStatusBadge = (status: OrderStatus) => {
    switch (status) {
      case 'Pending':
        return <span className="bg-amber-500/20 text-amber-300 text-[10px] font-black px-2.5 py-0.5 rounded-full border border-amber-500/40">Pending (COD)</span>;
      case 'Processing':
        return <span className="bg-cyan-500/20 text-cyan-300 text-[10px] font-black px-2.5 py-0.5 rounded-full border border-cyan-500/40">Processing</span>;
      case 'Shipped':
        return <span className="bg-violet-500/20 text-violet-300 text-[10px] font-black px-2.5 py-0.5 rounded-full border border-violet-500/40">Out for Delivery</span>;
      case 'Delivered':
        return <span className="bg-teal-500/20 text-teal-300 text-[10px] font-black px-2.5 py-0.5 rounded-full border border-teal-500/40">Delivered</span>;
      case 'Cancelled':
        return <span className="bg-rose-500/20 text-rose-300 text-[10px] font-black px-2.5 py-0.5 rounded-full border border-rose-500/40">Cancelled</span>;
      default:
        return null;
    }
  };

  const openWhatsAppOrderInquiry = (orderId: string) => {
    const text = encodeURIComponent(`Hello Zenvora Store! I would like to check the tracking status of my order #${orderId}.`);
    window.open(`https://wa.me/923001234567?text=${text}`, '_blank');
  };

  if (orders.length === 0) {
    return (
      <div className="px-4 py-12 max-w-lg mx-auto text-center space-y-4">
        <div className="w-16 h-16 bg-slate-900 border border-slate-800 text-cyan-400 rounded-2xl flex items-center justify-center mx-auto shadow-inner">
          <PackageCheck className="w-8 h-8 text-cyan-400" />
        </div>
        <div className="space-y-1">
          <h2 className="text-xl font-black text-slate-100">No Orders Placed Yet</h2>
          <p className="text-xs text-slate-400">
            You haven't placed any orders yet. Explore our catalog and order with Cash on Delivery!
          </p>
        </div>
        <button
          onClick={() => setActiveTab('catalog')}
          className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-violet-600 text-slate-950 font-black text-sm rounded-xl shadow-lg transition-transform active:scale-95 inline-flex items-center gap-2 hover:brightness-110"
        >
          <ShoppingBag className="w-4 h-4" />
          Start Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="px-4 space-y-4 pb-28 max-w-2xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between py-2 border-b border-slate-800">
        <div>
          <h2 className="text-lg font-black text-slate-100">My Orders</h2>
          <p className="text-xs text-slate-400 font-medium">Track your order statuses & parcel courier tracking</p>
        </div>
        <span className="text-xs font-bold text-cyan-300 bg-cyan-950/80 border border-cyan-500/40 px-2.5 py-1 rounded-full">
          {orders.length} Total
        </span>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-1 text-xs font-semibold">
        {['all', 'pending', 'processing', 'shipped', 'delivered', 'cancelled'].map(f => (
          <button
            key={f}
            onClick={() => setStatusFilter(f)}
            className={`px-3 py-1.5 rounded-xl capitalize whitespace-nowrap transition-colors border ${
              statusFilter === f
                ? 'bg-gradient-to-r from-cyan-500 to-violet-600 text-slate-950 font-black border-cyan-400 shadow-xs'
                : 'bg-slate-900 text-slate-400 border-slate-800 hover:bg-slate-800 hover:text-slate-200'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Orders List */}
      {filteredOrders.length === 0 ? (
        <div className="p-8 text-center bg-slate-900/80 rounded-2xl border border-dashed border-slate-800">
          <p className="text-xs text-slate-500">No orders found matching filter "{statusFilter}".</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredOrders.map(order => (
            <div
              key={order.id}
              className="bg-slate-900/90 p-4 rounded-2xl border border-slate-800 shadow-md space-y-3 transition-all hover:border-slate-700"
            >
              {/* Order top bar */}
              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <div>
                  <span className="font-mono font-black text-slate-100 text-sm">#{order.id}</span>
                  <p className="text-[10px] text-slate-400 flex items-center gap-1 mt-0.5">
                    <Clock className="w-3 h-3 text-cyan-400" />
                    {new Date(order.createdAt).toLocaleDateString()} at {new Date(order.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
                {getStatusBadge(order.status)}
              </div>

              {/* Items preview */}
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2 overflow-hidden shrink-0">
                  {order.items.slice(0, 3).map((item, idx) => (
                    <img
                      key={idx}
                      src={item.productImage}
                      alt={item.productName}
                      className="w-10 h-10 rounded-lg object-cover bg-slate-950 border-2 border-slate-800 shadow-xs"
                    />
                  ))}
                </div>

                <div className="flex-1 min-w-0 text-xs">
                  <p className="font-bold text-slate-200 truncate">
                    {order.items[0]?.productName}
                    {order.items.length > 1 && ` +${order.items.length - 1} more`}
                  </p>
                  <p className="text-[11px] text-slate-400">
                    Payment: <strong className="text-cyan-300">{order.paymentMethod}</strong>
                  </p>
                </div>

                <div className="text-right shrink-0">
                  <span className="text-[10px] text-slate-500 block font-medium">Total Amount</span>
                  <span className="text-sm font-black text-cyan-300">{formatPKR(order.totalAmount)}</span>
                </div>
              </div>

              {/* Actions row */}
              <div className="pt-2 border-t border-slate-800 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setSelectedOrderDetails(order)}
                    className="text-xs font-bold text-cyan-400 hover:text-cyan-300 flex items-center gap-1"
                  >
                    View Details <ChevronRight className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={() => openWhatsAppOrderInquiry(order.id)}
                    className="text-xs font-semibold text-emerald-300 hover:text-emerald-200 flex items-center gap-1 bg-emerald-950/80 px-2 py-0.5 rounded-lg border border-emerald-800"
                    title="Track via WhatsApp"
                  >
                    <MessageCircle className="w-3 h-3 text-emerald-400" />
                    Track WhatsApp
                  </button>
                </div>

                {order.status === 'Pending' && (
                  <button
                    onClick={() => cancelOrder(order.id)}
                    className="px-2.5 py-1 bg-rose-950/80 hover:bg-rose-900 text-rose-300 rounded-lg text-xs font-bold flex items-center gap-1 border border-rose-800 transition-colors"
                  >
                    <XCircle className="w-3.5 h-3.5" />
                    Cancel
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Details Modal */}
      {selectedOrderDetails && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in">
          <div className="bg-[#0c1017] border border-slate-800 text-slate-100 w-full max-w-md rounded-3xl p-5 shadow-2xl space-y-4 max-h-[85vh] overflow-y-auto rizwan-aurora-glow">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <div>
                <h3 className="font-black text-slate-100 text-base">Order Details</h3>
                <span className="text-xs font-mono font-bold text-cyan-400">#{selectedOrderDetails.id}</span>
              </div>
              <button
                onClick={() => setSelectedOrderDetails(null)}
                className="p-1 text-slate-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            {/* Status & Courier Timeline */}
            <div className="bg-slate-900 p-3 rounded-2xl border border-slate-800 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-300">Courier Delivery Status</span>
                {getStatusBadge(selectedOrderDetails.status)}
              </div>

              {/* Progress Steps */}
              <div className="pt-2 flex items-center justify-between text-[10px] text-slate-400 font-semibold border-t border-slate-800">
                <span className="text-cyan-300 font-bold flex items-center gap-0.5">
                  <CheckCircle2 className="w-3 h-3 text-cyan-400" /> Placed
                </span>
                <span className={selectedOrderDetails.status !== 'Pending' ? 'text-cyan-300 font-bold' : ''}>
                  Confirmed
                </span>
                <span className={selectedOrderDetails.status === 'Shipped' || selectedOrderDetails.status === 'Delivered' ? 'text-cyan-300 font-bold' : ''}>
                  Dispatched
                </span>
                <span className={selectedOrderDetails.status === 'Delivered' ? 'text-teal-300 font-bold' : ''}>
                  Delivered
                </span>
              </div>
            </div>

            {/* Customer Details */}
            <div className="bg-slate-900/90 p-3.5 rounded-2xl border border-slate-800 space-y-1 text-xs text-slate-200">
              <h4 className="font-bold text-cyan-300 mb-1">Delivery Contact & Address</h4>
              <p className="font-bold">{selectedOrderDetails.customerDetails.fullName}</p>
              <p className="text-slate-400 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                {selectedOrderDetails.customerDetails.address}, {selectedOrderDetails.customerDetails.city}
              </p>
              <p className="text-slate-400 flex items-center gap-1">
                <Phone className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                {selectedOrderDetails.customerDetails.phone}
              </p>
              {selectedOrderDetails.customerDetails.deliveryNotes && (
                <p className="text-[11px] text-slate-400 italic pt-1">
                  Instruction: "{selectedOrderDetails.customerDetails.deliveryNotes}"
                </p>
              )}
            </div>

            {/* Item list */}
            <div className="space-y-2">
              <h4 className="font-bold text-slate-200 text-xs">Ordered Items</h4>
              {selectedOrderDetails.items.map((item, idx) => (
                <div key={idx} className="flex items-center gap-3 text-xs py-1 border-b border-slate-800 last:border-0">
                  <img src={item.productImage} alt={item.productName} className="w-10 h-10 rounded-lg object-cover bg-slate-950 border border-slate-800" />
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-slate-200 truncate">{item.productName}</p>
                    <p className="text-[11px] text-slate-400">{item.quantity}x @ {formatPKR(item.price)}</p>
                  </div>
                  <span className="font-bold text-cyan-300">{formatPKR(item.quantity * item.price)}</span>
                </div>
              ))}
            </div>

            {/* Total */}
            <div className="bg-slate-900 p-3 rounded-2xl border border-slate-800 flex justify-between items-center text-xs">
              <div>
                <span className="text-slate-400 block">Payment Method</span>
                <span className="font-bold text-cyan-300 flex items-center gap-1">
                  <Banknote className="w-3.5 h-3.5 text-cyan-400" /> {selectedOrderDetails.paymentMethod}
                </span>
              </div>
              <div className="text-right">
                <span className="text-slate-400 block">Total Payable</span>
                <span className="font-black text-cyan-300 text-base">{formatPKR(selectedOrderDetails.totalAmount)}</span>
              </div>
            </div>

            <button
              onClick={() => setSelectedOrderDetails(null)}
              className="w-full py-2.5 bg-gradient-to-r from-cyan-500 to-violet-600 text-slate-950 font-black rounded-xl text-xs hover:brightness-110"
            >
              Close Details
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
