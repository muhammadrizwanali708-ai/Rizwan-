import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { Product, Order, OrderStatus, CategoryId } from '../types';
import {
  ShieldCheck,
  Plus,
  Edit2,
  Trash2,
  Package,
  ShoppingBag,
  RotateCcw,
  Search,
  Phone,
  MapPin,
  Eye,
  Banknote,
  Coins,
  Sparkles
} from 'lucide-react';
import { formatPKR } from '../utils/format';

export const AdminPanel: React.FC = () => {
  const {
    products,
    orders,
    addProduct,
    updateProduct,
    deleteProduct,
    updateOrderStatus,
    resetDemoData
  } = useStore();

  const [adminTab, setAdminTab] = useState<'products' | 'orders'>('products');
  const [productSearch, setProductSearch] = useState('');
  const [orderSearch, setOrderSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');

  // Modal states for Product Add/Edit
  const [isProductModalOpen, setIsProductModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Modal state for Order Detail View & Status Change
  const [selectedAdminOrder, setSelectedAdminOrder] = useState<Order | null>(null);

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    category: 'electronics' as CategoryId,
    price: '',
    originalPrice: '',
    image: '',
    stock: '',
    description: '',
    isFeatured: false,
    isNewArrival: false
  });

  // Calculate Dashboard Stats
  const totalRevenue = orders
    .filter(o => o.status !== 'Cancelled')
    .reduce((sum, o) => sum + o.totalAmount, 0);

  const pendingOrders = orders.filter(o => o.status === 'Pending').length;
  const lowStockProducts = products.filter(p => p.stock <= 5).length;

  const openAddProductModal = () => {
    setEditingProduct(null);
    setFormData({
      name: '',
      category: 'electronics',
      price: '',
      originalPrice: '',
      image: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&q=80&w=800',
      stock: '10',
      description: '',
      isFeatured: false,
      isNewArrival: true
    });
    setIsProductModalOpen(true);
  };

  const openEditProductModal = (product: Product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      category: product.category,
      price: product.price.toString(),
      originalPrice: product.originalPrice ? product.originalPrice.toString() : '',
      image: product.image,
      stock: product.stock.toString(),
      description: product.description,
      isFeatured: !!product.isFeatured,
      isNewArrival: !!product.isNewArrival
    });
    setIsProductModalOpen(true);
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.price || !formData.image.trim()) {
      alert('Please fill in Name, Price (in PKR), and Image URL');
      return;
    }

    const priceNum = parseFloat(formData.price) || 0;
    const origPriceNum = formData.originalPrice ? parseFloat(formData.originalPrice) : undefined;
    const stockNum = parseInt(formData.stock, 10) || 0;

    if (editingProduct) {
      updateProduct({
        ...editingProduct,
        name: formData.name.trim(),
        category: formData.category,
        price: priceNum,
        originalPrice: origPriceNum,
        image: formData.image.trim(),
        stock: stockNum,
        description: formData.description.trim(),
        isFeatured: formData.isFeatured,
        isNewArrival: formData.isNewArrival
      });
    } else {
      addProduct({
        name: formData.name.trim(),
        category: formData.category,
        price: priceNum,
        originalPrice: origPriceNum,
        image: formData.image.trim(),
        stock: stockNum,
        description: formData.description.trim(),
        rating: 5.0,
        reviewsCount: 1,
        isFeatured: formData.isFeatured,
        isNewArrival: formData.isNewArrival
      });
    }

    setIsProductModalOpen(false);
  };

  const filteredProducts = products.filter(p =>
    p.name.toLowerCase().includes(productSearch.toLowerCase()) ||
    p.category.toLowerCase().includes(productSearch.toLowerCase())
  );

  const filteredOrders = orders.filter(o => {
    const matchesSearch =
      o.id.toLowerCase().includes(orderSearch.toLowerCase()) ||
      o.customerDetails.fullName.toLowerCase().includes(orderSearch.toLowerCase()) ||
      o.customerDetails.phone.includes(orderSearch);

    if (statusFilter === 'all') return matchesSearch;
    return matchesSearch && o.status.toLowerCase() === statusFilter.toLowerCase();
  });

  return (
    <div className="px-4 space-y-4 pb-28 max-w-2xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between py-2 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-r from-cyan-500 to-violet-600 text-slate-950 flex items-center justify-center font-black shadow-md">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-black text-slate-100">Zenvora Store Admin Panel</h2>
            <p className="text-xs text-slate-400 font-medium">Manage Products, Stock, and Customer Orders</p>
          </div>
        </div>

        <button
          onClick={resetDemoData}
          className="px-2.5 py-1.5 bg-slate-900 hover:bg-slate-800 text-slate-300 rounded-xl text-xs font-bold flex items-center gap-1 border border-slate-800 transition-colors"
          title="Reset sample products & orders"
        >
          <RotateCcw className="w-3.5 h-3.5 text-cyan-400" />
          <span className="hidden sm:inline">Reset Demo</span>
        </button>
      </div>

      {/* KPI Stats Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
        <div className="bg-slate-900/90 p-3 rounded-2xl border border-cyan-500/30 shadow-md space-y-1 rizwan-aurora-glow">
          <span className="text-slate-400 font-medium text-[10px] uppercase tracking-wider block">Total Revenue</span>
          <p className="text-base font-black text-cyan-300">{formatPKR(totalRevenue)}</p>
          <p className="text-[10px] text-slate-400">Total Customer Orders</p>
        </div>

        <div className="bg-slate-900/90 p-3 rounded-2xl border border-amber-500/30 shadow-md space-y-1">
          <span className="text-slate-400 font-medium text-[10px] uppercase tracking-wider block">Pending Dispatch</span>
          <p className="text-base font-black text-amber-300">{pendingOrders}</p>
          <p className="text-[10px] text-amber-400 font-semibold">Requires rider delivery</p>
        </div>

        <div className="bg-slate-900/90 p-3 rounded-2xl border border-violet-500/30 shadow-md space-y-1">
          <span className="text-slate-400 font-medium text-[10px] uppercase tracking-wider block">Total Products</span>
          <p className="text-base font-black text-violet-300">{products.length}</p>
          <p className="text-[10px] text-slate-400">In store catalog</p>
        </div>

        <div className="bg-slate-900/90 p-3 rounded-2xl border border-rose-500/30 shadow-md space-y-1">
          <span className="text-slate-400 font-medium text-[10px] uppercase tracking-wider block">Low Stock</span>
          <p className="text-base font-black text-rose-300">{lowStockProducts}</p>
          <p className="text-[10px] text-rose-400 font-semibold">&le; 5 units left</p>
        </div>
      </div>

      {/* Section Tab Switcher */}
      <div className="flex bg-slate-900 p-1 rounded-2xl font-bold text-xs border border-slate-800">
        <button
          onClick={() => setAdminTab('products')}
          className={`flex-1 py-2 rounded-xl transition-all flex items-center justify-center gap-1.5 ${
            adminTab === 'products' ? 'bg-gradient-to-r from-cyan-500 to-violet-600 text-slate-950 font-black shadow-md' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Package className="w-4 h-4" />
          Products ({products.length})
        </button>

        <button
          onClick={() => setAdminTab('orders')}
          className={`flex-1 py-2 rounded-xl transition-all flex items-center justify-center gap-1.5 ${
            adminTab === 'orders' ? 'bg-gradient-to-r from-cyan-500 to-violet-600 text-slate-950 font-black shadow-md' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <ShoppingBag className="w-4 h-4" />
          Orders ({orders.length})
          {pendingOrders > 0 && (
            <span className="bg-amber-400 text-slate-950 text-[10px] px-1.5 rounded-full font-black">
              {pendingOrders}
            </span>
          )}
        </button>
      </div>

      {/* TAB 1: PRODUCTS MANAGER */}
      {adminTab === 'products' && (
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-cyan-400 absolute left-3 top-2.5 pointer-events-none" />
              <input
                type="text"
                placeholder="Search products in catalog..."
                value={productSearch}
                onChange={e => setProductSearch(e.target.value)}
                className="w-full pl-9 pr-3 py-2 text-xs rounded-xl bg-slate-900 border border-slate-800 text-slate-100 focus:outline-hidden focus:border-cyan-400"
              />
            </div>

            <button
              onClick={openAddProductModal}
              className="px-3 py-2 bg-gradient-to-r from-cyan-500 to-violet-600 text-slate-950 rounded-xl text-xs font-black flex items-center gap-1 shrink-0 shadow-md hover:brightness-110"
            >
              <Plus className="w-4 h-4" />
              Add Product
            </button>
          </div>

          {/* Product List Table / Cards */}
          <div className="space-y-2">
            {filteredProducts.map(product => (
              <div
                key={product.id}
                className="bg-slate-900/90 p-3 rounded-2xl border border-slate-800 shadow-md flex items-center justify-between gap-3"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-12 h-12 rounded-xl object-cover bg-slate-950 border border-slate-800 shrink-0"
                />

                <div className="flex-1 min-w-0 space-y-0.5">
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] font-bold text-cyan-400 uppercase tracking-wide">
                      {product.category}
                    </span>
                    {product.stock <= 0 ? (
                      <span className="text-[9px] bg-rose-950 text-rose-300 border border-rose-800 font-bold px-1.5 rounded">
                        Out of stock
                      </span>
                    ) : product.stock <= 5 ? (
                      <span className="text-[9px] bg-amber-950 text-amber-300 border border-amber-800 font-bold px-1.5 rounded">
                        Low Stock ({product.stock})
                      </span>
                    ) : (
                      <span className="text-[9px] text-slate-400">
                        Stock: {product.stock}
                      </span>
                    )}
                  </div>

                  <h4 className="font-bold text-slate-100 text-xs truncate">
                    {product.name}
                  </h4>

                  <p className="text-xs font-black text-cyan-300">
                    {formatPKR(product.price)}
                    {product.originalPrice && (
                      <span className="text-[10px] text-slate-500 line-through font-normal ml-1">
                        {formatPKR(product.originalPrice)}
                      </span>
                    )}
                  </p>
                </div>

                <div className="flex items-center gap-1 shrink-0">
                  <button
                    onClick={() => openEditProductModal(product)}
                    className="p-2 text-cyan-400 hover:bg-slate-800 rounded-xl transition-colors"
                    title="Edit Product"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>

                  <button
                    onClick={() => {
                      if (confirm(`Delete product "${product.name}"?`)) {
                        deleteProduct(product.id);
                      }
                    }}
                    className="p-2 text-rose-400 hover:bg-slate-800 rounded-xl transition-colors"
                    title="Delete Product"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 2: ORDERS MANAGER */}
      {adminTab === 'orders' && (
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-cyan-400 absolute left-3 top-2.5 pointer-events-none" />
              <input
                type="text"
                placeholder="Search orders by ID, customer name, or mobile..."
                value={orderSearch}
                onChange={e => setOrderSearch(e.target.value)}
                className="w-full pl-9 pr-3 py-2 text-xs rounded-xl bg-slate-900 border border-slate-800 text-slate-100 focus:outline-hidden focus:border-cyan-400"
              />
            </div>

            <select
              value={statusFilter}
              onChange={e => setStatusFilter(e.target.value)}
              className="bg-slate-900 border border-slate-800 text-slate-200 text-xs font-semibold py-2 px-2.5 rounded-xl focus:outline-hidden focus:border-cyan-400 cursor-pointer"
            >
              <option value="all">All Statuses</option>
              <option value="pending">Pending</option>
              <option value="processing">Processing</option>
              <option value="shipped">Shipped</option>
              <option value="delivered">Delivered</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>

          <div className="space-y-2">
            {filteredOrders.map(order => (
              <div
                key={order.id}
                className="bg-slate-900/90 p-3.5 rounded-2xl border border-slate-800 shadow-md space-y-2"
              >
                <div className="flex items-center justify-between text-xs border-b border-slate-800 pb-2">
                  <div>
                    <span className="font-mono font-bold text-slate-100">#{order.id}</span>
                    <span className="text-[10px] text-slate-400 block">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </span>
                  </div>

                  {/* Status Dropdown */}
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] text-slate-400 font-medium">Status:</span>
                    <select
                      value={order.status}
                      onChange={e => updateOrderStatus(order.id, e.target.value as OrderStatus)}
                      className="bg-slate-950 border border-slate-800 text-slate-200 rounded-lg text-xs font-bold py-1 px-2 focus:border-cyan-400 cursor-pointer"
                    >
                      <option value="Pending">Pending</option>
                      <option value="Processing">Processing</option>
                      <option value="Shipped">Shipped</option>
                      <option value="Delivered">Delivered</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>
                  </div>
                </div>

                <div className="flex items-start justify-between gap-2 text-xs">
                  <div>
                    <p className="font-bold text-slate-100">{order.customerDetails.fullName}</p>
                    <p className="text-slate-400 text-[11px] flex items-center gap-1">
                      <Phone className="w-3 h-3 text-cyan-400" />
                      {order.customerDetails.phone}
                    </p>
                    <p className="text-slate-400 text-[11px] flex items-center gap-1 truncate max-w-xs">
                      <MapPin className="w-3 h-3 text-cyan-400 shrink-0" />
                      {order.customerDetails.address}, {order.customerDetails.city}
                    </p>
                  </div>

                  <div className="text-right shrink-0">
                    <span className="text-[10px] text-cyan-300 font-bold block bg-slate-950 border border-slate-800 px-1.5 py-0.2 rounded">
                      {order.paymentMethod}
                    </span>
                    <span className="text-sm font-black text-cyan-300">{formatPKR(order.totalAmount)}</span>
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-800 flex justify-between items-center text-[11px] text-slate-400">
                  <span>{order.items.length} item(s): {order.items.map(i => `${i.quantity}x ${i.productName}`).join(', ')}</span>
                  <button
                    onClick={() => setSelectedAdminOrder(order)}
                    className="text-cyan-400 hover:text-cyan-300 font-bold flex items-center gap-0.5 ml-2 shrink-0"
                  >
                    <Eye className="w-3.5 h-3.5" /> Full Info
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Modal: Add/Edit Product */}
      {isProductModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in">
          <div className="bg-[#0c1017] border border-slate-800 text-slate-100 w-full max-w-md rounded-3xl p-5 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto rizwan-aurora-glow">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <h3 className="font-black text-slate-100 text-base">
                {editingProduct ? 'Edit Product' : 'Add New Product'}
              </h3>
              <button onClick={() => setIsProductModalOpen(false)} className="text-slate-400 p-1 hover:text-white">
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-300 mb-1">Product Title *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Wireless Active Noise-Canceling Headphones"
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 focus:outline-hidden focus:border-cyan-400"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block font-bold text-slate-300 mb-1">Category</label>
                  <select
                    value={formData.category}
                    onChange={e => setFormData({ ...formData, category: e.target.value as CategoryId })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 focus:outline-hidden focus:border-cyan-400"
                  >
                    <option value="electronics">Electronics</option>
                    <option value="fashion">Fashion</option>
                    <option value="home">Home & Living</option>
                    <option value="beauty">Beauty</option>
                    <option value="sports">Sports</option>
                    <option value="accessories">Accessories</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-300 mb-1">Stock Quantity *</label>
                  <input
                    type="number"
                    min="0"
                    required
                    placeholder="10"
                    value={formData.stock}
                    onChange={e => setFormData({ ...formData, stock: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 focus:outline-hidden focus:border-cyan-400"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block font-bold text-slate-300 mb-1">Price (PKR Rs.) *</label>
                  <input
                    type="number"
                    min="0"
                    required
                    placeholder="2499"
                    value={formData.price}
                    onChange={e => setFormData({ ...formData, price: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 focus:outline-hidden focus:border-cyan-400"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-300 mb-1">Original Price (PKR Rs.)</label>
                  <input
                    type="number"
                    min="0"
                    placeholder="3499"
                    value={formData.originalPrice}
                    onChange={e => setFormData({ ...formData, originalPrice: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 focus:outline-hidden focus:border-cyan-400"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-300 mb-1">Product Image URL *</label>
                <input
                  type="url"
                  required
                  placeholder="https://images.unsplash.com/..."
                  value={formData.image}
                  onChange={e => setFormData({ ...formData, image: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 focus:outline-hidden focus:border-cyan-400"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-300 mb-1">Description</label>
                <textarea
                  rows={3}
                  placeholder="Enter detailed product specifications..."
                  value={formData.description}
                  onChange={e => setFormData({ ...formData, description: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 focus:outline-hidden focus:border-cyan-400 resize-none"
                />
              </div>

              <div className="flex items-center gap-4 pt-1">
                <label className="flex items-center gap-1.5 cursor-pointer font-semibold text-slate-300">
                  <input
                    type="checkbox"
                    checked={formData.isFeatured}
                    onChange={e => setFormData({ ...formData, isFeatured: e.target.checked })}
                    className="w-4 h-4 rounded text-cyan-400 focus:ring-cyan-400 bg-slate-950"
                  />
                  <span>Popular Item</span>
                </label>

                <label className="flex items-center gap-1.5 cursor-pointer font-semibold text-slate-300">
                  <input
                    type="checkbox"
                    checked={formData.isNewArrival}
                    onChange={e => setFormData({ ...formData, isNewArrival: e.target.checked })}
                    className="w-4 h-4 rounded text-cyan-400 focus:ring-cyan-400 bg-slate-950"
                  />
                  <span>New Arrival</span>
                </label>
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsProductModalOpen(false)}
                  className="flex-1 py-2.5 bg-slate-900 hover:bg-slate-800 text-slate-300 rounded-xl font-bold border border-slate-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 bg-gradient-to-r from-cyan-500 to-violet-600 text-slate-950 rounded-xl font-black shadow-md hover:brightness-110"
                >
                  {editingProduct ? 'Update Product' : 'Save Product'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal: Order Full Info */}
      {selectedAdminOrder && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in">
          <div className="bg-[#0c1017] border border-slate-800 text-slate-100 w-full max-w-md rounded-3xl p-5 shadow-2xl space-y-4 max-h-[85vh] overflow-y-auto rizwan-aurora-glow">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <div>
                <h3 className="font-black text-slate-100 text-base">Customer Order</h3>
                <p className="text-xs text-cyan-400 font-mono">#{selectedAdminOrder.id}</p>
              </div>
              <button onClick={() => setSelectedAdminOrder(null)} className="text-slate-400 p-1 hover:text-white">
                ✕
              </button>
            </div>

            <div className="bg-slate-900 p-3 rounded-2xl space-y-1 text-xs border border-slate-800">
              <h4 className="font-bold text-cyan-300 mb-1">Customer Delivery Contact</h4>
              <p className="font-bold text-slate-100">{selectedAdminOrder.customerDetails.fullName}</p>
              <p className="text-slate-400">Mobile: {selectedAdminOrder.customerDetails.phone}</p>
              <p className="text-slate-400">Address: {selectedAdminOrder.customerDetails.address}, {selectedAdminOrder.customerDetails.city} {selectedAdminOrder.customerDetails.postalCode}</p>
              {selectedAdminOrder.customerDetails.deliveryNotes && (
                <p className="text-slate-500 italic">Notes: {selectedAdminOrder.customerDetails.deliveryNotes}</p>
              )}
            </div>

            <div className="space-y-1.5 text-xs">
              <h4 className="font-bold text-slate-200">Items Ordered</h4>
              {selectedAdminOrder.items.map((item, idx) => (
                <div key={idx} className="flex justify-between py-1 border-b border-slate-800 last:border-0">
                  <span className="truncate pr-2 text-slate-300">{item.quantity}x {item.productName}</span>
                  <span className="font-bold text-cyan-300">{formatPKR(item.quantity * item.price)}</span>
                </div>
              ))}
            </div>

            <div className="bg-slate-900 p-3 rounded-2xl flex justify-between text-xs font-bold text-slate-200 border border-slate-800">
              <span>Payment Mode: {selectedAdminOrder.paymentMethod}</span>
              <span className="text-base text-cyan-300">{formatPKR(selectedAdminOrder.totalAmount)}</span>
            </div>

            <button
              onClick={() => setSelectedAdminOrder(null)}
              className="w-full py-2.5 bg-gradient-to-r from-cyan-500 to-violet-600 text-slate-950 font-black rounded-xl text-xs hover:brightness-110"
            >
              Done
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
