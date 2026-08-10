import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import {
  X,
  Star,
  ShoppingBag,
  Truck,
  ShieldCheck,
  Check,
  Plus,
  Minus,
  MessageCircle,
  Sparkles,
  MessageSquare,
  CheckCircle2,
  PenSquare,
  UserCheck
} from 'lucide-react';
import { formatPKR } from '../utils/format';

export const ProductDetailModal: React.FC = () => {
  const {
    selectedProduct,
    setSelectedProduct,
    addToCart,
    setActiveTab,
    reviews,
    addReview,
    orders
  } = useStore();

  const [quantity, setQuantity] = useState(1);

  // Review Form States
  const [isWritingReview, setIsWritingReview] = useState(false);
  const [userRating, setUserRating] = useState<number>(5);
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [userName, setUserName] = useState<string>('');
  const [reviewComment, setReviewComment] = useState<string>('');
  const [starFilter, setStarFilter] = useState<number | 'all'>('all');

  if (!selectedProduct) return null;

  const isOutOfStock = selectedProduct.stock <= 0;
  const discountPercent =
    selectedProduct.originalPrice && selectedProduct.originalPrice > selectedProduct.price
      ? Math.round(((selectedProduct.originalPrice - selectedProduct.price) / selectedProduct.originalPrice) * 100)
      : 0;

  // Check if current user has placed an order containing this product
  const userOrderForProduct = orders.find(o =>
    o.items.some(item => item.productId === selectedProduct.id)
  );
  const hasPurchasedProduct = !!userOrderForProduct;

  // Pre-fill name if order exists
  const defaultUserName = userName || (userOrderForProduct?.customerDetails.fullName ?? '');

  // Get reviews for current product
  const productReviews = reviews.filter(r => r.productId === selectedProduct.id);

  // Calculate star counts distribution
  const totalReviews = productReviews.length;
  const starCounts = {
    5: productReviews.filter(r => r.rating === 5).length,
    4: productReviews.filter(r => r.rating === 4).length,
    3: productReviews.filter(r => r.rating === 3).length,
    2: productReviews.filter(r => r.rating === 2).length,
    1: productReviews.filter(r => r.rating === 1).length
  };

  const filteredReviews = productReviews.filter(r => {
    if (starFilter === 'all') return true;
    return r.rating === starFilter;
  });

  const handleAddToCart = () => {
    addToCart(selectedProduct, quantity);
  };

  const handleBuyNow = () => {
    addToCart(selectedProduct, quantity);
    setSelectedProduct(null);
    setActiveTab('cart');
  };

  const openWhatsAppProductInquiry = () => {
    const text = encodeURIComponent(
      `Hello Zenvora Store! I am interested in buying "${selectedProduct.name}" (${formatPKR(selectedProduct.price)}). Is it in stock?`
    );
    window.open(`https://wa.me/923001234567?text=${text}`, '_blank');
  };

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewComment.trim()) {
      alert('Please enter a short review comment.');
      return;
    }

    addReview({
      productId: selectedProduct.id,
      userName: defaultUserName.trim() || 'Verified Customer',
      rating: userRating,
      comment: reviewComment.trim(),
      isVerifiedPurchase: hasPurchasedProduct
    });

    setReviewComment('');
    setIsWritingReview(false);
  };

  const getRatingLabel = (stars: number) => {
    switch (stars) {
      case 5:
        return '5.0 - Excellent!';
      case 4:
        return '4.0 - Very Good';
      case 3:
        return '3.0 - Average';
      case 2:
        return '2.0 - Fair';
      case 1:
        return '1.0 - Poor';
      default:
        return '';
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-end sm:items-center justify-center p-0 sm:p-4 animate-in fade-in duration-200">
      {/* Modal Container */}
      <div className="bg-[#0c1017] border border-slate-800/90 text-slate-100 w-full max-w-lg rounded-t-3xl sm:rounded-3xl shadow-2xl shadow-cyan-950/60 overflow-hidden max-h-[90vh] flex flex-col animate-in slide-in-from-bottom-6 duration-300 relative rizwan-aurora-glow">
        {/* Header image */}
        <div className="relative bg-slate-950 aspect-4/3 w-full shrink-0 overflow-hidden">
          <img
            src={selectedProduct.image}
            alt={selectedProduct.name}
            className="w-full h-full object-cover object-center"
          />
          <button
            onClick={() => setSelectedProduct(null)}
            className="absolute top-3 right-3 w-9 h-9 rounded-full bg-slate-900/90 text-slate-200 border border-slate-700 flex items-center justify-center shadow-lg hover:bg-slate-800 transition-colors z-10"
          >
            <X className="w-5 h-5" />
          </button>
          {discountPercent > 0 && (
            <span className="absolute top-3 left-3 bg-gradient-to-r from-violet-600 to-purple-600 text-white font-black text-xs px-2.5 py-1 rounded-lg shadow-md">
              -{discountPercent}% OFF
            </span>
          )}
        </div>

        {/* Details Content */}
        <div className="p-5 overflow-y-auto space-y-5">
          {/* Main Info */}
          <div>
            <div className="flex items-center justify-between text-xs mb-1">
              <span className="text-cyan-400 font-black uppercase tracking-wider text-[10px]">
                {selectedProduct.category}
              </span>
              {isOutOfStock ? (
                <span className="text-rose-400 font-bold bg-rose-950/80 border border-rose-800/60 px-2 py-0.5 rounded">
                  Out of Stock
                </span>
              ) : (
                <span className="text-teal-300 font-bold bg-teal-950/80 border border-teal-800/60 px-2 py-0.5 rounded">
                  In Stock ({selectedProduct.stock} available)
                </span>
              )}
            </div>

            <h2 className="text-xl font-black text-slate-100 leading-snug">
              {selectedProduct.name}
            </h2>

            {/* Price & Rating row */}
            <div className="flex items-center justify-between mt-2">
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-black text-cyan-300">
                  {formatPKR(selectedProduct.price)}
                </span>
                {selectedProduct.originalPrice && selectedProduct.originalPrice > selectedProduct.price && (
                  <span className="text-sm text-slate-500 line-through">
                    {formatPKR(selectedProduct.originalPrice)}
                  </span>
                )}
              </div>

              <a
                href="#reviews-section"
                className="flex items-center gap-1.5 bg-slate-900 px-2.5 py-1 rounded-lg border border-slate-800 hover:border-amber-500/50 transition-colors cursor-pointer"
              >
                <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                <span className="font-bold text-slate-200 text-sm">{selectedProduct.rating}</span>
                <span className="text-slate-500 text-xs">({totalReviews} reviews)</span>
              </a>
            </div>
          </div>

          {/* Description Specs */}
          <div className="bg-slate-900/80 p-3.5 rounded-xl border border-slate-800 text-slate-300 text-xs leading-relaxed">
            <h4 className="font-bold text-cyan-400 text-[11px] uppercase tracking-wider mb-1 flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" /> Product Specs
            </h4>
            <p>{selectedProduct.description}</p>
          </div>

          {/* Service badges */}
          <div className="grid grid-cols-2 gap-2 text-xs">
            <div className="p-2.5 rounded-xl bg-slate-900/90 border border-cyan-500/30 text-slate-200 flex items-center gap-2">
              <Truck className="w-4 h-4 text-cyan-400 shrink-0" />
              <div>
                <p className="font-bold text-cyan-300">Cash on Delivery</p>
                <p className="text-[10px] text-slate-400">Pay cash upon arrival</p>
              </div>
            </div>
            <div className="p-2.5 rounded-xl bg-slate-900/90 border border-violet-500/30 text-slate-200 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-violet-400 shrink-0" />
              <div>
                <p className="font-bold text-violet-300">100% Guaranteed</p>
                <p className="text-[10px] text-slate-400">7-day replacement warranty</p>
              </div>
            </div>
          </div>

          {/* WhatsApp seller inquiry button */}
          <button
            onClick={openWhatsAppProductInquiry}
            className="w-full py-2 px-3 bg-slate-900 hover:bg-slate-800 border border-emerald-500/40 text-emerald-300 rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-colors"
          >
            <MessageCircle className="w-4 h-4 text-emerald-400" />
            Inquire on WhatsApp
          </button>

          {/* Quantity selector */}
          {!isOutOfStock && (
            <div className="flex items-center justify-between pt-1 border-t border-slate-800/80">
              <span className="text-xs font-bold text-slate-300">Select Quantity</span>
              <div className="flex items-center border border-slate-800 rounded-xl bg-slate-900 overflow-hidden">
                <button
                  onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  className="p-2 text-slate-300 hover:bg-slate-800 active:bg-slate-700"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="px-4 font-bold text-cyan-300 text-xs">{quantity}</span>
                <button
                  onClick={() => setQuantity(q => Math.min(selectedProduct.stock, q + 1))}
                  className="p-2 text-slate-300 hover:bg-slate-800 active:bg-slate-700"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}

          {/* ========================================================================= */}
          {/* USER REVIEWS & RATING SYSTEM */}
          {/* ========================================================================= */}
          <div id="reviews-section" className="pt-4 border-t border-slate-800 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-black text-slate-100 text-sm flex items-center gap-2">
                  <MessageSquare className="w-4 h-4 text-cyan-400" />
                  Customer Ratings & Reviews
                </h3>
                <p className="text-[11px] text-slate-400 font-medium">
                  Verified feedback from customer orders
                </p>
              </div>

              {!isWritingReview && (
                <button
                  onClick={() => setIsWritingReview(true)}
                  className="px-3 py-1.5 bg-gradient-to-r from-cyan-500 to-violet-600 hover:brightness-110 text-slate-950 font-black text-xs rounded-xl shadow-md flex items-center gap-1.5"
                >
                  <PenSquare className="w-3.5 h-3.5" />
                  Write Review
                </button>
              )}
            </div>

            {/* Overall Rating & Breakdown Card */}
            <div className="bg-slate-900/90 p-4 rounded-2xl border border-slate-800 shadow-md space-y-3">
              <div className="flex items-center gap-4">
                {/* Score */}
                <div className="text-center shrink-0 pr-4 border-r border-slate-800">
                  <span className="text-3xl font-black text-slate-100 block">
                    {selectedProduct.rating}
                  </span>
                  <div className="flex items-center justify-center text-amber-400 my-1">
                    {[1, 2, 3, 4, 5].map(star => (
                      <Star
                        key={star}
                        className={`w-3.5 h-3.5 ${
                          star <= Math.round(selectedProduct.rating)
                            ? 'fill-amber-400 text-amber-400'
                            : 'text-slate-700'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-[10px] text-slate-400 font-bold block">
                    {totalReviews} {totalReviews === 1 ? 'Review' : 'Reviews'}
                  </span>
                </div>

                {/* Rating Distribution Bars */}
                <div className="flex-1 space-y-1 text-[11px]">
                  {[5, 4, 3, 2, 1].map(stars => {
                    const count = starCounts[stars as keyof typeof starCounts];
                    const percent = totalReviews > 0 ? Math.round((count / totalReviews) * 100) : 0;
                    return (
                      <div key={stars} className="flex items-center gap-2">
                        <span className="w-5 font-bold text-slate-400 text-right">{stars}★</span>
                        <div className="flex-1 h-2 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
                          <div
                            className="h-full bg-gradient-to-r from-cyan-400 to-violet-500 rounded-full transition-all duration-500"
                            style={{ width: `${percent}%` }}
                          />
                        </div>
                        <span className="w-8 font-mono text-slate-500 text-[10px] text-right">
                          {percent}%
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Verified Purchase Status Banner */}
              {hasPurchasedProduct ? (
                <div className="bg-emerald-950/80 border border-emerald-800/80 p-2.5 rounded-xl text-xs font-semibold text-emerald-200 flex items-center gap-2">
                  <UserCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>
                    You purchased this item! Your review will receive a <strong>Verified Buyer</strong> badge.
                  </span>
                </div>
              ) : (
                <div className="bg-slate-950 p-2 rounded-xl text-[11px] text-slate-400 border border-slate-800 flex items-center gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                  <span>Verified buyer status is automatically granted to customer orders.</span>
                </div>
              )}
            </div>

            {/* WRITE A REVIEW FORM */}
            {isWritingReview && (
              <form
                onSubmit={handleSubmitReview}
                className="bg-slate-900 border border-cyan-500/40 p-4 rounded-2xl shadow-xl space-y-3 animate-in fade-in slide-in-from-top-2 rizwan-aurora-glow"
              >
                <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                  <h4 className="font-bold text-slate-100 text-xs flex items-center gap-1.5">
                    <PenSquare className="w-4 h-4 text-cyan-400" />
                    Write a Product Review
                  </h4>
                  <button
                    type="button"
                    onClick={() => setIsWritingReview(false)}
                    className="text-slate-400 hover:text-slate-200 text-xs font-bold"
                  >
                    Cancel
                  </button>
                </div>

                {/* Interactive Star Rating Selector */}
                <div className="space-y-1">
                  <label className="block text-[11px] font-bold text-slate-300">Your Rating *</label>
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1 bg-slate-950 px-3 py-2 rounded-xl border border-slate-800">
                      {[1, 2, 3, 4, 5].map(star => {
                        const active = star <= (hoverRating || userRating);
                        return (
                          <button
                            key={star}
                            type="button"
                            onMouseEnter={() => setHoverRating(star)}
                            onMouseLeave={() => setHoverRating(0)}
                            onClick={() => setUserRating(star)}
                            className="p-0.5 transition-transform active:scale-125 focus:outline-hidden"
                          >
                            <Star
                              className={`w-6 h-6 transition-colors ${
                                active
                                  ? 'fill-amber-400 text-amber-400 drop-shadow-[0_0_8px_rgba(251,191,36,0.5)]'
                                  : 'text-slate-700 hover:text-slate-500'
                              }`}
                            />
                          </button>
                        );
                      })}
                    </div>
                    <span className="text-xs font-bold text-cyan-300 bg-cyan-950/80 px-2.5 py-1 rounded-lg border border-cyan-800">
                      {getRatingLabel(hoverRating || userRating)}
                    </span>
                  </div>
                </div>

                {/* Reviewer Name */}
                <div>
                  <label className="block text-[11px] font-bold text-slate-300 mb-1">Your Name</label>
                  <input
                    type="text"
                    placeholder="e.g. Muhammad Ali"
                    value={userName || defaultUserName}
                    onChange={e => setUserName(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-xl bg-slate-950 border border-slate-800 text-slate-100 focus:outline-hidden focus:border-cyan-400"
                  />
                </div>

                {/* Review Text */}
                <div>
                  <label className="block text-[11px] font-bold text-slate-300 mb-1">
                    Your Experience & Review *
                  </label>
                  <textarea
                    rows={3}
                    required
                    placeholder="Write a short review about the product quality, performance, sound, delivery experience..."
                    value={reviewComment}
                    onChange={e => setReviewComment(e.target.value)}
                    className="w-full px-3 py-2 text-xs rounded-xl bg-slate-950 border border-slate-800 text-slate-100 focus:outline-hidden focus:border-cyan-400 resize-none"
                  />
                </div>

                {/* Submit button */}
                <div className="flex gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => setIsWritingReview(false)}
                    className="flex-1 py-2 bg-slate-950 hover:bg-slate-800 text-slate-300 font-bold text-xs rounded-xl border border-slate-800"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-2 bg-gradient-to-r from-cyan-500 to-violet-600 hover:brightness-110 text-slate-950 font-black text-xs rounded-xl shadow-md flex items-center justify-center gap-1.5"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    Submit Review
                  </button>
                </div>
              </form>
            )}

            {/* Filter Tabs for Reviews */}
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 text-xs font-semibold">
              <span className="text-[10px] text-slate-400 shrink-0 font-bold uppercase">Filter:</span>
              {(['all', 5, 4, 3, 2, 1] as const).map(f => (
                <button
                  key={f.toString()}
                  onClick={() => setStarFilter(f)}
                  className={`px-2.5 py-1 rounded-xl whitespace-nowrap transition-colors border ${
                    starFilter === f
                      ? 'bg-gradient-to-r from-cyan-500 to-violet-600 text-slate-950 font-black border-cyan-400'
                      : 'bg-slate-900 text-slate-400 border-slate-800 hover:bg-slate-800 hover:text-slate-200'
                  }`}
                >
                  {f === 'all' ? 'All Reviews' : `${f}★`}
                </button>
              ))}
            </div>

            {/* REVIEWS LIST */}
            {filteredReviews.length === 0 ? (
              <div className="p-6 text-center bg-slate-900/60 rounded-2xl border border-dashed border-slate-800 space-y-2">
                <Star className="w-8 h-8 text-slate-700 mx-auto" />
                <p className="text-xs text-slate-400 font-medium">
                  {starFilter === 'all'
                    ? 'No reviews yet for this product.'
                    : `No ${starFilter}★ reviews found.`}
                </p>
                {!isWritingReview && (
                  <button
                    onClick={() => setIsWritingReview(true)}
                    className="text-xs font-bold text-cyan-400 hover:underline"
                  >
                    Be the first to submit a review!
                  </button>
                )}
              </div>
            ) : (
              <div className="space-y-3">
                {filteredReviews.map(rev => (
                  <div
                    key={rev.id}
                    className="bg-slate-900/90 p-3.5 rounded-2xl border border-slate-800 shadow-xs space-y-2"
                  >
                    {/* Review Header */}
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-2">
                        {/* Avatar Circle */}
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-500 to-violet-600 text-slate-950 font-black text-xs flex items-center justify-center shrink-0 shadow-xs">
                          {rev.userName.charAt(0).toUpperCase()}
                        </div>

                        <div>
                          <div className="flex items-center gap-1.5">
                            <span className="font-bold text-slate-200 text-xs">{rev.userName}</span>
                            {rev.isVerifiedPurchase && (
                              <span className="inline-flex items-center gap-0.5 text-[9px] font-bold text-teal-300 bg-teal-950/80 px-1.5 py-0.2 rounded border border-teal-800/80">
                                <CheckCircle2 className="w-2.5 h-2.5 text-teal-400" />
                                Verified Buyer
                              </span>
                            )}
                          </div>
                          <span className="text-[10px] text-slate-500 block">
                            {new Date(rev.createdAt).toLocaleDateString()}
                          </span>
                        </div>
                      </div>

                      {/* Stars */}
                      <div className="flex items-center text-amber-400 bg-slate-950 px-2 py-0.5 rounded-lg border border-slate-800">
                        {[1, 2, 3, 4, 5].map(star => (
                          <Star
                            key={star}
                            className={`w-3 h-3 ${
                              star <= rev.rating ? 'fill-amber-400 text-amber-400' : 'text-slate-800'
                            }`}
                          />
                        ))}
                      </div>
                    </div>

                    {/* Review Comment */}
                    <p className="text-xs text-slate-300 leading-relaxed pl-1">{rev.comment}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-4 bg-slate-950 border-t border-slate-800 flex items-center gap-2 shrink-0">
          <button
            onClick={handleAddToCart}
            disabled={isOutOfStock}
            className={`flex-1 py-3 px-4 rounded-xl font-black text-xs flex items-center justify-center gap-2 transition-all ${
              isOutOfStock
                ? 'bg-slate-800 text-slate-600 cursor-not-allowed border border-slate-700'
                : 'bg-slate-900 border border-cyan-500/40 text-cyan-300 hover:bg-slate-800'
            }`}
          >
            <ShoppingBag className="w-4 h-4" />
            Add to Cart
          </button>

          <button
            onClick={handleBuyNow}
            disabled={isOutOfStock}
            className={`flex-1 py-3 px-4 rounded-xl font-black text-xs flex items-center justify-center gap-2 transition-all shadow-lg ${
              isOutOfStock
                ? 'bg-slate-800 text-slate-600 cursor-not-allowed'
                : 'bg-gradient-to-r from-cyan-500 via-teal-400 to-violet-600 text-slate-950 hover:brightness-110 shadow-cyan-500/20'
            }`}
          >
            <Check className="w-4 h-4" />
            Buy Now (COD)
          </button>
        </div>
      </div>
    </div>
  );
};
