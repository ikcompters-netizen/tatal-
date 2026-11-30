import React, { useState } from 'react';
import { X, Star, ShoppingBag, Check, Sparkles, ShieldCheck, MessageSquarePlus } from 'lucide-react';
import { api } from '../lib/api';
import type { Product, ProductReview } from '../types';

interface ProductModalProps {
  product: Product | null;
  reviews: ProductReview[];
  onClose: () => void;
  onAddToCart: (product: Product, qty: number) => void;
  onReviewSubmitted: () => Promise<void>;
}

export const ProductModal: React.FC<ProductModalProps> = ({
  product,
  reviews,
  onClose,
  onAddToCart,
  onReviewSubmitted,
}) => {
  const [qty, setQty] = useState(1);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [authorName, setAuthorName] = useState('');
  const [rating, setRating] = useState(5);
  const [title, setTitle] = useState('');
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [reviewMsg, setReviewMsg] = useState('');

  if (!product) return null;

  const productReviews = reviews.filter((r) => r.product_id === product.id);
  const discountPct =
    product.compare_at_price > product.price
      ? Math.round(((product.compare_at_price - product.price) / product.compare_at_price) * 100)
      : 0;

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setReviewMsg('');
    try {
      await api.submitReview({
        product_id: product.id,
        author_name: authorName,
        rating,
        title,
        comment,
      });
      setAuthorName('');
      setTitle('');
      setComment('');
      setShowReviewForm(false);
      setReviewMsg('Thank you! Your review has been published.');
      await onReviewSubmitted();
    } catch (err: unknown) {
      setReviewMsg(err instanceof Error ? err.message : 'Could not post review');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3 backdrop-blur-xs sm:p-4">
      <div className="relative grid max-h-[92vh] w-full max-w-4xl overflow-hidden rounded-3xl bg-[#FAF7F2] shadow-2xl md:grid-cols-2">
        <button
          onClick={onClose}
          className="absolute right-3 top-3 z-10 rounded-full bg-white/90 p-2 text-[#1F1815] shadow-sm transition hover:bg-white sm:right-4 sm:top-4"
          aria-label="Close product modal"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Image */}
        <div className="relative aspect-[4/3] bg-[#F3ECE1] md:aspect-auto md:h-full">
          <img src={product.image} alt={product.name} className="h-full w-full object-cover" />
          {product.badge && (
            <span className="absolute left-4 top-4 rounded-full bg-[#1F1815] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-white">
              {product.badge}
            </span>
          )}
        </div>

        {/* Details */}
        <div className="flex flex-col overflow-y-auto p-5 sm:p-7">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#8E4A34]">
            <span>{product.category}</span>
            <span>•</span>
            <span>{product.concern}</span>
            <span>•</span>
            <span>{product.size}</span>
          </div>

          <h2 className="mt-2 font-serif-editorial text-2xl font-semibold text-[#1F1815] sm:text-3xl">
            {product.name}
          </h2>

          <div className="mt-2 flex items-center gap-2 text-sm text-[#5C4E45]">
            <div className="flex items-center gap-0.5 text-amber-500">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-current" />
              ))}
            </div>
            <span className="font-semibold text-[#1F1815]">{product.rating.toFixed(1)}</span>
            <span>({product.reviews_count} verified reviews)</span>
          </div>

          <div className="mt-4 flex items-baseline gap-3">
            <span className="text-2xl font-bold text-[#1F1815]">Rs.{product.price.toLocaleString()}</span>
            {product.compare_at_price > product.price && (
              <>
                <span className="text-base text-[#8E7F75] line-through">
                  Rs.{product.compare_at_price.toLocaleString()}
                </span>
                <span className="rounded-full bg-[#8E4A34]/15 px-2.5 py-0.5 text-xs font-bold text-[#8E4A34]">
                  SAVE {discountPct}%
                </span>
              </>
            )}
          </div>

          <p className="mt-4 text-sm leading-relaxed text-[#4F433B]">{product.description}</p>

          <div className="mt-5 space-y-3 rounded-2xl border border-[#E5DDD0] bg-white p-4 text-xs">
            <div>
              <p className="flex items-center gap-1.5 font-semibold uppercase tracking-wider text-[#8E4A34]">
                <Sparkles className="h-3.5 w-3.5" /> Key Ingredients
              </p>
              <p className="mt-1 leading-relaxed text-[#5C4E45]">{product.ingredients}</p>
            </div>
            <div className="border-t border-[#F0E9DD] pt-3">
              <p className="flex items-center gap-1.5 font-semibold uppercase tracking-wider text-[#4D6653]">
                <Check className="h-3.5 w-3.5" /> How To Use
              </p>
              <p className="mt-1 leading-relaxed text-[#5C4E45]">{product.how_to_use}</p>
            </div>
          </div>

          <div className="mt-5 flex items-center gap-3">
            <div className="flex items-center rounded-full border border-[#DDD3C4] bg-white px-2 py-1">
              <button
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="h-8 w-8 rounded-full text-base font-semibold text-[#1F1815] hover:bg-[#F3ECE1]"
              >
                -
              </button>
              <span className="w-8 text-center text-sm font-semibold">{qty}</span>
              <button
                onClick={() => setQty((q) => q + 1)}
                className="h-8 w-8 rounded-full text-base font-semibold text-[#1F1815] hover:bg-[#F3ECE1]"
              >
                +
              </button>
            </div>

            <button
              onClick={() => {
                onAddToCart(product, qty);
                onClose();
              }}
              className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#1F1815] py-3.5 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-[#8E4A34] sm:text-sm"
            >
              <ShoppingBag className="h-4 w-4" />
              Add To Cart
            </button>
          </div>

          <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-[#6B5D54]">
            <ShieldCheck className="h-4 w-4 text-[#4D6653]" />
            Dermatologist Tested • Cruelty-Free • Cash on Delivery
          </p>

          {/* Customer Reviews & Write Review */}
          <div className="mt-6 border-t border-[#E5DDD0] pt-5">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#1F1815]">
                Customer Reviews ({productReviews.length})
              </h3>
              <button
                type="button"
                onClick={() => setShowReviewForm((s) => !s)}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#8E4A34] hover:underline"
              >
                <MessageSquarePlus className="h-3.5 w-3.5" />
                {showReviewForm ? 'Cancel' : 'Write a Review'}
              </button>
            </div>

            {reviewMsg && <p className="mt-2 text-xs font-semibold text-emerald-700">{reviewMsg}</p>}

            {showReviewForm && (
              <form onSubmit={handleReviewSubmit} className="mt-3 space-y-2.5 rounded-2xl border border-[#E5DDD0] bg-white p-3.5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#5C4E45]">Your Rating</span>
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        className="p-0.5"
                      >
                        <Star
                          className={`h-4 w-4 ${
                            star <= rating ? 'fill-amber-400 text-amber-400' : 'text-gray-300'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>
                <input
                  type="text"
                  required
                  placeholder="Your Name"
                  value={authorName}
                  onChange={(e) => setAuthorName(e.target.value)}
                  className="w-full rounded-xl border border-[#DDD3C4] px-3 py-2 text-xs outline-none focus:border-[#8E4A34]"
                />
                <input
                  type="text"
                  placeholder="Review headline (optional)"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full rounded-xl border border-[#DDD3C4] px-3 py-2 text-xs outline-none focus:border-[#8E4A34]"
                />
                <textarea
                  rows={2}
                  required
                  placeholder="Share your experience with this formula..."
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  className="w-full rounded-xl border border-[#DDD3C4] px-3 py-2 text-xs outline-none focus:border-[#8E4A34]"
                />
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full rounded-full bg-[#1F1815] py-2 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#8E4A34]"
                >
                  {submitting ? 'Submitting...' : 'Post Review'}
                </button>
              </form>
            )}

            {productReviews.length > 0 && (
              <div className="mt-3 space-y-2.5">
                {productReviews.slice(0, 4).map((r) => (
                  <div key={r.id} className="rounded-xl border border-[#EFE7DA] bg-white p-3 text-xs">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-[#1F1815]">{r.author_name}</span>
                      <div className="flex gap-0.5 text-amber-400">
                        {Array.from({ length: r.rating }).map((_, i) => (
                          <Star key={i} className="h-3 w-3 fill-current" />
                        ))}
                      </div>
                    </div>
                    {r.title && <p className="mt-1 font-semibold text-[#8E4A34]">{r.title}</p>}
                    <p className="mt-1 text-[#5C4E45]">{r.comment}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
